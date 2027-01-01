
import { useState } from "react";
import { FileUpload, type FileUploadSize } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicExample = `import { FileUpload } from "@infinity/ui";

function Example() {
  return (
    <FileUpload
      label="Upload documents"
      description="Choose files from your device or drag them here."
      helperText="You can upload multiple files."
    />
  );
}`;

const restrictionsExample = `import { FileUpload } from "@infinity/ui";

function Example() {
  return (
    <FileUpload
      label="Upload images"
      accept="image/png,image/jpeg"
      multiple
      maxFiles={5}
      maxSize={5 * 1024 * 1024}
      helperText="PNG or JPEG files, maximum 5 MB each."
    />
  );
}`;

const singleFileExample = `import { FileUpload } from "@infinity/ui";

function Example() {
  return (
    <FileUpload
      label="Upload profile image"
      accept="image/*"
      multiple={false}
      showImagePreview
    />
  );
}`;

const controlledExample = `import { useState } from "react";
import { FileUpload } from "@infinity/ui";

function Example() {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <FileUpload
      label="Your files"
      value={files}
      onChange={setFiles}
      onError={(message) => console.error(message)}
    />
  );
}`;

const props: DocsProp[] = [
  {
    name: "value",
    type: "File[]",
    defaultValue: "undefined",
    description: "Controlled list of selected files.",
  },
  {
    name: "defaultValue",
    type: "File[]",
    defaultValue: "[]",
    description: "Initial files for uncontrolled usage.",
  },
  {
    name: "onChange",
    type: "(files: File[]) => void",
    defaultValue: "undefined",
    description: "Called when the selected files change.",
  },
  {
    name: "accept",
    type: "string",
    defaultValue: "undefined",
    description: "Accepted file extensions or MIME types, separated by commas.",
  },
  {
    name: "multiple",
    type: "boolean",
    defaultValue: "true",
    description: "Allows selecting multiple files. When false, only the first accepted incoming file is used.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables file selection, dropping, and removal.",
  },
  {
    name: "required",
    type: "boolean",
    defaultValue: "false",
    description: "Sets the native file input required attribute and displays a required indicator when a label is provided.",
  },
  {
    name: "maxFiles",
    type: "number",
    defaultValue: "undefined",
    description: "Maximum number of selected files allowed.",
  },
  {
    name: "maxSize",
    type: "number",
    defaultValue: "undefined",
    description: "Maximum individual file size in bytes.",
  },
  {
    name: "size",
    type: "FileUploadSize",
    defaultValue: '"md"',
    description: "Component size: sm, md, or lg.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "undefined",
    description: "Optional label displayed above the dropzone.",
  },
  {
    name: "description",
    type: "string",
    defaultValue: "undefined",
    description: "Optional descriptive text displayed below the label.",
  },
  {
    name: "helperText",
    type: "string",
    defaultValue: "undefined",
    description: "Helper text displayed below the dropzone when there is no active error.",
  },
  {
    name: "error",
    type: "string",
    defaultValue: "undefined",
    description: "External error message. Takes precedence over internal validation errors.",
  },
  {
    name: "showFileList",
    type: "boolean",
    defaultValue: "true",
    description: "Controls visibility of the selected files list.",
  },
  {
    name: "showImagePreview",
    type: "boolean",
    defaultValue: "true",
    description: "Displays image thumbnails for selected image files.",
  },
  {
    name: "dropzoneText",
    type: "string",
    defaultValue: '"Drag and drop files here"',
    description: "Main dropzone instruction.",
  },
  {
    name: "browseText",
    type: "string",
    defaultValue: '"browse files"',
    description: "Browse action text displayed in the dropzone.",
  },
  {
    name: "emptyText",
    type: "string",
    defaultValue: '"No files selected"',
    description: "Message displayed when the file list is empty.",
  },
  {
    name: "onError",
    type: "(message: string) => void",
    defaultValue: "undefined",
    description: "Called when file validation fails.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional CSS class applied to the root element.",
  },
  {
    name: "id",
    type: "string",
    defaultValue: "generated",
    description: "ID for the underlying file input. Generated automatically when omitted.",
  },
];

export default function FileUploadDocumentation() {
  const [controlledFiles, setControlledFiles] = useState<File[]>([]);
  const [selectedSize, setSelectedSize] = useState<FileUploadSize>("md");
  const [lastError, setLastError] = useState("");
  const [lastSelection, setLastSelection] = useState("");

  const handleFilesChange = (files: File[]) => {
    setControlledFiles(files);
    setLastSelection(
      files.length
        ? `${files.length} file${files.length === 1 ? "" : "s"} selected.`
        : "All files removed."
    );
  };

  const handleError = (message: string) => {
    setLastError(message);
  };

  return (
    <div className="documentation-page">
      <DocsPageHeader
        category="Data Entry"
        title="File Upload"
        description="A flexible file upload component supporting drag-and-drop, file browsing, validation, image previews, and controlled file selection."
        metadata={["File input", "Drag and drop", "File validation"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="FileUpload provides a dropzone for selecting files from the device or dragging files into the upload area."
      >
        <DocsPreview
          title="Basic file upload"
          description="Try selecting files or dragging them into the dropzone."
        >
          <div className="infinity-doc-file-upload-preview">
            <FileUpload
              label="Upload documents"
              description="Choose files from your device or drag them here."
              helperText="Multiple files are supported."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Basic usage" code={basicExample} />
      </DocsSection>

      <DocsSection
        number="02"
        title="File restrictions"
        description="Restrict accepted file types, maximum file size, and the total number of selected files."
      >
        <DocsPreview
          title="Image upload with restrictions"
          description="Only PNG and JPEG files are accepted. Each file can be up to 5 MB, with a maximum of five files."
        >
          <div className="infinity-doc-file-upload-preview">
            <FileUpload
              label="Upload images"
              description="Select images for your gallery."
              accept="image/png,image/jpeg"
              multiple
              maxFiles={5}
              maxSize={5 * 1024 * 1024}
              helperText="PNG or JPEG files. Maximum 5 MB per file."
              onError={handleError}
            />
            {lastError && (
              <p className="infinity-doc-file-upload-feedback">
                Latest validation error: {lastError}
              </p>
            )}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Configure file restrictions"
          code={restrictionsExample}
        />

        <div className="infinity-doc-file-upload-info">
          <strong>Supported accept formats</strong>
          <ul>
            <li>
              Extensions: <code>.pdf,.docx,.png</code>
            </li>
            <li>
              MIME types: <code>application/pdf,image/png</code>
            </li>
            <li>
              MIME wildcards: <code>image/*</code>
            </li>
          </ul>
          <p>
            The maxSize property is specified in bytes and applies to each
            individual file.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="03"
        title="Single file upload"
        description="Set multiple to false when only one file should be selected at a time."
      >
        <DocsPreview
          title="Profile image upload"
          description="This example accepts image files and displays an image preview."
        >
          <div className="infinity-doc-file-upload-preview">
            <FileUpload
              label="Profile image"
              description="Select one image for your profile."
              accept="image/*"
              multiple={false}
              showImagePreview
              maxSize={3 * 1024 * 1024}
              helperText="Maximum image size: 3 MB."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Single file configuration" code={singleFileExample} />
      </DocsSection>

      <DocsSection
        number="04"
        title="Controlled file selection"
        description="Use value and onChange to manage selected files through React state."
      >
        <DocsPreview
          title="Controlled upload"
          description="Select files, remove individual files, or remove all files. The selected files are managed by the parent component."
        >
          <div className="infinity-doc-file-upload-preview">
            <FileUpload
              label="Controlled files"
              value={controlledFiles}
              onChange={handleFilesChange}
              onError={handleError}
              helperText="The parent component controls this file list."
            />

            {lastSelection && (
              <p className="infinity-doc-file-upload-feedback">
                {lastSelection}
              </p>
            )}

            <div className="infinity-doc-file-upload-output">
              <strong>React state</strong>
              <p>Selected files: {controlledFiles.length}</p>
              {controlledFiles.map((file, index) => (
                <p key={`${file.name}-${file.lastModified}-${index}`}>
                  {file.name} — {file.size.toLocaleString()} bytes
                </p>
              ))}
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Controlled usage" code={controlledExample} />
      </DocsSection>

      <DocsSection
        number="05"
        title="File list and image previews"
        description="Configure whether the selected file list and image thumbnails are displayed."
      >
        <DocsPreview
          title="File list visibility"
          description="The first example hides the file list. The second displays the list without image thumbnails."
        >
          <div className="infinity-doc-file-upload-preview infinity-doc-file-upload-stack">
            <FileUpload
              label="Upload without file list"
              showFileList={false}
              helperText="Selected files are not displayed below the dropzone."
            />

            <FileUpload
              label="Upload without image previews"
              showImagePreview={false}
              helperText="Files are listed with file information but without image thumbnails."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Visibility options"
          code={`<FileUpload
  showFileList={false}
/>

<FileUpload
  showFileList
  showImagePreview={false}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Sizes"
        description="Choose between small, medium, and large file upload presentations."
      >
        <DocsPreview
          title="Available sizes"
          description="Select a size to preview the component."
        >
          <div className="infinity-doc-file-upload-size-control">
            {(["sm", "md", "lg"] as FileUploadSize[]).map((item) => (
              <button
                type="button"
                key={item}
                className={
                  selectedSize === item
                    ? "is-active"
                    : ""
                }
                onClick={() => setSelectedSize(item)}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="infinity-doc-file-upload-preview">
            <FileUpload
              label={`${selectedSize.toUpperCase()} file upload`}
              size={selectedSize}
              helperText={`Current size: ${selectedSize}`}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Size configuration"
          code={`<FileUpload size="sm" />
<FileUpload size="md" />
<FileUpload size="lg" />`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Disabled and required states"
        description="Use disabled to prevent interaction and required to apply the native file input required attribute."
      >
        <DocsPreview title="Upload states">
          <div className="infinity-doc-file-upload-preview infinity-doc-file-upload-stack">
            <FileUpload
              label="Required documents"
              required
              helperText="A file is required for this input."
            />

            <FileUpload
              label="Disabled upload"
              disabled
              helperText="File selection and removal are disabled."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled and required"
          code={`<FileUpload
  label="Required documents"
  required
/>

<FileUpload
  label="Disabled upload"
  disabled
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Custom messages and error states"
        description="Customize dropzone text, browse text, empty state text, and display an external error message."
      >
        <DocsPreview title="Custom upload messages">
          <div className="infinity-doc-file-upload-preview infinity-doc-file-upload-stack">
            <FileUpload
              label="Custom upload"
              dropzoneText="Drop your documents here"
              browseText="choose documents"
              emptyText="Your document list is empty"
              helperText="Select the documents you want to upload."
            />

            <FileUpload
              label="Upload with external error"
              error="The uploaded document could not be accepted."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom messages"
          code={`<FileUpload
  dropzoneText="Drop your documents here"
  browseText="choose documents"
  emptyText="Your document list is empty"
/>

<FileUpload
  error="The uploaded document could not be accepted."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Props"
        description="Complete API reference for the FileUpload component."
      >
        <DocsPropsTable props={props} />
      </DocsSection>

      <DocsSection
        number="10"
        title="Implementation notes"
        description="Important behavior when integrating file selection into your application."
      >
        <ul className="infinity-doc-file-upload-notes">
          <li>
            <strong>File selection:</strong> Files are selected through the
            native file input or by dropping files into the dropzone.
          </li>
          <li>
            <strong>Controlled mode:</strong> When value is provided, the
            parent controls the selected file list. Use onChange to update
            that state.
          </li>
          <li>
            <strong>Uncontrolled mode:</strong> When value is undefined, the
            component maintains its own file list, initialized from
            defaultValue.
          </li>
          <li>
            <strong>Duplicate files:</strong> Files with matching names,
            sizes, and last-modified timestamps are not added twice.
          </li>
          <li>
            <strong>Validation:</strong> Unsupported file types, files
            exceeding maxSize, and selections exceeding maxFiles are
            rejected.
          </li>
          <li>
            <strong>Partial acceptance:</strong> Valid files can still be
            added when other incoming files fail validation. onError
            receives the first rejection message.
          </li>
          <li>
            <strong>Image previews:</strong> Image previews use temporary
            object URLs, which are revoked when the preview changes or the
            component unmounts.
          </li>
          <li>
            <strong>Upload processing:</strong> This component handles file
            selection and previews. It does not upload files to a server.
          </li>
          <li>
            <strong>Security:</strong> Client-side file restrictions are
            useful for user experience but must be validated again on the
            server.
          </li>
        </ul>
      </DocsSection>
    </div>
  );
}
