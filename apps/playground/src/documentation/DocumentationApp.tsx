import { useMemo, useState } from "react";
import "./DocumentationApp.css";
import BadgeDocumentation from "./BadgeDocumentation";
import ButtonDocumentation from "./ButtonDocumentation";
import AvatarDocumentation from "./AvatarDocumentation";
import IconButtonDocumentation from "./IconButtonDocumentation";
import "./styles/DocumentationStyles.css"
import DividerDocumentation from "./DividerDocumentation";
import TypographyDocumentation from "./TypographyDocumentation";
import AvatarGroupDocumentation from "./AvatarGroupDocumentation";
import ContainerDocumentation from "./ContainerDocumentation"
import GridDocumentation from "./GridDocumentation";
import StackDocumentation from "./StackDocumentation";
import FlexDocumentation from "./FlexDocumentation";
import AspectRatioDocumentation from "./AspectRatioDocumentation";
import SplitterDocumentation from "./SplitterDocumentation";
import ResizablePanelDocumentation from "./ResizablePanelDocumentation";
import BreadcrumbsDocumentation from "./BreadcrumbsDocumentation";
import PaginationDocumentation from "./PaginationDocumentation";
import TabsDocumentation from "./TabsDocumentation";
import StepperDocumentation from "./StepperDocumentation";
import MenuDocumentation from "./MenuDocumentation";
import DropdownMenuDocumentation from "./DropdownMenuDocumentation";
import NavigationMenuDocumentation from "./NavigationMenuDocumentation";
import ContextMenuDocumentation from "./ContextMenuDocumentation";
import BottomNavigationDocumentation from "./BottomNavigationDocumentation";
import TreeNavigationDocumentation from "./TreeNavigationDocumentation";
import TableDocumentation from "./TableDocumentation";
import DataGridDocumentation from "./DataGridDocumentation";
import ListDocumentation from "./ListDocumentation";
import TimelineDocumentation from "./TimelineDocumentation";
import DescriptionListDocumentation from "./DescriptionListDocumentation";
import StatDocumentation from "./StatDocumentation";
import ImageDocumentation from "./ImageDocumentation";
import KanbanBoardDocumentation from "./KanbanBoardDocumentation";
import InputDocumentation from "./data-entry/InputDocumentation";
import CheckboxDocumentation from "./data-entry/CheckboxDocumentation";
import TextAreaDocumentation from "./data-entry/TextareaDocumentation";
import SelectDocumentation from "./data-entry/SelectDocumentation";
import RadioGroupDocumentation from "./data-entry/RadioGroupDocumentation";
import SwitchDocumentation from "./data-entry/SwitchDocumentation";
import SearchInputDocumentation from "./data-entry/SearchInputDocumentation";
import NumberInputDocumentation from "./data-entry/NumberInputDocumentation";
import DatePickerDocumentation from "./data-entry/DatePickerDocumentation";
import TimePickerDocumentation from "./data-entry/TimePickerDocumentation";
import DateRangePickerDocumentation from "./data-entry/DateRangePickerDocumentation";
import DateTimePickerDocumentation from "./data-entry/DateTimePickerDocumentation";
import AutoCompleteDocumentation from "./data-entry/AutocompleteDocumentation";
import ComboboxDocumentation from "./data-entry/ComboboxDocumentation";
import TagsInputDocumentation from "./data-entry/TagsInputDocumentation";
import OTPInputDocumentation from "./data-entry/OTPInputDocumentation";
import SliderDocumentation from "./data-entry/SliderDocumentation";
import RatingDocumentation from "./data-entry/RatingDocumentation";
import ColorPickerDocumentation from "./data-entry/ColorPickerDocumentation";
import AlertDocumentation from "./AlertDocumentation";
import AlertDialogDocumentation from "./AlertDialogDocumentation";
import ToastDocumentation from "./ToastDocumentation";
import NotificationDocumentation from "./NotificationDocumentation";
import CalloutDocumentation from "./CalloutDocumentation";
import ResultDocumentation from "./ResultDocumentation";
import EmptyStateDocumentation from "./EmptyStateDocumentation";
import StatusIndicatorDocumentation from "./StatusIndicatorDocumentation";
import ProgressDocumentation from "./ProgressDocumentation";
import SpinnerDocumentation from "./SpinnerDocumentation";
import SkeletonDocumentation from "./SkeletonDocumentation";
import LoadingOverlayDocumentation from "./LoadingOverlayDocumentation";
import ErrorBoundaryDocumentation from "./ErrorBoundaryDocumentation";
import TooltipDocumentation from "./TooltipDocumentation";
import PopoverDocumentation from "./PopoverDocumentation";
import HoverCardDocumentation from "./HoverCardDocumentation";
import ModalDocumentation from "./ModalDocumentation";
import DrawerDocumentation from "./DrawerDocumentation";
import ConfirmationDialogDocumentation from "./ConfirmationDialogDocumentation";
import LightboxDocumentation from "./LightboxDocumentation";
import CommandMenuDocumentation from "./CommandMenuDocumentation";
import FormDocumentation from "./FormDocumentation";
import FormFieldDocumentation from "./FormFieldDocumentation";
import FormBuilderDocumentation from "./FormBuilderDocumentation";
import VisualFormBuilderDocumentation from "./VisualFormBuilderDocumentation";
import RichTextEditorDocumentation from "./RichTextEditorDocumentation";
import FileUploadDocumentation from "./FileUploadDocumentation";
import FileManagerDocumentation from "./FileManagerDocumentation";
import LineChartDocumentation from "./LineChartDocumentation";
import BarChartDocumentation from "./BarChartDocumentation";
import AreaChartDocumentation from "./AreaChartDocumentation";
import PieChartDocumentation from "./PieChartDocumentation";
import DonutChartDocumentation from "./DonutChartDocumentation";
import ScatterChartDocumentation from "./ScatterChartDocumentation";
import ActivityFeedDocumentation from "./ActivityFeedDocumentation";
import DashboardHeaderDocumentation from "./DashboardHeaderDocumentation";
import DashboardToolbarDocumentation from "./DashboardToolbarDocumentation";
import DashboardPanelDocumentation from "./DashboardPanelDocumentation";
import IconLibraryDocumentation from "./IconLibraryDocumentation";
import IconUsageDocumentation from "./IconUsageDocumentation";
import IconCustomizationDocumentation from "./IconCustomizationDocumentation";

type DocumentationItem = {
  id: string;
  label: string;
  description?: string;
};

type DocumentationGroup = {
  id: string;
  label: string;
  items: DocumentationItem[];
};

const documentationGroups: DocumentationGroup[] = [
  {
    id: "getting-started",
    label: "Getting Started",
    items: [
      { id: "introduction", label: "Introduction" },
      { id: "installation", label: "Installation" },
      { id: "quick-start", label: "Quick Start" },
      { id: "theming", label: "Theme Configuration" },
      { id: "typescript", label: "TypeScript" },
    ],
  },
  {
    id: "foundations",
    label: "Foundations",
    items: [
      { id: "colors", label: "Colors" },
      { id: "spacing", label: "Spacing" },
      { id: "breakpoints", label: "Breakpoints" },
      { id: "shadows", label: "Shadows" },
      { id: "borders", label: "Borders & Radius" },
      { id: "motion", label: "Motion" },
    ],
  },
  {
    id: "general",
    label: "General",
    items: [
      { id: "button", label: "Button" },
      { id: "icon-button", label: "Icon Button" },
      { id: "typography", label: "Typography" },
      { id: "divider", label: "Divider" },
      { id: "badge", label: "Badge" },
      { id: "avatar", label: "Avatar" },
      { id: "avatar-group", label: "Avatar Group"},
    ],
  },
  {
    id: "layout",
    label: "Layout",
    items: [
      { id: "container", label: "Container" },
      { id: "grid", label: "Grid" },
      { id: "stack", label: "Stack" },
      { id: "flex", label: "Flex" },
      { id: "aspect-ratio", label: "Aspect Ratio" },
      { id: "splitter", label: "Splitter" },
      { id: "resizable-panel", label: "Resizable Panel" },
    ],
  },
  {
    id: "navigation",
    label: "Navigation",
    items: [
      { id: "breadcrumbs", label: "Breadcrumbs" },
      { id: "pagination", label: "Pagination" },
      { id: "tabs", label: "Tabs" },
      { id: "stepper", label: "Stepper" },
      { id: "menu", label: "Menu" },
      { id: "dropdown-menu", label: "Dropdown Menu" },
      { id: "navigation-menu", label: "Navigation Menu" },
      { id: "context-menu", label: "Context Menu" },
      { id: "bottom-navigation", label: "Bottom Navigation" },
      { id: "tree-navigation", label: "Tree Navigation" },
    ],
  },
  {
    id: "data-display",
    label: "Data Display",
    items: [
      { id: "table", label: "Table" },
      { id: "data-grid", label: "Data Grid" },
      { id: "list", label: "List" },
      { id: "timeline", label: "Timeline" },
      { id: "description-list", label: "Description List" },
      { id: "stat", label: "Stat" },
      { id: "image", label: "Image" },
      { id: "kanban-board", label: "Kanban Board" },
    ],
  },
  {
    id: "data-entry",
    label: "Data Entry",
    items: [
      { id: "input", label: "Input" },
      { id: "textarea", label: "Textarea" },
      { id: "select", label: "Select" },
      { id: "checkbox", label: "Checkbox" },
      { id: "radio-group", label: "Radio Group" },
      { id: "switch", label: "Switch" },
      { id: "search-input", label: "Search Input" },
      { id: "number-input", label: "Number Input" },
      { id: "date-picker", label: "Date Picker" },
      { id: "time-picker", label: "Time Picker" },
      { id: "daterange-picker", label: "Date Range Picker" },
      { id: "datetime-picker", label: "Date Time Picker" },
      { id: "autocomplete", label: "Autocomplete" },
      { id: "combobox", label: "Combobox" },
      { id: "tags-input", label: "Tags Input" },
      { id: "otp-input", label: "OTP Input" },
      { id: "slider", label: "Slider" },
      { id: "rating", label: "Rating" },
      { id: "color-picker", label: "Color Picker" },
    ],
  },
  {
    id: "feedback",
    label: "Feedback",
    items: [
      { id: "alert", label: "Alert" },
      { id: "toast", label: "Toast" },
      { id: "notification", label: "Notification" },
      { id: "callout", label: "Callout" },
      { id: "result", label: "Result" },
      { id: "empty-state", label: "Empty State" },
      { id: "status-indicator", label: "Status Indicator" },
      { id: "progress", label: "Progress" },
      { id: "spinner", label: "Spinner" },
      { id: "skeleton", label: "Skeleton" },
      { id: "loading-overlay", label: "Loading Overlay" },
      { id: "error-boundary", label: "Error Boundary" },
    ],
  },
  {
    id: "overlay",
    label: "Overlay & Floating",
    items: [
      { id: "tooltip", label: "Tooltip" },
      { id: "popover", label: "Popover" },
      { id: "hover-card", label: "Hover Card" },
      { id: "modal", label: "Modal" },
      { id: "drawer", label: "Drawer" },
      { id: "confirmation-dialog", label: "Confirmation Dialog" },
      { id: "alert-dialog", label: "Alert Dialog" },
      { id: "lightbox", label: "Lightbox" },
      { id: "command-menu", label: "Command Menu" },
    ],
  },
  {
    id: "forms-editors",
    label: "Forms & Editors",
    items: [
      { id: "form", label: "Form" },
      { id: "form-field", label: "Form Field" },
      { id: "form-builder", label: "Form Builder" },
      { id: "visual-form-builder", label: "Visual Form Builder" },
      { id: "rich-text-editor", label: "Rich Text Editor" },
      { id: "file-upload", label: "File Upload" },
      { id: "file-manager", label: "File Manager" },
    ],
  },
  {
    id: "charts",
    label: "Charts & Data Visualization",
    items: [
      { id: "line-chart", label: "Line Chart" },
      { id: "bar-chart", label: "Bar Chart" },
      { id: "area-chart", label: "Area Chart" },
      { id: "pie-chart", label: "Pie Chart" },
      { id: "donut-chart", label: "Donut Chart" },
      { id: "scatter-chart", label: "Scatter Chart" },
    ],
  },
  {
    id: "dashboard",
    label: "Dashboard",
    items: [
      { id: "activity-feed", label: "Activity Feed" },
      { id: "dashboard-header", label: "Dashboard Header" },
      { id: "dashboard-toolbar", label: "Dashboard Toolbar" },
      { id: "dashboard-panel", label: "Dashboard Panel" },
    ],
  },
  {
    id: "icons",
    label: "Icons",
    items: [
      { id: "icon-library", label: "Icon Library" },
      { id: "icon-usage", label: "Using Icons" },
      { id: "icon-customization", label: "Icon Customization" },
    ],
  },
];

const categoryDescriptions: Record<string, string> = {
  "getting-started": "Learn how to install, configure and start using Infinity UI.",
  foundations: "Explore the design tokens and visual foundations behind the library.",
  general: "Essential interface elements used throughout your applications.",
  layout: "Build responsive layouts and organize interface content.",
  navigation: "Help users move between pages, views and application sections.",
  "data-display": "Present structured information and business data.",
  "data-entry": "Collect user input with consistent and accessible controls.",
  feedback: "Communicate application status, progress and important messages.",
  overlay: "Display contextual content, dialogs and floating interface elements.",
  "forms-editors": "Build forms, edit content and manage uploaded files.",
  charts: "Visualize data with reusable chart components.",
  dashboard: "Create dashboard interfaces and information panels.",
  icons: "Browse and use the Infinity icon font library.",
};

function getItemCount() {
  return documentationGroups.reduce(
    (total, group) => total + group.items.length,
    0,
  );
}

export default function DocumentationApp() {
  const [activeItem, setActiveItem] = useState("introduction");
  const [search, setSearch] = useState("");
  const [collapsedGroups, setCollapsedGroups] = useState<string[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const filteredGroups = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return documentationGroups;
    }

    return documentationGroups
      .map((group) => {
        const matchingItems = group.items.filter((item) =>
          item.label.toLowerCase().includes(query),
        );

        const groupMatches = group.label.toLowerCase().includes(query);

        return {
          ...group,
          items: groupMatches ? group.items : matchingItems,
        };
      })
      .filter((group) => group.items.length > 0);
  }, [search]);

  const activeGroup = documentationGroups.find((group) =>
    group.items.some((item) => item.id === activeItem),
  );

  const activeDocumentationItem = activeGroup?.items.find(
    (item) => item.id === activeItem,
  );

  const isIntroduction = activeItem === "introduction";

  const toggleGroup = (groupId: string) => {
    setCollapsedGroups((current) =>
      current.includes(groupId)
        ? current.filter((id) => id !== groupId)
        : [...current, groupId],
    );
  };

  const navigateTo = (itemId: string) => {
    setActiveItem(itemId);
    setSidebarOpen(false);
    setSearch("");
  };

  return (
    <div
      className={`infinity-docs${darkMode ? " infinity-docs--dark" : ""}`}
    >
      {sidebarOpen && (
        <button
          type="button"
          className="infinity-docs__mobile-backdrop"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`infinity-docs__sidebar${
          sidebarOpen ? " infinity-docs__sidebar--open" : ""
        }`}
      >
        <div className="infinity-docs__brand">
          <div className="infinity-docs__brand-mark">∞</div>

          <div className="infinity-docs__brand-copy">
            <strong>INFINITY</strong>
            <span>UI DESIGN SYSTEM</span>
          </div>

          <button
            type="button"
            className="infinity-docs__mobile-close"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            ×
          </button>
        </div>

        <div className="infinity-docs__version">
          <span>Documentation</span>
          <span className="infinity-docs__version-number">v0.1.0</span>
        </div>

        <div className="infinity-docs__sidebar-search">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            placeholder="Search documentation..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search documentation"
          />
          <kbd>⌘ K</kbd>
        </div>

        <nav className="infinity-docs__navigation" aria-label="Documentation">
          {filteredGroups.map((group) => {
            const collapsed =
              collapsedGroups.includes(group.id) && !search.trim();

            return (
              <div className="infinity-docs__nav-group" key={group.id}>
                <button
                  type="button"
                  className="infinity-docs__nav-heading"
                  onClick={() => toggleGroup(group.id)}
                  aria-expanded={!collapsed}
                >
                  <span>{group.label}</span>
                  <span
                    className={`infinity-docs__nav-chevron${
                      collapsed ? "" : " infinity-docs__nav-chevron--open"
                    }`}
                  >
                    ›
                  </span>
                </button>

                {!collapsed && (
                  <div className="infinity-docs__nav-items">
                    {group.items.map((item) => (
                      <button
                        type="button"
                        key={item.id}
                        className={`infinity-docs__nav-item${
                          activeItem === item.id
                            ? " infinity-docs__nav-item--active"
                            : ""
                        }`}
                        onClick={() => navigateTo(item.id)}
                      >
                        <span className="infinity-docs__nav-item-dot" />
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {filteredGroups.length === 0 && (
            <div className="infinity-docs__no-results">
              <strong>No results found</strong>
              <span>Try another component or keyword.</span>
            </div>
          )}
        </nav>

        <div className="infinity-docs__sidebar-footer">
          <div className="infinity-docs__sidebar-footer-mark">∞</div>
          <div>
            <strong>Infinity Solution</strong>
            <span>Built for developers.</span>
          </div>
        </div>
      </aside>

      <div className="infinity-docs__main">
        <header className="infinity-docs__topbar">
          <div className="infinity-docs__topbar-left">
            <button
              type="button"
              className="infinity-docs__menu-button"
              aria-label="Open navigation"
              onClick={() => setSidebarOpen(true)}
            >
              <span />
              <span />
              <span />
            </button>

            <div className="infinity-docs__breadcrumb">
              <span>Documentation</span>
              <span>/</span>
              <strong>
                {activeDocumentationItem?.label ?? "Introduction"}
              </strong>
            </div>
          </div>

          <div className="infinity-docs__topbar-actions">
            <button
              type="button"
              className="infinity-docs__theme-button"
              onClick={() => setDarkMode((current) => !current)}
              aria-label={
                darkMode ? "Switch to light theme" : "Switch to dark theme"
              }
              title={darkMode ? "Light theme" : "Dark theme"}
            >
              {darkMode ? "☀" : "☾"}
            </button>

            <a
              className="infinity-docs__topbar-link"
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <span>↗</span>
            </a>
          </div>
        </header>

        <main className="infinity-docs__content">
          {isIntroduction ? (
            <>
              <section className="infinity-docs__hero">
                <div className="infinity-docs__eyebrow">
                  <span className="infinity-docs__eyebrow-line" />
                  REACT DESIGN SYSTEM
                </div>

                <h1>
                  Build better interfaces.
                  <br />
                  <span>Build with Infinity.</span>
                </h1>

                <p className="infinity-docs__hero-description">
                  A comprehensive React component library and design system
                  built to help developers create consistent, accessible and
                  scalable user interfaces.
                </p>

                <div className="infinity-docs__hero-actions">
                  <button
                    type="button"
                    className="infinity-docs__primary-button"
                    onClick={() => navigateTo("installation")}
                  >
                    Get Started <span>→</span>
                  </button>

                  <button
                    type="button"
                    className="infinity-docs__secondary-button"
                    onClick={() => navigateTo("button")}
                  >
                    Explore Components
                  </button>
                </div>

                <div className="infinity-docs__hero-meta">
                  <span>
                    <span className="infinity-docs__status-dot" />
                    React + TypeScript
                  </span>
                  <span>Reusable components</span>
                  <span>Theme-ready</span>
                </div>
              </section>

              <section className="infinity-docs__overview">
                <div className="infinity-docs__section-intro">
                  <div>
                    <span className="infinity-docs__section-eyebrow">
                      EXPLORE THE SYSTEM
                    </span>
                    <h2>Everything you need to build</h2>
                    <p>
                      Explore the foundations, components and tools that make
                      up the Infinity UI design system.
                    </p>
                  </div>

                  <div className="infinity-docs__component-count">
                    <strong>{getItemCount()}</strong>
                    <span>Documentation entries</span>
                  </div>
                </div>

                <div className="infinity-docs__category-grid">
                  {documentationGroups
                    .filter(
                      (group) =>
                        ![
                          "getting-started",
                          "foundations",
                          "icons",
                        ].includes(group.id),
                    )
                    .map((group, index) => (
                      <button
                        type="button"
                        className="infinity-docs__category-card"
                        key={group.id}
                        onClick={() => navigateTo(group.items[0].id)}
                      >
                        <div className="infinity-docs__category-card-top">
                          <span className="infinity-docs__category-number">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="infinity-docs__category-arrow">
                            ↗
                          </span>
                        </div>

                        <h3>{group.label}</h3>
                        <p>
                          {categoryDescriptions[group.id] ??
                            "Explore this section of Infinity UI."}
                        </p>

                        <span className="infinity-docs__category-count">
                          {group.items.length} entries
                        </span>
                      </button>
                    ))}
                </div>
              </section>

              <section className="infinity-docs__getting-started">
                <div>
                  <span className="infinity-docs__section-eyebrow">
                    READY TO BEGIN?
                  </span>
                  <h2>Start building with Infinity UI.</h2>
                  <p>
                    Follow the installation guide and create your first
                    interface using the component library.
                  </p>
                </div>

                <button
                  type="button"
                  className="infinity-docs__primary-button"
                  onClick={() => navigateTo("installation")}
                >
                  Read Installation Guide →
                </button>
              </section>
            </>
            ) : activeItem === "button" ? (
            <ButtonDocumentation />
            ) : activeItem === "badge" ? (
            <BadgeDocumentation />
            ) : activeItem === "avatar" ? (
            <AvatarDocumentation />
            ) : activeItem === "icon-button" ? (
                <IconButtonDocumentation/>
            ) : activeItem === "divider" ?(
                <DividerDocumentation/>
            ) : activeItem === "typography" ? (
                <TypographyDocumentation/>
            ) : activeItem === "avatar-group" ? (
                <AvatarGroupDocumentation/>
            ) : activeItem === "container" ? (
                <ContainerDocumentation/>
            ) : activeItem === "grid" ? (
                <GridDocumentation/>
            ) : activeItem === "stack" ? (
                <StackDocumentation/>
            ) : activeItem === "flex" ? (
                <FlexDocumentation/>
            ) : activeItem === "aspect-ratio" ? (
                <AspectRatioDocumentation/>
            ) : activeItem === "splitter" ? (
                <SplitterDocumentation/>
            ) : activeItem === "resizable-panel" ? (
                <ResizablePanelDocumentation/>
            ) : activeItem === "breadcrumbs" ? (
                <BreadcrumbsDocumentation/>
            ) : activeItem === "pagination" ? (
                <PaginationDocumentation/>
            ) : activeItem === "tabs" ? (
                <TabsDocumentation/>
            ) : activeItem === "stepper" ? (
                <StepperDocumentation/>
            ) : activeItem === "menu" ? (
                <MenuDocumentation/>
            ) : activeItem === "dropdown-menu" ? (
                <DropdownMenuDocumentation/>
            ) : activeItem === "navigation-menu" ? (
                <NavigationMenuDocumentation/>
            ) : activeItem === "context-menu" ? (
                <ContextMenuDocumentation/>
            ) : activeItem === "bottom-navigation" ? (
                <BottomNavigationDocumentation/>
            ) : activeItem === "tree-navigation" ? (
                <TreeNavigationDocumentation/>
            ) : activeItem === "table" ? (
                <TableDocumentation/>
            ) : activeItem === "data-grid" ? (
                <DataGridDocumentation/>
            ) : activeItem === "list" ? (
                <ListDocumentation/>
            ) : activeItem === "timeline" ? (
                <TimelineDocumentation/>
            ) : activeItem === "description-list" ? (
                <DescriptionListDocumentation/>
            ) : activeItem === "stat" ? (
                <StatDocumentation/>
            ) : activeItem === "image" ? (
                <ImageDocumentation/>
            ) : activeItem === "kanban-board" ? (
                <KanbanBoardDocumentation/>
            ) : activeItem === "input" ? (
              <InputDocumentation />
            ) : activeItem === "checkbox" ? (
              <CheckboxDocumentation />
            ) : activeItem === "textarea" ? (
              <TextAreaDocumentation />
            ) : activeItem === "select" ? (
              <SelectDocumentation />
            ) : activeItem === "radio-group" ? (
              <RadioGroupDocumentation />
            ) : activeItem === "switch" ? (
              <SwitchDocumentation />
            ) : activeItem === "search-input" ? (
              <SearchInputDocumentation />
            ) : activeItem === "number-input" ? (
              <NumberInputDocumentation />
            ) : activeItem === "date-picker" ? (
              <DatePickerDocumentation />
            ) : activeItem === "time-picker" ? (
              <TimePickerDocumentation />
            ) : activeItem === "daterange-picker" ? (
              <DateRangePickerDocumentation />
            ) : activeItem === "datetime-picker" ? (
              <DateTimePickerDocumentation />
            ) : activeItem === "autocomplete" ? (
              <AutoCompleteDocumentation />
            ) : activeItem === "combobox" ? (
              <ComboboxDocumentation />
            ) : activeItem === "tags-input" ? (
              <TagsInputDocumentation />
            ) : activeItem === "otp-input" ? (
              <OTPInputDocumentation />
            ) : activeItem === "slider" ? (
              <SliderDocumentation />
            ) : activeItem === "rating" ? (
              <RatingDocumentation />
            ) : activeItem === "color-picker" ? (
              <ColorPickerDocumentation />
            ) : activeItem === "alert" ? (
              <AlertDocumentation />
            ) : activeItem === "alert-dialog" ? (
              <AlertDialogDocumentation />
            ) : activeItem === "toast" ? (
              <ToastDocumentation />
            ) : activeItem === "notification" ? (
              <NotificationDocumentation />
            ) : activeItem === "callout" ? (
              <CalloutDocumentation />
            ) : activeItem === "result" ? (
              <ResultDocumentation />
            ) : activeItem === "empty-state" ? (
              <EmptyStateDocumentation />
            ) : activeItem === "status-indicator" ? (
              <StatusIndicatorDocumentation />
            ) : activeItem === "progress" ? (
              <ProgressDocumentation />
            ) : activeItem === "spinner" ? (
              <SpinnerDocumentation />
            ) : activeItem === "skeleton" ? (
              <SkeletonDocumentation />
            ) : activeItem === "loading-overlay" ? (
              <LoadingOverlayDocumentation />
            ) : activeItem === "error-boundary" ? (
              <ErrorBoundaryDocumentation />
            ) : activeItem === "popover" ? (
              <PopoverDocumentation />
            ) : activeItem === "tooltip" ? (
              <TooltipDocumentation />
            ) : activeItem === "hover-card" ? (
              <HoverCardDocumentation />
            ) : activeItem === "modal" ? (
              <ModalDocumentation />
            ) : activeItem === "drawer" ? (
              <DrawerDocumentation />
            ) : activeItem === "confirmation-dialog" ? (
              <ConfirmationDialogDocumentation />
            ) : activeItem === "lightbox" ? (
              <LightboxDocumentation />
            ) : activeItem === "command-menu" ? (
              <CommandMenuDocumentation />
            ) : activeItem === "form" ? (
              <FormDocumentation />
            ) : activeItem === "form-field" ? (
              <FormFieldDocumentation />
            ) : activeItem === "form-builder" ? (
              <FormBuilderDocumentation />
            ) : activeItem === "visual-form-builder" ? (
              <VisualFormBuilderDocumentation />
            ) : activeItem === "rich-text-editor" ? (
              <RichTextEditorDocumentation />
            ) : activeItem === "file-upload" ? (
              <FileUploadDocumentation />
            ) : activeItem === "file-manager" ? (
              <FileManagerDocumentation />
            ) : activeItem === "line-chart" ? (
              <LineChartDocumentation />
            ) : activeItem === "bar-chart" ? (
              <BarChartDocumentation />
            ) : activeItem === "area-chart" ? (
              <AreaChartDocumentation />
            ) : activeItem === "pie-chart" ? (
              <PieChartDocumentation />
            ) : activeItem === "donut-chart" ? (
              <DonutChartDocumentation />
            ) : activeItem === "scatter-chart" ? (
              <ScatterChartDocumentation />
            ) : activeItem === "activity-feed" ? (
              <ActivityFeedDocumentation />
            ) : activeItem === "dashboard-header" ? (
              <DashboardHeaderDocumentation />
            ) : activeItem === "dashboard-toolbar" ? (
              <DashboardToolbarDocumentation />
            ) : activeItem === "dashboard-panel" ? (
              <DashboardPanelDocumentation />
            ) : activeItem === "icon-library" ? (
              <IconLibraryDocumentation />
            ) : activeItem === "icon-usage" ? (
              <IconUsageDocumentation />
            ) : activeItem === "icon-customization" ? (
              <IconCustomizationDocumentation />
            ) : (
            <section className="infinity-docs__placeholder">
              <div className="infinity-docs__placeholder-icon">∞</div>
              <span className="infinity-docs__section-eyebrow">
                DOCUMENTATION SECTION
              </span>
              <h1>{activeDocumentationItem?.label ?? "Documentation"}</h1>
              <p>
                This documentation page will contain the component overview,
                interactive examples, implementation code and API reference.
              </p>
              <div className="infinity-docs__placeholder-note">
                <strong>Documentation page structure</strong>
                <span>Overview and description</span>
                <span>Live interactive preview</span>
                <span>Copyable implementation examples</span>
                <span>Props and TypeScript API reference</span>
              </div>
              <button
                type="button"
                className="infinity-docs__secondary-button"
                onClick={() => navigateTo("introduction")}
              >
                ← Back to Introduction
              </button>
            </section>
          )}

          <footer className="infinity-docs__footer">
            <span>© {new Date().getFullYear()} Infinity Solution</span>
            <span>Infinity UI Documentation</span>
          </footer>
        </main>
      </div>
    </div>
  );
}