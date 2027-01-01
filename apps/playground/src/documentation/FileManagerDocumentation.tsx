
import { useState } from "react";
import {
  FileManager,
  type FileManagerFile,
  type FileManagerFolder,
  type FileManagerFileType,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const initialFiles: FileManagerFile[] = [
  {
    id: "file-1",
    name: "Company Overview.pdf",
    type: "document",
    size: 245760,
    updatedAt: "2026-12-20",
    folderId: null,
    mimeType: "application/pdf",
  },
  {
    id: "file-2",
    name: "Annual Report.xlsx",
    type: "spreadsheet",
    size: 1048576,
    updatedAt: "2026-12-18",
    folderId: null,
    mimeType:
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  },
  {
    id: "file-3",
    name: "Product Image.jpg",
    type: "image",
    size: 524288,
    updatedAt: "2026-12-15",
    folderId: "folder-images",
    mimeType: "image/jpeg",
  },
  {
    id: "file-4",
    name: "Presentation.pptx",
    type: "document",
    size: 3145728,
    updatedAt: "2026-12-12",
    folderId: "folder-documents",
    mimeType:
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  },
  {
    id: "file-5",
    name: "Project Archive.zip",
    type: "archive",
    size: 5242880,
    updatedAt: "2026-12-10",
    folderId: null,
    mimeType: "application/zip",
  },
];

const initialFolders: FileManagerFolder[] = [
  {
    id: "folder-images",
    name: "Images",
    parentId: null,
  },
  {
    id: "folder-documents",
    name: "Documents",
    parentId: null,
  },
  {
    id: "folder-brand",
    name: "Brand Assets",
    parentId: "folder-images",
  },
];

const basicExample = `import {
  FileManager,
  type FileManagerFile,
  type FileManagerFolder,
} from "@infinity/ui";

const files: FileManagerFile[] = [
  {
    id: "file-1",
    name: "Company Overview.pdf",
    type: "document",
    size: 245760,
    updatedAt: "2026-12-20",
  },
];

const folders: FileManagerFolder[] = [
  {
    id: "folder-1",
    name: "Documents",
  },
];

function Example() {
  return (
    <FileManager
      files={files}
      folders={folders}
      title="My Files"
    />
  );
}`;

const controlledExample = `import { useState } from "react";
import {
  FileManager,
  type FileManagerFile,
  type FileManagerFolder,
} from "@infinity/ui";

function Example() {
  const [files, setFiles] = useState<FileManagerFile[]>([]);
  const [folders, setFolders] = useState<FileManagerFolder[]>([]);

  return (
    <FileManager
      files={files}
      folders={folders}
      onFilesChange={setFiles}
      onFoldersChange={setFolders}
    />
  );
}`;

const uploadExample = `import {
  FileManager,
  type FileManagerFile,
} from "@infinity/ui";

function Example() {
  const handleUpload = async (
    file: File,
    context: {
      onProgress: (percentage: number) => void;
      signal: AbortSignal;
    }
  ): Promise<FileManagerFile> => {
    // Replace this with your actual upload request.
    // Pass context.signal to support cancellation.
    // Call context.onProgress() as upload progress changes.

    const uploadedFile = await uploadToYourServer(
      file,
      context.signal,
      context.onProgress
    );

    return {
      id: uploadedFile.id,
      name: uploadedFile.name,
      type: "document",
      size: file.size,
      url: uploadedFile.url,
      updatedAt: new Date(),
    };
  };

  return (
    <FileManager
      onUpload={handleUpload}
    />
  );
}`;

const callbacksExample = `import {
  FileManager,
  type FileManagerFile,
} from "@infinity/ui";

function Example() {
  return (
    <FileManager
      onOpen={(file) => {
        console.log("Open file:", file);
      }}
      onDownload={(file) => {
        console.log("Download file:", file);
      }}
      onDelete={(files) => {
        console.log("Delete files:", files);
      }}
      onError={(message) => {
        console.error(message);
      }}
    />
  );
}`;

const props: DocsProp[] = [
  {
    name: "files",
    type: "FileManagerFile[]",
    defaultValue: "undefined",
    description: "Controlled list of files displayed by the manager.",
  },
  {
    name: "defaultFiles",
    type: "FileManagerFile[]",
    defaultValue: "[]",
    description: "Initial files for uncontrolled usage.",
  },
  {
    name: "folders",
    type: "FileManagerFolder[]",
    defaultValue: "undefined",
    description: "Controlled folder collection.",
  },
  {
    name: "defaultFolders",
    type: "FileManagerFolder[]",
    defaultValue: "[]",
    description: "Initial folders for uncontrolled usage.",
  },
  {
    name: "onFilesChange",
    type: "(files: FileManagerFile[]) => void",
    defaultValue: "undefined",
    description: "Called when the file collection changes.",
  },
  {
    name: "onFoldersChange",
    type: "(folders: FileManagerFolder[]) => void",
    defaultValue: "undefined",
    description: "Called when the folder collection changes.",
  },
  {
    name: "onUpload",
    type: "(file: File, context: FileManagerUploadContext) => Promise<FileManagerFile | void>",
    defaultValue: "undefined",
    description: "Optional asynchronous upload handler. Receives progress reporting and an AbortSignal.",
  },
  {
    name: "onDownload",
    type: "(file: FileManagerFile) => void",
    defaultValue: "undefined",
    description: "Custom download handler. When omitted, the component uses the file URL if available.",
  },
  {
    name: "onOpen",
    type: "(file: FileManagerFile) => void",
    defaultValue: "undefined",
    description: "Custom file-open handler. When omitted, the built-in preview dialog is used.",
  },
  {
    name: "onDelete",
    type: "(files: FileManagerFile[]) => void",
    defaultValue: "undefined",
    description: "Called before selected or individual files are removed.",
  },
  {
    name: "onError",
    type: "(message: string) => void",
    defaultValue: "undefined",
    description: "Called when folder operations or upload handling report an error.",
  },
  {
    name: "accept",
    type: "string",
    defaultValue: "undefined",
    description: "Accepted file types passed to the native file input.",
  },
  {
    name: "multiple",
    type: "boolean",
    defaultValue: "true",
    description: "Allows selecting multiple files for upload.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the main upload action and several file actions.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class applied to the root element.",
  },
  {
    name: "title",
    type: "string",
    defaultValue: '"File Manager"',
    description: "Heading displayed in the manager header.",
  },
];

const fileTypeProps: DocsProp[] = [
  {
    name: "id",
    type: "string",
    defaultValue: "required",
    description: "Unique file identifier.",
  },
  {
    name: "name",
    type: "string",
    defaultValue: "required",
    description: "File name displayed in the manager.",
  },
  {
    name: "type",
    type: "FileManagerFileType",
    defaultValue: "required",
    description: "File category: image, video, audio, document, spreadsheet, archive, or other.",
  },
  {
    name: "size",
    type: "number",
    defaultValue: "required",
    description: "File size in bytes.",
  },
  {
    name: "updatedAt",
    type: "string | Date",
    defaultValue: "undefined",
    description: "Optional last updated date.",
  },
  {
    name: "url",
    type: "string",
    defaultValue: "undefined",
    description: "Optional file URL used for previews and default downloads.",
  },
  {
    name: "thumbnailUrl",
    type: "string",
    defaultValue: "undefined",
    description: "Optional thumbnail URL used in file cards.",
  },
  {
    name: "folderId",
    type: "string | null",
    defaultValue: "undefined",
    description: "Folder identifier. Null or omitted places the file at the root.",
  },
  {
    name: "mimeType",
    type: "string",
    defaultValue: "undefined",
    description: "Optional MIME type metadata.",
  },
];

const folderProps: DocsProp[] = [
  {
    name: "id",
    type: "string",
    defaultValue: "required",
    description: "Unique folder identifier.",
  },
  {
    name: "name",
    type: "string",
    defaultValue: "required",
    description: "Folder name displayed in navigation.",
  },
  {
    name: "parentId",
    type: "string | null",
    defaultValue: "undefined",
    description: "Parent folder identifier. Null or omitted places the folder at the root.",
  },
];

export default function FileManagerDocumentation() {
  const [files, setFiles] = useState<FileManagerFile[]>(initialFiles);
  const [folders, setFolders] =
    useState<FileManagerFolder[]>(initialFolders);
  const [lastAction, setLastAction] = useState(
    "Try opening, renaming, selecting, or uploading a file."
  );
  const [lastError, setLastError] = useState("");

  const handleFilesChange = (nextFiles: FileManagerFile[]) => {
    setFiles(nextFiles);
    setLastAction(`File collection updated: ${nextFiles.length} files.`);
  };

  const handleFoldersChange = (nextFolders: FileManagerFolder[]) => {
    setFolders(nextFolders);
    setLastAction(
      `Folder collection updated: ${nextFolders.length} folders.`
    );
  };

  const handleError = (message: string) => {
    setLastError(message);
    setLastAction("An operation reported an error.");
  };

  return (
    <div className="documentation-page">
      <DocsPageHeader
        category="Data Management"
        title="File Manager"
        description="A file management interface with folders, search, filters, sorting, file previews, selection, file actions, and asynchronous upload progress."
        metadata={["File organization", "Folder navigation", "Upload management"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="FileManager organizes file metadata into folders and provides tools to browse and manage files."
      >
        <DocsPreview
          title="Interactive file manager"
          description="Explore the folders, switch views, search, sort, select files, and try the available actions."
        >
          <div className="infinity-doc-file-manager-preview">
            <FileManager
              files={files}
              folders={folders}
              onFilesChange={handleFilesChange}
              onFoldersChange={handleFoldersChange}
              onError={handleError}
              title="Workspace Files"
            />
          </div>
          <p className="infinity-doc-file-manager-feedback">
            {lastAction}
          </p>
          {lastError && (
            <p className="infinity-doc-file-manager-error">
              Latest error: {lastError}
            </p>
          )}
        </DocsPreview>

        <DocsCodeBlock title="Basic usage" code={basicExample} />
      </DocsSection>

      <DocsSection
        number="02"
        title="Grid and list views"
        description="Switch between a visual grid layout and a more compact list layout."
      >
        <DocsPreview
          title="View modes"
          description="Use the view toggle in the file manager toolbar to switch layouts."
        >
          <div className="infinity-doc-file-manager-preview">
            <FileManager
              defaultFiles={initialFiles}
              defaultFolders={initialFolders}
              title="Project Files"
            />
          </div>
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="03"
        title="Folders and navigation"
        description="Create folders, navigate into nested folders, and use breadcrumbs to return to parent locations."
      >
        <DocsPreview
          title="Folder structure"
          description="Try opening Images, then Brand Assets. Use the breadcrumbs to navigate back."
        >
          <div className="infinity-doc-file-manager-preview">
            <FileManager
              defaultFiles={initialFiles}
              defaultFolders={initialFolders}
              title="Folder Explorer"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Folder data"
          code={`const folders = [
  {
    id: "images",
    name: "Images",
    parentId: null,
  },
  {
    id: "brand-assets",
    name: "Brand Assets",
    parentId: "images",
  },
];

const files = [
  {
    id: "logo",
    name: "logo.png",
    type: "image",
    size: 120000,
    folderId: "brand-assets",
  },
];`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Search, filtering, and sorting"
        description="Search files and folders by name, filter files by category, and sort by name, date, size, or type."
      >
        <DocsPreview
          title="File discovery"
          description="Try searching for a filename, selecting a file type, or changing the sort order."
        >
          <div className="infinity-doc-file-manager-preview">
            <FileManager
              defaultFiles={initialFiles}
              defaultFolders={initialFolders}
              title="Searchable Files"
            />
          </div>
        </DocsPreview>

        <div className="infinity-doc-file-manager-feature-grid">
          <div className="infinity-doc-file-manager-feature">
            <strong>Search</strong>
            <p>Matches file and folder names within the current folder.</p>
          </div>
          <div className="infinity-doc-file-manager-feature">
            <strong>File type filter</strong>
            <p>Filter by image, video, audio, document, spreadsheet, archive, or other.</p>
          </div>
          <div className="infinity-doc-file-manager-feature">
            <strong>Sorting</strong>
            <p>Sort by name, date modified, size, or file type.</p>
          </div>
          <div className="infinity-doc-file-manager-feature">
            <strong>Sort direction</strong>
            <p>Toggle between ascending and descending order.</p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="05"
        title="Controlled file and folder state"
        description="Manage file and folder collections in the parent component using the controlled props and change callbacks."
      >
        <DocsPreview
          title="Controlled collections"
          description="The file manager updates parent state when files or folders change."
        >
          <div className="infinity-doc-file-manager-preview">
            <FileManager
              files={files}
              folders={folders}
              onFilesChange={handleFilesChange}
              onFoldersChange={handleFoldersChange}
              title="Controlled Workspace"
            />
          </div>
          <div className="infinity-doc-file-manager-state">
            <div>
              <strong>Files in React state</strong>
              <span>{files.length}</span>
            </div>
            <div>
              <strong>Folders in React state</strong>
              <span>{folders.length}</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled usage"
          code={controlledExample}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Uploading files"
        description="The upload handler is asynchronous and receives an AbortSignal for cancellation and a progress callback for reporting upload progress."
      >
        <DocsPreview
          title="Local upload mode"
          description="This example uses the built-in local metadata mode. Select files to see upload activity and newly added file entries."
        >
          <div className="infinity-doc-file-manager-preview">
            <FileManager
              defaultFiles={initialFiles}
              defaultFolders={initialFolders}
              title="Local Upload Example"
              accept=".pdf,.png,.jpg,.jpeg,.docx,.xlsx"
              multiple
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Connect a server upload handler"
          code={uploadExample}
        />

        <div className="infinity-doc-file-manager-info">
          <strong>Upload behavior</strong>
          <ul>
            <li>Each selected file gets an independent upload task.</li>
            <li>Progress is reported through the supplied callback.</li>
            <li>Active uploads can be cancelled.</li>
            <li>Failed or cancelled uploads can be retried.</li>
            <li>Completed upload history can be cleared.</li>
          </ul>
          <p>
            Without an onUpload callback, the component adds file metadata
            locally. It does not transfer file contents to a server.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="File actions and callbacks"
        description="Customize how files are opened, downloaded, and deleted by supplying callback handlers."
      >
        <DocsPreview
          title="File action callbacks"
          description="Open a file or download it to see the callback activity below."
        >
          <div className="infinity-doc-file-manager-preview">
            <FileManager
              defaultFiles={initialFiles}
              defaultFolders={initialFolders}
              title="File Actions"
              onOpen={(file) =>
                setLastAction(`Open callback: ${file.name}`)
              }
              onDownload={(file) =>
                setLastAction(`Download callback: ${file.name}`)
              }
              onDelete={(deletedFiles) =>
                setLastAction(
                  `Delete callback: ${deletedFiles.map((file) => file.name).join(", ")}`
                )
              }
              onError={handleError}
            />
          </div>
          <p className="infinity-doc-file-manager-feedback">
            {lastAction}
          </p>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom action callbacks"
          code={callbacksExample}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="File previews"
        description="When onOpen is not provided, the manager opens its built-in preview dialog for supported media files with URLs."
      >
        <DocsPreview
          title="Preview behavior"
          description="The built-in preview supports images, videos, and audio when a URL is available. Other file types display a download-oriented fallback."
        >
          <div className="infinity-doc-file-manager-info">
            <strong>Preview requirements</strong>
            <ul>
              <li>
                Images use thumbnailUrl first, then url for image files.
              </li>
              <li>Video previews use the file url.</li>
              <li>Audio previews use the file url.</li>
              <li>
                Documents, spreadsheets, and archives display a preview
                unavailable message.
              </li>
            </ul>
          </div>
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="09"
        title="File data types"
        description="The file manager uses structured file and folder metadata."
      >
        <h4 className="infinity-doc-file-manager-subheading">
          FileManagerFile
        </h4>
        <DocsPropsTable props={fileTypeProps} />

        <h4 className="infinity-doc-file-manager-subheading">
          FileManagerFolder
        </h4>
        <DocsPropsTable props={folderProps} />

        <h4 className="infinity-doc-file-manager-subheading">
          File categories
        </h4>
        <div className="infinity-doc-file-manager-type-grid">
          {(
            [
              "image",
              "video",
              "audio",
              "document",
              "spreadsheet",
              "archive",
              "other",
            ] as FileManagerFileType[]
          ).map((type) => (
            <div key={type}>
              <code>{type}</code>
            </div>
          ))}
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Props"
        description="Complete API reference for the FileManager component."
      >
        <DocsPropsTable props={props} />
      </DocsSection>

      <DocsSection
        number="11"
        title="Implementation notes"
        description="Important details about file metadata, uploads, and application integration."
      >
        <ul className="infinity-doc-file-manager-notes">
          <li>
            <strong>Metadata management:</strong> The component manages
            file and folder metadata. Your application is responsible for
            storing this information persistently.
          </li>
          <li>
            <strong>Controlled and uncontrolled state:</strong> Use files
            and folders with their change callbacks for controlled
            integration, or defaultFiles and defaultFolders for internal
            state.
          </li>
          <li>
            <strong>Upload integration:</strong> onUpload is the integration
            point for your API, storage provider, or backend upload service.
          </li>
          <li>
            <strong>Cancellation:</strong> The upload callback receives an
            AbortSignal. Your upload implementation should pass it to the
            underlying request so cancellation can stop the actual transfer.
          </li>
          <li>
            <strong>Folder deletion:</strong> A folder cannot be deleted
            while it contains direct child folders or files.
          </li>
          <li>
            <strong>File deletion:</strong> The component calls onDelete
            and updates its file collection. Your application should also
            delete the corresponding stored file when appropriate.
          </li>
          <li>
            <strong>File URLs:</strong> Provide valid URLs for media
            previews and default downloads.
          </li>
          <li>
            <strong>Server validation:</strong> Validate file types,
            permissions, file sizes, and access rights on the server.
          </li>
          <li>
            <strong>Disabled state:</strong> The disabled prop disables
            upload and several file actions, but does not disable every
            folder, search, selection, or navigation control.
          </li>
        </ul>
      </DocsSection>
    </div>
  );
}
