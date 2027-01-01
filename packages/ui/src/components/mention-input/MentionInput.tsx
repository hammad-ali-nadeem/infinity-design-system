
import {
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
  type TextareaHTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
} from "react";

import "./MentionInput.css";

export type MentionInputSize = "sm" | "md" | "lg";

export interface MentionOption {
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
}

export interface MentionInputProps extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "value" | "defaultValue" | "size"
> {
  options: MentionOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onMentionSelect?: (option: MentionOption) => void;
  size?: MentionInputSize;
  trigger?: string;
  emptyMessage?: string;
  maxSuggestions?: number;
  dropdownClassName?: string;
}

interface MentionQuery {
  start: number;
  end: number;
  query: string;
}

export const MentionInput = forwardRef<
  HTMLTextAreaElement,
  MentionInputProps
>(function MentionInput(
  {
    options,
    value,
    defaultValue = "",
    onValueChange,
    onMentionSelect,
    size = "md",
    trigger = "@",
    emptyMessage = "No matching results.",
    maxSuggestions = 8,
    dropdownClassName,
    disabled,
    readOnly,
    className,
    id,
    onChange,
    onKeyDown,
    onClick,
    onKeyUp,
    ...textareaProps
  },
  forwardedRef,
) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [mentionQuery, setMentionQuery] =
    useState<MentionQuery | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const currentValue = value !== undefined ? value : internalValue;

  const filteredOptions = useMemo(() => {
    if (!mentionQuery) return [];

    const search = mentionQuery.query.toLowerCase();

    return options
      .filter((option) => {
        return (
          !option.disabled &&
          (
            option.label.toLowerCase().includes(search) ||
            option.value.toLowerCase().includes(search) ||
            option.description?.toLowerCase().includes(search)
          )
        );
      })
      .slice(0, Math.max(1, maxSuggestions));
  }, [options, mentionQuery, maxSuggestions]);

  const updateValue = (nextValue: string) => {
    if (value === undefined) {
      setInternalValue(nextValue);
    }

    onValueChange?.(nextValue);
  };

  const findMentionQuery = (
    text: string,
    caretPosition: number,
  ): MentionQuery | null => {
    const beforeCaret = text.slice(0, caretPosition);
    const escapedTrigger = trigger.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&",
    );

    const expression = new RegExp(
      `(?:^|\\s)${escapedTrigger}([^\\s${escapedTrigger}]*)$`,
    );

    const match = beforeCaret.match(expression);

    if (!match) return null;

    const query = match[1] ?? "";
    const start = caretPosition - query.length - trigger.length;

    return {
      start,
      end: caretPosition,
      query,
    };
  };

  const updateMentionQuery = (
    text: string,
    caretPosition: number,
  ) => {
    const nextQuery = findMentionQuery(text, caretPosition);

    setMentionQuery(nextQuery);
    setActiveIndex(0);
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    onChange?.(event);

    if (event.defaultPrevented) return;

    const nextValue = event.target.value;
    const caretPosition = event.target.selectionStart;

    updateValue(nextValue);
    updateMentionQuery(nextValue, caretPosition);
  };

  const insertMention = (option: MentionOption) => {
    if (!mentionQuery || disabled || readOnly) return;

    const textarea = textareaRef.current;
    if (!textarea) return;

    const before = currentValue.slice(0, mentionQuery.start);
    const after = currentValue.slice(mentionQuery.end);

    const insertedText = `${trigger}${option.label} `;
    const nextValue = before + insertedText + after;
    const nextCaretPosition = before.length + insertedText.length;

    updateValue(nextValue);
    setMentionQuery(null);
    setActiveIndex(0);

    onMentionSelect?.(option);

    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(
        nextCaretPosition,
        nextCaretPosition,
      );
    });
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLTextAreaElement>,
  ) => {
    onKeyDown?.(event);

    if (event.defaultPrevented) return;

    if (mentionQuery && filteredOptions.length > 0) {
      switch (event.key) {
        case "ArrowDown":
          event.preventDefault();
          setActiveIndex((current) =>
            (current + 1) % filteredOptions.length,
          );
          return;

        case "ArrowUp":
          event.preventDefault();
          setActiveIndex((current) =>
            (current - 1 + filteredOptions.length) %
            filteredOptions.length,
          );
          return;

        case "Enter":
        case "Tab":
          if (event.key === "Enter" && event.shiftKey) return;

          event.preventDefault();

          if (filteredOptions[activeIndex]) {
            insertMention(filteredOptions[activeIndex]);
          }
          return;

        case "Escape":
          event.preventDefault();
          setMentionQuery(null);
          setActiveIndex(0);
          return;
      }
    }

    if (event.key === "Escape") {
      setMentionQuery(null);
    }
  };

  const handleCaretChange = () => {
    const textarea = textareaRef.current;
    if (!textarea || disabled || readOnly) return;

    updateMentionQuery(
      textarea.value,
      textarea.selectionStart,
    );
  };

  const handleSuggestionMouseDown = (
    event: MouseEvent<HTMLButtonElement>,
    option: MentionOption,
  ) => {
    event.preventDefault();
    insertMention(option);
  };

  useEffect(() => {
    if (!mentionQuery || filteredOptions.length === 0) return;

    const activeOption = dropdownRef.current?.querySelector(
      `[data-mention-index="${activeIndex}"]`,
    );

    activeOption?.scrollIntoView?.({
      block: "nearest",
    });
  }, [activeIndex, mentionQuery, filteredOptions]);

  const rootClassName = [
    "infinity-mention-input",
    `infinity-mention-input--${size}`,
    disabled ? "infinity-mention-input--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="infinity-mention-input__wrapper">
      <div className={rootClassName}>
        <textarea
          {...textareaProps}
          ref={(element) => {
            textareaRef.current = element;

            if (typeof forwardedRef === "function") {
              forwardedRef(element);
            } else if (forwardedRef) {
              forwardedRef.current = element;
            }
          }}
          id={id}
          className="infinity-mention-input__textarea"
          value={currentValue}
          disabled={disabled}
          readOnly={readOnly}
          aria-autocomplete="list"
          aria-expanded={
            Boolean(mentionQuery) && filteredOptions.length > 0
          }
          aria-haspopup="listbox"
          aria-controls={`${id ?? "mention-input"}-listbox`}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onClick={(event) => {
            onClick?.(event);
            handleCaretChange();
          }}
          onKeyUp={(event) => {
            onKeyUp?.(event);

            if (
              ![
                "ArrowDown",
                "ArrowUp",
                "Enter",
                "Escape",
              ].includes(event.key)
            ) {
              handleCaretChange();
            }
          }}
          onBlur={() => {
            setMentionQuery(null);
          }}
        />

        {mentionQuery && !disabled && !readOnly && (
          <div
            ref={dropdownRef}
            className={[
              "infinity-mention-input__dropdown",
              dropdownClassName ?? "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {filteredOptions.length === 0 ? (
              <div className="infinity-mention-input__empty">
                {emptyMessage}
              </div>
            ) : (
              <ul
                id={`${id ?? "mention-input"}-listbox`}
                className="infinity-mention-input__options"
                role="listbox"
              >
                {filteredOptions.map((option, index) => (
                  <li
                    key={option.value}
                    role="presentation"
                  >
                    <button
                      type="button"
                      role="option"
                      aria-selected={index === activeIndex}
                      data-mention-index={index}
                      className={[
                        "infinity-mention-input__option",
                        index === activeIndex
                          ? "infinity-mention-input__option--active"
                          : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      onMouseDown={(event) =>
                        handleSuggestionMouseDown(event, option)
                      }
                    >
                      <span className="infinity-mention-input__option-avatar">
                        {option.label.charAt(0).toUpperCase()}
                      </span>

                      <span className="infinity-mention-input__option-content">
                        <span className="infinity-mention-input__option-label">
                          {option.label}
                        </span>

                        {option.description && (
                          <span className="infinity-mention-input__option-description">
                            {option.description}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
});

MentionInput.displayName = "MentionInput";

export default MentionInput;
