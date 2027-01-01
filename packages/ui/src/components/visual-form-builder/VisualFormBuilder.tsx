
import { useState, type DragEvent } from "react";
import {
  FormBuilder,
  type FormBuilderField,
  type FormBuilderOption,
  type FormBuilderValues,
} from "../form-builder";
import "./VisualFormBuilder.css";

export type VisualFormBuilderFieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "tel"
  | "url"
  | "textarea"
  | "select"
  | "radio"
  | "checkbox"
  | "switch";

export interface VisualFormBuilderProps {
  initialFields?: FormBuilderField[];
  onChange?: (fields: FormBuilderField[]) => void;
  onSubmit?: (values: FormBuilderValues) => void | Promise<void>;
  onSchemaExport?: (schema: FormBuilderField[]) => void;
  className?: string;
}

const fieldTypes: {
  type: VisualFormBuilderFieldType;
  label: string;
}[] = [
  { type: "text", label: "Text Input" },
  { type: "email", label: "Email" },
  { type: "password", label: "Password" },
  { type: "number", label: "Number" },
  { type: "tel", label: "Telephone" },
  { type: "url", label: "URL" },
  { type: "textarea", label: "Textarea" },
  { type: "select", label: "Dropdown Select" },
  { type: "radio", label: "Radio Group" },
  { type: "checkbox", label: "Checkbox" },
  { type: "switch", label: "Switch" },
];

function createFieldName(type: VisualFormBuilderFieldType) {
  return `${type}_${Date.now().toString(36)}`;
}

function createDefaultField(
  type: VisualFormBuilderFieldType
): FormBuilderField {
  const name = createFieldName(type);

  const base = {
    name,
    label: fieldTypes.find((item) => item.type === type)?.label ?? "New Field",
    placeholder: "",
    required: false,
    description: "",
  };

  if (type === "textarea") {
    return { ...base, type, rows: 4 };
  }

  if (type === "select" || type === "radio") {
    return {
      ...base,
      type,
      options: [
        { label: "Option 1", value: "option_1" },
        { label: "Option 2", value: "option_2" },
      ],
    };
  }

  if (type === "checkbox" || type === "switch") {
    return { ...base, type, defaultValue: false };
  }

  return { ...base, type };
}

function getFieldTypeLabel(type: VisualFormBuilderFieldType) {
  return fieldTypes.find((item) => item.type === type)?.label ?? type;
}

function createUniqueName(label: string) {
  const normalized = label
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

  return normalized || "field";
}

export function VisualFormBuilder({
  initialFields = [],
  onChange,
  onSubmit,
  onSchemaExport,
  className = "",
}: VisualFormBuilderProps) {
  const [fields, setFields] = useState<FormBuilderField[]>(initialFields);
  const [selectedName, setSelectedName] = useState<string | null>(
    initialFields[0]?.name ?? null
  );
  const [activeTab, setActiveTab] = useState<"design" | "preview" | "schema">(
    "design"
  );
  const [draggedName, setDraggedName] = useState<string | null>(null);

  const selectedField =
    fields.find((field) => field.name === selectedName) ?? null;

  const updateFields = (nextFields: FormBuilderField[]) => {
    setFields(nextFields);
    onChange?.(nextFields);
  };

  const addField = (type: VisualFormBuilderFieldType) => {
    const newField = createDefaultField(type);

    let uniqueName = newField.name;
    let counter = 1;

    while (fields.some((field) => field.name === uniqueName)) {
      uniqueName = `${newField.name}_${counter++}`;
    }

    const field = { ...newField, name: uniqueName } as FormBuilderField;

    updateFields([...fields, field]);
    setSelectedName(field.name);
    setActiveTab("design");
  };

  const updateSelectedField = (updates: Record<string, unknown>) => {
    if (!selectedField) return;

    const nextFields = fields.map((field) =>
      field.name === selectedName
        ? ({ ...field, ...updates } as FormBuilderField)
        : field
    );

    updateFields(nextFields);
  };

  const removeField = (name: string) => {
    const nextFields = fields.filter((field) => field.name !== name);

    updateFields(nextFields);

    if (selectedName === name) {
      setSelectedName(nextFields[0]?.name ?? null);
    }
  };

  const duplicateField = (field: FormBuilderField) => {
    const newName = `${field.name}_copy_${fields.length + 1}`;

    const copy = {
      ...field,
      name: newName,
      label: `${field.label} Copy`,
      ...(field.type === "select" || field.type === "radio"
        ? { options: field.options.map((option) => ({ ...option })) }
        : {}),
    } as FormBuilderField;

    const index = fields.findIndex((item) => item.name === field.name);
    const nextFields = [...fields];

    nextFields.splice(index + 1, 0, copy);

    updateFields(nextFields);
    setSelectedName(newName);
    setActiveTab("design");
  };

  const moveField = (name: string, direction: -1 | 1) => {
    const index = fields.findIndex((field) => field.name === name);
    const nextIndex = index + direction;

    if (index < 0 || nextIndex < 0 || nextIndex >= fields.length) return;

    const nextFields = [...fields];
    const [movedField] = nextFields.splice(index, 1);
    nextFields.splice(nextIndex, 0, movedField);

    updateFields(nextFields);
  };

  const handleDragStart = (
    event: DragEvent<HTMLDivElement>,
    name: string
  ) => {
    setDraggedName(name);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", name);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (
    event: DragEvent<HTMLDivElement>,
    targetName: string
  ) => {
    event.preventDefault();

    const sourceName =
      draggedName || event.dataTransfer.getData("text/plain");

    if (!sourceName || sourceName === targetName) return;

    const sourceIndex = fields.findIndex(
      (field) => field.name === sourceName
    );
    const targetIndex = fields.findIndex(
      (field) => field.name === targetName
    );

    if (sourceIndex < 0 || targetIndex < 0) return;

    const nextFields = [...fields];
    const [movedField] = nextFields.splice(sourceIndex, 1);
    nextFields.splice(targetIndex, 0, movedField);

    updateFields(nextFields);
    setDraggedName(null);
  };

  const handleExport = () => {
    onSchemaExport?.(fields);
    setActiveTab("schema");
  };

  const updateOptions = (text: string) => {
    if (!selectedField) return;

    const options: FormBuilderOption[] = text
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const separator = line.indexOf("|");
        const label =
          separator >= 0 ? line.slice(0, separator).trim() : line;
        const value =
          separator >= 0
            ? line.slice(separator + 1).trim()
            : createUniqueName(line);

        return { label, value };
      });

    updateSelectedField({ options });
  };

  const getOptionsText = (options: FormBuilderOption[]) =>
    options.map((option) => `${option.label}|${option.value}`).join("\n");

  const renderFieldSettings = () => {
    if (!selectedField) {
      return (
        <div className="infinity-visual-form-builder__empty-settings">
          Select a field to configure its properties.
        </div>
      );
    }

    const isChoice =
      selectedField.type === "select" || selectedField.type === "radio";

    return (
      <div className="infinity-visual-form-builder__settings">
        <div className="infinity-visual-form-builder__settings-heading">
          <span>Field Settings</span>
          <span className="infinity-visual-form-builder__type-tag">
            {getFieldTypeLabel(selectedField.type)}
          </span>
        </div>

        <label className="infinity-visual-form-builder__setting">
          <span>Field Label</span>
          <input
            value={selectedField.label}
            onChange={(event) =>
              updateSelectedField({ label: event.target.value })
            }
          />
        </label>

        <label className="infinity-visual-form-builder__setting">
          <span>Field Name</span>
          <input
            value={selectedField.name}
            onChange={(event) => {
              const newName = createUniqueName(event.target.value);

              if (
                newName &&
                !fields.some(
                  (field) =>
                    field.name === newName &&
                    field.name !== selectedField.name
                )
              ) {
                const nextFields = fields.map((field) =>
                  field.name === selectedField.name
                    ? ({ ...field, name: newName } as FormBuilderField)
                    : field
                );

                setFields(nextFields);
                setSelectedName(newName);
                onChange?.(nextFields);
              }
            }}
          />
        </label>

        {"placeholder" in selectedField && (
          <label className="infinity-visual-form-builder__setting">
            <span>Placeholder</span>
            <input
              value={selectedField.placeholder ?? ""}
              onChange={(event) =>
                updateSelectedField({ placeholder: event.target.value })
              }
            />
          </label>
        )}

        <label className="infinity-visual-form-builder__setting">
          <span>Description / Help Text</span>
          <textarea
            rows={2}
            value={selectedField.description ?? ""}
            onChange={(event) =>
              updateSelectedField({ description: event.target.value })
            }
          />
        </label>

        {isChoice && (
          <label className="infinity-visual-form-builder__setting">
            <span>Options (one per line: Label|value)</span>
            <textarea
              rows={5}
              value={getOptionsText(selectedField.options)}
              onChange={(event) => updateOptions(event.target.value)}
              placeholder={"Option 1|option_1\nOption 2|option_2"}
            />
          </label>
        )}

        {"minLength" in selectedField && (
          <label className="infinity-visual-form-builder__setting">
            <span>Minimum Length</span>
            <input
              type="number"
              min={0}
              value={selectedField.minLength ?? ""}
              onChange={(event) =>
                updateSelectedField({
                  minLength:
                    event.target.value === ""
                      ? undefined
                      : Number(event.target.value),
                })
              }
            />
          </label>
        )}

        {"maxLength" in selectedField && (
          <label className="infinity-visual-form-builder__setting">
            <span>Maximum Length</span>
            <input
              type="number"
              min={0}
              value={selectedField.maxLength ?? ""}
              onChange={(event) =>
                updateSelectedField({
                  maxLength:
                    event.target.value === ""
                      ? undefined
                      : Number(event.target.value),
                })
              }
            />
          </label>
        )}

        {selectedField.type === "number" && (
          <>
            <label className="infinity-visual-form-builder__setting">
              <span>Minimum Value</span>
              <input
                type="number"
                value={selectedField.min ?? ""}
                onChange={(event) =>
                  updateSelectedField({
                    min:
                      event.target.value === ""
                        ? undefined
                        : Number(event.target.value),
                  })
                }
              />
            </label>

            <label className="infinity-visual-form-builder__setting">
              <span>Maximum Value</span>
              <input
                type="number"
                value={selectedField.max ?? ""}
                onChange={(event) =>
                  updateSelectedField({
                    max:
                      event.target.value === ""
                        ? undefined
                        : Number(event.target.value),
                  })
                }
              />
            </label>
          </>
        )}

        <label className="infinity-visual-form-builder__toggle">
          <input
            type="checkbox"
            checked={Boolean(selectedField.required)}
            onChange={(event) =>
              updateSelectedField({ required: event.target.checked })
            }
          />
          <span>Required field</span>
        </label>

        <label className="infinity-visual-form-builder__toggle">
          <input
            type="checkbox"
            checked={Boolean(selectedField.disabled)}
            onChange={(event) =>
              updateSelectedField({ disabled: event.target.checked })
            }
          />
          <span>Disabled field</span>
        </label>

        {selectedField.required && (
          <label className="infinity-visual-form-builder__setting">
            <span>Required Message</span>
            <input
              value={selectedField.requiredMessage ?? ""}
              onChange={(event) =>
                updateSelectedField({
                  requiredMessage: event.target.value,
                })
              }
              placeholder={`${selectedField.label} is required.`}
            />
          </label>
        )}

        <div className="infinity-visual-form-builder__settings-actions">
          <button
            type="button"
            className="infinity-visual-form-builder__danger-button"
            onClick={() => removeField(selectedField.name)}
          >
            Delete Field
          </button>

          <button
            type="button"
            className="infinity-visual-form-builder__secondary-button"
            onClick={() => duplicateField(selectedField)}
          >
            Duplicate
          </button>
        </div>
      </div>
    );
  };

  return (
    <div
      className={`infinity-visual-form-builder ${className}`.trim()}
    >
      <div className="infinity-visual-form-builder__header">
        <div>
          <h3>Form Builder</h3>
          <p>Design, configure and preview your form.</p>
        </div>

        <button
          type="button"
          className="infinity-visual-form-builder__export-button"
          onClick={handleExport}
        >
          Export Schema
        </button>
      </div>

      <div
        className="infinity-visual-form-builder__tabs"
        role="tablist"
        aria-label="Form builder views"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "design"}
          className={activeTab === "design" ? "is-active" : ""}
          onClick={() => setActiveTab("design")}
        >
          Design
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "preview"}
          className={activeTab === "preview" ? "is-active" : ""}
          onClick={() => setActiveTab("preview")}
        >
          Preview
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "schema"}
          className={activeTab === "schema" ? "is-active" : ""}
          onClick={() => setActiveTab("schema")}
        >
          Schema
        </button>
      </div>

      {activeTab === "design" && (
        <div className="infinity-visual-form-builder__workspace">
          <aside className="infinity-visual-form-builder__sidebar">
            <div className="infinity-visual-form-builder__panel-heading">
              Add Fields
            </div>

            <div className="infinity-visual-form-builder__field-types">
              {fieldTypes.map((item) => (
                <button
                  type="button"
                  key={item.type}
                  onClick={() => addField(item.type)}
                >
                  <span className="infinity-visual-form-builder__add-icon">
                    +
                  </span>
                  {item.label}
                </button>
              ))}
            </div>
          </aside>

          <main className="infinity-visual-form-builder__canvas">
            <div className="infinity-visual-form-builder__canvas-heading">
              <div>
                <strong>Form Layout</strong>
                <span>{fields.length} fields</span>
              </div>
              <span>Drag fields to rearrange</span>
            </div>

            {fields.length === 0 ? (
              <div className="infinity-visual-form-builder__empty-canvas">
                <span className="infinity-visual-form-builder__empty-icon">
                  +
                </span>
                <strong>Your form is empty</strong>
                <p>Add a field from the left panel to get started.</p>
              </div>
            ) : (
              <div className="infinity-visual-form-builder__field-list">
                {fields.map((field, index) => (
                  <div
                    key={field.name}
                    draggable
                    onDragStart={(event) =>
                      handleDragStart(event, field.name)
                    }
                    onDragOver={handleDragOver}
                    onDrop={(event) => handleDrop(event, field.name)}
                    onDragEnd={() => setDraggedName(null)}
                    className={[
                      "infinity-visual-form-builder__field-card",
                      selectedName === field.name ? "is-selected" : "",
                      draggedName === field.name ? "is-dragging" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <button
                      type="button"
                      className="infinity-visual-form-builder__field-select"
                      onClick={() => setSelectedName(field.name)}
                    >
                      <span className="infinity-visual-form-builder__drag-handle">
                        ⠿
                      </span>

                      <span className="infinity-visual-form-builder__field-card-content">
                        <strong>{field.label}</strong>
                        <small>
                          {getFieldTypeLabel(field.type)}
                          {field.required ? " · Required" : ""}
                        </small>
                      </span>
                    </button>

                    <div className="infinity-visual-form-builder__field-actions">
                      <button
                        type="button"
                        aria-label={`Move ${field.label} up`}
                        title="Move up"
                        disabled={index === 0}
                        onClick={() => moveField(field.name, -1)}
                      >
                        ↑
                      </button>

                      <button
                        type="button"
                        aria-label={`Move ${field.label} down`}
                        title="Move down"
                        disabled={index === fields.length - 1}
                        onClick={() => moveField(field.name, 1)}
                      >
                        ↓
                      </button>

                      <button
                        type="button"
                        aria-label={`Edit ${field.label}`}
                        title="Edit field"
                        onClick={() => setSelectedName(field.name)}
                      >
                        ✎
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>

          <aside className="infinity-visual-form-builder__properties">
            {renderFieldSettings()}
          </aside>
        </div>
      )}

      {activeTab === "preview" && (
        <div className="infinity-visual-form-builder__preview">
          <div className="infinity-visual-form-builder__preview-heading">
            <strong>Form Preview</strong>
            <span>This is how the generated form will appear.</span>
          </div>

          {fields.length === 0 ? (
            <p>Add some fields before previewing your form.</p>
          ) : (
            <FormBuilder
              fields={fields}
              onSubmit={(values) => onSubmit?.(values)}
              submitLabel="Submit Form"
            />
          )}
        </div>
      )}

      {activeTab === "schema" && (
        <div className="infinity-visual-form-builder__schema">
          <div className="infinity-visual-form-builder__schema-heading">
            <strong>Generated Form Schema</strong>
            <span>
              Use this configuration with the Infinity FormBuilder component.
            </span>
          </div>

          <pre>{JSON.stringify(fields, null, 2)}</pre>

          <button
            type="button"
            className="infinity-visual-form-builder__export-button"
            onClick={() => onSchemaExport?.(fields)}
          >
            Send Schema to Callback
          </button>
        </div>
      )}
    </div>
  );
}

export default VisualFormBuilder;
