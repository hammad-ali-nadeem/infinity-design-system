
import {
  forwardRef,
  useId,
  useMemo,
  useState,
  type HTMLAttributes,
} from "react";

import "./Transfer.css";

export type TransferSize = "sm" | "md" | "lg";

export type TransferItem = {
  key: string;
  label: string;
  description?: string;
  disabled?: boolean;
};

export type TransferProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange"
> & {
  items: TransferItem[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;

  titles?: [string, string];
  searchable?: boolean;
  searchPlaceholder?: string;

  size?: TransferSize;
  disabled?: boolean;
  showSelectAll?: boolean;
  showItemCount?: boolean;

  emptyText?: string;
  selectedEmptyText?: string;

  onSearch?: (side: "source" | "target", query: string) => void;
};

export const Transfer = forwardRef<HTMLDivElement, TransferProps>(
  (
    {
      items,
      value,
      defaultValue = [],
      onChange,
      titles = ["Available", "Selected"],
      searchable = true,
      searchPlaceholder = "Search items...",
      size = "md",
      disabled = false,
      showSelectAll = true,
      showItemCount = true,
      emptyText = "No available items",
      selectedEmptyText = "No selected items",
      onSearch,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const transferId = id ?? generatedId;

    const [internalValue, setInternalValue] =
      useState<string[]>(defaultValue);

    const [sourceSearch, setSourceSearch] = useState("");
    const [targetSearch, setTargetSearch] = useState("");

    const [sourceChecked, setSourceChecked] = useState<string[]>([]);
    const [targetChecked, setTargetChecked] = useState<string[]>([]);

    const isControlled = value !== undefined;
    const selectedKeys = isControlled ? value : internalValue;

    const selectedSet = useMemo(
      () => new Set(selectedKeys),
      [selectedKeys]
    );

    const sourceItems = useMemo(
      () => items.filter((item) => !selectedSet.has(item.key)),
      [items, selectedSet]
    );

    const targetItems = useMemo(
      () => items.filter((item) => selectedSet.has(item.key)),
      [items, selectedSet]
    );

    const filterItems = (
      list: TransferItem[],
      query: string
    ) => {
      const normalizedQuery = query.trim().toLowerCase();

      if (!normalizedQuery) {
        return list;
      }

      return list.filter(
        (item) =>
          item.label.toLowerCase().includes(normalizedQuery) ||
          item.description?.toLowerCase().includes(normalizedQuery)
      );
    };

    const filteredSource = useMemo(
      () => filterItems(sourceItems, sourceSearch),
      [sourceItems, sourceSearch]
    );

    const filteredTarget = useMemo(
      () => filterItems(targetItems, targetSearch),
      [targetItems, targetSearch]
    );

    const updateValue = (nextValue: string[]) => {
      if (!isControlled) {
        setInternalValue(nextValue);
      }

      onChange?.(nextValue);
    };

    const toggleChecked = (
      key: string,
      side: "source" | "target"
    ) => {
      if (disabled) {
        return;
      }

      const list = side === "source" ? sourceChecked : targetChecked;
      const item = items.find((entry) => entry.key === key);

      if (!item || item.disabled) {
        return;
      }

      const next = list.includes(key)
        ? list.filter((entry) => entry !== key)
        : [...list, key];

      if (side === "source") {
        setSourceChecked(next);
      } else {
        setTargetChecked(next);
      }
    };

    const toggleAll = (side: "source" | "target") => {
      if (disabled) {
        return;
      }

      const list =
        side === "source" ? filteredSource : filteredTarget;

      const checkableKeys = list
        .filter((item) => !item.disabled)
        .map((item) => item.key);

      const current =
        side === "source" ? sourceChecked : targetChecked;

      const allChecked =
        checkableKeys.length > 0 &&
        checkableKeys.every((key) => current.includes(key));

      const next = allChecked
        ? current.filter((key) => !checkableKeys.includes(key))
        : [
            ...current.filter((key) => !checkableKeys.includes(key)),
            ...checkableKeys,
          ];

      if (side === "source") {
        setSourceChecked(next);
      } else {
        setTargetChecked(next);
      }
    };

    const moveToTarget = () => {
      if (disabled) {
        return;
      }

      const movable = sourceChecked.filter((key) =>
        sourceItems.some(
          (item) => item.key === key && !item.disabled
        )
      );

      if (movable.length === 0) {
        return;
      }

      updateValue([...selectedKeys, ...movable]);
      setSourceChecked([]);
    };

    const moveToSource = () => {
      if (disabled) {
        return;
      }

      const movable = targetChecked.filter((key) =>
        targetItems.some(
          (item) => item.key === key && !item.disabled
        )
      );

      if (movable.length === 0) {
        return;
      }

      updateValue(
        selectedKeys.filter((key) => !movable.includes(key))
      );

      setTargetChecked([]);
    };

    const handleSearch = (
      side: "source" | "target",
      query: string
    ) => {
      if (side === "source") {
        setSourceSearch(query);
      } else {
        setTargetSearch(query);
      }

      onSearch?.(side, query);
    };

    const renderPanel = (
      side: "source" | "target",
      list: TransferItem[],
      filteredList: TransferItem[],
      search: string,
      checked: string[],
      title: string,
      emptyMessage: string
    ) => {
      const checkableKeys = filteredList
        .filter((item) => !item.disabled)
        .map((item) => item.key);

      const allChecked =
        checkableKeys.length > 0 &&
        checkableKeys.every((key) => checked.includes(key));

      const someChecked = checkableKeys.some((key) =>
        checked.includes(key)
      );

      return (
        <div className="infinity-transfer__panel">
          <div className="infinity-transfer__panel-header">
            <span className="infinity-transfer__panel-title">
              {title}
            </span>

            {showItemCount && (
              <span className="infinity-transfer__count">
                {list.length}
              </span>
            )}
          </div>

          {searchable && (
            <div className="infinity-transfer__search">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="infinity-transfer__search-icon"
              >
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="m16 16 5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              <input
                type="search"
                value={search}
                placeholder={searchPlaceholder}
                aria-label={`Search ${title}`}
                disabled={disabled}
                onChange={(event) =>
                  handleSearch(side, event.target.value)
                }
              />
            </div>
          )}

          {showSelectAll && filteredList.length > 0 && (
            <label className="infinity-transfer__select-all">
              <input
                type="checkbox"
                checked={allChecked}
                ref={(element) => {
                  if (element) {
                    element.indeterminate =
                      someChecked && !allChecked;
                  }
                }}
                disabled={disabled || checkableKeys.length === 0}
                onChange={() => toggleAll(side)}
              />

              <span>
                {allChecked ? "Deselect all" : "Select all"}
              </span>
            </label>
          )}

          <div
            className="infinity-transfer__list"
            role="group"
            aria-label={title}
          >
            {filteredList.length === 0 ? (
              <div className="infinity-transfer__empty">
                {search ? "No matching items" : emptyMessage}
              </div>
            ) : (
              filteredList.map((item) => {
                const checkedItem = checked.includes(item.key);

                return (
                  <label
                    key={item.key}
                    className={[
                      "infinity-transfer__item",
                      checkedItem
                        ? "infinity-transfer__item--checked"
                        : "",
                      item.disabled
                        ? "infinity-transfer__item--disabled"
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <input
                      type="checkbox"
                      checked={checkedItem}
                      disabled={disabled || item.disabled}
                      onChange={() =>
                        toggleChecked(item.key, side)
                      }
                    />

                    <span className="infinity-transfer__item-content">
                      <span className="infinity-transfer__item-label">
                        {item.label}
                      </span>

                      {item.description && (
                        <span className="infinity-transfer__item-description">
                          {item.description}
                        </span>
                      )}
                    </span>
                  </label>
                );
              })
            )}
          </div>

          <div className="infinity-transfer__panel-footer">
            {checked.filter((key) =>
              filteredList.some((item) => item.key === key)
            ).length} selected
          </div>
        </div>
      );
    };

    const rootClassName = [
      "infinity-transfer",
      `infinity-transfer--${size}`,
      disabled ? "infinity-transfer--disabled" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        ref={ref}
        id={transferId}
        className={rootClassName}
        {...props}
      >
        {renderPanel(
          "source",
          sourceItems,
          filteredSource,
          sourceSearch,
          sourceChecked,
          titles[0],
          emptyText
        )}

        <div className="infinity-transfer__actions">
          <button
            type="button"
            className="infinity-transfer__action"
            disabled={
              disabled ||
              !sourceChecked.some((key) =>
                sourceItems.some(
                  (item) => item.key === key && !item.disabled
                )
              )
            }
            onClick={moveToTarget}
            aria-label="Move selected items to selected list"
            title="Move to selected"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="m9 18 6-6-6-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            className="infinity-transfer__action"
            disabled={
              disabled ||
              !targetChecked.some((key) =>
                targetItems.some(
                  (item) => item.key === key && !item.disabled
                )
              )
            }
            onClick={moveToSource}
            aria-label="Move selected items to available list"
            title="Move to available"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="m15 18-6-6 6-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {renderPanel(
          "target",
          targetItems,
          filteredTarget,
          targetSearch,
          targetChecked,
          titles[1],
          selectedEmptyText
        )}
      </div>
    );
  }
);

Transfer.displayName = "Transfer";
