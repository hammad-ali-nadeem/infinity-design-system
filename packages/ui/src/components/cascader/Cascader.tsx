
import {
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
} from "react";

import "./Cascader.css";

export type CascaderSize = "sm" | "md" | "lg";

export type CascaderOption = {
  value: string;
  label: string;
  disabled?: boolean;
  children?: CascaderOption[];
};

export type CascaderProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange"
> & {
  options: CascaderOption[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (
    value: string[],
    selectedOptions: CascaderOption[]
  ) => void;

  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  separator?: string;

  size?: CascaderSize;
  disabled?: boolean;
  clearable?: boolean;
  searchable?: boolean;

  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
};

type CascaderPath = {
  values: string[];
  options: CascaderOption[];
};

function findOptionPath(
  options: CascaderOption[],
  target: string[],
  currentValues: string[] = [],
  currentOptions: CascaderOption[] = []
): CascaderPath | null {
  if (target.length === 0) {
    return null;
  }

  for (const option of options) {
    const values = [...currentValues, option.value];
    const selectedOptions = [...currentOptions, option];

    if (values.length === target.length) {
      if (values.every((value, index) => value === target[index])) {
        return {
          values,
          options: selectedOptions,
        };
      }
    }

    if (option.children?.length) {
      const result = findOptionPath(
        option.children,
        target,
        values,
        selectedOptions
      );

      if (result) {
        return result;
      }
    }
  }

  return null;
}

function getAllPaths(
  options: CascaderOption[],
  parentValues: string[] = [],
  parentOptions: CascaderOption[] = []
): CascaderPath[] {
  const paths: CascaderPath[] = [];

  for (const option of options) {
    const values = [...parentValues, option.value];
    const selectedOptions = [...parentOptions, option];

    if (!option.children?.length) {
      paths.push({
        values,
        options: selectedOptions,
      });
    } else {
      paths.push(
        ...getAllPaths(
          option.children,
          values,
          selectedOptions
        )
      );
    }
  }

  return paths;
}

export const Cascader = forwardRef<
  HTMLDivElement,
  CascaderProps
>(
  (
    {
      options,
      value,
      defaultValue = [],
      onChange,
      placeholder = "Please select",
      searchPlaceholder = "Search options...",
      emptyText = "No options found",
      separator = " / ",
      size = "md",
      disabled = false,
      clearable = true,
      searchable = true,
      label,
      description,
      error,
      required = false,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const cascaderId = id ?? generatedId;

    const [internalValue, setInternalValue] =
      useState<string[]>(defaultValue);

    const [open, setOpen] = useState(false);
    const [activePath, setActivePath] = useState<string[]>([]);
    const [search, setSearch] = useState("");

    const rootRef = useRef<HTMLDivElement | null>(null);

    const isControlled = value !== undefined;
    const selectedValue = isControlled ? value : internalValue;

    const selectedPath = useMemo(
      () => findOptionPath(options, selectedValue),
      [options, selectedValue]
    );

    const selectedOptions = selectedPath?.options ?? [];

    const selectedLabel = selectedOptions
      .map((option) => option.label)
      .join(separator);

    const columns = useMemo(() => {
      const result: CascaderOption[][] = [options];

      let currentOptions = options;

      for (const activeValue of activePath) {
        const activeOption = currentOptions.find(
          (option) => option.value === activeValue
        );

        if (!activeOption?.children?.length) {
          break;
        }

        currentOptions = activeOption.children;
        result.push(currentOptions);
      }

      return result;
    }, [options, activePath]);

    const allPaths = useMemo(
      () => getAllPaths(options),
      [options]
    );

    const filteredPaths = useMemo(() => {
      const query = search.trim().toLowerCase();

      if (!query) {
        return [];
      }

      return allPaths.filter((path) =>
        path.options.some((option) =>
          option.label.toLowerCase().includes(query)
        )
      );
    }, [allPaths, search]);

    const descriptionId = `${cascaderId}-description`;
    const errorId = `${cascaderId}-error`;

    useEffect(() => {
      if (!open) {
        return;
      }

      const handleOutsideClick = (event: MouseEvent) => {
        if (
          rootRef.current &&
          !rootRef.current.contains(event.target as Node)
        ) {
          setOpen(false);
          setSearch("");
        }
      };

      document.addEventListener("mousedown", handleOutsideClick);

      return () => {
        document.removeEventListener(
          "mousedown",
          handleOutsideClick
        );
      };
    }, [open]);

    const updateValue = (nextValue: string[]) => {
      if (!isControlled) {
        setInternalValue(nextValue);
      }

      const nextPath = findOptionPath(options, nextValue);

      onChange?.(
        nextValue,
        nextPath?.options ?? []
      );

      setOpen(false);
      setSearch("");
      setActivePath(nextValue);
    };

    const handleOptionClick = (
      option: CascaderOption,
      columnIndex: number
    ) => {
      if (disabled || option.disabled) {
        return;
      }

      const nextPath = [
        ...activePath.slice(0, columnIndex),
        option.value,
      ];

      if (option.children?.length) {
        setActivePath(nextPath);
        return;
      }

      updateValue(nextPath);
    };

    const handleOpen = () => {
      if (disabled) {
        return;
      }

      setActivePath(selectedValue);
      setOpen((current) => !current);
      setSearch("");
    };

    const handleClear = (
      event: React.MouseEvent<HTMLButtonElement>
    ) => {
      event.stopPropagation();
      updateValue([]);
    };

    const rootClassName = [
      "infinity-cascader",
      `infinity-cascader--${size}`,
      disabled ? "infinity-cascader--disabled" : "",
      open ? "infinity-cascader--open" : "",
      error ? "infinity-cascader--error" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        ref={(element) => {
          rootRef.current = element;

          if (typeof ref === "function") {
            ref(element);
          } else if (ref) {
            ref.current = element;
          }
        }}
        id={cascaderId}
        className={rootClassName}
        {...props}
      >
        {label && (
          <label className="infinity-cascader__label">
            {label}
            {required && (
              <span className="infinity-cascader__required">
                {" "}*
              </span>
            )}
          </label>
        )}

        <button
          type="button"
          className="infinity-cascader__trigger"
          onClick={handleOpen}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-describedby={[
            description ? descriptionId : undefined,
            error ? errorId : undefined,
          ]
            .filter(Boolean)
            .join(" ") || undefined}
        >
          <span
            className={[
              "infinity-cascader__value",
              !selectedLabel
                ? "infinity-cascader__placeholder"
                : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {selectedLabel || placeholder}
          </span>

          {clearable && selectedLabel && !disabled ? (
            <span
              className="infinity-cascader__clear"
              role="button"
              tabIndex={0}
              aria-label="Clear selection"
              onClick={handleClear as never}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" ||
                  event.key === " "
                ) {
                  event.preventDefault();
                  updateValue([]);
                }
              }}
            >
              ×
            </span>
          ) : (
            <svg
              className="infinity-cascader__chevron"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                d="m5 7.5 5 5 5-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>

        {description && (
          <div
            id={descriptionId}
            className="infinity-cascader__description"
          >
            {description}
          </div>
        )}

        {error && (
          <div
            id={errorId}
            className="infinity-cascader__error"
            role="alert"
          >
            {error}
          </div>
        )}

        {open && (
          <div className="infinity-cascader__popup">
            {searchable && (
              <div className="infinity-cascader__search">
                <input
                  type="search"
                  value={search}
                  placeholder={searchPlaceholder}
                  autoFocus
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                />
              </div>
            )}

            {search ? (
              <div className="infinity-cascader__results">
                {filteredPaths.length === 0 ? (
                  <div className="infinity-cascader__empty">
                    {emptyText}
                  </div>
                ) : (
                  filteredPaths.map((path) => {
                    const pathKey = path.values.join(".");

                    return (
                      <button
                        type="button"
                        key={pathKey}
                        className="infinity-cascader__result"
                        disabled={path.options.some(
                          (option) => option.disabled
                        )}
                        onClick={() =>
                          updateValue(path.values)
                        }
                      >
                        {path.options
                          .map((option) => option.label)
                          .join(separator)}
                      </button>
                    );
                  })
                )}
              </div>
            ) : (
              <div className="infinity-cascader__columns">
                {columns.map((column, columnIndex) => (
                  <div
                    className="infinity-cascader__column"
                    key={columnIndex}
                    role="listbox"
                    aria-label={`Level ${columnIndex + 1}`}
                  >
                    {column.map((option) => {
                      const active =
                        activePath[columnIndex] === option.value;

                      const hasChildren =
                        !!option.children?.length;

                      return (
                        <button
                          type="button"
                          key={option.value}
                          role="option"
                          aria-selected={active}
                          disabled={option.disabled}
                          className={[
                            "infinity-cascader__option",
                            active
                              ? "infinity-cascader__option--active"
                              : "",
                            option.disabled
                              ? "infinity-cascader__option--disabled"
                              : "",
                          ]
                            .filter(Boolean)
                            .join(" ")}
                          onClick={() =>
                            handleOptionClick(
                              option,
                              columnIndex
                            )
                          }
                        >
                          <span>{option.label}</span>

                          {hasChildren && (
                            <span className="infinity-cascader__option-arrow">
                              ›
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
);

Cascader.displayName = "Cascader";
