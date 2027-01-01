
import {
  useMemo,
  useState,
  type DragEvent,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import {
  Table,
  type TableColumn,
  type TableRowKey,
  type TableSize,
} from "../table";

import "./DataGrid.css";

export type DataGridPageSize = 5 | 10 | 20 | 50 | 100;
export type DataGridPinnedColumns = Record<string, "left" | "right">;

export interface DataGridBulkAction<T> {
  key: string;
  label: ReactNode;
  variant?: "default" | "danger";
  disabled?: boolean;
  onClick: (
    selectedKeys: TableRowKey[],
    selectedRows: T[],
  ) => void;
}

export interface DataGridProps<T>
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  columns: TableColumn<T>[];
  data: T[];
  rowKey: keyof T | ((record: T) => TableRowKey);
  loading?: boolean;

  searchable?: boolean;
  searchPlaceholder?: string;
  searchValue?: string;
  defaultSearchValue?: string;
  onSearchChange?: (value: string) => void;
  searchAccessor?: (record: T) => string;

  pagination?: boolean;
  pageSize?: number;
  pageSizeOptions?: number[];
  currentPage?: number;
  defaultCurrentPage?: number;
  onPageChange?: (page: number, pageSize: number) => void;
  onPageSizeChange?: (pageSize: number) => void;

  size?: TableSize;
  selectable?: boolean;
  selectedRowKeys?: TableRowKey[];
  defaultSelectedRowKeys?: TableRowKey[];
  onSelectionChange?: (
    selectedKeys: TableRowKey[],
    selectedRows: T[],
  ) => void;

  /** Actions displayed when one or more rows are selected. */
  bulkActions?: DataGridBulkAction<T>[];

  /** Show the clear-selection control in the bulk action bar. */
  clearSelectionLabel?: ReactNode;

  striped?: boolean;
  bordered?: boolean;
  hoverable?: boolean;
  emptyText?: string;
  showRecordCount?: boolean;

  visibleColumnKeys?: string[];
  defaultVisibleColumnKeys?: string[];
  onVisibleColumnKeysChange?: (keys: string[]) => void;
  columnVisibility?: boolean;

  columnOrder?: string[];
  defaultColumnOrder?: string[];
  onColumnOrderChange?: (keys: string[]) => void;
  columnReordering?: boolean;

  pinnedColumnKeys?: DataGridPinnedColumns;
  defaultPinnedColumnKeys?: DataGridPinnedColumns;
  onPinnedColumnKeysChange?: (
    keys: DataGridPinnedColumns,
  ) => void;
  columnPinning?: boolean;
}

export function DataGrid<T extends object>({
  columns,
  data,
  rowKey,
  loading = false,

  searchable = true,
  searchPlaceholder = "Search records...",
  searchValue,
  defaultSearchValue = "",
  onSearchChange,
  searchAccessor,

  pagination = true,
  pageSize: initialPageSize = 10,
  pageSizeOptions = [5, 10, 20, 50],
  currentPage,
  defaultCurrentPage = 1,
  onPageChange,
  onPageSizeChange,

  size = "md",
  selectable = false,
  selectedRowKeys,
  defaultSelectedRowKeys = [],
  onSelectionChange,

  bulkActions = [],
  clearSelectionLabel = "Clear selection",

  striped = false,
  bordered = false,
  hoverable = true,
  emptyText = "No records found",
  showRecordCount = true,

  visibleColumnKeys,
  defaultVisibleColumnKeys,
  onVisibleColumnKeysChange,
  columnVisibility = true,

  columnOrder,
  defaultColumnOrder,
  onColumnOrderChange,
  columnReordering = true,

  pinnedColumnKeys,
  defaultPinnedColumnKeys = {},
  onPinnedColumnKeysChange,
  columnPinning = true,

  className,
  ...props
}: DataGridProps<T>) {
  const [internalSearch, setInternalSearch] =
    useState(defaultSearchValue);

  const [internalPage, setInternalPage] =
    useState(defaultCurrentPage);

  const [internalPageSize, setInternalPageSize] =
    useState(initialPageSize);

  const [internalSelectedRowKeys, setInternalSelectedRowKeys] =
    useState<TableRowKey[]>(defaultSelectedRowKeys);

  const [internalVisibleColumnKeys, setInternalVisibleColumnKeys] =
    useState<string[]>(
      defaultVisibleColumnKeys ?? columns.map((column) => column.key),
    );

  const [internalColumnOrder, setInternalColumnOrder] =
    useState<string[]>(
      defaultColumnOrder ?? columns.map((column) => column.key),
    );

  const [internalPinnedColumnKeys, setInternalPinnedColumnKeys] =
    useState<DataGridPinnedColumns>(defaultPinnedColumnKeys);

  const [draggedColumnKey, setDraggedColumnKey] =
    useState<string | null>(null);

  const [dragOverColumnKey, setDragOverColumnKey] =
    useState<string | null>(null);

  const effectiveSearch = searchValue ?? internalSearch;
  const effectivePageSize = Math.max(1, Math.floor(internalPageSize));
  const effectivePage = currentPage ?? internalPage;

  const effectiveSelectedRowKeys =
    selectedRowKeys ?? internalSelectedRowKeys;

  /*
   * Row selection and bulk actions
   */

  const getRowKey = (record: T): TableRowKey => {
    const key =
      typeof rowKey === "function"
        ? rowKey(record)
        : record[rowKey];

    return typeof key === "number" ? key : String(key ?? "");
  };

  const selectedRows = useMemo(
    () =>
      data.filter((record) =>
        effectiveSelectedRowKeys.includes(getRowKey(record)),
      ),
    [data, effectiveSelectedRowKeys, rowKey],
  );

  const handleSelectionChange = (
    nextKeys: TableRowKey[],
  ) => {
    if (selectedRowKeys === undefined) {
      setInternalSelectedRowKeys(nextKeys);
    }

    const nextRows = data.filter((record) =>
      nextKeys.includes(getRowKey(record)),
    );

    onSelectionChange?.(nextKeys, nextRows);
  };

  const clearSelection = () => {
    handleSelectionChange([]);
  };

  /*
   * Column order
   */

  const requestedColumnOrder =
    columnOrder ?? internalColumnOrder;

  const orderedColumns = useMemo(() => {
    const columnsByKey = new Map(
      columns.map((column) => [column.key, column]),
    );

    const ordered: TableColumn<T>[] = [];
    const addedKeys = new Set<string>();

    requestedColumnOrder.forEach((key) => {
      const column = columnsByKey.get(key);

      if (column && !addedKeys.has(key)) {
        ordered.push(column);
        addedKeys.add(key);
      }
    });

    columns.forEach((column) => {
      if (!addedKeys.has(column.key)) {
        ordered.push(column);
        addedKeys.add(column.key);
      }
    });

    return ordered;
  }, [columns, requestedColumnOrder]);

  const updateColumnOrder = (nextOrder: string[]) => {
    const availableKeys = new Set(
      columns.map((column) => column.key),
    );

    const normalizedOrder = nextOrder.filter(
      (key, index) =>
        availableKeys.has(key) &&
        nextOrder.indexOf(key) === index,
    );

    columns.forEach((column) => {
      if (!normalizedOrder.includes(column.key)) {
        normalizedOrder.push(column.key);
      }
    });

    if (columnOrder === undefined) {
      setInternalColumnOrder(normalizedOrder);
    }

    onColumnOrderChange?.(normalizedOrder);
  };

  const moveColumn = (sourceKey: string, targetKey: string) => {
    if (sourceKey === targetKey) return;

    const nextOrder = orderedColumns.map((column) => column.key);
    const sourceIndex = nextOrder.indexOf(sourceKey);
    const targetIndex = nextOrder.indexOf(targetKey);

    if (sourceIndex === -1 || targetIndex === -1) return;

    nextOrder.splice(sourceIndex, 1);
    nextOrder.splice(targetIndex, 0, sourceKey);

    updateColumnOrder(nextOrder);
  };

  const moveColumnByOffset = (key: string, offset: number) => {
    const currentOrder = orderedColumns.map(
      (column) => column.key,
    );

    const currentIndex = currentOrder.indexOf(key);
    const targetIndex = currentIndex + offset;

    if (
      currentIndex === -1 ||
      targetIndex < 0 ||
      targetIndex >= currentOrder.length
    ) {
      return;
    }

    const nextOrder = [...currentOrder];

    [nextOrder[currentIndex], nextOrder[targetIndex]] = [
      nextOrder[targetIndex],
      nextOrder[currentIndex],
    ];

    updateColumnOrder(nextOrder);
  };

  const resetColumnOrder = () => {
    updateColumnOrder(columns.map((column) => column.key));
  };

  const handleColumnDragStart = (
    event: DragEvent<HTMLLabelElement>,
    key: string,
  ) => {
    if (!columnReordering) return;

    setDraggedColumnKey(key);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", key);
  };

  const handleColumnDragOver = (
    event: DragEvent<HTMLLabelElement>,
    key: string,
  ) => {
    if (!columnReordering || !draggedColumnKey) return;

    event.preventDefault();
    event.dataTransfer.dropEffect = "move";

    if (dragOverColumnKey !== key) {
      setDragOverColumnKey(key);
    }
  };

  const handleColumnDrop = (
    event: DragEvent<HTMLLabelElement>,
    targetKey: string,
  ) => {
    if (!columnReordering) return;

    event.preventDefault();

    const sourceKey =
      event.dataTransfer.getData("text/plain") ||
      draggedColumnKey;

    if (sourceKey) moveColumn(sourceKey, targetKey);

    setDraggedColumnKey(null);
    setDragOverColumnKey(null);
  };

  const handleColumnDragEnd = () => {
    setDraggedColumnKey(null);
    setDragOverColumnKey(null);
  };

  /*
   * Column visibility
   */

  const requestedVisibleKeys =
    visibleColumnKeys ?? internalVisibleColumnKeys;

  const effectiveVisibleColumnKeys = useMemo(() => {
    const availableKeys = new Set(
      columns.map((column) => column.key),
    );

    const visibleKeys = requestedVisibleKeys.filter(
      (key) => availableKeys.has(key),
    );

    if (visibleKeys.length === 0 && columns.length > 0) {
      return [orderedColumns[0].key];
    }

    return visibleKeys;
  }, [columns, orderedColumns, requestedVisibleKeys]);

  const updateVisibleColumns = (nextKeys: string[]) => {
    const availableKeys = new Set(
      columns.map((column) => column.key),
    );

    const normalizedKeys = orderedColumns
      .filter(
        (column) =>
          availableKeys.has(column.key) &&
          nextKeys.includes(column.key),
      )
      .map((column) => column.key);

    const safeKeys =
      normalizedKeys.length > 0
        ? normalizedKeys
        : orderedColumns.length > 0
          ? [orderedColumns[0].key]
          : [];

    if (visibleColumnKeys === undefined) {
      setInternalVisibleColumnKeys(safeKeys);
    }

    onVisibleColumnKeysChange?.(safeKeys);
  };

  const toggleColumnVisibility = (
    key: string,
    checked: boolean,
  ) => {
    const nextKeys = checked
      ? [...effectiveVisibleColumnKeys, key]
      : effectiveVisibleColumnKeys.filter(
          (item) => item !== key,
        );

    updateVisibleColumns(nextKeys);
  };

  const showAllColumns = () => {
    updateVisibleColumns(
      orderedColumns.map((column) => column.key),
    );
  };

  const hideAllColumns = () => {
    if (orderedColumns.length === 0) return;
    updateVisibleColumns([orderedColumns[0].key]);
  };

  /*
   * Column pinning
   */

  const requestedPinnedKeys =
    pinnedColumnKeys ?? internalPinnedColumnKeys;

  const effectivePinnedColumnKeys = useMemo(() => {
    const availableKeys = new Set(
      columns.map((column) => column.key),
    );

    const normalized: DataGridPinnedColumns = {};

    Object.entries(requestedPinnedKeys).forEach(([key, side]) => {
      if (
        availableKeys.has(key) &&
        (side === "left" || side === "right")
      ) {
        normalized[key] = side;
      }
    });

    return normalized;
  }, [columns, requestedPinnedKeys]);

  const updatePinnedColumns = (
    nextKeys: DataGridPinnedColumns,
  ) => {
    const availableKeys = new Set(
      columns.map((column) => column.key),
    );

    const normalized: DataGridPinnedColumns = {};

    Object.entries(nextKeys).forEach(([key, side]) => {
      if (
        availableKeys.has(key) &&
        (side === "left" || side === "right")
      ) {
        normalized[key] = side;
      }
    });

    if (pinnedColumnKeys === undefined) {
      setInternalPinnedColumnKeys(normalized);
    }

    onPinnedColumnKeysChange?.(normalized);
  };

  const pinColumn = (
    key: string,
    side: "left" | "right",
  ) => {
    updatePinnedColumns({
      ...effectivePinnedColumnKeys,
      [key]: side,
    });
  };

  const unpinColumn = (key: string) => {
    const nextKeys = { ...effectivePinnedColumnKeys };
    delete nextKeys[key];
    updatePinnedColumns(nextKeys);
  };

  const visibleColumns = useMemo(() => {
    const visibleKeys = new Set(effectiveVisibleColumnKeys);

    return orderedColumns
      .filter((column) => visibleKeys.has(column.key))
      .map((column) => ({
        ...column,
        fixed: columnPinning
          ? effectivePinnedColumnKeys[column.key]
          : undefined,
      }));
  }, [
    orderedColumns,
    effectiveVisibleColumnKeys,
    effectivePinnedColumnKeys,
    columnPinning,
  ]);

  /*
   * Search and filtering
   */

  const filteredData = useMemo(() => {
    const query = effectiveSearch.trim().toLocaleLowerCase();

    if (!query) return data;

    return data.filter((record) => {
      const searchableText = searchAccessor
        ? searchAccessor(record)
        : columns
            .map((column) => {
              if (!column.dataIndex) return "";

              const value = record[column.dataIndex];

              if (
                value === null ||
                value === undefined ||
                typeof value === "object"
              ) {
                return "";
              }

              return String(value);
            })
            .join(" ");

      return searchableText
        .toLocaleLowerCase()
        .includes(query);
    });
  }, [data, columns, effectiveSearch, searchAccessor]);

  const totalRecords = filteredData.length;

  const totalPages = pagination
    ? Math.max(1, Math.ceil(totalRecords / effectivePageSize))
    : 1;

  const safePage = Math.min(
    Math.max(1, effectivePage),
    totalPages,
  );

  const startIndex = pagination
    ? (safePage - 1) * effectivePageSize
    : 0;

  const endIndex = pagination
    ? startIndex + effectivePageSize
    : totalRecords;

  const visibleData = pagination
    ? filteredData.slice(startIndex, endIndex)
    : filteredData;

  /*
   * Search and pagination handlers
   */

  const updateSearch = (nextValue: string) => {
    if (searchValue === undefined) setInternalSearch(nextValue);
    if (currentPage === undefined) setInternalPage(1);

    onSearchChange?.(nextValue);
    onPageChange?.(1, effectivePageSize);
  };

  const updatePage = (nextPage: number) => {
    const normalizedPage = Math.min(
      Math.max(1, nextPage),
      totalPages,
    );

    if (currentPage === undefined) {
      setInternalPage(normalizedPage);
    }

    onPageChange?.(normalizedPage, effectivePageSize);
  };

  const updatePageSize = (nextSize: number) => {
    const normalizedSize = Math.max(1, Math.floor(nextSize));

    setInternalPageSize(normalizedSize);

    if (currentPage === undefined) setInternalPage(1);

    onPageSizeChange?.(normalizedSize);
    onPageChange?.(1, normalizedSize);
  };

  const pageNumbers = useMemo(() => {
    const pages: number[] = [];
    const maxVisible = 5;

    let start = Math.max(1, safePage - 2);
    let end = Math.min(totalPages, start + maxVisible - 1);

    start = Math.max(1, end - maxVisible + 1);

    for (let page = start; page <= end; page += 1) {
      pages.push(page);
    }

    return pages;
  }, [safePage, totalPages]);

  const rootClasses = [
    "infinity-data-grid",
    `infinity-data-grid--${size}`,
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const showColumnMenu =
    (columnVisibility || columnReordering || columnPinning) &&
    orderedColumns.length > 0;

  return (
    <div className={rootClasses} {...props}>
      {(searchable || showRecordCount || showColumnMenu) && (
        <div className="infinity-data-grid__toolbar">
          <div className="infinity-data-grid__toolbar-left">
            {searchable && (
              <div className="infinity-data-grid__search">
                <span
                  className="infinity-data-grid__search-icon"
                  aria-hidden="true"
                >
                  ⌕
                </span>

                <input
                  type="search"
                  value={effectiveSearch}
                  placeholder={searchPlaceholder}
                  aria-label="Search table records"
                  onChange={(event) =>
                    updateSearch(event.target.value)
                  }
                />

                {effectiveSearch && (
                  <button
                    type="button"
                    className="infinity-data-grid__clear-search"
                    aria-label="Clear search"
                    onClick={() => updateSearch("")}
                  >
                    ×
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="infinity-data-grid__toolbar-right">
            {showRecordCount && (
              <span className="infinity-data-grid__record-count">
                {totalRecords}{" "}
                {totalRecords === 1 ? "record" : "records"}
              </span>
            )}

            {showColumnMenu && (
              <details className="infinity-data-grid__column-menu">
                <summary
                  aria-label="Manage table columns"
                  title="Manage table columns"
                >
                  <span aria-hidden="true">☷</span>
                  <span>Columns</span>
                </summary>

                <div className="infinity-data-grid__column-panel">
                  {columnVisibility && (
                    <>
                      <div className="infinity-data-grid__column-panel-header">
                        <strong>Visible columns</strong>
                        <span>
                          {effectiveVisibleColumnKeys.length} of{" "}
                          {orderedColumns.length}
                        </span>
                      </div>

                      <div className="infinity-data-grid__column-actions">
                        <button
                          type="button"
                          onClick={showAllColumns}
                          disabled={
                            effectiveVisibleColumnKeys.length ===
                            orderedColumns.length
                          }
                        >
                          Show all
                        </button>

                        <button
                          type="button"
                          onClick={hideAllColumns}
                          disabled={
                            effectiveVisibleColumnKeys.length === 1 &&
                            effectiveVisibleColumnKeys[0] ===
                              orderedColumns[0].key
                          }
                        >
                          Hide all
                        </button>
                      </div>
                    </>
                  )}

                  {columnReordering && (
                    <div className="infinity-data-grid__reorder-heading">
                      <strong>Column order</strong>
                      <button
                        type="button"
                        onClick={resetColumnOrder}
                        disabled={orderedColumns.every(
                          (column, index) =>
                            column.key === columns[index]?.key,
                        )}
                      >
                        Reset order
                      </button>
                    </div>
                  )}

                  {columnPinning && (
                    <div className="infinity-data-grid__reorder-heading">
                      <strong>Column pinning</strong>
                      <span className="infinity-data-grid__pin-hint">
                        Keep columns visible while scrolling
                      </span>
                    </div>
                  )}

                  <div className="infinity-data-grid__column-options">
                    {orderedColumns.map((column, index) => {
                      const checked =
                        effectiveVisibleColumnKeys.includes(column.key);

                      const isDragging =
                        draggedColumnKey === column.key;

                      const isDragOver =
                        dragOverColumnKey === column.key;

                      const pinnedSide =
                        effectivePinnedColumnKeys[column.key];

                      return (
                        <label
                          key={column.key}
                          className={[
                            "infinity-data-grid__column-option",
                            columnReordering
                              ? "infinity-data-grid__column-option--reorderable"
                              : "",
                            isDragging
                              ? "infinity-data-grid__column-option--dragging"
                              : "",
                            isDragOver
                              ? "infinity-data-grid__column-option--drag-over"
                              : "",
                          ]
                            .filter(Boolean)
                            .join(" ")}
                          draggable={columnReordering}
                          onDragStart={(event) =>
                            handleColumnDragStart(event, column.key)
                          }
                          onDragOver={(event) =>
                            handleColumnDragOver(event, column.key)
                          }
                          onDrop={(event) =>
                            handleColumnDrop(event, column.key)
                          }
                          onDragEnd={handleColumnDragEnd}
                        >
                          {columnReordering && (
                            <span
                              className="infinity-data-grid__drag-handle"
                              aria-hidden="true"
                              title="Drag to reorder"
                            >
                              ⠿
                            </span>
                          )}

                          {columnVisibility && (
                            <input
                              type="checkbox"
                              checked={checked}
                              disabled={
                                checked &&
                                effectiveVisibleColumnKeys.length === 1
                              }
                              onChange={(event) =>
                                toggleColumnVisibility(
                                  column.key,
                                  event.target.checked,
                                )
                              }
                            />
                          )}

                          <span className="infinity-data-grid__column-label">
                            {column.title}
                          </span>

                          {columnPinning && (
                            <span className="infinity-data-grid__pin-controls">
                              <button
                                type="button"
                                className={
                                  pinnedSide === "left"
                                    ? "infinity-data-grid__pin-active"
                                    : ""
                                }
                                aria-label={`Pin ${String(column.key)} left`}
                                title="Pin left"
                                onClick={(event) => {
                                  event.preventDefault();
                                  event.stopPropagation();
                                  pinColumn(column.key, "left");
                                }}
                              >
                                ◧
                              </button>

                              <button
                                type="button"
                                className={
                                  pinnedSide === "right"
                                    ? "infinity-data-grid__pin-active"
                                    : ""
                                }
                                aria-label={`Pin ${String(column.key)} right`}
                                title="Pin right"
                                onClick={(event) => {
                                  event.preventDefault();
                                  event.stopPropagation();
                                  pinColumn(column.key, "right");
                                }}
                              >
                                ◨
                              </button>

                              {pinnedSide && (
                                <button
                                  type="button"
                                  aria-label={`Unpin ${String(column.key)}`}
                                  title="Unpin column"
                                  onClick={(event) => {
                                    event.preventDefault();
                                    event.stopPropagation();
                                    unpinColumn(column.key);
                                  }}
                                >
                                  ×
                                </button>
                              )}
                            </span>
                          )}

                          {columnReordering && (
                            <span className="infinity-data-grid__move-controls">
                              <button
                                type="button"
                                aria-label={`Move ${String(column.key)} left`}
                                title="Move left"
                                disabled={index === 0}
                                onClick={(event) => {
                                  event.preventDefault();
                                  event.stopPropagation();
                                  moveColumnByOffset(column.key, -1);
                                }}
                              >
                                ‹
                              </button>

                              <button
                                type="button"
                                aria-label={`Move ${String(column.key)} right`}
                                title="Move right"
                                disabled={
                                  index === orderedColumns.length - 1
                                }
                                onClick={(event) => {
                                  event.preventDefault();
                                  event.stopPropagation();
                                  moveColumnByOffset(column.key, 1);
                                }}
                              >
                                ›
                              </button>
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>
                </div>
              </details>
            )}
          </div>
        </div>
      )}

      {/* Bulk actions */}
      {selectable && effectiveSelectedRowKeys.length > 0 && (
        <div
          className="infinity-data-grid__bulk-actions"
          role="toolbar"
          aria-label="Bulk actions"
        >
          <div className="infinity-data-grid__bulk-selection">
            <strong>{effectiveSelectedRowKeys.length}</strong>
            <span>
              {effectiveSelectedRowKeys.length === 1
                ? "row selected"
                : "rows selected"}
            </span>
          </div>

          <div className="infinity-data-grid__bulk-buttons">
            {bulkActions.map((action) => (
              <button
                key={action.key}
                type="button"
                className={[
                  "infinity-data-grid__bulk-button",
                  action.variant === "danger"
                    ? "infinity-data-grid__bulk-button--danger"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                disabled={loading || action.disabled}
                onClick={() =>
                  action.onClick(
                    [...effectiveSelectedRowKeys],
                    selectedRows,
                  )
                }
              >
                {action.label}
              </button>
            ))}

            <button
              type="button"
              className="infinity-data-grid__bulk-clear"
              disabled={loading}
              onClick={clearSelection}
            >
              {clearSelectionLabel}
            </button>
          </div>
        </div>
      )}

      <Table
        columns={visibleColumns}
        data={visibleData}
        rowKey={rowKey}
        size={size}
        loading={loading}
        selectable={selectable}
        selectedRowKeys={effectiveSelectedRowKeys}
        onSelectionChange={handleSelectionChange}
        striped={striped}
        bordered={bordered}
        hoverable={hoverable}
        emptyText={emptyText}
      />

      {pagination && (
        <div className="infinity-data-grid__footer">
          <div className="infinity-data-grid__pagination-info">
            {totalRecords === 0 ? (
              "Showing 0 records"
            ) : (
              <>
                Showing <strong>{startIndex + 1}</strong>
                {"–"}
                <strong>
                  {Math.min(endIndex, totalRecords)}
                </strong>
                {" of "}
                <strong>{totalRecords}</strong>
              </>
            )}
          </div>

          <div className="infinity-data-grid__pagination-controls">
            <label className="infinity-data-grid__page-size">
              <span>Rows per page</span>
              <select
                value={effectivePageSize}
                onChange={(event) =>
                  updatePageSize(Number(event.target.value))
                }
                aria-label="Rows per page"
              >
                {pageSizeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <div
              className="infinity-data-grid__page-buttons"
              role="group"
              aria-label="Pagination"
            >
              <button
                type="button"
                aria-label="Previous page"
                disabled={safePage <= 1 || loading}
                onClick={() => updatePage(safePage - 1)}
              >
                ‹
              </button>

              {pageNumbers.map((page) => (
                <button
                  key={page}
                  type="button"
                  className={
                    page === safePage
                      ? "infinity-data-grid__page--active"
                      : ""
                  }
                  aria-label={`Page ${page}`}
                  aria-current={
                    page === safePage ? "page" : undefined
                  }
                  disabled={loading}
                  onClick={() => updatePage(page)}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                aria-label="Next page"
                disabled={safePage >= totalPages || loading}
                onClick={() => updatePage(safePage + 1)}
              >
                ›
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DataGrid;
