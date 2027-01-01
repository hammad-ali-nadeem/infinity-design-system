
import {
  useMemo,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Table.css";

export type TableSize = "sm" | "md" | "lg";
export type TableSortDirection = "asc" | "desc";
export type TableRowKey = string | number;
export type TableColumnFixed = "left" | "right";

export interface TableColumn<T> {
  key: string;
  title: ReactNode;
  dataIndex?: keyof T;
  width?: string | number;
  align?: "left" | "center" | "right";
  sortable?: boolean;
  sorter?: boolean | ((a: T, b: T) => number);
  sortValue?: (record: T) => string | number | null | undefined;
  render?: (value: unknown, record: T, index: number) => ReactNode;
  fixed?: TableColumnFixed;
}

export interface TableProps<T>
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  columns: TableColumn<T>[];
  data: T[];
  rowKey: keyof T | ((record: T) => TableRowKey);
  size?: TableSize;
  loading?: boolean;
  emptyText?: ReactNode;
  striped?: boolean;
  bordered?: boolean;
  hoverable?: boolean;
  selectable?: boolean;
  selectedRowKeys?: TableRowKey[];
  defaultSelectedRowKeys?: TableRowKey[];
  onSelectionChange?: (
    selectedKeys: TableRowKey[],
    selectedRows: T[],
  ) => void;
  onRowClick?: (record: T, index: number) => void;
  caption?: string;
}

interface SortState {
  key: string;
  direction: TableSortDirection;
}

function getComparableValue(value: unknown): string | number {
  if (typeof value === "number") return value;
  if (value instanceof Date) return value.getTime();
  return String(value ?? "").toLocaleLowerCase();
}

/**
 * Converts common CSS width values into pixel estimates.
 * Pinned columns use these estimates to calculate sticky offsets.
 */
function getColumnWidth(column: TableColumn<unknown>): number {
  const width = column.width;

  if (typeof width === "number" && Number.isFinite(width)) {
    return Math.max(0, width);
  }

  if (typeof width === "string") {
    const parsed = Number.parseFloat(width);

    if (Number.isFinite(parsed)) {
      if (width.trim().endsWith("rem")) {
        return parsed * 16;
      }

      if (width.trim().endsWith("em")) {
        return parsed * 16;
      }

      if (
        width.trim().endsWith("px") ||
        /^\d+(\.\d+)?$/.test(width.trim())
      ) {
        return parsed;
      }
    }
  }

  // Predictable fallback for columns without an explicit width.
  return 160;
}

export function Table<T extends object>({
  columns,
  data,
  rowKey,
  size = "md",
  loading = false,
  emptyText = "No data available",
  striped = false,
  bordered = false,
  hoverable = true,
  selectable = false,
  selectedRowKeys,
  defaultSelectedRowKeys = [],
  onSelectionChange,
  onRowClick,
  caption,
  className,
  ...props
}: TableProps<T>) {
  const [internalSelectedKeys, setInternalSelectedKeys] =
    useState<TableRowKey[]>(defaultSelectedRowKeys);

  const [sortState, setSortState] = useState<SortState | null>(null);

  const getRowKey = (record: T): TableRowKey => {
    const key =
      typeof rowKey === "function"
        ? rowKey(record)
        : record[rowKey];

    return typeof key === "number" ? key : String(key ?? "");
  };

  const currentSelectedKeys =
    selectedRowKeys ?? internalSelectedKeys;

  const sortedData = useMemo(() => {
    if (!sortState) return data;

    const column = columns.find(
      (item) => item.key === sortState.key,
    );

    if (!column) return data;

    const sorted = [...data];

    sorted.sort((a, b) => {
      let comparison = 0;

      if (typeof column.sorter === "function") {
        comparison = column.sorter(a, b);
      } else {
        const aValue = column.sortValue
          ? column.sortValue(a)
          : column.dataIndex
            ? a[column.dataIndex]
            : "";

        const bValue = column.sortValue
          ? column.sortValue(b)
          : column.dataIndex
            ? b[column.dataIndex]
            : "";

        const comparableA = getComparableValue(aValue);
        const comparableB = getComparableValue(bValue);

        if (
          typeof comparableA === "number" &&
          typeof comparableB === "number"
        ) {
          comparison = comparableA - comparableB;
        } else {
          comparison = String(comparableA).localeCompare(
            String(comparableB),
            undefined,
            { numeric: true },
          );
        }
      }

      return sortState.direction === "asc"
        ? comparison
        : -comparison;
    });

    return sorted;
  }, [data, columns, sortState]);

  const visibleKeys = sortedData.map(getRowKey);

  const selectedVisibleCount = visibleKeys.filter((key) =>
    currentSelectedKeys.includes(key),
  ).length;

  const allVisibleSelected =
    visibleKeys.length > 0 &&
    selectedVisibleCount === visibleKeys.length;

  const someVisibleSelected =
    selectedVisibleCount > 0 && !allVisibleSelected;

  const updateSelection = (nextKeys: TableRowKey[]) => {
    if (selectedRowKeys === undefined) {
      setInternalSelectedKeys(nextKeys);
    }

    const nextRows = data.filter((record) =>
      nextKeys.includes(getRowKey(record)),
    );

    onSelectionChange?.(nextKeys, nextRows);
  };

  const toggleRowSelection = (
    record: T,
    checked: boolean,
  ) => {
    const key = getRowKey(record);

    const nextKeys = checked
      ? [...currentSelectedKeys.filter((item) => item !== key), key]
      : currentSelectedKeys.filter((item) => item !== key);

    updateSelection(nextKeys);
  };

  const toggleAllSelection = (checked: boolean) => {
    if (checked) {
      const nextKeys = [
        ...currentSelectedKeys,
        ...visibleKeys.filter(
          (key) => !currentSelectedKeys.includes(key),
        ),
      ];

      updateSelection(nextKeys);
    } else {
      updateSelection(
        currentSelectedKeys.filter(
          (key) => !visibleKeys.includes(key),
        ),
      );
    }
  };

  const toggleSort = (column: TableColumn<T>) => {
    if (!column.sortable && !column.sorter) return;

    setSortState((current) => {
      if (current?.key !== column.key) {
        return { key: column.key, direction: "asc" };
      }

      if (current.direction === "asc") {
        return { key: column.key, direction: "desc" };
      }

      return null;
    });
  };

  /*
   * Sticky column offsets.
   *
   * Selection checkbox column occupies the first 44px
   * when selection is enabled.
   */

  const stickyOffsets = useMemo(() => {
    const leftOffsets = new Map<string, number>();
    const rightOffsets = new Map<string, number>();

    let leftOffset = selectable ? 44 : 0;

    columns.forEach((column) => {
      if (column.fixed !== "left") return;

      leftOffsets.set(column.key, leftOffset);
      leftOffset += getColumnWidth(
        column as TableColumn<unknown>,
      );
    });

    let rightOffset = 0;

    [...columns].reverse().forEach((column) => {
      if (column.fixed !== "right") return;

      rightOffsets.set(column.key, rightOffset);
      rightOffset += getColumnWidth(
        column as TableColumn<unknown>,
      );
    });

    return { leftOffsets, rightOffsets };
  }, [columns, selectable]);

  const getStickyStyle = (
    column: TableColumn<T>,
  ): CSSProperties => {
    if (column.fixed === "left") {
      return {
        position: "sticky",
        left: stickyOffsets.leftOffsets.get(column.key) ?? 0,
        zIndex: 2,
        width: column.width ?? 160,
        minWidth: column.width ?? 160,
      };
    }

    if (column.fixed === "right") {
      return {
        position: "sticky",
        right: stickyOffsets.rightOffsets.get(column.key) ?? 0,
        zIndex: 2,
        width: column.width ?? 160,
        minWidth: column.width ?? 160,
      };
    }

    return {
      width: column.width,
    };
  };

  const rootClasses = [
    "infinity-table",
    `infinity-table--${size}`,
    striped ? "infinity-table--striped" : "",
    bordered ? "infinity-table--bordered" : "",
    hoverable ? "infinity-table--hoverable" : "",
    columns.some((column) => column.fixed)
      ? "infinity-table--has-fixed-columns"
      : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={rootClasses}
      aria-busy={loading}
      {...props}
    >
      {loading && (
        <div
          className="infinity-table__loading"
          role="status"
          aria-live="polite"
        >
          <span className="infinity-table__loading-spinner" />
          <span>Loading...</span>
        </div>
      )}

      <div className="infinity-table__scroll">
        <table className="infinity-table__element">
          {caption && (
            <caption className="infinity-table__caption">
              {caption}
            </caption>
          )}

          <thead>
            <tr>
              {selectable && (
                <th
                  className="infinity-table__selection-cell"
                  scope="col"
                >
                  <input
                    type="checkbox"
                    aria-label="Select all visible rows"
                    checked={allVisibleSelected}
                    ref={(element) => {
                      if (element) {
                        element.indeterminate = someVisibleSelected;
                      }
                    }}
                    onChange={(event) =>
                      toggleAllSelection(event.target.checked)
                    }
                    disabled={loading || data.length === 0}
                  />
                </th>
              )}

              {columns.map((column) => {
                const activeSort =
                  sortState?.key === column.key;

                const isSortable =
                  Boolean(column.sortable || column.sorter);

                const fixedClass = column.fixed
                  ? `infinity-table__fixed-cell infinity-table__fixed-cell--${column.fixed}`
                  : "";

                return (
                  <th
                    key={column.key}
                    scope="col"
                    style={getStickyStyle(column)}
                    className={[
                      "infinity-table__header-cell",
                      `infinity-table__align--${column.align ?? "left"}`,
                      fixedClass,
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    aria-sort={
                      activeSort
                        ? sortState.direction === "asc"
                          ? "ascending"
                          : "descending"
                        : isSortable
                          ? "none"
                          : undefined
                    }
                  >
                    {isSortable ? (
                      <button
                        type="button"
                        className="infinity-table__sort-button"
                        onClick={() => toggleSort(column)}
                        disabled={loading}
                      >
                        <span>{column.title}</span>
                        <span
                          className={`infinity-table__sort-icon ${
                            activeSort
                              ? `infinity-table__sort-icon--${sortState.direction}`
                              : ""
                          }`}
                          aria-hidden="true"
                        >
                          ↕
                        </span>
                      </button>
                    ) : (
                      column.title
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody>
            {loading ? (
              Array.from({ length: 4 }, (_, index) => (
                <tr key={`loading-${index}`}>
                  {selectable && (
                    <td className="infinity-table__selection-cell">
                      <span className="infinity-table__skeleton infinity-table__skeleton--checkbox" />
                    </td>
                  )}
                  {columns.map((column) => (
                    <td key={column.key}>
                      <span className="infinity-table__skeleton" />
                    </td>
                  ))}
                </tr>
              ))
            ) : sortedData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="infinity-table__empty"
                >
                  {emptyText}
                </td>
              </tr>
            ) : (
              sortedData.map((record, index) => {
                const key = getRowKey(record);
                const isSelected =
                  currentSelectedKeys.includes(key);

                return (
                  <tr
                    key={key}
                    className={[
                      isSelected
                        ? "infinity-table__row--selected"
                        : "",
                      onRowClick
                        ? "infinity-table__row--clickable"
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    onClick={() => onRowClick?.(record, index)}
                  >
                    {selectable && (
                      <td
                        className="infinity-table__selection-cell"
                        onClick={(event) => event.stopPropagation()}
                      >
                        <input
                          type="checkbox"
                          aria-label={`Select row ${String(key)}`}
                          checked={isSelected}
                          onChange={(event) =>
                            toggleRowSelection(
                              record,
                              event.target.checked,
                            )
                          }
                        />
                      </td>
                    )}

                    {columns.map((column) => {
                      const cellValue = column.dataIndex
                        ? record[column.dataIndex]
                        : undefined;

                      const fixedClass = column.fixed
                        ? `infinity-table__fixed-cell infinity-table__fixed-cell--${column.fixed}`
                        : "";

                      return (
                        <td
                          key={column.key}
                          style={getStickyStyle(column)}
                          className={[
                            `infinity-table__align--${column.align ?? "left"}`,
                            fixedClass,
                          ]
                            .filter(Boolean)
                            .join(" ")}
                        >
                          {column.render
                            ? column.render(
                                cellValue,
                                record,
                                index,
                              )
                            : (cellValue as ReactNode) ?? "—"}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Table;
