
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type HTMLAttributes,
} from "react";

import "./FileUpload.css";

export type FileUploadSize = "sm" | "md" | "lg";

export interface FileUploadProps
  extends Omit<
    HTMLAttributes<HTMLDivElement>,
    "onChange" | "defaultValue" | "onError"
  > {
  value?: File[];
  defaultValue?: File[];
  onChange?: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  required?: boolean;
  maxFiles?: number;
  maxSize?: number;
  size?: FileUploadSize;
  label?: string;
  description?: string;
  helperText?: string;
  error?: string;
  showFileList?: boolean;
  showImagePreview?: boolean;
  dropzoneText?: string;
  browseText?: string;
  emptyText?: string;
  onError?: (message: string) => void;
}

export function FileUpload({
  value,
  defaultValue = [],
  onChange,
  accept,
  multiple = true,
  disabled = false,
  required = false,
  maxFiles,
  maxSize,
  size = "md",
  label,
  description,
  helperText,
  error,
  showFileList = true,
  showImagePreview = true,
  dropzoneText = "Drag and drop files here",
  browseText = "browse files",
  emptyText = "No files selected",
  onError,
  className,
  id,
  ...props
}: FileUploadProps) {
  const generatedId = useId();
  const inputId = id ?? `infinity-file-upload-${generatedId}`;
  const inputRef = useRef<HTMLInputElement>(null);
  const dragCounterRef = useRef(0);

  const [internalFiles, setInternalFiles] = useState<File[]>(defaultValue);
  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState("");

  const files = value !== undefined ? value : internalFiles;
  const currentError = error || validationError;

  const [previewUrls, setPreviewUrls] = useState<Map<File, string>>(
    () => new Map(),
  );

  useEffect(() => {
    const urls = new Map<File, string>();

    if (showImagePreview) {
      files.forEach((file) => {
        if (file.type.startsWith("image/")) {
          urls.set(file, URL.createObjectURL(file));
        }
      });
    }

    setPreviewUrls(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files, showImagePreview]);

  const updateFiles = (nextFiles: File[]) => {
    if (value === undefined) {
      setInternalFiles(nextFiles);
    }

    onChange?.(nextFiles);
  };

  const reportError = (message: string) => {
    setValidationError(message);
    onError?.(message);
  };

  const matchesAccept = (file: File): boolean => {
    if (!accept || accept.trim() === "") {
      return true;
    }

    const acceptedTypes = accept
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);

    return acceptedTypes.some((type) => {
      if (type.startsWith(".")) {
        return file.name.toLowerCase().endsWith(type);
      }

      if (type.endsWith("/*")) {
        return file.type.startsWith(type.slice(0, -1));
      }

      return file.type.toLowerCase() === type;
    });
  };

  const processFiles = (incomingFiles: File[]) => {
    if (disabled || incomingFiles.length === 0) {
      return;
    }

    setValidationError("");

    const acceptedFiles: File[] = [];
    const rejectedMessages: string[] = [];

    incomingFiles.forEach((file) => {
      if (!matchesAccept(file)) {
        rejectedMessages.push(`${file.name}: unsupported file type.`);
        return;
      }

      if (maxSize !== undefined && file.size > maxSize) {
        rejectedMessages.push(`${file.name}: file exceeds the size limit.`);
        return;
      }

      acceptedFiles.push(file);
    });

    if (acceptedFiles.length === 0 && rejectedMessages.length > 0) {
      reportError(rejectedMessages[0]);
      return;
    }

    const additions = multiple
      ? acceptedFiles
      : acceptedFiles.slice(0, 1);

    const combinedFiles = multiple ? [...files, ...additions] : additions;

    const uniqueFiles = combinedFiles.filter(
      (file, index, array) =>
        array.findIndex(
          (candidate) =>
            candidate.name === file.name &&
            candidate.size === file.size &&
            candidate.lastModified === file.lastModified,
        ) === index,
    );

    if (maxFiles !== undefined && uniqueFiles.length > maxFiles) {
      reportError(`You can select a maximum of ${maxFiles} files.`);
      return;
    }

    if (additions.length > 0) {
      updateFiles(uniqueFiles);
    }

    if (rejectedMessages.length > 0) {
      reportError(rejectedMessages[0]);
    }
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    processFiles(Array.from(event.target.files ?? []));
    event.target.value = "";
  };

  const handleDragEnter = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();

    if (disabled) return;

    dragCounterRef.current += 1;
    setIsDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();

    if (disabled) return;

    dragCounterRef.current -= 1;

    if (dragCounterRef.current <= 0) {
      dragCounterRef.current = 0;
      setIsDragging(false);
    }
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();

    if (!disabled) {
      event.dataTransfer.dropEffect = "copy";
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();

    dragCounterRef.current = 0;
    setIsDragging(false);

    if (disabled) return;

    processFiles(Array.from(event.dataTransfer.files));
  };

  const removeFile = (indexToRemove: number) => {
    if (disabled) return;

    updateFiles(files.filter((_, index) => index !== indexToRemove));
    setValidationError("");
  };

  const clearFiles = () => {
    if (disabled) return;

    updateFiles([]);
    setValidationError("");
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const rootClasses = [
    "infinity-file-upload",
    `infinity-file-upload--${size}`,
    isDragging ? "infinity-file-upload--dragging" : "",
    disabled ? "infinity-file-upload--disabled" : "",
    currentError ? "infinity-file-upload--error" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClasses} {...props}>
      {label && (
        <label className="infinity-file-upload__label" htmlFor={inputId}>
          {label}
          {required && (
            <span className="infinity-file-upload__required">*</span>
          )}
        </label>
      )}

      {description && (
        <p className="infinity-file-upload__description">{description}</p>
      )}

      <input
        ref={inputRef}
        id={inputId}
        className="infinity-file-upload__input"
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        required={required}
        onChange={handleInputChange}
        aria-invalid={Boolean(currentError)}
        aria-describedby={
          currentError
            ? `${inputId}-error`
            : helperText
              ? `${inputId}-helper`
              : undefined
        }
      />

      <div
        className="infinity-file-upload__dropzone"
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        onClick={() => {
          if (!disabled) inputRef.current?.click();
        }}
        onKeyDown={(event) => {
          if (
            !disabled &&
            (event.key === "Enter" || event.key === " ")
          ) {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="infinity-file-upload__icon" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 16V4" />
            <path d="m7 9 5-5 5 5" />
            <path d="M4 16.5v2A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-2" />
          </svg>
        </div>

        <p className="infinity-file-upload__dropzone-text">
          {dropzoneText}
        </p>

        <p className="infinity-file-upload__browse">
          or <span>{browseText}</span>
        </p>

        {(accept || maxSize !== undefined) && (
          <p className="infinity-file-upload__constraints">
            {accept ? `Accepted: ${accept}` : ""}
            {accept && maxSize !== undefined ? " · " : ""}
            {maxSize !== undefined
              ? `Maximum size: ${formatFileSize(maxSize)}`
              : ""}
          </p>
        )}
      </div>

      {helperText && !currentError && (
        <p
          id={`${inputId}-helper`}
          className="infinity-file-upload__helper"
        >
          {helperText}
        </p>
      )}

      {currentError && (
        <p
          id={`${inputId}-error`}
          className="infinity-file-upload__error-message"
          role="alert"
        >
          {currentError}
        </p>
      )}

      {showFileList && (
        <div className="infinity-file-upload__files">
          <div className="infinity-file-upload__files-heading">
            <span>Selected files ({files.length})</span>

            {files.length > 0 && (
              <button
                type="button"
                className="infinity-file-upload__clear"
                disabled={disabled}
                onClick={clearFiles}
              >
                Remove all
              </button>
            )}
          </div>

          {files.length === 0 ? (
            <p className="infinity-file-upload__empty">{emptyText}</p>
          ) : (
            <ul className="infinity-file-upload__list">
              {files.map((file, index) => {
                const previewUrl = previewUrls.get(file);

                return (
                  <li
                    className="infinity-file-upload__file"
                    key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
                  >
                    {previewUrl ? (
                      <img
                        className="infinity-file-upload__preview"
                        src={previewUrl}
                        alt=""
                      />
                    ) : (
                      <span
                        className="infinity-file-upload__file-icon"
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <path d="M14 2v6h6" />
                          <path d="M8 13h8M8 17h8" />
                        </svg>
                      </span>
                    )}

                    <span className="infinity-file-upload__file-details">
                      <span className="infinity-file-upload__file-name">
                        {file.name}
                      </span>
                      <span className="infinity-file-upload__file-size">
                        {formatFileSize(file.size)}
                      </span>
                    </span>

                    <button
                      type="button"
                      className="infinity-file-upload__remove"
                      aria-label={`Remove ${file.name}`}
                      disabled={disabled}
                      onClick={() => removeFile(index)}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <path d="m18 6-12 12M6 6l12 12" />
                      </svg>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default FileUpload;
