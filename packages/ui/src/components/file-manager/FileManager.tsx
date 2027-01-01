
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
} from "react";

import "./FileManager.css";

export type FileManagerFileType =
  | "image"
  | "video"
  | "audio"
  | "document"
  | "spreadsheet"
  | "archive"
  | "other";

export interface FileManagerFile {
  id: string;
  name: string;
  type: FileManagerFileType;
  size: number;
  updatedAt?: string | Date;
  url?: string;
  thumbnailUrl?: string;
  folderId?: string | null;
  mimeType?: string;
}

export interface FileManagerFolder {
  id: string;
  name: string;
  parentId?: string | null;
}

export type FileManagerView = "grid" | "list";
export type FileManagerSortBy = "name" | "date" | "size" | "type";

export type FileManagerUploadStatus =
  | "pending"
  | "uploading"
  | "completed"
  | "failed"
  | "cancelled";

export interface FileManagerUploadContext {
  onProgress: (percentage: number) => void;
  signal: AbortSignal;
}

export interface FileManagerUploadItem {
  id: string;
  file: File;
  progress: number;
  status: FileManagerUploadStatus;
  error?: string;
}

export interface FileManagerProps {
  files?: FileManagerFile[];
  defaultFiles?: FileManagerFile[];
  folders?: FileManagerFolder[];
  defaultFolders?: FileManagerFolder[];

  onFilesChange?: (files: FileManagerFile[]) => void;
  onFoldersChange?: (folders: FileManagerFolder[]) => void;

  onUpload?: (
    file: File,
    context: FileManagerUploadContext
  ) => Promise<FileManagerFile | void>;

  onDownload?: (file: FileManagerFile) => void;
  onOpen?: (file: FileManagerFile) => void;
  onDelete?: (files: FileManagerFile[]) => void;
  onError?: (message: string) => void;

  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  className?: string;
  title?: string;
}

const formatBytes = (bytes: number) => {
  if (!Number.isFinite(bytes) || bytes < 0) return "—";
  if (bytes === 0) return "0 B";

  const units = ["B", "KB", "MB", "GB", "TB"];
  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  );

  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
};

const formatDate = (date?: string | Date) => {
  if (!date) return "—";

  const parsed = new Date(
    date instanceof Date ? date.getTime() : date
  );

  if (Number.isNaN(parsed.getTime())) return "—";

  return parsed.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const getFileIcon = (type: FileManagerFileType) => {
  const icons: Record<FileManagerFileType, string> = {
    image: "▧",
    video: "▶",
    audio: "♫",
    document: "▤",
    spreadsheet: "▦",
    archive: "▣",
    other: "◇",
  };

  return icons[type];
};

const getFileTypeLabel = (type: FileManagerFileType) => {
  const labels: Record<FileManagerFileType, string> = {
    image: "Image",
    video: "Video",
    audio: "Audio",
    document: "Document",
    spreadsheet: "Spreadsheet",
    archive: "Archive",
    other: "Other",
  };

  return labels[type];
};

const createId = () =>
  `fm_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

const inferFileType = (file: File): FileManagerFileType => {
  const mime = file.type.toLowerCase();
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";

  if (mime.startsWith("image/")) return "image";
  if (mime.startsWith("video/")) return "video";
  if (mime.startsWith("audio/")) return "audio";

  if (
    mime.includes("spreadsheet") ||
    mime.includes("excel") ||
    ["xls", "xlsx", "csv", "ods"].includes(extension)
  ) {
    return "spreadsheet";
  }

  if (
    mime.includes("zip") ||
    mime.includes("compressed") ||
    ["zip", "rar", "7z", "tar", "gz"].includes(extension)
  ) {
    return "archive";
  }

  if (
    mime.includes("pdf") ||
    mime.includes("document") ||
    mime.includes("text/") ||
    ["pdf", "doc", "docx", "txt", "rtf", "odt"].includes(extension)
  ) {
    return "document";
  }

  return "other";
};

export function FileManager({
  files: controlledFiles,
  defaultFiles = [],
  folders: controlledFolders,
  defaultFolders = [],
  onFilesChange,
  onFoldersChange,
  onUpload,
  onDownload,
  onOpen,
  onDelete,
  onError,
  accept,
  multiple = true,
  disabled = false,
  className = "",
  title = "File Manager",
}: FileManagerProps) {
  const [internalFiles, setInternalFiles] =
    useState<FileManagerFile[]>(defaultFiles);

  const [internalFolders, setInternalFolders] =
    useState<FileManagerFolder[]>(defaultFolders);

  const files = controlledFiles ?? internalFiles;
  const folders = controlledFolders ?? internalFolders;

  const [currentFolderId, setCurrentFolderId] =
    useState<string | null>(null);

  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] = useState<
    "all" | FileManagerFileType
  >("all");

  const [view, setView] = useState<FileManagerView>("grid");
  const [sortBy, setSortBy] = useState<FileManagerSortBy>("name");
  const [sortDescending, setSortDescending] = useState(false);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [creatingFolder, setCreatingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [previewFile, setPreviewFile] =
    useState<FileManagerFile | null>(null);

  // Upload manager state
  const [uploadItems, setUploadItems] =
    useState<FileManagerUploadItem[]>([]);

  const [uploadPanelOpen, setUploadPanelOpen] = useState(true);
  const [uploadPanelDismissed, setUploadPanelDismissed] =
    useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const uploadControllers = useRef<Map<string, AbortController>>(
    new Map()
  );

  const filesRef = useRef<FileManagerFile[]>(files);

  // Keep the latest files available to asynchronous upload callbacks.
  filesRef.current = files;

  useEffect(() => {
    return () => {
      uploadControllers.current.forEach((controller) => {
        controller.abort();
      });

      uploadControllers.current.clear();
    };
  }, []);

  const updateFiles = (nextFiles: FileManagerFile[]) => {
    filesRef.current = nextFiles;

    if (controlledFiles === undefined) {
      setInternalFiles(nextFiles);
    }

    onFilesChange?.(nextFiles);
  };

  const updateFolders = (nextFolders: FileManagerFolder[]) => {
    if (controlledFolders === undefined) {
      setInternalFolders(nextFolders);
    }

    onFoldersChange?.(nextFolders);
  };

  const visibleFolders = useMemo(
    () =>
      folders
        .filter(
          (folder) => (folder.parentId ?? null) === currentFolderId
        )
        .filter((folder) =>
          folder.name.toLowerCase().includes(search.toLowerCase())
        )
        .sort((a, b) => a.name.localeCompare(b.name)),
    [folders, currentFolderId, search]
  );

  const visibleFiles = useMemo(() => {
    const result = files.filter((file) => {
      const inFolder = (file.folderId ?? null) === currentFolderId;

      const matchesSearch = file.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesType =
        typeFilter === "all" || file.type === typeFilter;

      return inFolder && matchesSearch && matchesType;
    });

    result.sort((a, b) => {
      let comparison = 0;

      if (sortBy === "name") {
        comparison = a.name.localeCompare(b.name);
      } else if (sortBy === "size") {
        comparison = a.size - b.size;
      } else if (sortBy === "type") {
        comparison = a.type.localeCompare(b.type);
      } else {
        const dateA = a.updatedAt
          ? new Date(a.updatedAt).getTime()
          : 0;

        const dateB = b.updatedAt
          ? new Date(b.updatedAt).getTime()
          : 0;

        comparison = dateA - dateB;
      }

      return sortDescending ? -comparison : comparison;
    });

    return result;
  }, [
    files,
    currentFolderId,
    search,
    typeFilter,
    sortBy,
    sortDescending,
  ]);

  const selectedFiles = files.filter((file) =>
    selectedIds.includes(file.id)
  );

  const selectedVisibleCount = visibleFiles.filter((file) =>
    selectedIds.includes(file.id)
  ).length;

  // Upload progress helpers

  const updateUploadItem = (
    id: string,
    updates: Partial<FileManagerUploadItem>
  ) => {
    setUploadItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      )
    );
  };

  const addUploadedFile = (file: FileManagerFile) => {
    const currentFiles = filesRef.current;

    if (currentFiles.some((item) => item.id === file.id)) {
      return;
    }

    updateFiles([...currentFiles, file]);
  };

  const runUpload = async (
    item: FileManagerUploadItem,
    targetFolderId: string | null
  ) => {
    // Prevent duplicate upload attempts.
    if (uploadControllers.current.has(item.id)) {
      return;
    }

    const controller = new AbortController();

    uploadControllers.current.set(item.id, controller);

    updateUploadItem(item.id, {
      status: "uploading",
      progress: 0,
      error: undefined,
    });

    try {
      let uploadedFile: FileManagerFile;

      if (onUpload) {
        const result = await onUpload(item.file, {
          signal: controller.signal,

          onProgress: (percentage) => {
            if (controller.signal.aborted) return;

            updateUploadItem(item.id, {
              progress: Math.max(
                0,
                Math.min(100, percentage)
              ),
            });
          },
        });

        if (controller.signal.aborted) return;

        uploadedFile = result ?? {
          id: createId(),
          name: item.file.name,
          type: inferFileType(item.file),
          size: item.file.size,
          updatedAt: new Date(),
          folderId: targetFolderId,
          mimeType: item.file.type,
        };
      } else {
        // Local mode: add file metadata without a server upload.
        uploadedFile = {
          id: createId(),
          name: item.file.name,
          type: inferFileType(item.file),
          size: item.file.size,
          updatedAt: new Date(),
          folderId: targetFolderId,
          mimeType: item.file.type,
        };
      }

      if (controller.signal.aborted) return;

      addUploadedFile(uploadedFile);

      updateUploadItem(item.id, {
        status: "completed",
        progress: 100,
        error: undefined,
      });
    } catch (error) {
      if (controller.signal.aborted) return;

      const message =
        error instanceof Error
          ? error.message
          : "The file could not be uploaded.";

      updateUploadItem(item.id, {
        status: "failed",
        error: message,
      });

      onError?.(`${item.file.name}: ${message}`);
    } finally {
      uploadControllers.current.delete(item.id);
    }
  };

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? []);

    if (!selected.length) return;

    const targetFolderId = currentFolderId;

    const newItems: FileManagerUploadItem[] = selected.map(
      (file) => ({
        id: createId(),
        file,
        progress: 0,
        status: "pending",
      })
    );

    setUploadPanelDismissed(false);
    setUploadPanelOpen(true);

    setUploadItems((current) => [...current, ...newItems]);

    // Reset the input so the same file can be selected again.
    event.target.value = "";

    // Start uploads independently.
    newItems.forEach((item) => {
      void runUpload(item, targetFolderId);
    });
  };

  const retryUpload = (item: FileManagerUploadItem) => {
    void runUpload(item, currentFolderId);
  };

  const cancelUpload = (id: string) => {
    const controller = uploadControllers.current.get(id);

    controller?.abort();
    uploadControllers.current.delete(id);

    updateUploadItem(id, {
      status: "cancelled",
      error: undefined,
    });
  };

  const cancelAllUploads = () => {
    uploadControllers.current.forEach((controller) => {
      controller.abort();
    });

    uploadControllers.current.clear();

    setUploadItems((current) =>
      current.map((item) =>
        item.status === "pending" ||
        item.status === "uploading"
          ? {
              ...item,
              status: "cancelled",
              error: undefined,
            }
          : item
      )
    );
  };

  const clearFinishedUploads = () => {
    setUploadItems((current) =>
      current.filter(
        (item) =>
          item.status === "pending" ||
          item.status === "uploading"
      )
    );
  };

  const activeUploadCount = uploadItems.filter(
    (item) =>
      item.status === "pending" ||
      item.status === "uploading"
  ).length;

  const completedUploadCount = uploadItems.filter(
    (item) => item.status === "completed"
  ).length;

  const toggleSelection = (id: string) => {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const toggleSelectAll = () => {
    const visibleIds = visibleFiles.map((file) => file.id);

    const allSelected = visibleIds.every((id) =>
      selectedIds.includes(id)
    );

    setSelectedIds((current) =>
      allSelected
        ? current.filter((id) => !visibleIds.includes(id))
        : [...new Set([...current, ...visibleIds])]
    );
  };

  const createFolder = () => {
    const name = newFolderName.trim();

    if (!name) {
      onError?.("Enter a folder name.");
      return;
    }

    const exists = folders.some(
      (folder) =>
        (folder.parentId ?? null) === currentFolderId &&
        folder.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
      onError?.("A folder with this name already exists here.");
      return;
    }

    const folder: FileManagerFolder = {
      id: createId(),
      name,
      parentId: currentFolderId,
    };

    updateFolders([...folders, folder]);

    setNewFolderName("");
    setCreatingFolder(false);
  };

  const startRename = (file: FileManagerFile) => {
    setRenamingId(file.id);
    setRenameValue(file.name);
  };

  const saveRename = () => {
    if (!renamingId) return;

    const name = renameValue.trim();

    if (!name) {
      onError?.("File name cannot be empty.");
      return;
    }

    updateFiles(
      files.map((file) =>
        file.id === renamingId ? { ...file, name } : file
      )
    );

    setRenamingId(null);
    setRenameValue("");
  };

  const renameFolder = (folder: FileManagerFolder) => {
    const name = window.prompt(
      "Enter the new folder name:",
      folder.name
    );

    if (name === null) return;

    const trimmed = name.trim();

    if (!trimmed) {
      onError?.("Folder name cannot be empty.");
      return;
    }

    updateFolders(
      folders.map((item) =>
        item.id === folder.id
          ? { ...item, name: trimmed }
          : item
      )
    );
  };

  const deleteSelected = () => {
    if (!selectedFiles.length) return;

    onDelete?.(selectedFiles);

    const ids = new Set(selectedIds);

    updateFiles(files.filter((file) => !ids.has(file.id)));

    setSelectedIds([]);
  };

  const deleteFolder = (folder: FileManagerFolder) => {
    const childFolderIds = new Set(
      folders
        .filter((item) => item.parentId === folder.id)
        .map((item) => item.id)
    );

    if (childFolderIds.size > 0) {
      onError?.(
        "Move or delete the subfolders before deleting this folder."
      );
      return;
    }

    const containsFiles = files.some(
      (file) => file.folderId === folder.id
    );

    if (containsFiles) {
      onError?.(
        "Move or delete the files before deleting this folder."
      );
      return;
    }

    updateFolders(
      folders.filter((item) => item.id !== folder.id)
    );
  };

  const handleDownload = (file: FileManagerFile) => {
    if (onDownload) {
      onDownload(file);
      return;
    }

    if (file.url) {
      const link = document.createElement("a");

      link.href = file.url;
      link.download = file.name;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      link.click();
    }
  };

  const openFile = (file: FileManagerFile) => {
    if (onOpen) {
      onOpen(file);
    } else {
      setPreviewFile(file);
    }
  };

  const folderPath = useMemo(() => {
    const path: FileManagerFolder[] = [];

    let folder = folders.find(
      (item) => item.id === currentFolderId
    );

    while (folder) {
      path.unshift(folder);

      folder = folders.find(
        (item) => item.id === folder?.parentId
      );
    }

    return path;
  }, [folders, currentFolderId]);

  return (
    <div
      className={`infinity-file-manager ${className}`.trim()}
    >
      <div className="infinity-file-manager__header">
        <div className="infinity-file-manager__title">
          <h3>{title}</h3>

          <span>
            {files.length}{" "}
            {files.length === 1 ? "file" : "files"}
          </span>
        </div>

        <div className="infinity-file-manager__header-actions">
          <button
            type="button"
            className="infinity-file-manager__secondary-button"
            disabled={disabled}
            onClick={() => setCreatingFolder(true)}
          >
            + New Folder
          </button>

          <button
            type="button"
            className="infinity-file-manager__primary-button infinity-button"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
          >
            ↑ Upload Files
          </button>

          <input
            ref={inputRef}
            type="file"
            hidden
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            onChange={handleUpload}
          />
        </div>
      </div>

      {creatingFolder && (
        <div className="infinity-file-manager__new-folder">
          <input
            autoFocus
            value={newFolderName}
            placeholder="New folder name"
            onChange={(event) =>
              setNewFolderName(event.target.value)
            }
            onKeyDown={(event) => {
              if (event.key === "Enter") createFolder();

              if (event.key === "Escape") {
                setCreatingFolder(false);
              }
            }}
          />

          <button type="button" onClick={createFolder}>
            Create
          </button>

          <button
            type="button"
            onClick={() => {
              setCreatingFolder(false);
              setNewFolderName("");
            }}
          >
            Cancel
          </button>
        </div>
      )}

      <div className="infinity-file-manager__toolbar">
        <label className="infinity-file-manager__search">
          <span aria-hidden="true">⌕</span>

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search files and folders..."
            aria-label="Search files and folders"
          />
        </label>

        <div className="infinity-file-manager__toolbar-controls">
          <select
            aria-label="Filter by file type"
            value={typeFilter}
            onChange={(event) =>
              setTypeFilter(
                event.target.value as
                  | "all"
                  | FileManagerFileType
              )
            }
          >
            <option value="all">All file types</option>

            {fieldTypeOptions.map((type) => (
              <option key={type} value={type}>
                {getFileTypeLabel(type)}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort files"
            value={sortBy}
            onChange={(event) =>
              setSortBy(
                event.target.value as FileManagerSortBy
              )
            }
          >
            <option value="name">Name</option>
            <option value="date">Date modified</option>
            <option value="size">File size</option>
            <option value="type">File type</option>
          </select>

          <button
            type="button"
            className="infinity-file-manager__sort-direction"
            aria-label={
              sortDescending
                ? "Sort ascending"
                : "Sort descending"
            }
            onClick={() =>
              setSortDescending((value) => !value)
            }
          >
            {sortDescending ? "↓" : "↑"}
          </button>

          <div className="infinity-file-manager__view-toggle">
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              className={view === "grid" ? "is-active" : ""}
              onClick={() => setView("grid")}
            >
              ▦
            </button>

            <button
              type="button"
              aria-label="List view"
              aria-pressed={view === "list"}
              className={view === "list" ? "is-active" : ""}
              onClick={() => setView("list")}
            >
              ☷
            </button>
          </div>
        </div>
      </div>

      <div className="infinity-file-manager__breadcrumbs">
        <button
          type="button"
          onClick={() => setCurrentFolderId(null)}
        >
          All Files
        </button>

        {folderPath.map((folder, index) => (
          <span key={folder.id}>
            <span className="infinity-file-manager__breadcrumb-separator">
              /
            </span>

            <button
              type="button"
              onClick={() => setCurrentFolderId(folder.id)}
              aria-current={
                index === folderPath.length - 1
                  ? "location"
                  : undefined
              }
            >
              {folder.name}
            </button>
          </span>
        ))}
      </div>

      {selectedIds.length > 0 && (
        <div className="infinity-file-manager__selection-bar">
          <span>
            {selectedIds.length} selected
            {selectedVisibleCount !== selectedIds.length
              ? ` · ${selectedVisibleCount} visible`
              : ""}
          </span>

          <button
            type="button"
            onClick={() => setSelectedIds([])}
          >
            Clear selection
          </button>

          <button
            type="button"
            className="infinity-file-manager__delete-button"
            disabled={disabled}
            onClick={deleteSelected}
          >
            Delete selected
          </button>
        </div>
      )}

      <div className="infinity-file-manager__content">
        {visibleFolders.length > 0 && (
          <section className="infinity-file-manager__folders">
            <h4>Folders</h4>

            <div className="infinity-file-manager__folder-grid">
              {visibleFolders.map((folder) => (
                <div
                  key={folder.id}
                  className="infinity-file-manager__folder-card"
                >
                  <button
                    type="button"
                    className="infinity-file-manager__folder-open"
                    onClick={() =>
                      setCurrentFolderId(folder.id)
                    }
                  >
                    <span className="infinity-file-manager__folder-icon">
                      ▰
                    </span>

                    <span>{folder.name}</span>
                  </button>

                  <div className="infinity-file-manager__folder-actions">
                    <button
                      type="button"
                      aria-label={`Rename ${folder.name}`}
                      onClick={() => renameFolder(folder)}
                    >
                      ✎
                    </button>

                    <button
                      type="button"
                      aria-label={`Delete ${folder.name}`}
                      onClick={() => deleteFolder(folder)}
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="infinity-file-manager__files">
          <div className="infinity-file-manager__section-heading">
            <h4>Files</h4>

            {visibleFiles.length > 0 && (
              <label>
                <input
                  type="checkbox"
                  checked={
                    visibleFiles.length > 0 &&
                    selectedVisibleCount === visibleFiles.length
                  }
                  onChange={toggleSelectAll}
                  aria-label="Select all visible files"
                />

                Select all
              </label>
            )}
          </div>

          {visibleFiles.length === 0 ? (
            <div className="infinity-file-manager__empty">
              <span>▤</span>

              <strong>
                {search || typeFilter !== "all"
                  ? "No matching files"
                  : "This folder is empty"}
              </strong>

              <p>
                {search || typeFilter !== "all"
                  ? "Try changing your search or filter."
                  : "Upload files to get started."}
              </p>
            </div>
          ) : (
            <div
              className={
                view === "grid"
                  ? "infinity-file-manager__file-grid"
                  : "infinity-file-manager__file-list"
              }
            >
              {visibleFiles.map((file) => (
                <article
                  key={file.id}
                  className={[
                    "infinity-file-manager__file-card",
                    selectedIds.includes(file.id)
                      ? "is-selected"
                      : "",
                    view === "list" ? "is-list" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <label className="infinity-file-manager__file-select">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(file.id)}
                      onChange={() =>
                        toggleSelection(file.id)
                      }
                      aria-label={`Select ${file.name}`}
                    />
                  </label>

                  <button
                    type="button"
                    className="infinity-file-manager__file-preview"
                    onClick={() => openFile(file)}
                    aria-label={`Open ${file.name}`}
                  >
                    {file.thumbnailUrl ? (
                      <img src={file.thumbnailUrl} alt="" />
                    ) : file.type === "image" && file.url ? (
                      <img src={file.url} alt="" />
                    ) : (
                      <span
                        className={`infinity-file-manager__file-icon is-${file.type}`}
                      >
                        {getFileIcon(file.type)}
                      </span>
                    )}
                  </button>

                  <div className="infinity-file-manager__file-details">
                    {renamingId === file.id ? (
                      <input
                        className="infinity-file-manager__rename-input"
                        value={renameValue}
                        autoFocus
                        onChange={(event) =>
                          setRenameValue(event.target.value)
                        }
                        onBlur={saveRename}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") saveRename();

                          if (event.key === "Escape") {
                            setRenamingId(null);
                          }
                        }}
                        aria-label="New file name"
                      />
                    ) : (
                      <button
                        type="button"
                        className="infinity-file-manager__file-name"
                        onClick={() => openFile(file)}
                        title={file.name}
                      >
                        {file.name}
                      </button>
                    )}

                    <span>
                      {formatBytes(file.size)} ·{" "}
                      {formatDate(file.updatedAt)}
                    </span>
                  </div>

                  <div className="infinity-file-manager__file-actions">
                    <button
                      type="button"
                      title="Rename"
                      aria-label={`Rename ${file.name}`}
                      disabled={disabled}
                      onClick={() => startRename(file)}
                    >
                      ✎
                    </button>

                    <button
                      type="button"
                      title="Download"
                      aria-label={`Download ${file.name}`}
                      disabled={disabled}
                      onClick={() => handleDownload(file)}
                    >
                      ↓
                    </button>

                    <button
                      type="button"
                      title="Delete"
                      aria-label={`Delete ${file.name}`}
                      disabled={disabled}
                      onClick={() => {
                        onDelete?.([file]);

                        updateFiles(
                          files.filter(
                            (item) => item.id !== file.id
                          )
                        );

                        setSelectedIds((current) =>
                          current.filter(
                            (id) => id !== file.id
                          )
                        );
                      }}
                    >
                      ×
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Floating upload progress manager */}

      {uploadItems.length > 0 && !uploadPanelDismissed && (
        <div
          className="infinity-file-manager__upload-panel"
          role="region"
          aria-label="File upload progress"
        >
          <div className="infinity-file-manager__upload-panel-header">
            <div className="infinity-file-manager__upload-panel-heading">
              <strong>
                {activeUploadCount > 0
                  ? "Uploading files"
                  : "Upload activity"}
              </strong>

              <span>
                {completedUploadCount} of {uploadItems.length} completed
              </span>
            </div>

            <div className="infinity-file-manager__upload-panel-controls">
              <button
                type="button"
                aria-label={
                  uploadPanelOpen
                    ? "Minimize uploads"
                    : "Expand uploads"
                }
                onClick={() =>
                  setUploadPanelOpen((value) => !value)
                }
              >
                {uploadPanelOpen ? "−" : "+"}
              </button>

              <button
                type="button"
                aria-label="Dismiss upload panel"
                onClick={() => {
                  if (activeUploadCount > 0) {
                    setUploadPanelOpen(false);
                  } else {
                    setUploadPanelDismissed(true);
                    setUploadItems([]);
                  }
                }}
              >
                ×
              </button>
            </div>
          </div>

          {uploadPanelOpen && (
            <>
              <div className="infinity-file-manager__upload-panel-body">
                {uploadItems.map((item) => (
                  <div
                    key={item.id}
                    className="infinity-file-manager__upload-item"
                  >
                    <div className="infinity-file-manager__upload-item-top">
                      <span
                        className="infinity-file-manager__upload-file-name"
                        title={item.file.name}
                      >
                        {item.file.name}
                      </span>

                      <span
                        className={`infinity-file-manager__upload-status is-${item.status}`}
                      >
                        {item.status === "uploading"
                          ? `${Math.round(item.progress)}%`
                          : item.status === "completed"
                            ? "Completed"
                            : item.status === "pending"
                              ? "Waiting"
                              : item.status === "failed"
                                ? "Failed"
                                : "Cancelled"}
                      </span>
                    </div>

                    <div
                      className="infinity-file-manager__upload-progress-track"
                      role="progressbar"
                      aria-label={`Upload progress for ${item.file.name}`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={item.progress}
                    >
                      <div
                        className={`infinity-file-manager__upload-progress-value is-${item.status}`}
                        style={{
                          width: `${item.progress}%`,
                        }}
                      />
                    </div>

                    {item.status === "failed" && (
                      <div className="infinity-file-manager__upload-error">
                        <span>
                          {item.error || "Upload failed."}
                        </span>

                        <button
                          type="button"
                          onClick={() => retryUpload(item)}
                        >
                          Retry
                        </button>
                      </div>
                    )}

                    {item.status === "cancelled" && (
                      <div className="infinity-file-manager__upload-error">
                        <span>Upload cancelled.</span>

                        <button
                          type="button"
                          onClick={() => retryUpload(item)}
                        >
                          Retry
                        </button>
                      </div>
                    )}

                    {(item.status === "pending" ||
                      item.status === "uploading") && (
                      <button
                        type="button"
                        className="infinity-file-manager__upload-cancel"
                        onClick={() => cancelUpload(item.id)}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="infinity-file-manager__upload-panel-footer">
                {activeUploadCount > 0 ? (
                  <>
                    <span>
                      {activeUploadCount} active
                    </span>

                    <button
                      type="button"
                      onClick={cancelAllUploads}
                    >
                      Cancel all
                    </button>
                  </>
                ) : (
                  <>
                    <span>Uploads finished</span>

                    <button
                      type="button"
                      onClick={clearFinishedUploads}
                    >
                      Clear history
                    </button>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* File preview */}

      {previewFile && (
        <div
          className="infinity-file-manager__preview-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setPreviewFile(null);
            }
          }}
        >
          <div
            className="infinity-file-manager__preview-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`Preview ${previewFile.name}`}
          >
            <div className="infinity-file-manager__preview-header">
              <strong>{previewFile.name}</strong>

              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setPreviewFile(null)}
              >
                ×
              </button>
            </div>

            <div className="infinity-file-manager__preview-body">
              {previewFile.type === "image" && previewFile.url ? (
                <img
                  src={previewFile.url}
                  alt={previewFile.name}
                />
              ) : previewFile.type === "video" &&
                previewFile.url ? (
                <video src={previewFile.url} controls />
              ) : previewFile.type === "audio" &&
                previewFile.url ? (
                <audio src={previewFile.url} controls />
              ) : (
                <div className="infinity-file-manager__preview-unavailable">
                  <span>{getFileIcon(previewFile.type)}</span>

                  <strong>Preview unavailable</strong>

                  <p>
                    Download this file to view its contents.
                  </p>
                </div>
              )}
            </div>

            <div className="infinity-file-manager__preview-footer">
              <span>
                {getFileTypeLabel(previewFile.type)} ·{" "}
                {formatBytes(previewFile.size)}
              </span>

              <button
                type="button"
                className="infinity-file-manager__primary-button"
                onClick={() => handleDownload(previewFile)}
              >
                Download
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const fieldTypeOptions: FileManagerFileType[] = [
  "image",
  "video",
  "audio",
  "document",
  "spreadsheet",
  "archive",
  "other",
];

export default FileManager;
