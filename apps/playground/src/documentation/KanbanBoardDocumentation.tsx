
import { useState } from "react";
import { KanbanBoard,  type KanbanColumn, } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const initialColumns = [
  {
    id: "todo",
    title: "To Do",
    cards: [
      {
        id: "task-1",
        title: "Design homepage",
        description: "Create the new homepage layout and visual direction.",
        badge: "Design",
        metadata: "Assigned to Sarah",
      },
      {
        id: "task-2",
        title: "Update navigation",
        description: "Review the main navigation structure.",
        badge: "UI",
        metadata: "Assigned to Alex",
      },
    ],
  },
  {
    id: "progress",
    title: "In Progress",
    cards: [
      {
        id: "task-3",
        title: "Build dashboard",
        description: "Implement the dashboard overview.",
        badge: "Development",
        metadata: "Assigned to John",
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    cards: [
      {
        id: "task-4",
        title: "Project setup",
        description: "Initialize the project repository.",
        badge: "Setup",
        metadata: "Completed",
      },
    ],
  },
];

const kanbanProps: DocsProp[] = [
  {
    name: "columns",
    type: "KanbanColumn[]",
    defaultValue: "undefined",
    description: "Controlled column data displayed by the board.",
  },
  {
    name: "defaultColumns",
    type: "KanbanColumn[]",
    defaultValue: "[]",
    description: "Initial column data for uncontrolled usage.",
  },
  {
    name: "onColumnsChange",
    type: "(columns: KanbanColumn[]) => void",
    defaultValue: "undefined",
    description: "Called when the board's column data changes.",
  },
  {
    name: "onCardMove",
    type: "(move: KanbanCardMove) => void",
    defaultValue: "undefined",
    description: "Called after a card is successfully moved to another column.",
  },
  {
    name: "onCardClick",
    type: "(card, column) => void",
    defaultValue: "undefined",
    description: "Called when a card is clicked or activated using Enter or Space.",
  },
  {
    name: "renderCard",
    type: "(card, column) => ReactNode",
    defaultValue: "undefined",
    description: "Custom renderer that replaces the default card content.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables dragging cards between columns.",
  },
  {
    name: "emptyColumnText",
    type: "string",
    defaultValue: '"No cards"',
    description: "Text displayed when a column contains no cards.",
  },
];

export default function KanbanBoardDocumentation() {
  const [controlledColumns, setControlledColumns] =
  useState<KanbanColumn[]>(initialColumns);
  const [lastMove, setLastMove] = useState("");

  const [selectedCard, setSelectedCard] = useState("");

  const handleMove = (move: {
    card: { title: string };
    fromColumnId: string;
    toColumnId: string;
    fromIndex: number;
    toIndex: number;
  }) => {
    setLastMove(
      `"${move.card.title}" moved from ${move.fromColumnId} to ${move.toColumnId}.`
    );
  };

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Display"
        title="Kanban Board"
        description="A drag-and-drop board for organizing cards into columns, tracking workflow stages, and managing tasks visually."
        metadata={["Drag and Drop", "Interactive", "Custom Rendering"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Create a board by providing columns, each containing its own collection of cards. Cards can be dragged between columns."
      >
        <DocsPreview title="Interactive Kanban board">
          <div className="infinity-doc-kanban-preview">
            <KanbanBoard defaultColumns={initialColumns} />
          </div>
          <p className="infinity-doc-kanban-hint">
            Drag a card into another column to change its status.
          </p>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic Kanban Board"
          code={`import { KanbanBoard } from "@infinity/ui";

const columns = [
  {
    id: "todo",
    title: "To Do",
    cards: [
      {
        id: "task-1",
        title: "Design homepage",
        description: "Create the homepage layout.",
        badge: "Design",
      },
    ],
  },
  {
    id: "progress",
    title: "In Progress",
    cards: [
      {
        id: "task-2",
        title: "Build dashboard",
        description: "Implement dashboard components.",
        badge: "Development",
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    cards: [],
  },
];

export function KanbanExample() {
  return (
    <KanbanBoard defaultColumns={columns} />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Card Content"
        description="Cards support a title, optional description, badge, and metadata content."
      >
        <DocsPreview title="Default card content">
          <div className="infinity-doc-kanban-preview">
            <KanbanBoard
              defaultColumns={[
                {
                  id: "tasks",
                  title: "Project Tasks",
                  cards: [
                    {
                      id: "card-1",
                      title: "Create design system",
                      description:
                        "Define colors, typography, spacing, and reusable components.",
                      badge: "Design",
                      metadata: "Due: January 10",
                    },
                    {
                      id: "card-2",
                      title: "Implement authentication",
                      description:
                        "Build login and registration screens.",
                      badge: "Development",
                      metadata: "Priority: High",
                    },
                    {
                      id: "card-3",
                      title: "Review documentation",
                      badge: "Review",
                    },
                  ],
                },
              ]}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Card Structure"
          code={`const columns = [
  {
    id: "tasks",
    title: "Project Tasks",
    cards: [
      {
        id: "card-1",
        title: "Create design system",
        description: "Define reusable components.",
        badge: "Design",
        metadata: "Due: January 10",
      },
    ],
  },
];

<KanbanBoard defaultColumns={columns} />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Drag and Drop Events"
        description="Use onColumnsChange to receive updated board data and onCardMove to identify individual card movements."
      >
        <DocsPreview title="Controlled board with movement feedback">
          <div className="infinity-doc-kanban-preview">
            <KanbanBoard
              columns={controlledColumns}
              onColumnsChange={setControlledColumns}
              onCardMove={handleMove}
            />
          </div>

          <div className="infinity-doc-kanban-feedback">
            <strong>Last card movement</strong>
            <span>
              {lastMove || "Move a card between columns to see the result."}
            </span>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Handling Card Movement"
          code={`import { useState } from "react";
import { KanbanBoard } from "@infinity/ui";

export function ControlledKanban() {
  const [columns, setColumns] = useState(initialColumns);

  const handleCardMove = (move) => {
    console.log("Moved card:", move.card);
    console.log("From:", move.fromColumnId);
    console.log("To:", move.toColumnId);
    console.log("Original index:", move.fromIndex);
    console.log("New index:", move.toIndex);
  };

  return (
    <KanbanBoard
      columns={columns}
      onColumnsChange={setColumns}
      onCardMove={handleCardMove}
    />
  );
}`}
        />

        <div className="infinity-doc-api-note">
          <strong>Movement behavior</strong>
          <p>
            Cards are appended to the destination column. Moving cards within
            the same column and reordering cards by position are not supported
            by the current implementation.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="04"
        title="Card Click Handling"
        description="Use onCardClick to respond when users click a card or activate it with the keyboard."
      >
        <DocsPreview title="Selectable cards">
          <div className="infinity-doc-kanban-preview">
            <KanbanBoard
              defaultColumns={initialColumns}
              onCardClick={(card) => setSelectedCard(card.title)}
            />
          </div>

          <div className="infinity-doc-kanban-feedback">
            <strong>Selected card</strong>
            <span>
              {selectedCard || "Select a card to see its title here."}
            </span>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Card Click"
          code={`<KanbanBoard
  defaultColumns={columns}
  onCardClick={(card, column) => {
    console.log("Selected card:", card);
    console.log("Selected column:", column);
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Custom Card Rendering"
        description="Use renderCard to replace the default card content with your own React elements."
      >
        <DocsPreview title="Custom cards">
          <div className="infinity-doc-kanban-preview">
            <KanbanBoard
              defaultColumns={[
                {
                  id: "custom",
                  title: "Custom Cards",
                  cards: [
                    {
                      id: "custom-1",
                      title: "Website redesign",
                      description: "Redesign the company website.",
                      badge: "Design",
                    },
                    {
                      id: "custom-2",
                      title: "API integration",
                      description: "Connect the frontend to the API.",
                      badge: "Development",
                    },
                  ],
                },
              ]}
              renderCard={(card) => (
                <div className="infinity-doc-kanban-custom-card">
                  <div className="infinity-doc-kanban-custom-card-top">
                    <span>{card.badge}</span>
                    <span aria-hidden="true">•••</span>
                  </div>
                  <strong>{card.title}</strong>
                  <p>{card.description}</p>
                  <div className="infinity-doc-kanban-custom-card-footer">
                    <span>Infinity Team</span>
                    <span>View task →</span>
                  </div>
                </div>
              )}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom Card Renderer"
          code={`<KanbanBoard
  defaultColumns={columns}
  renderCard={(card, column) => (
    <div className="custom-card">
      <span>{card.badge}</span>
      <h4>{card.title}</h4>
      <p>{card.description}</p>
      <small>Column: {column.title}</small>
    </div>
  )}
/>`}
        />

        <div className="infinity-doc-api-note">
          <strong>Custom rendering</strong>
          <p>
            When renderCard is provided, it replaces the default badge, title,
            description, and metadata rendering. The board still manages
            dragging and card click behavior around the custom content.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="06"
        title="Empty Columns"
        description="An empty column displays the default No cards message. Customize it using emptyColumnText."
      >
        <DocsPreview title="Custom empty state">
          <div className="infinity-doc-kanban-preview">
            <KanbanBoard
              defaultColumns={[
                {
                  id: "backlog",
                  title: "Backlog",
                  cards: [],
                },
                {
                  id: "active",
                  title: "Active",
                  cards: [
                    {
                      id: "active-1",
                      title: "Review requirements",
                    },
                  ],
                },
                {
                  id: "completed",
                  title: "Completed",
                  cards: [],
                },
              ]}
              emptyColumnText="Nothing here yet"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Empty Column Text"
          code={`<KanbanBoard
  defaultColumns={[
    {
      id: "backlog",
      title: "Backlog",
      cards: [],
    },
  ]}
  emptyColumnText="Nothing here yet"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Disabled Board"
        description="Set disabled to prevent users from dragging cards between columns."
      >
        <DocsPreview title="Disabled drag and drop">
          <div className="infinity-doc-kanban-preview">
            <KanbanBoard
              defaultColumns={initialColumns}
              disabled
            />
          </div>
          <p className="infinity-doc-kanban-hint">
            Cards remain visible, but dragging is disabled.
          </p>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled Board"
          code={`<KanbanBoard
  defaultColumns={columns}
  disabled
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="API Reference"
        description="Properties supported by the KanbanBoard component."
      >
        <DocsPropsTable props={kanbanProps} />

        <div className="infinity-doc-api-note">
          <strong>KanbanCard</strong>
          <p>
            Each card requires an id and title. It optionally accepts
            description, badge, and metadata. Additional custom properties
            are supported through its index signature.
          </p>
          <pre>{`interface KanbanCard {
  id: string;
  title: string;
  description?: string;
  badge?: string;
  metadata?: ReactNode;
  [key: string]: unknown;
}`}</pre>
        </div>

        <div className="infinity-doc-api-note">
          <strong>KanbanColumn</strong>
          <p>
            Each column requires an id, title, and an array of cards.
          </p>
          <pre>{`interface KanbanColumn {
  id: string;
  title: string;
  cards: KanbanCard[];
}`}</pre>
        </div>

        <div className="infinity-doc-api-note">
          <strong>KanbanCardMove</strong>
          <p>
            The movement callback provides the card, source and destination
            column IDs, and the original and destination indexes.
          </p>
          <pre>{`interface KanbanCardMove {
  card: KanbanCard;
  fromColumnId: string;
  toColumnId: string;
  fromIndex: number;
  toIndex: number;
}`}</pre>
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="Usage Guidelines"
        description="Recommended practices for building workflow boards."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use unique identifiers</strong>
            <p>
              Every column and card should have a unique, stable ID.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose clear column names</strong>
            <p>
              Use meaningful workflow stages such as To Do, In Progress,
              Review, and Done.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use controlled state when needed</strong>
            <p>
              Pass columns and onColumnsChange when the parent component
              needs to manage or persist board data.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep custom cards readable</strong>
            <p>
              Use renderCard for richer layouts while keeping important
              information easy to scan.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Persist changes when required</strong>
            <p>
              Use onColumnsChange or onCardMove to synchronize board changes
              with application state or a backend.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
