
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import "./RichTextEditor.css";

export interface RichTextEditorProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  readOnly?: boolean;
  minHeight?: number | string;
  maxHeight?: number | string;
  className?: string;
  id?: string;
  name?: string;
}

interface ToolbarButtonProps {
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

function ToolbarButton({
  label,
  active = false,
  disabled = false,
  onClick,
  children,
}: ToolbarButtonProps) {
  return (
    <button
      type="button"
      className={`infinity-rich-text-editor__toolbar-button${
        active ? " is-active" : ""
      }`}
      aria-label={label}
      title={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function RichTextEditor({
  value,
  defaultValue = "",
  onChange,
  placeholder = "Start writing...",
  label,
  helperText,
  errorMessage,
  disabled = false,
  readOnly = false,
  minHeight = 180,
  maxHeight,
  className = "",
  id,
  name,
}: RichTextEditorProps) {
  const initialContent = useRef(value ?? defaultValue);
  const onChangeRef = useRef(onChange);

  const [isEmpty, setIsEmpty] = useState(
    !initialContent.current.replace(/<[^>]*>/g, "").trim()
  );
  const [, setEditorRevision] = useState(0);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const editor = useEditor(
    {
      immediatelyRender: false,
      extensions: [
        StarterKit,
        Underline,
        Link.configure({
          openOnClick: false,
          autolink: true,
          defaultProtocol: "https",
          HTMLAttributes: {
            rel: "noopener noreferrer",
            target: "_blank",
          },
        }),
        TextAlign.configure({
          types: ["heading", "paragraph"],
        }),
      ],
      content: initialContent.current || "<p></p>",
      editable: !disabled && !readOnly,
      onUpdate: ({ editor: currentEditor }) => {
        setIsEmpty(currentEditor.isEmpty);
        onChangeRef.current?.(currentEditor.getHTML());
      },
      onTransaction: () => {
        setEditorRevision((revision) => revision + 1);
      },
    },
    []
  );

  useEffect(() => {
    if (!editor) return;

    editor.setEditable(!disabled && !readOnly);
  }, [editor, disabled, readOnly]);

  useEffect(() => {
    if (!editor || value === undefined) return;

    const currentValue = editor.getHTML();

    if (value !== currentValue) {
      editor.commands.setContent(value || "<p></p>", {
        emitUpdate: false,
      });

      setIsEmpty(editor.isEmpty);
    }
  }, [editor, value]);

  const isUnavailable = disabled || readOnly;

  const addLink = () => {
    if (!editor || isUnavailable) return;

    const previousUrl = editor.getAttributes("link").href as
      | string
      | undefined;

    const url = window.prompt("Enter URL", previousUrl ?? "https://");

    if (url === null) return;

    const trimmedUrl = url.trim();

    if (!trimmedUrl) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: trimmedUrl })
      .run();
  };

  const removeLink = () => {
    editor?.chain().focus().extendMarkRange("link").unsetLink().run();
  };

  const editorStyle: CSSProperties = {
    minHeight:
      typeof minHeight === "number" ? `${minHeight}px` : minHeight,
    ...(maxHeight
      ? {
          maxHeight:
            typeof maxHeight === "number"
              ? `${maxHeight}px`
              : maxHeight,
        }
      : {}),
  };

  const describedBy = [
    helperText ? `${id ?? "rich-text-editor"}-helper` : undefined,
    errorMessage ? `${id ?? "rich-text-editor"}-error` : undefined,
  ]
    .filter(Boolean)
    .join(" ") || undefined;

  const renderButton = (
    labelText: string,
    active: boolean,
    action: () => void,
    symbol: React.ReactNode
  ) => (
    <ToolbarButton
      label={labelText}
      active={active}
      disabled={isUnavailable}
      onClick={action}
    >
      {symbol}
    </ToolbarButton>
  );

  return (
    <div
      className={[
        "infinity-rich-text-editor",
        disabled ? "is-disabled" : "",
        readOnly ? "is-read-only" : "",
        errorMessage ? "has-error" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {label && (
        <label
          className="infinity-rich-text-editor__label"
          htmlFor={id}
        >
          {label}
        </label>
      )}

      <div className="infinity-rich-text-editor__frame">
        {editor && !readOnly && (
          <div
            className="infinity-rich-text-editor__toolbar"
            role="toolbar"
            aria-label="Text formatting"
          >
            <div className="infinity-rich-text-editor__toolbar-group">
              {renderButton(
                "Bold",
                editor.isActive("bold"),
                () => editor.chain().focus().toggleBold().run(),
                <strong>B</strong>
              )}
              {renderButton(
                "Italic",
                editor.isActive("italic"),
                () => editor.chain().focus().toggleItalic().run(),
                <em>I</em>
              )}
              {renderButton(
                "Underline",
                editor.isActive("underline"),
                () => editor.chain().focus().toggleUnderline().run(),
                <span className="infinity-rich-text-editor__underline">
                  U
                </span>
              )}
              {renderButton(
                "Strikethrough",
                editor.isActive("strike"),
                () => editor.chain().focus().toggleStrike().run(),
                <span className="infinity-rich-text-editor__strike">
                  S
                </span>
              )}
            </div>

            <span className="infinity-rich-text-editor__separator" />

            <div className="infinity-rich-text-editor__toolbar-group">
              {renderButton(
                "Paragraph",
                editor.isActive("paragraph"),
                () => editor.chain().focus().setParagraph().run(),
                "P"
              )}
              {renderButton(
                "Heading 1",
                editor.isActive("heading", { level: 1 }),
                () =>
                  editor.chain().focus().toggleHeading({ level: 1 }).run(),
                "H1"
              )}
              {renderButton(
                "Heading 2",
                editor.isActive("heading", { level: 2 }),
                () =>
                  editor.chain().focus().toggleHeading({ level: 2 }).run(),
                "H2"
              )}
              {renderButton(
                "Heading 3",
                editor.isActive("heading", { level: 3 }),
                () =>
                  editor.chain().focus().toggleHeading({ level: 3 }).run(),
                "H3"
              )}
            </div>

            <span className="infinity-rich-text-editor__separator" />

            <div className="infinity-rich-text-editor__toolbar-group">
              {renderButton(
                "Bullet list",
                editor.isActive("bulletList"),
                () => editor.chain().focus().toggleBulletList().run(),
                "•"
              )}
              {renderButton(
                "Numbered list",
                editor.isActive("orderedList"),
                () => editor.chain().focus().toggleOrderedList().run(),
                "1."
              )}
              {renderButton(
                "Blockquote",
                editor.isActive("blockquote"),
                () => editor.chain().focus().toggleBlockquote().run(),
                "❝"
              )}
            </div>

            <span className="infinity-rich-text-editor__separator" />

            <div className="infinity-rich-text-editor__toolbar-group">
              {renderButton(
                "Align left",
                editor.isActive({ textAlign: "left" }),
                () => editor.chain().focus().setTextAlign("left").run(),
                "≡"
              )}
              {renderButton(
                "Align center",
                editor.isActive({ textAlign: "center" }),
                () => editor.chain().focus().setTextAlign("center").run(),
                "☷"
              )}
              {renderButton(
                "Align right",
                editor.isActive({ textAlign: "right" }),
                () => editor.chain().focus().setTextAlign("right").run(),
                "≡"
              )}
              {renderButton(
                "Justify",
                editor.isActive({ textAlign: "justify" }),
                () => editor.chain().focus().setTextAlign("justify").run(),
                "☰"
              )}
            </div>

            <span className="infinity-rich-text-editor__separator" />

            <div className="infinity-rich-text-editor__toolbar-group">
              <ToolbarButton
                label="Add or edit link"
                active={editor.isActive("link")}
                disabled={isUnavailable}
                onClick={addLink}
              >
                <span className="infinity-rich-text-editor__link-symbol">
                  ↗
                </span>
              </ToolbarButton>

              <ToolbarButton
                label="Remove link"
                disabled={isUnavailable || !editor.isActive("link")}
                onClick={removeLink}
              >
                <span className="infinity-rich-text-editor__unlink-symbol">
                  ↗
                </span>
              </ToolbarButton>
            </div>

            <span className="infinity-rich-text-editor__separator" />

            <div className="infinity-rich-text-editor__toolbar-group">
              <ToolbarButton
                label="Undo"
                disabled={isUnavailable || !editor.can().undo()}
                onClick={() => editor.chain().focus().undo().run()}
              >
                ↶
              </ToolbarButton>
              <ToolbarButton
                label="Redo"
                disabled={isUnavailable || !editor.can().redo()}
                onClick={() => editor.chain().focus().redo().run()}
              >
                ↷
              </ToolbarButton>
            </div>
          </div>
        )}

        <div
          className="infinity-rich-text-editor__content-wrapper"
          style={editorStyle}
        >
          {editor && isEmpty && placeholder && !disabled && (
            <div
              className="infinity-rich-text-editor__placeholder"
              aria-hidden="true"
            >
              {placeholder}
            </div>
          )}

          <EditorContent
            editor={editor}
            id={id}
            aria-label={label ?? "Rich text editor"}
            aria-describedby={describedBy}
            aria-disabled={disabled}
            aria-readonly={readOnly}
            data-name={name}
          />
        </div>
      </div>

      {helperText && (
        <div
          className="infinity-rich-text-editor__helper"
          id={`${id ?? "rich-text-editor"}-helper`}
        >
          {helperText}
        </div>
      )}

      {errorMessage && (
        <div
          className="infinity-rich-text-editor__error"
          id={`${id ?? "rich-text-editor"}-error`}
          role="alert"
        >
          {errorMessage}
        </div>
      )}
    </div>
  );
}

export default RichTextEditor;
