
import {
  forwardRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Pagination.css";

export type PaginationVariant = "default" | "pills" | "outline";

export type PaginationColor =
  | "default"
  | "primary"
  | "success"
  | "danger";

export type PaginationSize = "sm" | "md" | "lg";

export interface PaginationProps
  extends HTMLAttributes<HTMLElement> {
  totalItems: number;
  pageSize?: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  pageSizeOptions?: number[];
  showPageSize?: boolean;
  showItemCount?: boolean;
  showFirstLast?: boolean;
  siblingCount?: number;
  variant?: PaginationVariant;
  color?: PaginationColor;
  size?: PaginationSize;
  disabled?: boolean;
  previousLabel?: ReactNode;
  nextLabel?: ReactNode;
}

type PageItem = number | "ellipsis";

function getPageNumbers(
  totalPages: number,
  currentPage: number,
  siblingCount: number
): PageItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const left = Math.max(2, currentPage - siblingCount);
  const right = Math.min(
    totalPages - 1,
    currentPage + siblingCount
  );

  const pages: PageItem[] = [1];

  if (left > 2) {
    pages.push("ellipsis");
  }

  for (let page = left; page <= right; page++) {
    pages.push(page);
  }

  if (right < totalPages - 1) {
    pages.push("ellipsis");
  }

  pages.push(totalPages);

  return pages;
}

export const Pagination = forwardRef<HTMLElement, PaginationProps>(
  (
    {
      totalItems,
      pageSize = 10,
      page,
      defaultPage = 1,
      onPageChange,
      onPageSizeChange,
      pageSizeOptions = [10, 20, 50, 100],
      showPageSize = false,
      showItemCount = false,
      showFirstLast = false,
      siblingCount = 1,
      variant = "default",
      color = "default",
      size = "md",
      disabled = false,
      previousLabel = "Previous",
      nextLabel = "Next",
      className = "",
      ...rest
    },
    ref
  ) => {
    const [internalPage, setInternalPage] = useState(defaultPage);
    const [internalPageSize, setInternalPageSize] = useState(pageSize);

    const isControlled = page !== undefined;
    const currentPage = isControlled ? page : internalPage;

    const currentPageSize = showPageSize
      ? internalPageSize
      : pageSize;

    const totalPages = Math.max(
      1,
      Math.ceil(Math.max(0, totalItems) / currentPageSize)
    );

    const safePage = Math.min(
      Math.max(1, currentPage),
      totalPages
    );

    const startItem =
      totalItems === 0
        ? 0
        : (safePage - 1) * currentPageSize + 1;

    const endItem = Math.min(
      safePage * currentPageSize,
      totalItems
    );

    const changePage = (nextPage: number) => {
      const safeNextPage = Math.min(
        Math.max(1, nextPage),
        totalPages
      );

      if (disabled || safeNextPage === safePage) {
        return;
      }

      if (!isControlled) {
        setInternalPage(safeNextPage);
      }

      onPageChange?.(safeNextPage);
    };

    const changePageSize = (nextPageSize: number) => {
      if (!Number.isFinite(nextPageSize) || nextPageSize <= 0) {
        return;
      }

      const firstVisibleItem = (safePage - 1) * currentPageSize;
      const nextPage = Math.floor(firstVisibleItem / nextPageSize) + 1;

      setInternalPageSize(nextPageSize);
      setInternalPage(nextPage);

      onPageSizeChange?.(nextPageSize);
      onPageChange?.(nextPage);
    };

    const pageNumbers = getPageNumbers(
      totalPages,
      safePage,
      Math.max(0, siblingCount)
    );

    const classes = [
      "infinity-pagination",
      `infinity-pagination--${variant}`,
      `infinity-pagination--${color}`,
      `infinity-pagination--${size}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const renderPageButton = (
      pageNumber: number,
      label: ReactNode = pageNumber
    ) => (
      <button
        key={pageNumber}
        type="button"
        className={[
          "infinity-pagination__button infinity-button",
          safePage === pageNumber
            ? "infinity-pagination__button--active"
            : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-label={`Go to page ${pageNumber}`}
        aria-current={safePage === pageNumber ? "page" : undefined}
        disabled={disabled}
        onClick={() => changePage(pageNumber)}
      >
        {label}
      </button>
    );

    return (
      <nav
        ref={ref}
        className={classes}
        aria-label="Pagination"
        {...rest}
      >
        {showItemCount && (
          <div className="infinity-pagination__count">
            Showing {startItem}–{endItem} of {totalItems}
          </div>
        )}

        <div className="infinity-pagination__controls">
          {showPageSize && (
            <label className="infinity-pagination__page-size">
              <span>Rows per page</span>

              <select
                value={currentPageSize}
                disabled={disabled}
                onChange={(event) =>
                  changePageSize(Number(event.target.value))
                }
              >
                {pageSizeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          )}

          <div className="infinity-pagination__pages">
            {showFirstLast && (
              <button
                type="button"
                className="infinity-pagination__button"
                aria-label="Go to first page"
                disabled={disabled || safePage === 1}
                onClick={() => changePage(1)}
              >
                «
              </button>
            )}

            <button
              type="button"
              className="infinity-pagination__button infinity-pagination__navigation"
              disabled={disabled || safePage === 1}
              onClick={() => changePage(safePage - 1)}
            >
              {previousLabel}
            </button>

            {pageNumbers.map((item, index) =>
              item === "ellipsis" ? (
                <span
                  key={`ellipsis-${index}`}
                  className="infinity-pagination__ellipsis"
                  aria-hidden="true"
                >
                  ...
                </span>
              ) : (
                renderPageButton(item)
              )
            )}

            <button
              type="button"
              className="infinity-pagination__button infinity-pagination__navigation"
              disabled={disabled || safePage === totalPages}
              onClick={() => changePage(safePage + 1)}
            >
              {nextLabel}
            </button>

            {showFirstLast && (
              <button
                type="button"
                className="infinity-pagination__button"
                aria-label="Go to last page"
                disabled={disabled || safePage === totalPages}
                onClick={() => changePage(totalPages)}
              >
                »
              </button>
            )}
          </div>
        </div>
      </nav>
    );
  }
);

Pagination.displayName = "Pagination";
