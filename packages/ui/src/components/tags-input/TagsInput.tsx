
import {
  forwardRef,
  useId,
  useRef,
  useState,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ClipboardEvent,
  type FocusEvent,
} from "react";

import "./TagsInput.css";

export type TagsInputSize = "sm" | "md" | "lg";

export interface TagsInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "defaultValue" | "onChange" | "size"
> {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (tags: string[]) => void;
  onTagAdd?: (tag: string) => void;
  onTagRemove?: (tag: string) => void;
  size?: TagsInputSize;
  maxTags?: number;
  allowDuplicates?: boolean;
  addOnBlur?: boolean;
  separatorKeys?: string[];
  validateTag?: (tag: string) => boolean;
  clearable?: boolean;
  clearAllLabel?: string;
  dropdownClassName?: string;
}

export const TagsInput = forwardRef<
  HTMLInputElement,
  TagsInputProps
>(function TagsInput(
  {
    value,
    defaultValue = [],
    onValueChange,
    onTagAdd,
    onTagRemove,
    size = "md",
    maxTags,
    allowDuplicates = false,
    addOnBlur = false,
    separatorKeys = ["Enter", ","],
    validateTag,
    clearable = true,
    clearAllLabel = "Clear all tags",
    placeholder = "Enter a value and press Enter...",
    disabled,
    className,
    id,
    onKeyDown,
    onBlur,
    onPaste,
    ...inputProps
  },
  forwardedRef,
) {
  const generatedId = useId();
  const inputId = id ?? `infinity-tags-input-${generatedId}`;
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [internalTags, setInternalTags] = useState<string[]>(defaultValue);
  const [inputValue, setInputValue] = useState("");

  const tags = value !== undefined ? value : internalTags;

  const updateTags = (nextTags: string[]) => {
    if (value === undefined) {
      setInternalTags(nextTags);
    }

    onValueChange?.(nextTags);
  };

  const addTags = (candidates: string[]) => {
    if (disabled) return;

    const nextTags = [...tags];
    const addedTags: string[] = [];

    for (const candidate of candidates) {
      const tag = candidate.trim();

      if (!tag) continue;

      const duplicate = nextTags.some(
        (existing) =>
          existing.toLowerCase() === tag.toLowerCase(),
      );

      if (!allowDuplicates && duplicate) continue;

      if (validateTag && !validateTag(tag)) continue;

      if (
        maxTags !== undefined &&
        nextTags.length >= maxTags
      ) {
        break;
      }

      nextTags.push(tag);
      addedTags.push(tag);
    }

    if (addedTags.length > 0) {
      updateTags(nextTags);

      addedTags.forEach((tag) => {
        onTagAdd?.(tag);
      });
    }

    setInputValue("");
  };

  const removeTag = (index: number) => {
    if (disabled) return;

    const tag = tags[index];

    if (tag === undefined) return;

    const nextTags = tags.filter(
      (_, tagIndex) => tagIndex !== index,
    );

    updateTags(nextTags);
    onTagRemove?.(tag);
  };

  const clearTags = () => {
    if (disabled || tags.length === 0) return;

    tags.forEach((tag) => {
      onTagRemove?.(tag);
    });

    updateTags([]);
    setInputValue("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
  ) => {
    onKeyDown?.(event);

    if (event.defaultPrevented || disabled) return;

    if (separatorKeys.includes(event.key)) {
      event.preventDefault();

      if (inputValue.trim()) {
        addTags([inputValue]);
      }

      return;
    }

    if (
      event.key === "Backspace" &&
      !inputValue &&
      tags.length > 0
    ) {
      removeTag(tags.length - 1);
    }
  };

  const handlePaste = (
    event: ClipboardEvent<HTMLInputElement>,
  ) => {
    onPaste?.(event);

    if (event.defaultPrevented || disabled) return;

    const pastedText = event.clipboardData.getData("text");

    if (!/[,\n\r;]/.test(pastedText)) return;

    event.preventDefault();

    const pastedTags = pastedText
      .split(/[,;\n\r]+/)
      .map((tag) => tag.trim())
      .filter(Boolean);

    addTags(pastedTags);
  };

  const handleBlur = (
    event: FocusEvent<HTMLInputElement>,
  ) => {
    if (addOnBlur && inputValue.trim()) {
      addTags([inputValue]);
    }

    onBlur?.(event);
  };

  const isAtMaxTags =
    maxTags !== undefined && tags.length >= maxTags;

  const rootClassName = [
    "infinity-tags-input",
    `infinity-tags-input--${size}`,
    disabled ? "infinity-tags-input--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={rootClassName}
      onClick={() => {
        if (!disabled) {
          inputRef.current?.focus();
        }
      }}
    >
      <div className="infinity-tags-input__control">
        {tags.map((tag, index) => (
          <span
            key={`${tag}-${index}`}
            className="infinity-tags-input__tag"
          >
            <span className="infinity-tags-input__tag-label">
              {tag}
            </span>

            <button
              type="button"
              className="infinity-tags-input__tag-remove"
              aria-label={`Remove ${tag}`}
              disabled={disabled}
              onClick={(event) => {
                event.stopPropagation();
                removeTag(index);
              }}
            >
              ×
            </button>
          </span>
        ))}

        <input
          {...inputProps}
          ref={(element) => {
            inputRef.current = element;

            if (typeof forwardedRef === "function") {
              forwardedRef(element);
            } else if (forwardedRef) {
              forwardedRef.current = element;
            }
          }}
          id={inputId}
          className="infinity-tags-input__input"
          value={inputValue}
          placeholder={
            isAtMaxTags
              ? "Maximum tags reached"
              : tags.length > 0
                ? ""
                : placeholder
          }
          disabled={disabled || isAtMaxTags}
          onChange={(event) => {
            setInputValue(event.target.value);
          }}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          onBlur={handleBlur}
        />

        {clearable && tags.length > 0 && !disabled && (
          <button
            type="button"
            className="infinity-tags-input__clear"
            aria-label={clearAllLabel}
            onClick={(event) => {
              event.stopPropagation();
              clearTags();
            }}
          >
            ×
          </button>
        )}
      </div>

      {maxTags !== undefined && (
        <div className="infinity-tags-input__footer">
          <span>
            {tags.length} / {maxTags} tags
          </span>
        </div>
      )}
    </div>
  );
});

TagsInput.displayName = "TagsInput";

export default TagsInput;
