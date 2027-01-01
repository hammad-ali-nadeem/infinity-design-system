import {
  forwardRef,
  useState,
  type DragEvent,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./KanbanBoard.css";

export interface KanbanCard {
  id: string;
  title: string;
  description?: string;
  badge?: string;
  metadata?: ReactNode;
  [key: string]: unknown;
}

export interface KanbanColumn {
  id: string;
  title: string;
  cards: KanbanCard[];
}

export interface KanbanCardMove {
  card: KanbanCard;
  fromColumnId: string;
  toColumnId: string;
  fromIndex: number;
  toIndex: number;
}

export interface KanbanBoardProps
  extends HTMLAttributes<HTMLDivElement> {
  columns?: KanbanColumn[];
  defaultColumns?: KanbanColumn[];
  onColumnsChange?: (columns: KanbanColumn[]) => void;
  onCardMove?: (move: KanbanCardMove) => void;
  onCardClick?: (card: KanbanCard, column: KanbanColumn) => void;
  renderCard?: (card: KanbanCard, column: KanbanColumn) => ReactNode;
  disabled?: boolean;
  emptyColumnText?: string;
}

export const KanbanBoard = forwardRef<
  HTMLDivElement,
  KanbanBoardProps
>(
  (
    {
      columns,
      defaultColumns = [],
      onColumnsChange,
      onCardMove,
      onCardClick,
      renderCard,
      disabled = false,
      emptyColumnText = "No cards",
      className,
      ...props
    },
    ref,
  ) => {
    const [internalColumns, setInternalColumns] =
      useState<KanbanColumn[]>(columns ?? defaultColumns);

    const boardColumns = columns ?? internalColumns;

    const [draggedCardId, setDraggedCardId] = useState<string | null>(
      null,
    );

    const [draggedFromColumnId, setDraggedFromColumnId] =
      useState<string | null>(null);

    const [activeColumnId, setActiveColumnId] = useState<string | null>(
      null,
    );

    const updateColumns = (nextColumns: KanbanColumn[]) => {
      if (columns === undefined) {
        setInternalColumns(nextColumns);
      }

      onColumnsChange?.(nextColumns);
    };

    const handleDragStart = (
      event: DragEvent<HTMLDivElement>,
      card: KanbanCard,
      columnId: string,
    ) => {
      if (disabled) {
        event.preventDefault();
        return;
      }

      setDraggedCardId(card.id);
      setDraggedFromColumnId(columnId);

      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", card.id);
    };

    const handleDragOver = (
      event: DragEvent<HTMLElement>,
      columnId: string,
    ) => {
      if (disabled || !draggedCardId) {
        return;
      }

      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
      setActiveColumnId(columnId);
    };

    const handleDrop = (
      event: DragEvent<HTMLElement>,
      toColumnId: string,
    ) => {
      event.preventDefault();

      if (
        disabled ||
        !draggedCardId ||
        !draggedFromColumnId
      ) {
        return;
      }

      const fromColumn = boardColumns.find(
        (column) => column.id === draggedFromColumnId,
      );

      const toColumn = boardColumns.find(
        (column) => column.id === toColumnId,
      );

      if (!fromColumn || !toColumn) {
        clearDragState();
        return;
      }

      const fromIndex = fromColumn.cards.findIndex(
        (card) => card.id === draggedCardId,
      );

      if (fromIndex < 0 || fromColumn.id === toColumn.id) {
        clearDragState();
        return;
      }

      const card = fromColumn.cards[fromIndex];

      const nextColumns = boardColumns.map((column) => {
        if (column.id === draggedFromColumnId) {
          return {
            ...column,
            cards: column.cards.filter(
              (item) => item.id !== draggedCardId,
            ),
          };
        }

        if (column.id === toColumnId) {
          return {
            ...column,
            cards: [...column.cards, card],
          };
        }

        return column;
      });

      const move: KanbanCardMove = {
        card,
        fromColumnId: draggedFromColumnId,
        toColumnId,
        fromIndex,
        toIndex: toColumn.cards.length,
      };

      updateColumns(nextColumns);
      onCardMove?.(move);
      clearDragState();
    };

    const clearDragState = () => {
      setDraggedCardId(null);
      setDraggedFromColumnId(null);
      setActiveColumnId(null);
    };

    const classes = [
      "infinity-kanban-board",
      disabled ? "infinity-kanban-board--disabled" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        {...props}
        ref={ref}
        className={classes}
        aria-label={props["aria-label"] ?? "Kanban board"}
      >
        {boardColumns.map((column) => (
          <section
            key={column.id}
            className={[
              "infinity-kanban-board__column",
              activeColumnId === column.id
                ? "infinity-kanban-board__column--active"
                : "",
            ]
              .filter(Boolean)
              .join(" ")}
            onDragOver={(event) => handleDragOver(event, column.id)}
            onDrop={(event) => handleDrop(event, column.id)}
            onDragLeave={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                setActiveColumnId(null);
              }
            }}
            aria-label={column.title}
          >
            <header className="infinity-kanban-board__column-header">
              <h3 className="infinity-kanban-board__column-title">
                {column.title}
              </h3>

              <span className="infinity-kanban-board__count">
                {column.cards.length}
              </span>
            </header>

            <div className="infinity-kanban-board__cards">
              {column.cards.length === 0 ? (
                <div className="infinity-kanban-board__empty">
                  {emptyColumnText}
                </div>
              ) : (
                column.cards.map((card) => (
                  <div
                    key={card.id}
                    className={[
                      "infinity-kanban-board__card",
                      draggedCardId === card.id
                        ? "infinity-kanban-board__card--dragging"
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    draggable={!disabled}
                    onDragStart={(event) =>
                      handleDragStart(event, card, column.id)
                    }
                    onDragEnd={clearDragState}
                    onClick={() => onCardClick?.(card, column)}
                    tabIndex={onCardClick ? 0 : undefined}
                    onKeyDown={(event) => {
                      if (
                        onCardClick &&
                        (event.key === "Enter" || event.key === " ")
                      ) {
                        event.preventDefault();
                        onCardClick(card, column);
                      }
                    }}
                    role={onCardClick ? "button" : undefined}
                  >
                    {renderCard ? (
                      renderCard(card, column)
                    ) : (
                      <>
                        {card.badge && (
                          <span className="infinity-kanban-board__badge">
                            {card.badge}
                          </span>
                        )}

                        <h4 className="infinity-kanban-board__card-title">
                          {card.title}
                        </h4>

                        {card.description && (
                          <p className="infinity-kanban-board__description">
                            {card.description}
                          </p>
                        )}

                        {card.metadata && (
                          <div className="infinity-kanban-board__metadata">
                            {card.metadata}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                ))
              )}
            </div>
          </section>
        ))}
      </div>
    );
  },
);

KanbanBoard.displayName = "KanbanBoard";