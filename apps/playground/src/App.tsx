
import { useState, type ChangeEvent } from "react";
import {
  InfinityIcon,
  iconNames,
} from "@infinity/icons";

import "@infinity/icons/style.css";
import {
  Button,
  Input,
  Checkbox,
  RadioGroup,
  Switch,
  Textarea,
  Badge,
  Avatar,
  AvatarGroup,
  Divider,
  Skeleton,
  Spinner,
  Progress,
  IconButton,
  Tooltip,
  Alert,
  Card,
  Accordion,
  Tabs,
  Breadcrumbs,
  Pagination,
  Stepper,
  Menu,
  DropdownMenu,
  NavigationMenu,
  ContextMenu,
  Toast,
  Notification,
  EmptyState,
  Callout,
  Result,
  StatusIndicator,
  LoadingOverlay,
  ErrorBoundary,
  Modal,
  Drawer,
  Popover,
  HoverCard,
  ConfirmationDialog,
  AlertDialog, 
  Form,
  FormField,
  InputGroup,
  Label,
  SearchInput,
  NumberInput,
  DatePicker,
  TimePicker,
  DateRangePicker,
  DateTimePicker,
  Calendar,
  Autocomplete,
  Combobox,
  TagsInput,
  OTPInput,
  HelperText,
  MentionInput,
  CheckboxGroup,
  Transfer,
  Cascader,
  FileUpload,
  ColorPicker,
  Rating,
  SliderRange,
  DataGrid,
  ValidationMessage,
  Timeline,
  DescriptionList,
  Stat,
  List,
  Table,
  Grid,
  Image,
  Stack,
  Flex, 
  FlexItem,
  Container,
  AspectRatio,
  Splitter,
  CodeBlock,
  Portal,
  CopyButton,
  VisuallyHidden,
  ScrollArea,
  ResizablePanel,
  RichTextEditor,
  FormBuilder,
  VisualFormBuilder,
  FileManager,
  LineChart,
  BarChart,
  AreaChart,
  PieChart,
  DonutChart,
  ScatterChart,
  ActivityFeed,
  DashboardToolbar,
  DashboardHeader,
  DashboardPanel,
  KanbanBoard,
  type KanbanColumn,
  Lightbox,
  type LightboxImage,
  CommandMenu,
  type CommandMenuEntry,
  BottomNavigation,
  type BottomNavigationItem,
  TreeNavigation,
  type TreeNavigationItem,
  Select,
  type SelectOption,
  type SelectValue,
} from "@infinity/ui";

type Theme = "light" | "dark";

const countryOptions: SelectOption[] = [
  { label: "Pakistan", value: "pk" },
  { label: "United Kingdom", value: "uk" },
  { label: "United States", value: "us" },
  { label: "United Arab Emirates", value: "uae" },
  { label: "Canada", value: "ca" },
  { label: "Australia", value: "au" },
  { label: "Germany", value: "de" },
  { label: "France", value: "fr" },
  { label: "Japan", value: "jp" },
  { label: "India", value: "in" },
  {
    label: "Unavailable country",
    value: "unavailable",
    disabled: true,
  },
];
const navigationItems = [
  {
    id: "home",
    label: "Home",
    href: "#home",
  },
  {
    id: "products",
    label: "Products",
    children: [
      {
        id: "all-products",
        label: "All Products",
        href: "#products",
      },
      {
        id: "categories",
        label: "Categories",
        href: "#categories",
      },
      {
        id: "new-arrivals",
        label: "New Arrivals",
        href: "#new-arrivals",
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    children: [
      {
        id: "web-development",
        label: "Web Development",
        href: "#web-development",
      },
      {
        id: "consulting",
        label: "Consulting",
        href: "#consulting",
      },
    ],
  },
  {
    id: "about",
    label: "About",
    href: "#about",
  },
  {
    id: "contact",
    label: "Contact",
    href: "#contact",
  },
  {
  id: "status-indicator",
  label: "Status Indicator",
  category: "Feedback",
},
{
  id: "loading-overlay",
  label: "Loading Overlay",
  category: "Feedback",
},
{
  id: "error-boundary",
  label: "Error Boundary",
  category: "Feedback",
},
];

const commandItems: CommandMenuEntry[] = [
  {
    id: "navigation",
    label: "Go to Dashboard",
    description: "Open the main dashboard",
    icon: "🏠",
    keywords: ["home", "main", "overview"],
    onSelect: () => console.log("Dashboard opened"),
  },
  {
    id: "projects",
    label: "Open Projects",
    description: "View your projects",
    icon: "📁",
    keywords: ["work", "tasks"],
    onSelect: () => console.log("Projects opened"),
  },
  {
    id: "settings",
    label: "Open Settings",
    description: "Manage application settings",
    icon: "⚙️",
    keywords: ["preferences", "configuration"],
    onSelect: () => console.log("Settings opened"),
  },
  {
    id: "separator-1",
    type: "separator",
  },
  {
    id: "create-project",
    label: "Create New Project",
    description: "Start a new project",
    icon: "➕",
    keywords: ["add", "new"],
    onSelect: () => console.log("Create project"),
  },
  {
    id: "invite",
    label: "Invite Team Member",
    description: "Invite someone to your workspace",
    icon: "👥",
    keywords: ["team", "user", "member"],
    onSelect: () => console.log("Invite team member"),
  },
  {
    id: "separator-2",
    type: "separator",
  },
  {
    id: "logout",
    label: "Sign Out",
    icon: "🚪",
    danger: true,
    keywords: ["logout", "exit"],
    onSelect: () => console.log("Signed out"),
  },
];

const bottomNavigationItems: BottomNavigationItem[] = [
  {
    id: "home",
    label: "Home",
    icon: "🏠",
  },
  {
    id: "search",
    label: "Search",
    icon: "🔍",
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: "🔔",
    badge: "3",
  },
  {
    id: "profile",
    label: "Profile",
    icon: "👤",
  },
];


const treeNavigationItems: TreeNavigationItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "🏠",
  },
  {
    id: "projects",
    label: "Projects",
    icon: "📁",
    badge: "8",
    children: [
      {
        id: "active-projects",
        label: "Active Projects",
        children: [
          {
            id: "project-alpha",
            label: "Project Alpha",
          },
          {
            id: "project-beta",
            label: "Project Beta",
          },
        ],
      },
      {
        id: "archived-projects",
        label: "Archived Projects",
      },
    ],
  },
  {
    id: "team",
    label: "Team",
    icon: "👥",
    children: [
      {
        id: "members",
        label: "Members",
        badge: "12",
      },
      {
        id: "invitations",
        label: "Invitations",
      },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    icon: "⚙️",
    children: [
      {
        id: "profile-settings",
        label: "Profile",
      },
      {
        id: "security-settings",
        label: "Security",
      },
    ],
  },
  {
    id: "disabled-item",
    label: "Unavailable",
    icon: "🔒",
    disabled: true,
  },
];
const lightboxImages: LightboxImage[] = [
  {
    src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600",
    alt: "Mountain lake surrounded by mountains",
    caption: "Mountain landscape",
  },
  {
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600",
    alt: "Beautiful natural landscape",
    caption: "Nature and open landscapes",
  },
  {
    src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1600",
    alt: "Sunrise over a green landscape",
    caption: "Sunrise in the countryside",
  },
];
const countryOptionsautocomplete = [
  { label: "Pakistan", value: "pk" },
  { label: "United States", value: "us" },
  { label: "United Kingdom", value: "uk" },
  { label: "Canada", value: "ca" },
  { label: "Australia", value: "au" },
  { label: "Germany", value: "de" },
  { label: "France", value: "fr" },
  {
    label: "India",
    value: "in",
    disabled: true,
    description: "Currently unavailable",
  },
];
const departmentOptions = [
  {
    label: "Engineering",
    value: "engineering",
    description: "Software development and infrastructure",
  },
  {
    label: "Marketing",
    value: "marketing",
    description: "Marketing and brand management",
  },
  {
    label: "Sales",
    value: "sales",
    description: "Sales and customer relationships",
  },
  {
    label: "Human Resources",
    value: "hr",
    description: "People and recruitment",
  },
  {
    label: "Finance",
    value: "finance",
    description: "Accounting and financial management",
  },
  {
    label: "Administration",
    value: "administration",
    disabled: true,
    description: "Currently unavailable",
  },
];

const mentionOptions = [
  {
    label: "Hammad Ali",
    value: "hammad",
    description: "Frontend Developer",
  },
  {
    label: "Sarah Ahmed",
    value: "sarah",
    description: "Project Manager",
  },
  {
    label: "John Smith",
    value: "john",
    description: "Backend Developer",
  },
  {
    label: "Ayesha Khan",
    value: "ayesha",
    description: "UI/UX Designer",
  },
  {
    label: "Michael Brown",
    value: "michael",
    description: "Product Manager",
  },
];


export default function App() {
  const [theme, setTheme] = useState<Theme>("light");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [country, setCountry] = useState<SelectValue>("pk");

const [searchCountry, setSearchCountry] =
  useState<SelectValue>("");

const [countries, setCountries] = useState<SelectValue>([
  "pk",
  "uk",
]);

const [department, setDepartment] = useState<SelectValue>("");

const [loadingDemo, setLoadingDemo] = useState(true);
const [termsAccepted, setTermsAccepted] = useState(false);
const [notificationsEnabled, setNotificationsEnabled] = useState(true);
const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
  "analytics",
]);
const [selectedPlan, setSelectedPlan] = useState("pro");

const [billingCycle, setBillingCycle] = useState("monthly");

const [selectedPayment, setSelectedPayment] = useState("card");

const [emailNotifications, setEmailNotifications] = useState(true);
const [darkMode, setDarkMode] = useState(false);
const [maintenanceMode, setMaintenanceMode] = useState(false);
const [marketingEmails, setMarketingEmails] = useState(false);
const [message, setMessage] = useState("");
const [controlledDescription, setControlledDescription] = useState(
  "This is a controlled textarea."
);
const [checkoutStep, setCheckoutStep] = useState(1);
const [verticalStep, setVerticalStep] = useState(2);
const [dropdownOpen, setDropdownOpen] = useState(false);
const [commandMenuOpen, setCommandMenuOpen] = useState(false);  
const [basicModalOpen, setBasicModalOpen] = useState(false);
const [footerModalOpen, setFooterModalOpen] = useState(false);
const [largeModalOpen, setLargeModalOpen] = useState(false);
const [strictModalOpen, setStrictModalOpen] = useState(false);
const [rightDrawerOpen, setRightDrawerOpen] = useState(false);
const [leftDrawerOpen, setLeftDrawerOpen] = useState(false);
const [topDrawerOpen, setTopDrawerOpen] = useState(false);
const [bottomDrawerOpen, setBottomDrawerOpen] = useState(false);
const [controlledPopoverOpen, setControlledPopoverOpen] = useState(false);
const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
const [deleted, setDeleted] = useState(false);

const [infoAlertOpen, setInfoAlertOpen] = useState(false);
const [successAlertOpen, setSuccessAlertOpen] = useState(false);
const [warningAlertOpen, setWarningAlertOpen] = useState(false);
const [dangerAlertOpen, setDangerAlertOpen] = useState(false);
const [lightboxOpen, setLightboxOpen] = useState(false);
const [singleImageLightboxOpen, setSingleImageLightboxOpen] =  useState(false);
const [formSubmitted, setFormSubmitted] = useState(false);
const [selectedTime, setSelectedTime] = useState("09:30");
const [bookingRange, setBookingRange] = useState({
  startDate: "2026-12-28",
  endDate: "2027-01-05",
});
const [selectedDateTime, setSelectedDateTime] =
  useState("2026-12-28T14:30");
const [calendarDate, setCalendarDate] = useState("2026-12-28");
const [calendarMonth, setCalendarMonth] = useState("2026-06");
const [calendarYear, setCalendarYear] = useState("2026");
const [selectedCountry, setSelectedCountry] = useState("");
const [singleDepartment, setSingleDepartment] =
  useState("");

const [multipleDepartments, setMultipleDepartments] =
  useState<string[]>(["engineering", "marketing"]);
  const [skills, setSkills] = useState<string[]>([
  "React",
  "TypeScript",
  "Next.js",
]);

const [categories, setCategories] = useState<string[]>([]);

const [limitedTags, setLimitedTags] = useState<string[]>([
  "Frontend",
  "Backend",
]);
const [verificationCode, setVerificationCode] = useState("");
const [alphanumericCode, setAlphanumericCode] = useState("");
const [comment, setComment] = useState("");


const toggleFeature = (feature: string) => {
  setSelectedFeatures((current) =>
    current.includes(feature)
      ? current.filter((item) => item !== feature)
      : [...current, feature]
  );
};
const accordionItems = [
  {
    value: "account",
    title: "Account Settings",
    content: (
      <p>
        Manage your account details, profile information,
        and personal preferences.
      </p>
    ),
  },
  {
    value: "security",
    title: "Security",
    content: (
      <p>
        Configure your password, two-factor authentication,
        and security preferences.
      </p>
    ),
  },
  {
    value: "notifications",
    title: "Notifications",
    content: (
      <p>
        Choose which email and application notifications
        you would like to receive.
      </p>
    ),
  },
  {
    value: "billing",
    title: "Billing",
    content: (
      <p>
        Manage payment methods, invoices, and subscriptions.
      </p>
    ),
  },
];

const tabItems = [
  {
    value: "overview",
    label: "Overview",
    content: (
      <div>
        <h3>Overview</h3>
        <p>View your account overview and recent activity.</p>
      </div>
    ),
  },
  {
    value: "profile",
    label: "Profile",
    content: (
      <div>
        <h3>Profile</h3>
        <p>Manage your personal details and profile information.</p>
      </div>
    ),
  },
  {
    value: "settings",
    label: "Settings",
    content: (
      <div>
        <h3>Settings</h3>
        <p>Configure your account preferences.</p>
      </div>
    ),
  },
  {
    value: "disabled",
    label: "Disabled",
    content: <p>This tab is disabled.</p>,
    disabled: true,
  },
];

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Electronics", href: "/products/electronics" },
  { label: "Laptops" },
];

const longBreadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Store", href: "/store" },
  { label: "Products", href: "/products" },
  { label: "Electronics", href: "/electronics" },
  { label: "Computers", href: "/computers" },
  { label: "Laptops" },
];


  return (
    <main className="playground" data-infinity-theme={theme}>
      <header className="playground-header">
        <div>
          <span className="eyebrow">INFINITY SOLUTION</span>
          <h1>Infinity UI</h1>
          <p>Component playground and design system preview.</p>
        </div>

        {/* <Button
          variant="secondary"
          onClick={() =>
            setTheme(theme === "light" ? "dark" : "light")
          }
        >
          Switch to {theme === "light" ? "dark" : "light"}
        </Button> */}
        <Switch
        label={theme === "light" ? "Light Mode" : "Dark Mode"}
        description={theme === "light" ? "Enable the dark appearance." : "Enable the light appearance."}
        checked={theme === "dark"}
         onCheckedChange={(checked) =>
            setTheme(checked ? "dark" : "light")
        }
      />
      </header>

      <section className="component-section">
        <div className="section-heading">
          <span className="eyebrow">COMPONENT 001</span>
          <h2>Button</h2>
          <p>Interactive button styles and states.</p>
        </div>

        <div className="demo-group">
          <h3>Variants</h3>
          <div className="demo-row">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
          </div>
        </div>

        <div className="demo-group">
          <h3>Sizes</h3>
          <div className="demo-row">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </div>

        <div className="demo-group">
          <h3>States</h3>
          <div className="demo-row">
            <Button>Default</Button>
            <Button disabled>Disabled</Button>
            <Button loading>Loading</Button>
          </div>
        </div>

        <div className="demo-group">
          <h3>Icons and content</h3>
          <div className="demo-row">
            <Button leadingIcon="+">Create project</Button>
            <Button variant="secondary" trailingIcon="→">
              Continue
            </Button>
          </div>
        </div>

        <div className="demo-group">
          <h3>Full width</h3>
          <Button fullWidth>Full-width button</Button>
        </div>
      </section>

      <section className="component-section">
        <div className="section-heading">
          <span className="eyebrow">COMPONENT 002</span>
          <h2>Input</h2>
          <p>Input fields, validation, sizes and states.</p>
        </div>

        <div className="demo-grid">
          <div className="demo-group">
            <h3>Basic input</h3>
            <Input
              label="Full name"
              placeholder="Enter your full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              helperText="Enter your first and last name."
            />
            <p className="demo-value">
              Current value: {name || "Nothing entered"}
            </p>
          </div>

          <div className="demo-group">
            <h3>Email input</h3>
            <Input
              label="Email address"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="demo-group">
            <h3>Password input</h3>
            <Input
            label="Password"
            type="password"
            passwordToggle
            placeholder="Enter password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            helperText="Use the Show button to reveal your password."
            />
          </div>

          <div className="demo-group">
            <h3>Input sizes</h3>
            <div className="input-stack">
              <Input size="sm" placeholder="Small input" />
              <Input size="md" placeholder="Medium input" />
              <Input size="lg" placeholder="Large input" />
            </div>
          </div>

          <div className="demo-group">
            <h3>Validation states</h3>
            <div className="input-stack">
              <Input
                label="Error"
                status="error"
                defaultValue="invalid-email"
                errorMessage="Please enter a valid email address."
              />
              <Input
                label="Success"
                status="success"
                defaultValue="hello@example.com"
                helperText="Email address looks good."
              />
            </div>
          </div>

          <div className="demo-group">
            <h3>Disabled and read-only</h3>
            <div className="input-stack">
              <Input
                label="Disabled"
                disabled
                defaultValue="Disabled value"
              />
              <Input
                label="Read only"
                readOnly
                defaultValue="Read-only value"
              />
            </div>
          </div>

          <div className="demo-group">
            <h3>Leading and trailing content</h3>
            <div className="input-stack">
              <Input
                label="Website"
                placeholder="yourwebsite.com"
                leadingContent="https://"
              />
              <Input
                label="Amount"
                type="number"
                placeholder="0.00"
                trailingContent="USD"
              />
            </div>
          </div>
        </div>
      </section>
      
    <section className="component-section">
    <div className="section-heading">
        <span className="eyebrow">COMPONENT 003</span>
        <h2>Select</h2>
        <p>Selection, searching, multi-select and dropdown states.</p>
    </div>

    <div className="demo-grid">
        <div className="demo-group">
        <h3>Basic single selection</h3>
        <Select
            label="Country"
            options={countryOptions}
            value={country}
            onValueChange={setCountry}
            placeholder="Choose a country"
            helperText="Select your country."
        />
        <p className="demo-value">
            Selected value: {String(country)}
        </p>
        </div>

        <div className="demo-group">
        <h3>Searchable selection</h3>
        <Select
            label="Search country"
            options={countryOptions}
            value={searchCountry}
            onValueChange={setSearchCountry}
            searchable
            clearable
            placeholder="Search and select a country"
        />
        </div>

        <div className="demo-group">
        <h3>Multiple selection</h3>
        <Select
            label="Countries"
            options={countryOptions}
            multiple
            searchable
            clearable
            value={countries}
            onValueChange={setCountries}
            placeholder="Choose multiple countries"
            helperText="You can select more than one."
        />
        <p className="demo-value">
            Selected: {Array.isArray(countries)
            ? countries.join(", ") || "None"
            : countries}
        </p>
        </div>

        <div className="demo-group">
        <h3>Disabled option</h3>
        <Select
            label="Country"
            options={countryOptions}
            searchable
            placeholder="Unavailable country cannot be selected"
        />
        </div>

        <div className="demo-group">
        <h3>Validation error</h3>
        <Select
            label="Department"
            options={[
            { label: "Development", value: "development" },
            { label: "Design", value: "design" },
            { label: "Marketing", value: "marketing" },
            ]}
            value={department}
            onValueChange={setDepartment}
            errorMessage="Please select a department."
            placeholder="Select department"
        />
        </div>

        <div className="demo-group">
        <h3>Disabled Select</h3>
        <Select
            label="Country"
            options={countryOptions}
            defaultValue="pk"
            disabled
        />
        </div>

        <div className="demo-group">
        <h3>Loading state</h3>
        <Select
            label="Available options"
            options={countryOptions}
            loading={dropdownOpen}
            placeholder="Loading..."
        />
        <Button
            variant="secondary"
            size="sm"
            onClick={() => setDropdownOpen((current) => !current)}
        >
            Toggle loading
        </Button>
        </div>

        <div className="demo-group">
        <h3>Different sizes</h3>
        <div className="input-stack">
            <Select
            size="sm"
            options={countryOptions}
            placeholder="Small select"
            />
            <Select
            size="md"
            options={countryOptions}
            placeholder="Medium select"
            />
            <Select
            size="lg"
            options={countryOptions}
            placeholder="Large select"
            />
        </div>
        </div>
    </div>
    </section>
    
<section className="component-section">
  <div className="section-heading">
    <div>
      <h2>Checkbox</h2>
      <p>Selection controls for independent choices and preferences.</p>
    </div>
  </div>

  <div className="demo-grid">
    <div className="demo-group checkbox-demo-group">
      <h3>Basic</h3>
      <Checkbox label="Accept terms and conditions" />
      <Checkbox label="Subscribe to newsletter" defaultChecked />
      <Checkbox
        label="Disabled option"
        disabled
        defaultChecked
      />
    </div>

    <div className="demo-group checkbox-demo-group">
      <h3>Sizes</h3>
      <Checkbox label="Small checkbox" size="sm" defaultChecked />
      <Checkbox label="Medium checkbox" size="md" defaultChecked />
      <Checkbox label="Large checkbox" size="lg" defaultChecked />
    </div>

    <div className="demo-group checkbox-demo-group">
      <h3>Description and validation</h3>
      <Checkbox
        label="Enable email notifications"
        description="Receive updates and important account notifications."
        checked={notificationsEnabled}
        onChange={(event) =>
          setNotificationsEnabled(event.target.checked)
        }
      />

      <Checkbox
        label="Accept the privacy policy"
        errorMessage="You must accept the privacy policy."
      />
    </div>

    <div className="demo-group checkbox-demo-group">
      <h3>Controlled selection</h3>
      <Checkbox
        label="Accept terms"
        checked={termsAccepted}
        onChange={(event) => setTermsAccepted(event.target.checked)}
      />

      <p className="demo-value">
        Terms accepted: {termsAccepted ? "Yes" : "No"}
      </p>
    </div>

    <div className="demo-group checkbox-demo-group">
      <h3>Multiple selections</h3>

      <Checkbox
        label="Analytics"
        checked={selectedFeatures.includes("analytics")}
        onChange={() => toggleFeature("analytics")}
      />

      <Checkbox
        label="Reports"
        checked={selectedFeatures.includes("reports")}
        onChange={() => toggleFeature("reports")}
      />

      <Checkbox
        label="Team management"
        checked={selectedFeatures.includes("team")}
        onChange={() => toggleFeature("team")}
      />

      <p className="demo-value">
        Selected: {selectedFeatures.length
          ? selectedFeatures.join(", ")
          : "None"}
      </p>
    </div>

    <div className="demo-group checkbox-demo-group">
      <h3>Indeterminate</h3>
      <Checkbox
        label="Partially selected"
        indeterminate
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <div>
      <h2>Radio Group</h2>
      <p>Single-selection controls with flexible layouts and states.</p>
    </div>
  </div>

  <div className="demo-grid">

    <div className="demo-group">
      <h3>Basic selection</h3>

      <RadioGroup
        name="basic-plan"
        options={[
          { label: "Basic", value: "basic" },
          { label: "Professional", value: "pro" },
          { label: "Enterprise", value: "enterprise" },
        ]}
        defaultValue="pro"
      />
    </div>

    <div className="demo-group">
      <h3>Controlled selection</h3>

      <RadioGroup
        label="Choose your plan"
        name="controlled-plan"
        value={selectedPlan}
        onValueChange={setSelectedPlan}
        options={[
          {
            label: "Basic",
            value: "basic",
            description: "For personal projects.",
          },
          {
            label: "Professional",
            value: "pro",
            description: "For growing businesses.",
          },
          {
            label: "Enterprise",
            value: "enterprise",
            description: "For larger organizations.",
          },
        ]}
      />

      <p className="demo-value">
        Selected plan: {selectedPlan}
      </p>
    </div>

    <div className="demo-group">
      <h3>Horizontal layout</h3>

      <RadioGroup
        label="Billing frequency"
        name="billing-cycle"
        orientation="horizontal"
        value={billingCycle}
        onValueChange={setBillingCycle}
        options={[
          { label: "Monthly", value: "monthly" },
          { label: "Yearly", value: "yearly" },
          { label: "Lifetime", value: "lifetime" },
        ]}
      />

      <p className="demo-value">
        Billing: {billingCycle}
      </p>
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <RadioGroup
        label="Small"
        size="sm"
        name="size-small"
        defaultValue="one"
        options={[
          { label: "Option one", value: "one" },
          { label: "Option two", value: "two" },
        ]}
      />

      <RadioGroup
        label="Medium"
        size="md"
        name="size-medium"
        defaultValue="one"
        options={[
          { label: "Option one", value: "one" },
          { label: "Option two", value: "two" },
        ]}
      />

      <RadioGroup
        label="Large"
        size="lg"
        name="size-large"
        defaultValue="one"
        options={[
          { label: "Option one", value: "one" },
          { label: "Option two", value: "two" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Disabled options</h3>

      <RadioGroup
        name="disabled-option"
        defaultValue="available"
        options={[
          { label: "Available", value: "available" },
          {
            label: "Unavailable",
            value: "unavailable",
            disabled: true,
          },
          { label: "Another option", value: "another" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Disabled group</h3>

      <RadioGroup
        label="Payment method"
        name="disabled-payment"
        defaultValue="card"
        disabled
        options={[
          { label: "Credit card", value: "card" },
          { label: "Bank transfer", value: "bank" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Helper and error messages</h3>

      <RadioGroup
        label="Payment method"
        name="payment-method"
        value={selectedPayment}
        onValueChange={setSelectedPayment}
        helperText="Choose your preferred payment method."
        options={[
          { label: "Credit card", value: "card" },
          { label: "Bank transfer", value: "bank" },
          { label: "Cash", value: "cash" },
        ]}
      />

      <RadioGroup
        label="Account type"
        name="account-error"
        errorMessage="Please select an account type."
        options={[
          { label: "Personal", value: "personal" },
          { label: "Business", value: "business" },
        ]}
      />
    </div>

  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Switch</h2>
    <p>
      Toggle controls for enabling and disabling settings.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Switches</h3>

      <Switch label="Default switch" />
      <Switch label="Initially enabled" defaultChecked />
      <Switch label="Disabled switch" disabled />
      <Switch label="Disabled and enabled" disabled defaultChecked />
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <Switch size="sm" label="Small switch" defaultChecked />
      <Switch size="md" label="Medium switch" defaultChecked />
      <Switch size="lg" label="Large switch" defaultChecked />
    </div>

    <div className="demo-group">
      <h3>Controlled Switches</h3>

      <Switch
        label="Email notifications"
        description="Receive notifications when someone contacts you."
        checked={emailNotifications}
        onCheckedChange={setEmailNotifications}
      />

      <Switch
        label="Dark mode"
        description="Enable the dark appearance."
        checked={darkMode}
        onCheckedChange={setDarkMode}
      />

      <Switch
        label="Maintenance mode"
        checked={maintenanceMode}
        onCheckedChange={setMaintenanceMode}
      />

      <p className="demo-value">
        Email notifications: {emailNotifications ? "Enabled" : "Disabled"}
      </p>
      <p className="demo-value">
        Dark mode: {darkMode ? "Enabled" : "Disabled"}
      </p>
      <p className="demo-value">
        Maintenance mode: {maintenanceMode ? "Enabled" : "Disabled"}
      </p>
    </div>

    <div className="demo-group">
      <h3>Descriptions and Messages</h3>

      <Switch
        label="Marketing emails"
        description="Receive product updates and special offers."
        checked={marketingEmails}
        onCheckedChange={setMarketingEmails}
      />

      <Switch
        label="Automatic backups"
        description="Your data will be backed up automatically."
        defaultChecked
        helperText="Last backup: today."
      />

      <Switch
        label="Required setting"
        required
        errorMessage="This setting must be enabled."
      />
    </div>

    <div className="demo-group">
      <h3>Full Width</h3>

      <Switch
        fullWidth
        label="Enable two-factor authentication"
        description="Add another layer of security to your account."
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Textarea</h2>
    <p>
      Multiline text inputs with validation, character counting,
      and flexible resizing.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Textareas</h3>

      <Textarea
        label="Message"
        placeholder="Write your message..."
      />

      <Textarea
        label="Description"
        defaultValue="This textarea has an initial value."
      />

      <Textarea
        label="Disabled"
        disabled
        defaultValue="This field is disabled."
      />

      <Textarea
        label="Read only"
        readOnly
        defaultValue="This field cannot be edited."
      />
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <Textarea
        size="sm"
        label="Small"
        placeholder="Small textarea"
      />

      <Textarea
        size="md"
        label="Medium"
        placeholder="Medium textarea"
      />

      <Textarea
        size="lg"
        label="Large"
        placeholder="Large textarea"
      />
    </div>

    <div className="demo-group">
      <h3>Controlled Textarea</h3>

      <Textarea
        label="Your message"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Type something..."
        helperText="This value is controlled by React state."
        showCharacterCount
        maxLength={200}
        fullWidth
      />

      <p className="demo-value">
        Characters entered: {message.length}
      </p>

      <Button
        variant="outline"
        size="sm"
        onClick={() => setMessage("")}
      >
        Clear message
      </Button>
    </div>

    <div className="demo-group">
      <h3>Controlled Value Updates</h3>

      <Textarea
        label="Editable description"
        value={controlledDescription}
        onChange={(event) =>
          setControlledDescription(event.target.value)
        }
        showCharacterCount
        fullWidth
      />

      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          setControlledDescription("Updated programmatically!")
        }
      >
        Update value externally
      </Button>
    </div>

    <div className="demo-group">
      <h3>Validation and Status</h3>

      <Textarea
        label="Error state"
        errorMessage="Please enter a valid message."
        placeholder="Enter message..."
      />

      <Textarea
        label="Success state"
        status="success"
        defaultValue="Your message looks good."
      />

      <Textarea
        label="Helper text"
        helperText="Please provide a detailed description."
        placeholder="Enter description..."
      />
    </div>

    <div className="demo-group">
      <h3>Character Count</h3>

      <Textarea
        label="Short description"
        placeholder="Maximum 100 characters"
        maxLength={100}
        showCharacterCount
      />

      <Textarea
        label="Unlimited description"
        placeholder="No character limit"
        showCharacterCount
      />
    </div>

    <div className="demo-group">
      <h3>Resize Options</h3>

      <Textarea
        label="No resize"
        resize="none"
        placeholder="Cannot resize this textarea"
      />

      <Textarea
        label="Vertical resize"
        resize="vertical"
        placeholder="Resize vertically"
      />

      <Textarea
        label="Both directions"
        resize="both"
        placeholder="Resize horizontally and vertically"
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Badge</h2>
    <p>
      Compact labels for statuses, categories, and metadata.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Variants</h3>

      <div className="demo-row">
        <Badge variant="neutral">Neutral</Badge>
        <Badge variant="primary">Primary</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="danger">Danger</Badge>
        <Badge variant="info">Info</Badge>
      </div>
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <div className="demo-row">
        <Badge size="sm">Small</Badge>
        <Badge size="md">Medium</Badge>
        <Badge size="lg">Large</Badge>
      </div>
    </div>

    <div className="demo-group">
      <h3>Pill Badges</h3>

      <div className="demo-row">
        <Badge pill variant="neutral">Neutral</Badge>
        <Badge pill variant="primary">Primary</Badge>
        <Badge pill variant="success">Active</Badge>
        <Badge pill variant="warning">Pending</Badge>
        <Badge pill variant="danger">Rejected</Badge>
      </div>
    </div>

    <div className="demo-group">
      <h3>Status Indicators</h3>

      <div className="demo-row">
        <Badge dot variant="success">Online</Badge>
        <Badge dot variant="warning">Away</Badge>
        <Badge dot variant="danger">Offline</Badge>
        <Badge dot variant="info">Processing</Badge>
        <Badge dot variant="neutral">Unknown</Badge>
      </div>
    </div>

    <div className="demo-group">
      <h3>Combined Sizes and Variants</h3>

      <div className="demo-row">
        <Badge size="sm" pill dot variant="success">
          Active
        </Badge>

        <Badge size="md" pill dot variant="warning">
          Pending
        </Badge>

        <Badge size="lg" pill dot variant="danger">
          Failed
        </Badge>
      </div>
    </div>

    <div className="demo-group">
      <h3>Real-World Examples</h3>

      <div className="demo-row">
        <Badge variant="success">Published</Badge>
        <Badge variant="warning">Draft</Badge>
        <Badge variant="danger">Archived</Badge>
        <Badge variant="primary">New</Badge>
        <Badge variant="info">Updated</Badge>
      </div>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Avatar</h2>
    <p>
      User profile images, initials, and presence indicators.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Sizes</h3>

      <div className="demo-row">
        <Avatar name="Hammad Ali" size="xs" />
        <Avatar name="Hammad Ali" size="sm" />
        <Avatar name="Hammad Ali" size="md" />
        <Avatar name="Hammad Ali" size="lg" />
        <Avatar name="Hammad Ali" size="xl" />
        <Avatar name="Hammad Ali" size="2xl" />
      </div>
    </div>

    <div className="demo-group">
      <h3>Image Avatars</h3>

      <div className="demo-row">
        <Avatar
          src="https://i.pravatar.cc/150?img=12"
          name="John Doe"
          size="lg"
        />

        <Avatar
          src="https://i.pravatar.cc/150?img=47"
          name="Sarah Smith"
          size="lg"
        />

        <Avatar
          src="https://i.pravatar.cc/150?img=33"
          name="Alex Morgan"
          size="lg"
        />
      </div>
    </div>

    <div className="demo-group">
      <h3>Shapes</h3>

      <div className="demo-row">
        <Avatar name="John Doe" size="lg" shape="circle" />
        <Avatar name="John Doe" size="lg" shape="square" />
      </div>
    </div>

    <div className="demo-group">
      <h3>Presence Status</h3>

      <div className="demo-row">
        <Avatar name="Online User" status="online" showStatus size="lg" />
        <Avatar name="Away User" status="away" showStatus size="lg" />
        <Avatar name="Busy User" status="busy" showStatus size="lg" />
        <Avatar name="Offline User" status="offline" showStatus size="lg" />
      </div>
    </div>

    <div className="demo-group">
      <h3>Custom Initials</h3>

      <div className="demo-row">
        <Avatar initials="HA" size="lg" />
        <Avatar initials="JD" size="lg" />
        <Avatar initials="SM" size="lg" />
      </div>
    </div>

    <div className="demo-group">
      <h3>Fallback</h3>

      <div className="demo-row">
        <Avatar
          src="https://invalid.example/avatar.jpg"
          name="John Doe"
          size="lg"
        />

        <Avatar
          fallback="IS"
          name="Infinity Solution"
          size="lg"
        />

        <Avatar size="lg" />
      </div>
    </div>

    <div className="demo-group">
      <h3>Combined Examples</h3>

      <div className="demo-row">
        <Avatar
          src="https://i.pravatar.cc/150?img=12"
          name="John Doe"
          size="xl"
          status="online"
          showStatus
        />

        <Avatar
          name="Sarah Smith"
          size="xl"
          status="away"
          showStatus
        />

        <Avatar
          initials="AM"
          size="xl"
          shape="square"
          status="busy"
          showStatus
        />
      </div>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Avatar Group</h2>
    <p>
      Display multiple users with overlapping avatars and overflow counts.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Avatar Group</h3>

      <AvatarGroup>
        <Avatar name="John Doe" />
        <Avatar name="Sarah Smith" />
        <Avatar name="Alex Morgan" />
        <Avatar name="David Wilson" />
      </AvatarGroup>
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <div className="demo-row">
        <AvatarGroup size="xs">
          <Avatar name="John Doe" size="xs" />
          <Avatar name="Sarah Smith" size="xs" />
          <Avatar name="Alex Morgan" size="xs" />
        </AvatarGroup>

        <AvatarGroup size="sm">
          <Avatar name="John Doe" size="sm" />
          <Avatar name="Sarah Smith" size="sm" />
          <Avatar name="Alex Morgan" size="sm" />
        </AvatarGroup>

        <AvatarGroup size="md">
          <Avatar name="John Doe" size="md" />
          <Avatar name="Sarah Smith" size="md" />
          <Avatar name="Alex Morgan" size="md" />
        </AvatarGroup>

        <AvatarGroup size="lg">
          <Avatar name="John Doe" size="lg" />
          <Avatar name="Sarah Smith" size="lg" />
          <Avatar name="Alex Morgan" size="lg" />
        </AvatarGroup>
      </div>
    </div>

    <div className="demo-group">
      <h3>Maximum Visible Avatars</h3>

      <AvatarGroup max={3}>
        <Avatar name="John Doe" />
        <Avatar name="Sarah Smith" />
        <Avatar name="Alex Morgan" />
        <Avatar name="David Wilson" />
        <Avatar name="Emily Brown" />
        <Avatar name="Michael Lee" />
      </AvatarGroup>
    </div>

    <div className="demo-group">
      <h3>Different Overlap Spacing</h3>

      <div className="demo-row">
        <AvatarGroup spacing={4}>
          <Avatar name="John Doe" />
          <Avatar name="Sarah Smith" />
          <Avatar name="Alex Morgan" />
        </AvatarGroup>

        <AvatarGroup spacing={12}>
          <Avatar name="John Doe" />
          <Avatar name="Sarah Smith" />
          <Avatar name="Alex Morgan" />
        </AvatarGroup>

        <AvatarGroup spacing={18}>
          <Avatar name="John Doe" />
          <Avatar name="Sarah Smith" />
          <Avatar name="Alex Morgan" />
        </AvatarGroup>
      </div>
    </div>

    <div className="demo-group">
      <h3>Image Avatars</h3>

      <AvatarGroup max={4} size="lg">
        <Avatar
          src="https://i.pravatar.cc/150?img=12"
          name="John Doe"
          size="lg"
        />
        <Avatar
          src="https://i.pravatar.cc/150?img=47"
          name="Sarah Smith"
          size="lg"
        />
        <Avatar
          src="https://i.pravatar.cc/150?img=33"
          name="Alex Morgan"
          size="lg"
        />
        <Avatar
          src="https://i.pravatar.cc/150?img=11"
          name="David Wilson"
          size="lg"
        />
        <Avatar
          src="https://i.pravatar.cc/150?img=44"
          name="Emily Brown"
          size="lg"
        />
        <Avatar
          src="https://i.pravatar.cc/150?img=15"
          name="Michael Lee"
          size="lg"
        />
      </AvatarGroup>
    </div>

    <div className="demo-group">
      <h3>Team Members</h3>

      <div className="demo-row">
        <AvatarGroup max={4} size="md">
          <Avatar name="John Doe" status="online" showStatus />
          <Avatar name="Sarah Smith" status="away" showStatus />
          <Avatar name="Alex Morgan" status="busy" showStatus />
          <Avatar name="David Wilson" status="online" showStatus />
          <Avatar name="Emily Brown" status="offline" showStatus />
        </AvatarGroup>

        <span className="demo-value">
          Project team
        </span>
      </div>
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <div>
      <h2>Divider</h2>
      <p>Separate content with horizontal and vertical dividers.</p>
    </div>
  </div>

  <div className="demo-group">
    <h3>Horizontal</h3>

    <div>
      <p>Content above</p>
      <Divider />
      <p>Content below</p>
    </div>
  </div>

  <div className="demo-group">
    <h3>Variants</h3>

    <div className="input-stack">
      <Divider variant="solid" />
      <Divider variant="dashed" />
      <Divider variant="dotted" />
    </div>
  </div>

  <div className="demo-group">
    <h3>Content</h3>

    <div className="input-stack">
      <Divider>OR</Divider>
      <Divider variant="dashed">Continue with another option</Divider>
    </div>
  </div>

  <div className="demo-group">
    <h3>Spacing</h3>

    <div>
      <p>Spacing: none</p>
      <Divider spacing="none" />
      <p>Spacing: small</p>
      <Divider spacing="sm" />
      <p>Spacing: medium</p>
      <Divider spacing="md" />
      <p>Spacing: large</p>
      <Divider spacing="lg" />
      <p>End</p>
    </div>
  </div>

  <div className="demo-group">
    <h3>Vertical</h3>

    <div
      style={{
        display: "flex",
        alignItems: "center",
        minHeight: 48,
      }}
    >
      <span>Home</span>
      <Divider orientation="vertical" spacing="sm" />
      <span>Products</span>
      <Divider orientation="vertical" spacing="sm" />
      <span>Contact</span>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <div>
      <h2>Skeleton</h2>
      <p>Loading placeholders for content that is not ready yet.</p>
    </div>
  </div>

  <div className="demo-group">
    <h3>Shapes</h3>

    <div className="demo-row" style={{ alignItems: "center" }}>
      <Skeleton variant="text" width={180} />
      <Skeleton variant="circular" />
      <Skeleton variant="rectangular" width={120} height={80} />
      <Skeleton variant="rounded" width={120} height={80} />
    </div>
  </div>

  <div className="demo-group">
    <h3>Animations</h3>

    <div className="input-stack">
      <Skeleton animation="pulse" width="100%" height={18} />
      <Skeleton animation="wave" width="100%" height={18} />
      <Skeleton animation="none" width="100%" height={18} />
    </div>
  </div>

  <div className="demo-group">
    <h3>Text loading</h3>

    <div className="input-stack" style={{ maxWidth: 480 }}>
      <Skeleton variant="text" width="45%" />
      <Skeleton variant="text" width="100%" />
      <Skeleton variant="text" width="95%" />
      <Skeleton variant="text" width="72%" />
    </div>
  </div>

  <div className="demo-group">
    <h3>Profile loading</h3>

    <div className="demo-row" style={{ alignItems: "center" }}>
      <Skeleton variant="circular" width={48} height={48} />

      <div className="input-stack" style={{ flex: 1 }}>
        <Skeleton variant="text" width="35%" />
        <Skeleton variant="text" width="60%" />
      </div>
    </div>
  </div>

  <div className="demo-group">
    <h3>Card loading</h3>

    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        maxWidth: 360,
        padding: 16,
        border: "1px solid var(--ds-border)",
        borderRadius: 12,
      }}
    >
      <Skeleton variant="rounded" width="100%" height={150} />

      <div className="input-stack">
        <Skeleton variant="text" width="65%" height={20} />
        <Skeleton variant="text" width="100%" />
        <Skeleton variant="text" width="85%" />
      </div>

      <div className="demo-row">
        <Skeleton variant="rounded" width={90} height={32} />
        <Skeleton variant="rounded" width={90} height={32} />
      </div>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <div>
      <h2>Spinner</h2>
      <p>Loading indicators for asynchronous operations.</p>
    </div>
  </div>

  <div className="demo-group">
    <h3>Sizes</h3>

    <div className="demo-row">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner size="xl" />
    </div>
  </div>

  <div className="demo-group">
    <h3>Variants</h3>

    <div className="demo-row">
      <Spinner variant="primary" />
      <Spinner variant="current" />
      <div
        style={{
          background: "var(--ds-primary)",
          padding: 12,
          borderRadius: 8,
        }}
      >
        <Spinner variant="white" />
      </div>
    </div>
  </div>

  <div className="demo-group">
    <h3>Custom thickness</h3>

    <div className="demo-row">
      <Spinner thickness={2} />
      <Spinner thickness={3} />
      <Spinner thickness={5} />
    </div>
  </div>

  <div className="demo-group">
    <h3>Loading messages</h3>

    <div className="demo-row">
      <Spinner label="Loading profile" />
      <span>Loading profile...</span>
    </div>

    <div className="demo-row">
      <Spinner label="Saving changes" />
      <span>Saving changes...</span>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <div>
      <h2>Progress</h2>
      <p>Display the completion status of an operation.</p>
    </div>
  </div>

  <div className="demo-group">
    <h3>Basic progress</h3>

    <div className="input-stack">
      <Progress value={25} />
      <Progress value={50} />
      <Progress value={75} />
      <Progress value={100} />
    </div>
  </div>

  <div className="demo-group">
    <h3>With labels and percentage</h3>

    <div className="input-stack">
      <Progress
        value={35}
        label="Uploading files"
        showValue
      />

      <Progress
        value={68}
        label="Installing application"
        showValue
      />

      <Progress
        value={90}
        label="Processing data"
        showValue
      />
    </div>
  </div>

  <div className="demo-group">
    <h3>Sizes</h3>

    <div className="input-stack">
      <Progress value={65} size="sm" />
      <Progress value={65} size="md" />
      <Progress value={65} size="lg" />
      <Progress value={65} size="xl" />
    </div>
  </div>

  <div className="demo-group">
    <h3>Variants</h3>

    <div className="input-stack">
      <Progress value={70} variant="primary" showValue />
      <Progress value={70} variant="success" showValue />
      <Progress value={70} variant="danger" showValue />
    </div>
  </div>

  <div className="demo-group">
    <h3>Indeterminate</h3>

    <div className="input-stack">
      <Progress indeterminate label="Loading data" />
      <Progress
        indeterminate
        label="Processing request"
        variant="success"
      />
    </div>
  </div>

  <div className="demo-group">
    <h3>Custom range</h3>

    <Progress
      value={75}
      min={0}
      max={150}
      label="75 of 150 items"
      showValue
    />
  </div>

<div className="demo-group">
  <h3>Additional Colors</h3>

  <Progress value={70} variant="warning" showValue />
  <Progress value={70} variant="info" showValue />
</div>

<div className="demo-group">
  <h3>Appearances</h3>

  <Progress value={65} appearance="default" />
  <Progress value={65} appearance="striped" />
  <Progress value={65} appearance="rounded" />
</div>

<div className="demo-group">
  <h3>Helper Text</h3>

  <Progress
    value={75}
    label="Uploading files"
    showValue
    helperText="75 MB of 100 MB uploaded."
  />
</div>

<div className="demo-group">
  <h3>Custom Formatter</h3>

  <Progress
    value={35}
    max={50}
    label="Completed tasks"
    showValue
    valueFormatter={(value, percentage) =>
      `${value}/50 (${percentage}%)`
    }
  />
</div>

<div className="demo-group">
  <h3>Custom Label</h3>

  <Progress
    value={80}
    label={
      <span>
        Database synchronization <strong>in progress</strong>
      </span>
    }
    showValue
  />
</div>

</section>

<section className="component-section">
  <div className="section-heading">
    <div>
      <h2>Icon Button</h2>
      <p>Compact buttons for icon-based actions.</p>
    </div>
  </div>

  <div className="demo-group">
    <h3>Variants</h3>

    <div className="demo-row">
      <IconButton icon="+" label="Add" variant="primary" />
      <IconButton icon="+" label="Add" variant="secondary" />
      <IconButton icon="+" label="Add" variant="outline" />
      <IconButton icon="+" label="Add" variant="ghost" />
      <IconButton icon="×" label="Delete" variant="destructive" />
    </div>
  </div>

  <div className="demo-group">
    <h3>Sizes</h3>

    <div className="demo-row">
      <IconButton icon="+" label="Add" size="sm" />
      <IconButton icon="+" label="Add" size="md" />
      <IconButton icon="+" label="Add" size="lg" />
      <IconButton icon="+" label="Add" size="xl" />
    </div>
  </div>

  <div className="demo-group">
    <h3>Loading</h3>

    <div className="demo-row">
      <IconButton icon="+" label="Adding" loading />
      <IconButton
        icon="✓"
        label="Saving"
        variant="primary"
        loading
      />
    </div>
  </div>

  <div className="demo-group">
    <h3>Disabled</h3>

    <div className="demo-row">
      <IconButton icon="+" label="Add" disabled />
      <IconButton icon="×" label="Delete" disabled variant="destructive" />
    </div>
  </div>

  <div className="demo-group">
    <h3>Tooltips</h3>

    <div className="demo-row">
      <IconButton icon="✎" label="Edit" tooltip="Edit item" />
      <IconButton icon="⌫" label="Delete" tooltip="Delete item" />
      <IconButton icon="⚙" label="Settings" tooltip="Open settings" />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <div>
      <h2>Tooltip</h2>
      <p>Provide contextual information on hover and focus.</p>
    </div>
  </div>

  <div className="demo-group">
    <h3>Placements</h3>

    <div
      className="demo-row"
      style={{
        justifyContent: "center",
        gap: 48,
        padding: 60,
      }}
    >
      <Tooltip content="Tooltip above" placement="top">
        <Button variant="outline">Top</Button>
      </Tooltip>

      <Tooltip content="Tooltip below" placement="bottom">
        <Button variant="outline">Bottom</Button>
      </Tooltip>

      <Tooltip content="Tooltip on the left" placement="left">
        <Button variant="outline">Left</Button>
      </Tooltip>

      <Tooltip content="Tooltip on the right" placement="right">
        <Button variant="outline">Right</Button>
      </Tooltip>
    </div>
  </div>

  <div className="demo-group">
    <h3>Custom delay</h3>

    <div className="demo-row">
      <Tooltip content="Appears immediately" delay={0}>
        <Button variant="secondary">No delay</Button>
      </Tooltip>

      <Tooltip content="Appears after one second" delay={1000}>
        <Button variant="secondary">1 second delay</Button>
      </Tooltip>
    </div>
  </div>

  <div className="demo-group">
    <h3>Without arrow</h3>

    <Tooltip content="This tooltip has no arrow" showArrow={false}>
      <Button variant="outline">No arrow</Button>
    </Tooltip>
  </div>

  <div className="demo-group">
    <h3>Disabled</h3>

    <Tooltip content="You should not see this" disabled>
      <Button variant="outline">Disabled tooltip</Button>
    </Tooltip>
  </div>

  <div className="demo-group">
    <h3>Custom content</h3>

    <Tooltip
      content={
        <span>
          <strong>Helpful information</strong>
          {" "}Additional context for this action.
        </span>
      }
    >
      <Button variant="ghost">Hover for details</Button>
    </Tooltip>
  </div>
</section>


<section className="component-section">
  <div className="section-heading">
    <div>
      <h2>Alert</h2>
      <p>Communicate important information and feedback.</p>
    </div>
  </div>

  <div className="demo-group">
    <h3>Variants</h3>

    <div className="input-stack">
      <Alert variant="info" title="Information" icon="ℹ">
        Your account information has been updated.
      </Alert>

      <Alert variant="success" title="Success" icon="✓">
        Your changes have been saved successfully.
      </Alert>

      <Alert variant="warning" title="Warning" icon="⚠">
        Your subscription will expire soon.
      </Alert>

      <Alert variant="danger" title="Error" icon="!">
        Something went wrong. Please try again.
      </Alert>
    </div>
  </div>

  <div className="demo-group">
    <h3>Sizes</h3>

    <div className="input-stack">
      <Alert size="sm" title="Small alert">
        Compact notification message.
      </Alert>

      <Alert size="md" title="Medium alert">
        Standard notification message.
      </Alert>

      <Alert size="lg" title="Large alert">
        Larger notification message with additional spacing.
      </Alert>
    </div>
  </div>

  <div className="demo-group">
    <h3>Dismissible</h3>

    <Alert
      variant="success"
      title="Profile updated"
      dismissible
      icon="✓"
    >
      This alert can be dismissed.
    </Alert>
  </div>

  <div className="demo-group">
    <h3>Without title</h3>

    <Alert variant="info">
      This is a simple informational message without a title.
    </Alert>
  </div>

  <div className="demo-group">
    <h3>With actions</h3>

    <Alert
      variant="warning"
      title="Unsaved changes"
      icon="⚠"
      action={
        <Button size="sm" variant="outline">
          Review changes
        </Button>
      }
    >
      You have changes that have not been saved.
    </Alert>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Card</h2>
    <p>Semantic cards with colored headers and clean content surfaces.</p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Default</h3>

      <Card
        header={<span>Account Overview</span>}
        footer={<Button size="sm">View Account</Button>}
      >
        <p>Your account information and activity will appear here.</p>
      </Card>
    </div>

    <div className="demo-group">
      <h3>Info</h3>

      <Card variant="info" header="Information">
        <p>This is an informational message for the user.</p>
      </Card>
    </div>

    <div className="demo-group">
      <h3>Success</h3>

      <Card variant="success" header="Payment Successful">
        <p>Your payment has been processed successfully.</p>
      </Card>
    </div>

    <div className="demo-group">
      <h3>Warning</h3>

      <Card variant="warning" header="Attention Required">
        <p>Your subscription will expire soon. Please renew it.</p>
      </Card>
    </div>

    <div className="demo-group">
      <h3>Danger</h3>

      <Card variant="danger" header="Payment Failed">
        <p>We could not process your payment. Please try again.</p>
      </Card>
    </div>

    <div className="demo-group">
      <h3>Padding sizes</h3>

      <div className="input-stack">
        <Card padding="sm" variant="info" header="Small">
          Small padding
        </Card>

        <Card padding="md" variant="success" header="Medium">
          Medium padding
        </Card>

        <Card padding="lg" variant="danger" header="Large">
          Large padding
        </Card>
      </div>
    </div>
  </div>
</section>



<section className="component-section">
  <div className="section-heading">
    <h2>Accordion</h2>
    <p>Expandable content sections with single and multiple modes.</p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Single mode</h3>

      <Accordion items={accordionItems} mode="single" />
    </div>

    <div className="demo-group">
      <h3>Multiple mode</h3>

      <Accordion
        items={accordionItems}
        mode="multiple"
      />
    </div>

    <div className="demo-group">
      <h3>Default open</h3>

      <Accordion
        items={accordionItems}
        mode="single"
        defaultValue="security"
      />
    </div>

    <div className="demo-group">
      <h3>Non-collapsible single mode</h3>

      <Accordion
        items={accordionItems}
        mode="single"
        defaultValue="account"
        collapsible={false}
      />
    </div>

    <div className="demo-group">
      <h3>Disabled item</h3>

      <Accordion
        items={[
          ...accordionItems.slice(0, 2),
          {
            value: "disabled",
            title: "Disabled Section",
            content: <p>This section cannot be opened.</p>,
            disabled: true,
          },
          ...accordionItems.slice(2),
        ]}
      />
    </div>

<div className="demo-group">
  <h3>Filled background</h3>

  <Accordion
    items={accordionItems}
    variant="filled"
  />
</div>

<div className="demo-group">
  <h3>Separated items</h3>

  <Accordion
    items={accordionItems}
    variant="separated"
  />
</div>

<div className="demo-group">
  <h3>Info accordion</h3>

  <Accordion
    items={accordionItems}
    color="info"
  />
</div>

<div className="demo-group">
  <h3>Success accordion</h3>

  <Accordion
    items={accordionItems}
    color="success"
  />
</div>

<div className="demo-group">
  <h3>Warning accordion</h3>

  <Accordion
    items={accordionItems}
    color="warning"
  />
</div>

<div className="demo-group">
  <h3>Danger accordion</h3>

  <Accordion
    items={accordionItems}
    color="danger"
  />
</div>

  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Tabs</h2>
    <p>Organize content into accessible tabbed sections.</p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Underline</h3>
      <Tabs items={tabItems} variant="underline" />
    </div>

    <div className="demo-group">
      <h3>Pills</h3>
      <Tabs items={tabItems} variant="pills" />
    </div>

    <div className="demo-group">
      <h3>Default</h3>
      <Tabs items={tabItems} variant="default" />
    </div>

    <div className="demo-group">
      <h3>Vertical</h3>
      <Tabs
        items={tabItems}
        orientation="vertical"
        variant="pills"
      />
    </div>

    <div className="demo-group">
      <h3>Full width</h3>
      <Tabs
        items={tabItems}
        fullWidth
        variant="pills"
      />
    </div>

    <div className="demo-group">
      <h3>Semantic colors</h3>
      <div className="input-stack">
        <Tabs items={tabItems} color="info" />
        <Tabs items={tabItems} color="success" />
        <Tabs items={tabItems} color="danger" />
      </div>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Breadcrumbs</h2>
    <p>Navigation paths that show the current page hierarchy.</p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Default</h3>
      <Breadcrumbs items={breadcrumbItems} />
    </div>

    <div className="demo-group">
      <h3>Custom separator</h3>
      <Breadcrumbs
        items={breadcrumbItems}
        separator=">"
      />
    </div>

    <div className="demo-group">
      <h3>Pills</h3>
      <Breadcrumbs
        items={breadcrumbItems}
        variant="pills"
      />
    </div>

    <div className="demo-group">
      <h3>Minimal</h3>
      <Breadcrumbs
        items={breadcrumbItems}
        variant="minimal"
      />
    </div>

    <div className="demo-group">
      <h3>Semantic colors</h3>
      <div className="input-stack">
        <Breadcrumbs items={breadcrumbItems} color="primary" />
        <Breadcrumbs items={breadcrumbItems} color="success" />
        <Breadcrumbs items={breadcrumbItems} color="danger" />
      </div>
    </div>

    <div className="demo-group">
      <h3>Compact navigation</h3>
      <Breadcrumbs
        items={longBreadcrumbItems}
        maxItems={3}
      />
    </div>

    <div className="demo-group">
      <h3>Different sizes</h3>
      <div className="input-stack">
        <Breadcrumbs items={breadcrumbItems} size="sm" />
        <Breadcrumbs items={breadcrumbItems} size="md" />
        <Breadcrumbs items={breadcrumbItems} size="lg" />
      </div>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Pagination</h2>
    <p>Navigate through large collections of records and data.</p>
  </div>

  <div className="input-stack">
    <div className="demo-group">
      <h3>Default</h3>
      <Pagination totalItems={250} pageSize={10} />
    </div>

    <div className="demo-group">
      <h3>With item count</h3>
      <Pagination
        totalItems={250}
        pageSize={10}
        showItemCount
      />
    </div>

    <div className="demo-group">
      <h3>First and last controls</h3>
      <Pagination
        totalItems={500}
        pageSize={10}
        showFirstLast
      />
    </div>

    <div className="demo-group">
      <h3>Page size selector</h3>
      <Pagination
        totalItems={250}
        pageSize={10}
        showPageSize
        showItemCount
      />
    </div>

    <div className="demo-group">
      <h3>Pills</h3>
      <Pagination
        totalItems={200}
        variant="pills"
      />
    </div>

    <div className="demo-group">
      <h3>Outline</h3>
      <Pagination
        totalItems={200}
        variant="outline"
      />
    </div>

    <div className="demo-group">
      <h3>Semantic colors</h3>
      <div className="input-stack">
        <Pagination totalItems={100} color="primary" />
        <Pagination totalItems={100} color="success" />
        <Pagination totalItems={100} color="danger" />
      </div>
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>
      <div className="input-stack">
        <Pagination totalItems={100} size="sm" />
        <Pagination totalItems={100} size="md" />
        <Pagination totalItems={100} size="lg" />
      </div>
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>
      <Pagination totalItems={100} disabled />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Stepper</h2>
    <p>Multi-step progress indicators for forms and workflows.</p>
  </div>

  <div className="demo-group">
    <h3>Horizontal - Default</h3>

    <Stepper
      currentStep={checkoutStep}
      onStepChange={setCheckoutStep}
      clickable
      steps={[
        {
          label: "Account",
          description: "Create your account",
        },
        {
          label: "Details",
          description: "Enter your information",
        },
        {
          label: "Payment",
          description: "Choose payment method",
        },
        {
          label: "Complete",
          description: "Review and finish",
        },
      ]}
    />

    <div className="demo-row">
      <button
        className="demo-button"
        onClick={() =>
          setCheckoutStep((step) => Math.max(0, step - 1))
        }
      >
        Previous
      </button>

      <button
        className="demo-button"
        onClick={() =>
          setCheckoutStep((step) => Math.min(3, step + 1))
        }
      >
        Next
      </button>
    </div>
  </div>

  <div className="demo-group">
    <h3>Horizontal - Circles</h3>

    <Stepper
      defaultStep={1}
      variant="circles"
      steps={[
        { label: "Personal" },
        { label: "Address" },
        { label: "Review" },
        { label: "Finish" },
      ]}
    />
  </div>

  <div className="demo-group">
    <h3>Horizontal - Compact</h3>

    <Stepper
      defaultStep={2}
      variant="compact"
      showDescriptions={false}
      steps={[
        { label: "Step One" },
        { label: "Step Two" },
        { label: "Step Three" },
        { label: "Step Four" },
      ]}
    />
  </div>

  <div className="demo-group">
    <h3>Vertical Stepper</h3>

    <Stepper
      orientation="vertical"
      currentStep={verticalStep}
      onStepChange={setVerticalStep}
      clickable
      steps={[
        {
          label: "Order placed",
          description: "Your order has been received.",
        },
        {
          label: "Processing",
          description: "Your order is being prepared.",
        },
        {
          label: "Shipped",
          description: "Your package is on its way.",
        },
        {
          label: "Delivered",
          description: "Your order has arrived.",
        },
      ]}
    />
  </div>

  <div className="demo-group">
    <h3>Success Theme</h3>

    <Stepper
      defaultStep={2}
      color="success"
      steps={[
        { label: "Created" },
        { label: "Approved" },
        { label: "Published" },
      ]}
    />
  </div>

  <div className="demo-group">
    <h3>Error State</h3>

    <Stepper
      defaultStep={1}
      steps={[
        {
          label: "Account",
          description: "Account information saved.",
        },
        {
          label: "Verification",
          description: "Please check your information.",
          status: "error",
        },
        {
          label: "Confirmation",
          description: "Waiting for verification.",
        },
      ]}
    />
  </div>

  <div className="demo-group">
    <h3>Optional and Disabled Steps</h3>

    <Stepper
      defaultStep={1}
      clickable
      steps={[
        { label: "Required step" },
        { label: "Additional details", optional: true },
        { label: "Unavailable step", disabled: true },
        { label: "Finish" },
      ]}
    />
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Menu</h2>
    <p>Reusable action menus with keyboard navigation and semantic states.</p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Default Menu</h3>

      <Menu
        items={[
          {
            id: "profile",
            label: "My Profile",
            description: "View your account",
            icon: "👤",
            onSelect: () => console.log("Profile selected"),
          },
          {
            id: "settings",
            label: "Settings",
            description: "Manage preferences",
            icon: "⚙️",
            onSelect: () => console.log("Settings selected"),
          },
          {
            id: "billing",
            label: "Billing",
            icon: "💳",
            onSelect: () => console.log("Billing selected"),
          },
          {
            id: "separator-1",
            type: "separator",
          },
          {
            id: "logout",
            label: "Log out",
            icon: "↪",
            danger: true,
            onSelect: () => console.log("Logout selected"),
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Bordered Menu</h3>

      <Menu
        variant="bordered"
        items={[
          {
            id: "dashboard",
            label: "Dashboard",
            icon: "📊",
            shortcut: "⌘ D",
          },
          {
            id: "projects",
            label: "Projects",
            icon: "📁",
            shortcut: "⌘ P",
          },
          {
            id: "team",
            label: "Team Members",
            icon: "👥",
          },
          {
            id: "separator-2",
            type: "separator",
          },
          {
            id: "help",
            label: "Help Center",
            icon: "❔",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Compact Menu</h3>

      <Menu
        variant="compact"
        size="sm"
        items={[
          { id: "edit", label: "Edit", shortcut: "Ctrl + E" },
          { id: "duplicate", label: "Duplicate" },
          { id: "archive", label: "Archive" },
          { id: "separator-3", type: "separator" },
          { id: "delete", label: "Delete", danger: true },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Primary Menu</h3>

      <Menu
        color="primary"
        items={[
          { id: "overview", label: "Overview" },
          { id: "analytics", label: "Analytics" },
          { id: "reports", label: "Reports" },
          { id: "integrations", label: "Integrations" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Disabled Items</h3>

      <Menu
        items={[
          { id: "available", label: "Available action" },
          {
            id: "unavailable",
            label: "Unavailable action",
            disabled: true,
          },
          { id: "another", label: "Another action" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Large Menu</h3>

      <Menu
        size="lg"
        items={[
          {
            id: "account",
            label: "Account settings",
            description: "Update your personal details",
            icon: "👤",
          },
          {
            id: "security",
            label: "Security",
            description: "Passwords and authentication",
            icon: "🔒",
          },
          {
            id: "notifications",
            label: "Notifications",
            description: "Manage notification preferences",
            icon: "🔔",
          },
        ]}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Dropdown Menu</h2>
    <p>Contextual action menus with flexible positioning and dismissal.</p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Dropdown</h3>

      <DropdownMenu
        trigger="Actions"
        items={[
          {
            id: "edit",
            label: "Edit",
            icon: "✏️",
            onSelect: () => console.log("Edit selected"),
          },
          {
            id: "duplicate",
            label: "Duplicate",
            icon: "📋",
            onSelect: () => console.log("Duplicate selected"),
          },
          {
            id: "delete",
            type: "separator",
          },
          {
            id: "remove",
            label: "Delete",
            icon: "🗑️",
            danger: true,
            onSelect: () => console.log("Delete selected"),
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Right Aligned</h3>

      <DropdownMenu
        trigger="Account"
        align="end"
        items={[
          { id: "profile", label: "My Profile" },
          { id: "settings", label: "Settings" },
          { id: "billing", label: "Billing" },
          { id: "logout", label: "Log out", danger: true },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Top Placement</h3>

      <DropdownMenu
        trigger="Open Above"
        placement="top"
        items={[
          { id: "one", label: "First option" },
          { id: "two", label: "Second option" },
          { id: "three", label: "Third option" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Small Menu</h3>

      <DropdownMenu
        trigger="Small Menu"
        menuSize="sm"
        menuVariant="compact"
        items={[
          { id: "copy", label: "Copy" },
          { id: "cut", label: "Cut" },
          { id: "paste", label: "Paste" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Controlled Dropdown</h3>

      <DropdownMenu
        trigger="Controlled Menu"
        open={loadingDemo}
        onOpenChange={setLoadingDemo}
        items={[
          { id: "first", label: "First action" },
          { id: "second", label: "Second action" },
          { id: "third", label: "Third action" },
        ]}
      />

      <p className="demo-value">
        Dropdown is {loadingDemo ? "open" : "closed"}
      </p>
    </div>

    <div className="demo-group">
      <h3>Disabled Dropdown</h3>

      <DropdownMenu
        trigger="Unavailable"
        disabled
        items={[
          { id: "disabled-item", label: "This cannot be selected" },
        ]}
      />
    </div>
  </div>
</section>


<section className="component-section">
  <div className="section-heading">
    <h2>Navigation Menu</h2>
    <p>
      Flexible website and application navigation with dropdown submenus,
      active states, and multiple layouts.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Default Horizontal</h3>

      <NavigationMenu
        items={navigationItems}
        activeItemId="home"
      />
    </div>

    <div className="demo-group">
      <h3>Underline Navigation</h3>

      <NavigationMenu
        items={navigationItems}
        variant="underline"
        activeItemId="products"
      />
    </div>

    <div className="demo-group">
      <h3>Pill Navigation</h3>

      <NavigationMenu
        items={navigationItems}
        variant="pills"
        activeItemId="services"
      />
    </div>

    <div className="demo-group">
      <h3>Vertical Navigation</h3>

      <NavigationMenu
        items={navigationItems}
        orientation="vertical"
        activeItemId="home"
      />
    </div>

    <div className="demo-group">
      <h3>Disabled Navigation Item</h3>

      <NavigationMenu
        items={[
          { id: "dashboard", label: "Dashboard", href: "#dashboard" },
          { id: "reports", label: "Reports", href: "#reports" },
          { id: "settings", label: "Settings", disabled: true },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Nested Navigation</h3>

      <NavigationMenu
        items={[
          {
            id: "products",
            label: "Products",
            children: [
              {
                id: "electronics",
                label: "Electronics",
                children: [
                  {
                    id: "laptops",
                    label: "Laptops",
                    href: "#laptops",
                  },
                  {
                    id: "phones",
                    label: "Phones",
                    href: "#phones",
                  },
                ],
              },
              {
                id: "accessories",
                label: "Accessories",
                href: "#accessories",
              },
            ],
          },
        ]}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Context Menu</h2>
    <p>
      Contextual action menus triggered by right-click or keyboard shortcuts.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Context Menu</h3>

      <ContextMenu
        items={[
          {
            id: "copy",
            label: "Copy",
            icon: "📋",
            onSelect: () => console.log("Copy selected"),
          },
          {
            id: "cut",
            label: "Cut",
            icon: "✂️",
            onSelect: () => console.log("Cut selected"),
          },
          {
            id: "paste",
            label: "Paste",
            icon: "📥",
            onSelect: () => console.log("Paste selected"),
          },
          {
            id: "separator",
            type: "separator",
          },
          {
            id: "delete",
            label: "Delete",
            icon: "🗑️",
            danger: true,
            onSelect: () => console.log("Delete selected"),
          },
        ]}
      >
        <div
          style={{
            padding: 32,
            border: "1px dashed var(--ds-border-color, #d0d5dd)",
            borderRadius: 8,
            textAlign: "center",
            background: "var(--ds-bg-surface, #fff)",
          }}
        >
          Right-click here to open the menu
        </div>
      </ContextMenu>
    </div>

    <div className="demo-group">
      <h3>Compact Context Menu</h3>

      <ContextMenu
        menuSize="sm"
        menuVariant="compact"
        items={[
          { id: "edit", label: "Edit" },
          { id: "duplicate", label: "Duplicate" },
          { id: "archive", label: "Archive" },
        ]}
      >
        <div
          style={{
            padding: 32,
            border: "1px dashed var(--ds-border-color, #d0d5dd)",
            borderRadius: 8,
            textAlign: "center",
          }}
        >
          Right-click for compact actions
        </div>
      </ContextMenu>
    </div>

    <div className="demo-group">
      <h3>Custom Actions</h3>

      <ContextMenu
        items={[
          {
            id: "profile",
            label: "View Profile",
            icon: "👤",
          },
          {
            id: "message",
            label: "Send Message",
            icon: "✉️",
          },
          {
            id: "block",
            label: "Block User",
            danger: true,
          },
        ]}
      >
        <div
          style={{
            padding: 32,
            border: "1px dashed var(--ds-border-color, #d0d5dd)",
            borderRadius: 8,
            textAlign: "center",
          }}
        >
          Right-click for user actions
        </div>
      </ContextMenu>
    </div>

    <div className="demo-group">
      <h3>Disabled Context Menu</h3>

      <ContextMenu
        disabled
        items={[
          { id: "edit", label: "Edit" },
          { id: "delete", label: "Delete", danger: true },
        ]}
      >
        <div
          style={{
            padding: 32,
            border: "1px dashed var(--ds-border-color, #d0d5dd)",
            borderRadius: 8,
            textAlign: "center",
            opacity: 0.6,
          }}
        >
          Context menu is disabled
        </div>
      </ContextMenu>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Command Menu</h2>
    <p>
      Searchable command palette with keyboard shortcuts and grouped actions.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Command Menu</h3>

      <CommandMenu
        items={commandItems}
      />
    </div>

    <div className="demo-group">
      <h3>Custom Trigger</h3>

      <CommandMenu
        trigger="Open Application Commands"
        items={commandItems}
      />
    </div>

    <div className="demo-group">
      <h3>Custom Search Placeholder</h3>

      <CommandMenu
        trigger="Search Actions"
        placeholder="Search projects, settings, users..."
        emptyMessage="No matching actions found."
        items={commandItems}
      />
    </div>

    <div className="demo-group">
      <h3>Controlled Command Menu</h3>

      <CommandMenu
        trigger="Controlled Commands"
        items={commandItems}
        open={commandMenuOpen}
        onOpenChange={setCommandMenuOpen}
      />

      <p className="demo-value">
        Command menu is {commandMenuOpen ? "open" : "closed"}
      </p>
    </div>

    <div className="demo-group">
      <h3>Compact Commands</h3>

      <CommandMenu
        trigger="Compact Menu"
        menuSize="sm"
        menuVariant="compact"
        items={commandItems}
      />
    </div>

    <div className="demo-group">
      <h3>Disabled Command Menu</h3>

      <CommandMenu
        trigger="Unavailable"
        disabled
        items={commandItems}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Bottom Navigation</h2>
    <p>
      Mobile-friendly navigation with active states, icons,
      badges, and fixed or static positioning.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Default Navigation</h3>
      <BottomNavigation
        items={bottomNavigationItems}
        defaultActiveItemId="home"
      />
    </div>

    <div className="demo-group">
      <h3>Bordered Navigation</h3>
      <BottomNavigation
        items={bottomNavigationItems}
        defaultActiveItemId="search"
        variant="bordered"
      />
    </div>

    <div className="demo-group">
      <h3>Elevated Navigation</h3>
      <BottomNavigation
        items={bottomNavigationItems}
        defaultActiveItemId="notifications"
        variant="elevated"
      />
    </div>

    <div className="demo-group">
      <h3>Disabled Item</h3>
      <BottomNavigation
        items={[
          ...bottomNavigationItems,
          {
            id: "settings",
            label: "Settings",
            icon: "⚙️",
            disabled: true,
          },
        ]}
        defaultActiveItemId="home"
      />
    </div>

    <div className="demo-group">
      <h3>Controlled Navigation</h3>
      <BottomNavigation
        items={bottomNavigationItems}
        activeItemId="profile"
        onItemSelect={(item) =>
          console.log("Selected:", item.id)
        }
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Tree Navigation</h2>
    <p>
      Hierarchical navigation with nested items, expandable
      sections, active states, icons, and badges.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Default Tree Navigation</h3>
      <TreeNavigation
        items={treeNavigationItems}
        defaultExpandedIds={["projects", "active-projects"]}
        activeItemId="project-alpha"
        onItemSelect={(item) =>
          console.log("Selected:", item.id)
        }
      />
    </div>

    <div className="demo-group">
      <h3>Expanded Sections</h3>
      <TreeNavigation
        items={treeNavigationItems}
        defaultExpandedIds={[
          "projects",
          "active-projects",
          "team",
          "settings",
        ]}
        activeItemId="members"
      />
    </div>

    <div className="demo-group">
      <h3>Custom Indentation</h3>
      <TreeNavigation
        items={treeNavigationItems}
        defaultExpandedIds={["projects", "active-projects"]}
        indent={24}
        activeItemId="project-beta"
      />
    </div>

    <div className="demo-group">
      <h3>Controlled Expanded Sections</h3>
      <TreeNavigation
        items={treeNavigationItems}
        expandedIds={["projects", "team"]}
        activeItemId="invitations"
        onExpandedChange={(ids) =>
          console.log("Expanded sections:", ids)
        }
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Toast</h2>
    <p>
      Temporary feedback messages with status variants,
      descriptions, actions, and dismissal.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Default Toast</h3>
      <Toast
        title="Notification"
        description="You have a new notification."
      />
    </div>

    <div className="demo-group">
      <h3>Success Toast</h3>
      <Toast
        variant="success"
        title="Changes saved"
        description="Your profile has been updated successfully."
      />
    </div>

    <div className="demo-group">
      <h3>Warning Toast</h3>
      <Toast
        variant="warning"
        title="Storage almost full"
        description="You are running low on available storage."
      />
    </div>

    <div className="demo-group">
      <h3>Danger Toast</h3>
      <Toast
        variant="danger"
        title="Upload failed"
        description="Something went wrong while uploading your file."
      />
    </div>

    <div className="demo-group">
      <h3>Info Toast</h3>
      <Toast
        variant="info"
        title="New update available"
        description="A new version is available for installation."
      />
    </div>

    <div className="demo-group">
      <h3>Custom Action</h3>
      <Toast
        variant="success"
        title="Item deleted"
        description="The item was moved to the trash."
        action={
          <button
            type="button"
            onClick={() => console.log("Undo deletion")}
          >
            Undo
          </button>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Without Dismiss Button</h3>
      <Toast
        variant="info"
        title="Information"
        description="This notification cannot be dismissed manually."
        dismissible={false}
      />
    </div>

    <div className="demo-group">
      <h3>Custom Icon</h3>
      <Toast
        variant="success"
        icon="🚀"
        title="Deployment successful"
        description="Your application is now live."
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Notification</h2>
    <p>
      Persistent notification messages with unread indicators,
      timestamps, avatars, and contextual actions.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Default Notification</h3>
      <Notification
        title="New message received"
        description="You have received a new message from the support team."
        timestamp="2 minutes ago"
      />
    </div>

    <div className="demo-group">
      <h3>Unread Notification</h3>
      <Notification
        title="New team invitation"
        description="Alex invited you to join the Design Team."
        timestamp="5 minutes ago"
        icon="👥"
        unread
      />
    </div>

    <div className="demo-group">
      <h3>Success Notification</h3>
      <Notification
        variant="success"
        title="Payment received"
        description="Your payment was processed successfully."
        timestamp="Today, 10:30 AM"
        icon="✓"
      />
    </div>

    <div className="demo-group">
      <h3>Warning Notification</h3>
      <Notification
        variant="warning"
        title="Subscription expiring"
        description="Your subscription will expire soon."
        timestamp="Yesterday"
        icon="!"
      />
    </div>

    <div className="demo-group">
      <h3>Danger Notification</h3>
      <Notification
        variant="danger"
        title="Failed login attempt"
        description="A login attempt from an unknown device was blocked."
        timestamp="Today, 9:15 AM"
        icon="×"
      />
    </div>

    <div className="demo-group">
      <h3>With Avatar</h3>
      <Notification
        title="Sarah Johnson"
        description="Sarah mentioned you in a project comment."
        timestamp="10 minutes ago"
        avatar={
          <div
            style={{
              display: "flex",
              width: 36,
              height: 36,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              background: "#dbeafe",
              color: "#1d4ed8",
              fontWeight: 600,
            }}
          >
            SJ
          </div>
        }
      />
    </div>

    <div className="demo-group">
      <h3>With Actions</h3>
      <Notification
        title="Project invitation"
        description="You have been invited to collaborate on a project."
        timestamp="Just now"
        icon="📁"
        actions={
          <>
            <button
              type="button"
              onClick={() => console.log("Invitation accepted")}
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => console.log("Invitation declined")}
            >
              Decline
            </button>
          </>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Dismissible Notification</h3>
      <Notification
        title="System update"
        description="A new system update is available."
        icon="ℹ"
        dismissible
        onDismiss={() => console.log("Notification dismissed")}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Callout</h2>
    <p>
      Contextual information panels with semantic variants,
      actions, custom icons, and dismissal.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Default Callout</h3>
      <Callout
        title="Important information"
        description="Please review the information before continuing."
      />
    </div>

    <div className="demo-group">
      <h3>Info Callout</h3>
      <Callout
        variant="info"
        title="Did you know?"
        description="You can configure your workspace settings at any time."
      />
    </div>

    <div className="demo-group">
      <h3>Success Callout</h3>
      <Callout
        variant="success"
        title="Changes saved"
        description="Your settings have been successfully updated."
      />
    </div>

    <div className="demo-group">
      <h3>Warning Callout</h3>
      <Callout
        variant="warning"
        title="Subscription expiring"
        description="Your subscription expires in 3 days. Renew it to avoid interruption."
      />
    </div>

    <div className="demo-group">
      <h3>Danger Callout</h3>
      <Callout
        variant="danger"
        title="Action required"
        description="Your payment method was declined. Update your billing information."
      />
    </div>

    <div className="demo-group">
      <h3>Small Callout</h3>
      <Callout
        size="sm"
        variant="info"
        title="Quick tip"
        description="Use keyboard shortcuts to work faster."
      />
    </div>

    <div className="demo-group">
      <h3>Large Callout</h3>
      <Callout
        size="lg"
        variant="success"
        title="Welcome to your workspace"
        description="Your workspace is ready. Invite your team and start collaborating."
      />
    </div>

    <div className="demo-group">
      <h3>Callout With Actions</h3>
      <Callout
        variant="warning"
        title="Unsaved changes"
        description="You have changes that have not been saved yet."
        actions={
          <>
            <button
              type="button"
              onClick={() => console.log("Changes saved")}
            >
              Save changes
            </button>
            <button
              type="button"
              onClick={() => console.log("Changes discarded")}
            >
              Discard
            </button>
          </>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Dismissible Callout</h3>
      <Callout
        variant="info"
        title="New feature available"
        description="Explore the latest features in your dashboard."
        dismissible
        onDismiss={() => console.log("Callout dismissed")}
      />
    </div>

    <div className="demo-group">
      <h3>Custom Icon</h3>
      <Callout
        variant="success"
        icon="🚀"
        title="Deployment complete"
        description="Your application has been deployed successfully."
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Empty State</h2>
    <p>
      Helpful empty views for dashboards, tables, search results,
      inboxes, and newly created projects.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Default Empty State</h3>
      <EmptyState
        icon="📁"
        title="No projects yet"
        description="Create your first project to get started."
      />
    </div>

    <div className="demo-group">
      <h3>With Primary Action</h3>
      <EmptyState
        icon="📂"
        title="Your workspace is empty"
        description="Start organizing your work by creating a new project."
        action={
          <button
            type="button"
            onClick={() => console.log("Create project")}
          >
            Create project
          </button>
        }
      />
    </div>

    <div className="demo-group">
      <h3>With Two Actions</h3>
      <EmptyState
        icon="📨"
        title="No messages"
        description="Your inbox is currently empty."
        action={
          <button
            type="button"
            onClick={() => console.log("Compose message")}
          >
            Compose message
          </button>
        }
        secondaryAction={
          <button
            type="button"
            onClick={() => console.log("Refresh inbox")}
          >
            Refresh
          </button>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Search Results</h3>
      <EmptyState
        icon="🔍"
        title="No results found"
        description="Try changing your search terms or removing some filters."
        variant="bordered"
      />
    </div>

    <div className="demo-group">
      <h3>Minimal Variant</h3>
      <EmptyState
        icon="📊"
        title="No data available"
        description="Data will appear here when it becomes available."
        variant="minimal"
        size="sm"
      />
    </div>

    <div className="demo-group">
      <h3>Large Empty State</h3>
      <EmptyState
        icon="🚀"
        title="Ready to launch?"
        description="Your application is ready for its first deployment."
        size="lg"
        variant="bordered"
        action={
          <button
            type="button"
            onClick={() => console.log("Deploy application")}
          >
            Deploy application
          </button>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Custom Image</h3>
      <EmptyState
        image={
          <div
            style={{
              display: "flex",
              width: 100,
              height: 100,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              background: "#eff6ff",
              fontSize: 48,
            }}
          >
            🛒
          </div>
        }
        title="Your cart is empty"
        description="Browse products and add something you like."
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Result</h2>
    <p>
      Outcome screens for successful operations, errors,
      warnings, information, and common HTTP status pages.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Success Result</h3>
      <Result
        status="success"
        title="Payment Successful"
        description="Your payment has been processed successfully."
        extra={
          <button
            type="button"
            onClick={() => console.log("View receipt")}
          >
            View receipt
          </button>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Error Result</h3>
      <Result
        status="error"
        title="Payment Failed"
        description="We couldn't process your payment. Please check your payment details and try again."
        extra={
          <button
            type="button"
            onClick={() => console.log("Retry payment")}
          >
            Try again
          </button>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Warning Result</h3>
      <Result
        status="warning"
        title="Action Required"
        description="Your account requires additional verification before you can continue."
      />
    </div>

    <div className="demo-group">
      <h3>Information Result</h3>
      <Result
        status="info"
        title="Processing Request"
        description="Your request has been received and is being processed."
      />
    </div>

    <div className="demo-group">
      <h3>403 Forbidden</h3>
      <Result
        status="403"
        title="Access Denied"
        description="You don't have permission to access this resource."
        extra={
          <button
            type="button"
            onClick={() => console.log("Return to dashboard")}
          >
            Back to dashboard
          </button>
        }
      />
    </div>

    <div className="demo-group">
      <h3>404 Not Found</h3>
      <Result
        status="404"
        title="Page Not Found"
        description="The page you're looking for doesn't exist or may have been moved."
        extra={
          <button
            type="button"
            onClick={() => console.log("Go home")}
          >
            Go home
          </button>
        }
      />
    </div>

    <div className="demo-group">
      <h3>500 Server Error</h3>
      <Result
        status="500"
        title="Internal Server Error"
        description="Something went wrong on our side. Please try again later."
      />
    </div>

    <div className="demo-group">
      <h3>Small Result</h3>
      <Result
        status="success"
        size="sm"
        title="Saved successfully"
        description="Your changes have been saved."
      />
    </div>

    <div className="demo-group">
      <h3>Large Result</h3>
      <Result
        status="success"
        size="lg"
        title="Registration Complete"
        description="Your account has been created. Welcome aboard!"
        extra={
          <button
            type="button"
            onClick={() => console.log("Open dashboard")}
          >
            Open dashboard
          </button>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Custom Icon</h3>
      <Result
        status="success"
        icon="🚀"
        title="Deployment Complete"
        description="Your application is now live."
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Status Indicator</h2>
    <p>
      Display system states, availability, progress, and semantic status
      information.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Availability</h3>

      <StatusIndicator status="online" />
      <StatusIndicator status="offline" />
      <StatusIndicator status="away" />
      <StatusIndicator status="busy" />
    </div>

    <div className="demo-group">
      <h3>Semantic Status</h3>

      <StatusIndicator status="success" />
      <StatusIndicator status="warning" />
      <StatusIndicator status="error" />
      <StatusIndicator status="info" />
    </div>

    <div className="demo-group">
      <h3>Processing</h3>

      <StatusIndicator status="pending" />
      <StatusIndicator status="processing" />
      <StatusIndicator status="processing" pulse={false} />
    </div>

    <div className="demo-group">
      <h3>Variants</h3>

      <StatusIndicator status="success" variant="dot" />
      <StatusIndicator status="success" variant="pill" />

      <StatusIndicator
        status="warning"
        variant="pill"
        label="Payment pending"
      />

      <StatusIndicator
        status="error"
        variant="pill"
        label="Connection failed"
      />
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <StatusIndicator status="online" size="sm" />
      <StatusIndicator status="online" size="md" />
      <StatusIndicator status="online" size="lg" />
    </div>

    <div className="demo-group">
      <h3>Custom Labels</h3>

      <StatusIndicator
        status="success"
        label="Order completed"
      />

      <StatusIndicator
        status="processing"
        label="Synchronizing data"
      />

      <StatusIndicator
        status="offline"
        label="Last seen 2 hours ago"
      />
    </div>

    <div className="demo-group">
      <h3>Dot Only</h3>

      <StatusIndicator status="online" showLabel={false} />
      <StatusIndicator status="busy" showLabel={false} />
      <StatusIndicator status="processing" showLabel={false} />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Loading Overlay</h2>
    <p>
      Cover content with a loading state while background operations
      are running.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Overlay</h3>

      <div style={{ height: 180, border: "1px solid var(--ds-border)", borderRadius: 8 }}>
        <LoadingOverlay>
          <div style={{ padding: 24 }}>
            <h3>Dashboard</h3>
            <p>Dashboard content is temporarily unavailable.</p>
          </div>
        </LoadingOverlay>
      </div>
    </div>

    <div className="demo-group">
      <h3>With Description</h3>

      <div style={{ height: 180, border: "1px solid var(--ds-border)", borderRadius: 8 }}>
        <LoadingOverlay
          label="Loading dashboard"
          description="Please wait while we retrieve your data."
          blur
        >
          <div style={{ padding: 24 }}>
            <h3>Analytics</h3>
            <p>Analytics information will appear here.</p>
          </div>
        </LoadingOverlay>
      </div>
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <div style={{ display: "grid", gap: 16 }}>
        {(["sm", "md", "lg"] as const).map((size) => (
          <div
            key={size}
            style={{
              height: 110,
              border: "1px solid var(--ds-border)",
              borderRadius: 8,
            }}
          >
            <LoadingOverlay size={size} label={`${size.toUpperCase()} loading`} />
          </div>
        ))}
      </div>
    </div>

    <div className="demo-group">
      <h3>Backdrop Variants</h3>

      <div style={{ display: "grid", gap: 16 }}>
        <div style={{ height: 120, border: "1px solid var(--ds-border)", borderRadius: 8 }}>
          <LoadingOverlay backdrop="light" label="Light backdrop" />
        </div>

        <div style={{ height: 120, border: "1px solid var(--ds-border)", borderRadius: 8 }}>
          <LoadingOverlay backdrop="dark" label="Dark backdrop" />
        </div>

        <div style={{ height: 120, border: "1px solid var(--ds-border)", borderRadius: 8 }}>
          <LoadingOverlay backdrop="transparent" label="Transparent backdrop" />
        </div>
      </div>
    </div>

    <div className="demo-group">
      <h3>Blur Effect</h3>

      <div style={{ height: 160, border: "1px solid var(--ds-border)", borderRadius: 8 }}>
        <LoadingOverlay blur>
          <div style={{ padding: 24 }}>
            <h3>Account Information</h3>
            <p>Loading account details...</p>
          </div>
        </LoadingOverlay>
      </div>
    </div>

    <div className="demo-group">
      <h3>Custom Content</h3>

      <div style={{ height: 160, border: "1px solid var(--ds-border)", borderRadius: 8 }}>
        <LoadingOverlay
          label="Saving changes"
          description="Your information is being saved securely."
          size="lg"
          backdrop="light"
        >
          <div style={{ padding: 24 }}>
            <h3>Profile Settings</h3>
            <p>Profile information.</p>
          </div>
        </LoadingOverlay>
      </div>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Error Boundary</h2>
    <p>
      Catch rendering errors in React component trees and display
      a fallback instead of breaking the entire application.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Normal Rendering</h3>

      <ErrorBoundary>
        <div>
          <h4>Dashboard Widget</h4>
          <p>This component is rendering successfully.</p>
        </div>
      </ErrorBoundary>
    </div>

    <div className="demo-group">
      <h3>Custom Fallback</h3>

      <ErrorBoundary
        fallback={
          <div
            style={{
              padding: 16,
              border: "1px solid var(--ds-danger)",
              borderRadius: 8,
            }}
          >
            <strong>Widget unavailable</strong>
            <p>We couldn't load this widget.</p>
          </div>
        }
      >
        <div>
          <p>Normal content.</p>
        </div>
      </ErrorBoundary>
    </div>

    <div className="demo-group">
      <h3>Fallback with Reset</h3>

      <ErrorBoundary
        fallback={(error, reset) => (
          <div
            style={{
              padding: 16,
              border: "1px solid var(--ds-danger)",
              borderRadius: 8,
            }}
          >
            <strong>Something went wrong</strong>
            <p>{error.message}</p>
            <button type="button" onClick={reset}>
              Reset boundary
            </button>
          </div>
        )}
      >
        <div>
          <p>Content with a custom recovery action.</p>
        </div>
      </ErrorBoundary>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Modal / Dialog</h2>
    <p>
      Accessible dialogs with focus management, keyboard
      controls, configurable sizes, and optional footer actions.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Modal</h3>

      <Button onClick={() => setBasicModalOpen(true)}>
        Open Basic Modal
      </Button>

      <Modal
        open={basicModalOpen}
        onClose={() => setBasicModalOpen(false)}
        title="Basic Modal"
        description="This is a basic modal dialog."
      >
        <p>
          Modal content goes here. You can place forms,
          information, or other components inside it.
        </p>
      </Modal>
    </div>

    <div className="demo-group">
      <h3>Modal with Footer</h3>

      <Button onClick={() => setFooterModalOpen(true)}>
        Open Modal with Footer
      </Button>

      <Modal
        open={footerModalOpen}
        onClose={() => setFooterModalOpen(false)}
        title="Save Changes"
        description="Review your changes before continuing."
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setFooterModalOpen(false)}
            >
              Cancel
            </Button>

            <Button
              onClick={() => setFooterModalOpen(false)}
            >
              Save Changes
            </Button>
          </>
        }
      >
        <p>
          Are you sure you want to save these changes?
        </p>
      </Modal>
    </div>

    <div className="demo-group">
      <h3>Modal Sizes</h3>

      <Button onClick={() => setLargeModalOpen(true)}>
        Open Large Modal
      </Button>

      <Modal
        open={largeModalOpen}
        onClose={() => setLargeModalOpen(false)}
        title="Large Modal"
        size="lg"
      >
        <p>
          This modal uses the large size. It provides more
          horizontal space for complex content.
        </p>
      </Modal>
    </div>

    <div className="demo-group">
      <h3>Backdrop Closing Disabled</h3>

      <Button onClick={() => setStrictModalOpen(true)}>
        Open Strict Modal
      </Button>

      <Modal
        open={strictModalOpen}
        onClose={() => setStrictModalOpen(false)}
        title="Confirmation Required"
        description="Use the close button or action below."
        closeOnBackdrop={false}
        closeOnEscape={false}
        footer={
          <Button onClick={() => setStrictModalOpen(false)}>
            Confirm
          </Button>
        }
      >
        <p>
          Clicking outside this dialog or pressing Escape
          will not close it.
        </p>
      </Modal>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Drawer / Side Panel</h2>
    <p>
      Sliding panels from any screen edge with configurable
      sizes, header, body, footer, and keyboard controls.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Right Drawer</h3>

      <Button onClick={() => setRightDrawerOpen(true)}>
        Open Right Drawer
      </Button>

      <Drawer
        open={rightDrawerOpen}
        onClose={() => setRightDrawerOpen(false)}
        title="Right Drawer"
        description="This drawer slides in from the right."
        placement="right"
        size="md"
        footer={
          <Button onClick={() => setRightDrawerOpen(false)}>
            Done
          </Button>
        }
      >
        <p>
          This is the main content area of the drawer.
          You can put forms, settings, navigation, or other
          components here.
        </p>
      </Drawer>
    </div>

    <div className="demo-group">
      <h3>Left Drawer</h3>

      <Button onClick={() => setLeftDrawerOpen(true)}>
        Open Left Drawer
      </Button>

      <Drawer
        open={leftDrawerOpen}
        onClose={() => setLeftDrawerOpen(false)}
        title="Navigation Panel"
        description="A drawer from the left side."
        placement="left"
        size="sm"
      >
        <p>
          This layout is useful for navigation menus,
          filters, and side panels.
        </p>
      </Drawer>
    </div>

    <div className="demo-group">
      <h3>Top Drawer</h3>

      <Button onClick={() => setTopDrawerOpen(true)}>
        Open Top Drawer
      </Button>

      <Drawer
        open={topDrawerOpen}
        onClose={() => setTopDrawerOpen(false)}
        title="Top Drawer"
        placement="top"
        size="md"
      >
        <p>
          A drawer can also slide down from the top.
        </p>
      </Drawer>
    </div>

    <div className="demo-group">
      <h3>Bottom Drawer</h3>

      <Button onClick={() => setBottomDrawerOpen(true)}>
        Open Bottom Drawer
      </Button>

      <Drawer
        open={bottomDrawerOpen}
        onClose={() => setBottomDrawerOpen(false)}
        title="Bottom Drawer"
        placement="bottom"
        size="md"
      >
        <p>
          Bottom drawers are useful for mobile actions,
          filters, and contextual panels.
        </p>
      </Drawer>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Popover</h2>
    <p>
      Floating content anchored to a trigger with automatic
      positioning, alignment, and outside-click handling.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Bottom Popover</h3>

      <Popover
        trigger={<Button>Open Popover</Button>}
        placement="bottom"
        align="start"
      >
        <div>
          <strong>Popover Content</strong>
          <p>
            This panel opens below its trigger.
          </p>
        </div>
      </Popover>
    </div>

    <div className="demo-group">
      <h3>Top Popover</h3>

      <Popover
        trigger={<Button variant="secondary">Top Popover</Button>}
        placement="top"
        showArrow
      >
        <div>
          <strong>Top Placement</strong>
          <p>
            The popover opens above the trigger.
          </p>
        </div>
      </Popover>
    </div>

    <div className="demo-group">
      <h3>Right Popover</h3>

      <Popover
        trigger={<Button variant="outline">Right Popover</Button>}
        placement="right"
      >
        <div>
          <strong>Right Placement</strong>
          <p>
            The panel opens on the right side.
          </p>
        </div>
      </Popover>
    </div>

    <div className="demo-group">
      <h3>Match Trigger Width</h3>

      <Popover
        trigger={<Button fullWidth>Full Width Trigger</Button>}
        matchTriggerWidth
        placement="bottom"
      >
        <p>
          This popover matches the width of its trigger.
        </p>
      </Popover>
    </div>

    <div className="demo-group">
      <h3>Controlled Popover</h3>

      <Button
        onClick={() =>
          setControlledPopoverOpen((previous) => !previous)
        }
      >
        Toggle Controlled Popover
      </Button>

      <Popover
        trigger={<Button variant="secondary">Controlled Trigger</Button>}
        open={controlledPopoverOpen}
        onOpenChange={setControlledPopoverOpen}
      >
        <strong>Controlled State</strong>
        <p>
          The parent component controls whether this popover
          is open.
        </p>
      </Popover>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Hover Card</h2>
    <p>
      Rich contextual previews that appear when users hover
      over or focus a trigger.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Hover Card</h3>

      <HoverCard
        trigger={
          <span className="demo-link">
            Hover over this text
          </span>
        }
        content={
          <div>
            <strong>More Information</strong>
            <p>
              This card displays additional contextual
              information about the trigger.
            </p>
          </div>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Top Placement</h3>

      <HoverCard
        placement="top"
        trigger={
          <Button variant="outline">
            Hover for Preview
          </Button>
        }
        content={
          <div>
            <strong>Top Preview</strong>
            <p>This card appears above its trigger.</p>
          </div>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Right Placement</h3>

      <HoverCard
        placement="right"
        trigger={
          <Button variant="outline">
            Hover Here
          </Button>
        }
        content={
          <div>
            <strong>Right Preview</strong>
            <p>This card appears to the right.</p>
          </div>
        }
      />
    </div>

    <div className="demo-group">
      <h3>User Profile Preview</h3>

      <HoverCard
        trigger={
          <Button variant="ghost">
            View Developer
          </Button>
        }
        content={
          <div>
            <strong>Alex Morgan</strong>
            <p>Senior Frontend Developer</p>
            <p>
              React, TypeScript, Next.js and design systems.
            </p>
          </div>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Custom Open Delay</h3>

      <HoverCard
        openDelay={1000}
        closeDelay={300}
        trigger={
          <Button variant="secondary">
            Delayed Preview
          </Button>
        }
        content={
          <div>
            <strong>Delayed Content</strong>
            <p>
              This preview opens after one second and
              has a longer closing delay.
            </p>
          </div>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>

      <HoverCard
        disabled
        trigger={
          <Button variant="outline" disabled>
            Disabled Preview
          </Button>
        }
        content={<p>This content will not open.</p>}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Confirmation Dialog</h2>
    <p>
      Reusable confirmation dialogs for important actions,
      including destructive operations.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Standard Confirmation</h3>

      <Button onClick={() => setConfirmDialogOpen(true)}>
        Open Confirmation
      </Button>

      <ConfirmationDialog
        open={confirmDialogOpen}
        onCancel={() => setConfirmDialogOpen(false)}
        onConfirm={() => setConfirmDialogOpen(false)}
        title="Confirm Action"
        description="Are you sure you want to continue?"
        confirmText="Continue"
        cancelText="Go Back"
      >
        <p>
          Please review this action before proceeding.
        </p>
      </ConfirmationDialog>
    </div>

    <div className="demo-group">
      <h3>Destructive Confirmation</h3>

      <Button
        variant="destructive"
        onClick={() => setDeleteDialogOpen(true)}
      >
        Delete Record
      </Button>

      <ConfirmationDialog
        open={deleteDialogOpen}
        onCancel={() => setDeleteDialogOpen(false)}
        onConfirm={() => {
          setDeleted(true);
          setDeleteDialogOpen(false);
        }}
        title="Delete Record?"
        description="This action cannot be undone."
        confirmText="Delete"
        cancelText="Keep Record"
        confirmVariant="destructive"
      >
        <p>
          Are you sure you want to permanently delete this
          record?
        </p>
      </ConfirmationDialog>

      {deleted && (
        <p role="status">
          Record deleted successfully.
        </p>
      )}
    </div>

    <div className="demo-group">
      <h3>Custom Size</h3>

      <Button
        variant="outline"
        onClick={() => setConfirmDialogOpen(true)}
      >
        Open Small Confirmation
      </Button>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Alert Dialog</h2>
    <p>
      Modal acknowledgement dialogs for important information,
      success messages, warnings, and errors.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Information</h3>

      <Button onClick={() => setInfoAlertOpen(true)}>
        Show Information
      </Button>

      <AlertDialog
        open={infoAlertOpen}
        onClose={() => setInfoAlertOpen(false)}
        title="Information"
        description="Your account information has been updated."
        variant="info"
        icon="ℹ"
        actionText="Got it"
      />
    </div>

    <div className="demo-group">
      <h3>Success</h3>

      <Button onClick={() => setSuccessAlertOpen(true)}>
        Show Success
      </Button>

      <AlertDialog
        open={successAlertOpen}
        onClose={() => setSuccessAlertOpen(false)}
        title="Payment Successful"
        description="Your payment has been processed successfully."
        variant="success"
        icon="✓"
        actionText="Continue"
      />
    </div>

    <div className="demo-group">
      <h3>Warning</h3>

      <Button onClick={() => setWarningAlertOpen(true)}>
        Show Warning
      </Button>

      <AlertDialog
        open={warningAlertOpen}
        onClose={() => setWarningAlertOpen(false)}
        title="Session Expiring"
        description="Your session is about to expire. Please save your work."
        variant="warning"
        icon="!"
        actionText="Understood"
      />
    </div>

    <div className="demo-group">
      <h3>Danger</h3>

      <Button
        variant="destructive"
        onClick={() => setDangerAlertOpen(true)}
      >
        Show Error
      </Button>

      <AlertDialog
        open={dangerAlertOpen}
        onClose={() => setDangerAlertOpen(false)}
        title="Something Went Wrong"
        description="We couldn't complete your request. Please try again."
        variant="danger"
        icon="×"
        actionText="Close"
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Lightbox</h2>
    <p>
      Full-screen image preview with gallery navigation,
      keyboard controls, captions, and image counter.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Image Gallery</h3>

      <Button onClick={() => setLightboxOpen(true)}>
        Open Image Gallery
      </Button>

      <Lightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={lightboxImages}
        initialIndex={0}
      />
    </div>

    <div className="demo-group">
      <h3>Single Image</h3>

      <Button onClick={() => setSingleImageLightboxOpen(true)}>
        Open Single Image
      </Button>

      <Lightbox
        open={singleImageLightboxOpen}
        onClose={() => setSingleImageLightboxOpen(false)}
        images={[lightboxImages[0]]}
        showControls={false}
        showCounter={false}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Form</h2>
    <p>
      Semantic form wrapper with native HTML form behavior,
      configurable field spacing, and standard form attributes.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Default Form</h3>

      <Form
        spacing="md"
        onSubmit={(event) => {
          event.preventDefault();
          setFormSubmitted(true);
        }}
      >
        <Input
          label="Full Name"
          name="fullName"
          placeholder="Enter your name"
          required
        />

        <Input
          label="Email Address"
          name="email"
          type="email"
          placeholder="Enter your email"
          required
        />

        <Button type="submit">
          Submit Form
        </Button>

        {formSubmitted ? (
          <p role="status">
            Form submitted successfully!
          </p>
        ) : null}
      </Form>
    </div>

    <div className="demo-group">
      <h3>Form Spacing</h3>

      <Form spacing="lg">
        <Input
          label="First Field"
          placeholder="Large spacing"
        />

        <Input
          label="Second Field"
          placeholder="Large spacing"
        />

        <Button type="button" variant="secondary">
          Example Button
        </Button>
      </Form>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Form Field</h2>
    <p>
      Reusable form field wrapper with automatic label,
      helper text, required indicator, and validation message
      accessibility connections.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Field</h3>

      <FormField label="Full Name">
        <Input placeholder="Enter your full name" />
      </FormField>
    </div>

    <div className="demo-group">
      <h3>Required Field</h3>

      <FormField
        label="Email Address"
        required
        helperText="We'll never share your email address."
      >
        <Input
          type="email"
          placeholder="Enter your email"
        />
      </FormField>
    </div>

    <div className="demo-group">
      <h3>Optional Field</h3>

      <FormField
        label="Company Name"
        optional
        helperText="Enter your company name if applicable."
      >
        <Input placeholder="Enter company name" />
      </FormField>
    </div>

    <div className="demo-group">
      <h3>Validation Error</h3>

      <FormField
        label="Username"
        required
        errorMessage="Username must contain at least 4 characters."
      >
        <Input placeholder="Enter username" />
      </FormField>
    </div>

    <div className="demo-group">
      <h3>Custom Control ID</h3>

      <FormField
        label="Website"
        controlId="company-website"
        helperText="Enter your business website."
      >
        <Input
          type="url"
          placeholder="https://example.com"
        />
      </FormField>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Label</h2>
    <p>
      Reusable form labels with required, optional,
      disabled, and description states.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Sizes</h3>

      <Label size="sm">Small Label</Label>
      <Label size="md">Medium Label</Label>
      <Label size="lg">Large Label</Label>
    </div>

    <div className="demo-group">
      <h3>Required and Optional</h3>

      <Label required>Full Name</Label>
      <Label optional>Company Name</Label>
      <Label>Email Address</Label>
    </div>

    <div className="demo-group">
      <h3>Description</h3>

      <Label description="Enter the email address associated with your account.">
        Email Address
      </Label>
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>

      <Label disabled>Email Address</Label>
    </div>

    <div className="demo-group">
      <h3>Associated Input</h3>

      <div>
        <Label htmlFor="label-demo-email" required>
          Email Address
        </Label>

        <input
          id="label-demo-email"
          type="email"
          placeholder="Enter your email"
        />
      </div>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Helper Text</h2>
    <p>
      Supporting text for form controls with different
      semantic variants, sizes, and optional icons.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Default</h3>

      <HelperText>
        Enter your registered email address.
      </HelperText>
    </div>

    <div className="demo-group">
      <h3>Variants</h3>

      <HelperText variant="success">
        Your email address is available.
      </HelperText>

      <HelperText variant="info">
        Your password must contain at least 8 characters.
      </HelperText>

      <HelperText variant="warning">
        Your session will expire soon.
      </HelperText>

      <HelperText variant="danger">
        Please check the information you entered.
      </HelperText>
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <HelperText size="sm">Small helper text</HelperText>
      <HelperText size="md">Medium helper text</HelperText>
      <HelperText size="lg">Large helper text</HelperText>
    </div>

    <div className="demo-group">
      <h3>With Icons</h3>

      <HelperText variant="success" icon="✓">
        Your changes have been saved.
      </HelperText>

      <HelperText variant="warning" icon="!">
        This action may take a few minutes.
      </HelperText>

      <HelperText variant="info" icon="ℹ">
        Additional information about this field.
      </HelperText>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Validation Message</h2>
    <p>
      Field-level validation feedback for errors,
      success states, warnings, and information.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Error</h3>

      <ValidationMessage variant="error">
        Please enter a valid email address.
      </ValidationMessage>
    </div>

    <div className="demo-group">
      <h3>Success</h3>

      <ValidationMessage variant="success">
        Your password meets all requirements.
      </ValidationMessage>
    </div>

    <div className="demo-group">
      <h3>Warning</h3>

      <ValidationMessage variant="warning">
        This username is almost identical to another account.
      </ValidationMessage>
    </div>

    <div className="demo-group">
      <h3>Information</h3>

      <ValidationMessage variant="info">
        Your email address will be used for account notifications.
      </ValidationMessage>
    </div>

    <div className="demo-group">
      <h3>With Icons</h3>

      <ValidationMessage variant="error" icon="×">
        This field is required.
      </ValidationMessage>

      <ValidationMessage variant="success" icon="✓">
        Verification completed.
      </ValidationMessage>
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <ValidationMessage size="sm">
        Small validation message.
      </ValidationMessage>

      <ValidationMessage size="md">
        Medium validation message.
      </ValidationMessage>

      <ValidationMessage size="lg">
        Large validation message.
      </ValidationMessage>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Input Group</h2>
    <p>
      Combine input controls with prefixes, suffixes,
      currency symbols, and action elements.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Text Prefix</h3>

      <InputGroup startAddon="https://">
        <Input
          aria-label="Website address"
          placeholder="example.com"
        />
      </InputGroup>
    </div>

    <div className="demo-group">
      <h3>Text Suffix</h3>

      <InputGroup endAddon="@gmail.com">
        <Input
          aria-label="Email username"
          placeholder="username"
        />
      </InputGroup>
    </div>

    <div className="demo-group">
      <h3>Currency Input</h3>

      <InputGroup
        startAddon="$"
        endAddon="USD"
      >
        <Input
          aria-label="Amount"
          type="number"
          placeholder="0.00"
        />
      </InputGroup>
    </div>

    <div className="demo-group">
      <h3>Input with Action</h3>

      <InputGroup
        endAddon={
          <Button
            type="button"
            size="sm"
            onClick={() => alert("Search clicked")}
          >
            Search
          </Button>
        }
      >
        <Input
          aria-label="Search query"
          placeholder="Search..."
        />
      </InputGroup>
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <InputGroup size="sm" startAddon="$">
        <Input
          size="sm"
          aria-label="Small amount"
          placeholder="Small"
        />
      </InputGroup>

      <InputGroup size="md" startAddon="$">
        <Input
          size="md"
          aria-label="Medium amount"
          placeholder="Medium"
        />
      </InputGroup>

      <InputGroup size="lg" startAddon="$">
        <Input
          size="lg"
          aria-label="Large amount"
          placeholder="Large"
        />
      </InputGroup>
    </div>

    <div className="demo-group">
      <h3>Invalid State</h3>

      <InputGroup
        startAddon="https://"
        invalid
      >
        <Input
          aria-label="Invalid website"
          placeholder="Enter website"
          aria-invalid="true"
        />
      </InputGroup>
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>Search Input</h2>
    <p>
      Search field with search icon, clear action, keyboard
      interaction, and loading state.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Search</h3>

      <SearchInput
        placeholder="Search anything..."
        onSearch={(value) => alert(`Searching for: ${value}`)}
      />
    </div>

    <div className="demo-group">
      <h3>Clearable Search</h3>

      <SearchInput
        defaultValue="React components"
        placeholder="Search..."
        clearable
        onClear={() => console.log("Search cleared")}
      />
    </div>

    <div className="demo-group">
      <h3>Loading State</h3>

      <SearchInput
        defaultValue="Searching..."
        loading
        placeholder="Search..."
      />
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <SearchInput
        size="sm"
        placeholder="Small search"
      />

      <SearchInput
        size="md"
        placeholder="Medium search"
      />

      <SearchInput
        size="lg"
        placeholder="Large search"
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>

      <SearchInput
        disabled
        placeholder="Search disabled"
      />
    </div>

    <div className="demo-group">
      <h3>With Label and Helper Text</h3>

      <SearchInput
        label="Search products"
        placeholder="Enter product name"
        helperText="Search by product name or SKU."
        onSearch={(value) => alert(value)}
      />
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>Number Input</h2>
    <p>
      Numeric input with increment and decrement controls,
      validation limits, and configurable step values.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Number Input</h3>

      <NumberInput
        defaultValue={10}
        label="Quantity"
      />
    </div>

    <div className="demo-group">
      <h3>Minimum and Maximum</h3>

      <NumberInput
        defaultValue={5}
        min={1}
        max={10}
        label="Quantity (1–10)"
      />
    </div>

    <div className="demo-group">
      <h3>Decimal Steps</h3>

      <NumberInput
        defaultValue={1.5}
        step={0.5}
        min={0}
        max={10}
        label="Amount"
      />
    </div>

    <div className="demo-group">
      <h3>Custom Step</h3>

      <NumberInput
        defaultValue={0}
        step={10}
        min={0}
        max={100}
        label="Increase by 10"
      />
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <NumberInput
        size="sm"
        defaultValue={10}
        label="Small"
      />

      <NumberInput
        size="md"
        defaultValue={20}
        label="Medium"
      />

      <NumberInput
        size="lg"
        defaultValue={30}
        label="Large"
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>

      <NumberInput
        defaultValue={25}
        disabled
        label="Disabled quantity"
      />
    </div>

    <div className="demo-group">
      <h3>Read Only</h3>

      <NumberInput
        value={50}
        readOnly
        label="Fixed quantity"
      />
    </div>

    <div className="demo-group">
      <h3>Controlled Value</h3>

      <NumberInput
        value={5}
        min={0}
        max={20}
        onValueChange={(value) =>
          console.log("New value:", value)
        }
        label="Controlled quantity"
      />
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>Date Picker</h2>
    <p>
      Native date selection with controlled values,
      minimum and maximum dates, and validation support.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Date Picker</h3>

      <DatePicker
        label="Select date"
      />
    </div>

    <div className="demo-group">
      <h3>Default Date</h3>

      <DatePicker
        label="Appointment date"
        defaultValue="2026-12-28"
      />
    </div>

    <div className="demo-group">
      <h3>Minimum and Maximum Dates</h3>

      <DatePicker
        label="Booking date"
        min="2026-12-28"
        max="2027-12-31"
        helperText="Select a date within the allowed range."
      />
    </div>

    <div className="demo-group">
      <h3>Required Date</h3>

      <DatePicker
        label="Date of birth"
        required
        helperText="This field is required."
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>

      <DatePicker
        label="Unavailable date"
        defaultValue="2026-12-28"
        disabled
      />
    </div>

    <div className="demo-group">
      <h3>Read Only</h3>

      <DatePicker
        label="Fixed date"
        value="2026-12-28"
        readOnly
      />
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <DatePicker
        size="sm"
        label="Small"
      />

      <DatePicker
        size="md"
        label="Medium"
      />

      <DatePicker
        size="lg"
        label="Large"
      />
    </div>

    <div className="demo-group">
      <h3>Controlled Date</h3>

      <DatePicker
        value="2026-12-28"
        label="Selected date"
        onValueChange={(date) =>
          console.log("Selected date:", date)
        }
      />
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>Time Picker</h2>
    <p>
      Native time selection with controlled values,
      time restrictions, and configurable intervals.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Time Picker</h3>

      <TimePicker
        label="Select time"
      />
    </div>

    <div className="demo-group">
      <h3>Default Time</h3>

      <TimePicker
        label="Appointment time"
        defaultValue="09:30"
      />
    </div>

    <div className="demo-group">
      <h3>Minimum and Maximum Time</h3>

      <TimePicker
        label="Working hours"
        min="09:00"
        max="17:00"
        helperText="Select between 9 AM and 5 PM."
      />
    </div>

    <div className="demo-group">
      <h3>Time Intervals</h3>

      <TimePicker
        label="30-minute intervals"
        step={1800}
        defaultValue="09:00"
        helperText="Select times in 30-minute intervals."
      />
    </div>

    <div className="demo-group">
      <h3>Required Time</h3>

      <TimePicker
        label="Meeting time"
        required
        helperText="This field is required."
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>

      <TimePicker
        label="Unavailable time"
        defaultValue="12:00"
        disabled
      />
    </div>

    <div className="demo-group">
      <h3>Read Only</h3>

      <TimePicker
        label="Fixed time"
        value="14:30"
        readOnly
      />
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <TimePicker
        size="sm"
        label="Small"
      />

      <TimePicker
        size="md"
        label="Medium"
      />

      <TimePicker
        size="lg"
        label="Large"
      />
    </div>

    <div className="demo-group">
      <h3>Controlled Time</h3>

      <TimePicker
        value={selectedTime}
        label="Selected time"
        onValueChange={setSelectedTime}
      />

      <p>Selected: {selectedTime}</p>
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>Date Range Picker</h2>
    <p>
      Select a start and end date with automatic range
      validation and responsive layout.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Date Range</h3>

      <DateRangePicker />
    </div>

    <div className="demo-group">
      <h3>Default Date Range</h3>

      <DateRangePicker
        defaultValue={{
          startDate: "2026-12-28",
          endDate: "2027-01-05",
        }}
      />
    </div>

    <div className="demo-group">
      <h3>Controlled Date Range</h3>

      <DateRangePicker
        value={bookingRange}
        onValueChange={setBookingRange}
      />

      <p>
        Start: {bookingRange.startDate || "Not selected"}
      </p>

      <p>
        End: {bookingRange.endDate || "Not selected"}
      </p>
    </div>

    <div className="demo-group">
      <h3>Custom Labels</h3>

      <DateRangePicker
        startLabel="Check-in"
        endLabel="Check-out"
      />
    </div>

    <div className="demo-group">
      <h3>Restricted Date Range</h3>

      <DateRangePicker
        min="2026-12-28"
        max="2027-12-31"
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>

      <DateRangePicker
        disabled
        defaultValue={{
          startDate: "2026-12-28",
          endDate: "2027-01-05",
        }}
      />
    </div>

    <div className="demo-group">
      <h3>Different Sizes</h3>

      <DateRangePicker size="sm" />

      <DateRangePicker size="md" />

      <DateRangePicker size="lg" />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Date Time Picker</h2>
    <p>
      Combined date and time selection with controlled values,
      restrictions, and configurable time intervals.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Date Time</h3>

      <DateTimePicker
        label="Select date and time"
      />
    </div>

    <div className="demo-group">
      <h3>Default Date Time</h3>

      <DateTimePicker
        label="Appointment"
        defaultValue="2026-12-28T14:30"
      />
    </div>

    <div className="demo-group">
      <h3>Minimum and Maximum</h3>

      <DateTimePicker
        label="Booking date and time"
        min="2026-12-28T09:00"
        max="2027-01-31T17:00"
        helperText="Select within the permitted period."
      />
    </div>

    <div className="demo-group">
      <h3>Time Intervals</h3>

      <DateTimePicker
        label="30-minute intervals"
        step={1800}
        defaultValue="2026-12-28T09:00"
      />
    </div>

    <div className="demo-group">
      <h3>Required</h3>

      <DateTimePicker
        label="Meeting schedule"
        required
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>

      <DateTimePicker
        label="Unavailable schedule"
        defaultValue="2026-12-28T14:30"
        disabled
      />
    </div>

    <div className="demo-group">
      <h3>Read Only</h3>

      <DateTimePicker
        label="Fixed schedule"
        value="2026-12-28T14:30"
        readOnly
      />
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <DateTimePicker
        size="sm"
        label="Small"
      />

      <DateTimePicker
        size="md"
        label="Medium"
      />

      <DateTimePicker
        size="lg"
        label="Large"
      />
    </div>

    <div className="demo-group">
      <h3>Controlled Date Time</h3>

      <DateTimePicker
        value={selectedDateTime}
        label="Selected schedule"
        onValueChange={setSelectedDateTime}
      />

      <p>Selected: {selectedDateTime}</p>
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>Calendar — Multiple Selection Modes</h2>
    <p>
      One calendar component supporting date, month and year
      selection through its mode property.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Day Mode</h3>

      <Calendar
        mode="day"
        value={calendarDate}
        onValueChange={setCalendarDate}
      />

      <p>Selected date: {calendarDate}</p>
    </div>

    <div className="demo-group">
      <h3>Month Mode</h3>

      <Calendar
        mode="month"
        value={calendarMonth}
        onValueChange={setCalendarMonth}
      />

      <p>Selected month: {calendarMonth}</p>
    </div>

    <div className="demo-group">
      <h3>Year Mode</h3>

      <Calendar
        mode="year"
        value={calendarYear}
        onValueChange={setCalendarYear}
        yearRange={12}
      />

      <p>Selected year: {calendarYear}</p>
    </div>

    <div className="demo-group">
      <h3>Month Restrictions</h3>

      <Calendar
        mode="month"
        defaultValue="2026-06"
        minMonth="2026-03"
        maxMonth="2026-10"
        disabledMonths={["2026-05", "2026-08"]}
      />
    </div>

    <div className="demo-group">
      <h3>Year Restrictions</h3>

      <Calendar
        mode="year"
        defaultValue="2026"
        minYear={2024}
        maxYear={2030}
        disabledYears={[2025, 2028]}
      />
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>Autocomplete</h2>
    <p>
      Search and select an option from a filtered dropdown.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Autocomplete</h3>

      <Autocomplete
        options={countryOptionsautocomplete}
        placeholder="Search countries..."
        value={selectedCountry}
        onValueChange={setSelectedCountry}
        onSelect={(option) =>
          console.log("Selected:", option)
        }
      />

      <p>
        Selected value: {selectedCountry || "None"}
      </p>
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <Autocomplete
        size="sm"
        options={countryOptionsautocomplete}
        placeholder="Small autocomplete"
      />

      <Autocomplete
        size="md"
        options={countryOptionsautocomplete}
        placeholder="Medium autocomplete"
      />

      <Autocomplete
        size="lg"
        options={countryOptionsautocomplete}
        placeholder="Large autocomplete"
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>

      <Autocomplete
        options={countryOptionsautocomplete}
        disabled
        placeholder="Disabled autocomplete"
      />
    </div>

    <div className="demo-group">
      <h3>Without Clear Button</h3>

      <Autocomplete
        options={countryOptionsautocomplete}
        clearable={false}
        placeholder="Search countries..."
      />
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>Combobox</h2>
    <p>
      Searchable single and multiple selection with keyboard
      navigation.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Single Selection</h3>

      <Combobox
        options={departmentOptions}
        value={singleDepartment}
        onValueChange={(value) =>
          setSingleDepartment(value as string)
        }
        placeholder="Select a department"
      />

      <p>
        Selected: {singleDepartment || "Nothing selected"}
      </p>
    </div>

    <div className="demo-group">
      <h3>Multiple Selection</h3>

      <Combobox
        multiple
        options={departmentOptions}
        value={multipleDepartments}
        onValueChange={(value) =>
          setMultipleDepartments(value as string[])
        }
        placeholder="Select departments"
      />

      <p>
        Selected: {multipleDepartments.join(", ") || "None"}
      </p>
    </div>

    <div className="demo-group">
      <h3>Small Size</h3>

      <Combobox
        size="sm"
        options={departmentOptions}
        placeholder="Small combobox"
      />
    </div>

    <div className="demo-group">
      <h3>Large Size</h3>

      <Combobox
        size="lg"
        options={departmentOptions}
        placeholder="Large combobox"
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>

      <Combobox
        options={departmentOptions}
        disabled
        defaultValue="engineering"
      />
    </div>

    <div className="demo-group">
      <h3>Loading</h3>

      <Combobox
        options={[]}
        loading
        loadingMessage="Loading departments..."
        placeholder="Loading options"
      />
    </div>

    <div className="demo-group">
      <h3>Custom Empty Message</h3>

      <Combobox
        options={[]}
        emptyMessage="No departments available."
        placeholder="Search departments"
      />
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>Tags Input</h2>
    <p>
      Enter, manage and remove multiple custom values.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Tags Input</h3>

      <TagsInput
        value={skills}
        onValueChange={setSkills}
        placeholder="Add a skill and press Enter"
      />

      <p>Skills: {skills.join(", ") || "None"}</p>
    </div>

    <div className="demo-group">
      <h3>Empty Tags Input</h3>

      <TagsInput
        value={categories}
        onValueChange={setCategories}
        placeholder="Add categories"
      />
    </div>

    <div className="demo-group">
      <h3>Maximum Tags</h3>

      <TagsInput
        value={limitedTags}
        onValueChange={setLimitedTags}
        maxTags={5}
        placeholder="Add up to 5 tags"
      />
    </div>

    <div className="demo-group">
      <h3>Small Size</h3>

      <TagsInput
        size="sm"
        defaultValue={["Small", "Compact"]}
      />
    </div>

    <div className="demo-group">
      <h3>Large Size</h3>

      <TagsInput
        size="lg"
        defaultValue={["Large", "Comfortable"]}
      />
    </div>

    <div className="demo-group">
      <h3>Add on Blur</h3>

      <TagsInput
        addOnBlur
        placeholder="Type a value and click outside"
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>

      <TagsInput
        disabled
        defaultValue={["React", "Vue", "Angular"]}
      />
    </div>

    <div className="demo-group">
      <h3>Custom Validation</h3>

      <TagsInput
        placeholder="Only add tags with at least 3 characters"
        validateTag={(tag) => tag.length >= 3}
      />
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>OTP Input</h2>
    <p>
      One-time passwords and verification codes with automatic
      focus movement and paste support.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Numeric OTP</h3>

      <OTPInput
        value={verificationCode}
        onValueChange={setVerificationCode}
        onComplete={(code) =>
          console.log("Verification code:", code)
        }
      />

      <p>Value: {verificationCode || "Empty"}</p>
    </div>

    <div className="demo-group">
      <h3>Four Digit Code</h3>

      <OTPInput
        length={4}
        inputType="numeric"
      />
    </div>

    <div className="demo-group">
      <h3>Alphanumeric Code</h3>

      <OTPInput
        length={6}
        inputType="alphanumeric"
        value={alphanumericCode}
        onValueChange={setAlphanumericCode}
      />
    </div>

    <div className="demo-group">
      <h3>Masked Code</h3>

      <OTPInput
        length={6}
        mask
      />
    </div>

    <div className="demo-group">
      <h3>Small Size</h3>

      <OTPInput
        size="sm"
        length={4}
      />
    </div>

    <div className="demo-group">
      <h3>Large Size</h3>

      <OTPInput
        size="lg"
        length={6}
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>

      <OTPInput
        disabled
        defaultValue="123456"
      />
    </div>

    <div className="demo-group">
      <h3>Read Only</h3>

      <OTPInput
        readOnly
        defaultValue="123456"
      />
    </div>

    <div className="demo-group">
      <h3>Auto Focus</h3>

      <OTPInput
        length={4}
        autoFocus
      />
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>Mention Input</h2>
    <p>
      Text input with searchable suggestions for mentioning
      users and other entities.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Mention</h3>

      <MentionInput
        options={mentionOptions}
        value={comment}
        onValueChange={setComment}
        onMentionSelect={(option) =>
          console.log("Mention selected:", option)
        }
        placeholder="Write a comment and type @ to mention someone..."
      />

      <p>Value: {comment || "Empty"}</p>
    </div>

    <div className="demo-group">
      <h3>Default Value</h3>

      <MentionInput
        options={mentionOptions}
        defaultValue="Hello team, "
        placeholder="Write something..."
      />
    </div>

    <div className="demo-group">
      <h3>Small Size</h3>

      <MentionInput
        size="sm"
        options={mentionOptions}
        placeholder="Type @ to mention..."
      />
    </div>

    <div className="demo-group">
      <h3>Large Size</h3>

      <MentionInput
        size="lg"
        options={mentionOptions}
        placeholder="Type @ to mention..."
      />
    </div>

    <div className="demo-group">
      <h3>Custom Trigger</h3>

      <MentionInput
        options={mentionOptions}
        trigger="#"
        placeholder="Type # to search..."
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>

      <MentionInput
        options={mentionOptions}
        disabled
        defaultValue="This input is disabled."
      />
    </div>

    <div className="demo-group">
      <h3>Custom Empty Message</h3>

      <MentionInput
        options={mentionOptions}
        emptyMessage="No matching team members."
        placeholder="Type @ to search..."
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Checkbox Group</h2>
    <p>
      Select multiple options from a related group.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Vertical</h3>
      <CheckboxGroup
        label="Select your interests"
        description="You can select multiple options."
        options={[
          { label: "Development", value: "development" },
          { label: "Design", value: "design" },
          { label: "Marketing", value: "marketing" },
        ]}
        defaultValue={["development"]}
      />
    </div>

    <div className="demo-group">
      <h3>Horizontal</h3>
      <CheckboxGroup
        label="Select technologies"
        orientation="horizontal"
        options={[
          { label: "React", value: "react" },
          { label: "Vue", value: "vue" },
          { label: "Angular", value: "angular" },
        ]}
        defaultValue={["react"]}
      />
    </div>

    <div className="demo-group">
      <h3>With descriptions</h3>
      <CheckboxGroup
        label="Notification preferences"
        options={[
          {
            label: "Email",
            value: "email",
            description: "Receive updates by email.",
          },
          {
            label: "SMS",
            value: "sms",
            description: "Receive updates by text message.",
          },
          {
            label: "Push notifications",
            value: "push",
            description: "Receive browser notifications.",
          },
        ]}
        defaultValue={["email"]}
      />
    </div>

    <div className="demo-group">
      <h3>Disabled option</h3>
      <CheckboxGroup
        label="Available plans"
        options={[
          { label: "Basic", value: "basic" },
          { label: "Professional", value: "professional" },
          {
            label: "Enterprise",
            value: "enterprise",
            disabled: true,
          },
        ]}
        defaultValue={["basic"]}
      />
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>
      <CheckboxGroup
        size="sm"
        options={[
          { label: "Small option", value: "small" },
        ]}
        defaultValue={["small"]}
      />

      <CheckboxGroup
        size="md"
        options={[
          { label: "Medium option", value: "medium" },
        ]}
        defaultValue={["medium"]}
      />

      <CheckboxGroup
        size="lg"
        options={[
          { label: "Large option", value: "large" },
        ]}
        defaultValue={["large"]}
      />
    </div>

    <div className="demo-group">
      <h3>Validation</h3>
      <CheckboxGroup
        label="Required permissions"
        required
        error="Please select the required permissions."
        options={[
          { label: "Read", value: "read" },
          { label: "Write", value: "write" },
          { label: "Delete", value: "delete" },
        ]}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Transfer</h2>
    <p>
      Move items between available and selected lists.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic transfer</h3>
      <Transfer
        items={[
          { key: "react", label: "React" },
          { key: "next", label: "Next.js" },
          { key: "vue", label: "Vue" },
          { key: "angular", label: "Angular" },
          { key: "svelte", label: "Svelte" },
          { key: "solid", label: "SolidJS" },
        ]}
        defaultValue={["react", "next"]}
      />
    </div>

    <div className="demo-group">
      <h3>Custom titles and descriptions</h3>
      <Transfer
        titles={["Available services", "Active services"]}
        items={[
          {
            key: "shopify",
            label: "Shopify Development",
            description: "Store development and customization",
          },
          {
            key: "wordpress",
            label: "WordPress Development",
            description: "Websites and custom plugins",
          },
          {
            key: "react",
            label: "React Development",
            description: "Frontend application development",
          },
          {
            key: "seo",
            label: "SEO Services",
            description: "Technical and content optimization",
          },
        ]}
        defaultValue={["shopify"]}
      />
    </div>

    <div className="demo-group">
      <h3>Disabled item</h3>
      <Transfer
        items={[
          { key: "one", label: "Available item" },
          {
            key: "two",
            label: "Restricted item",
            disabled: true,
          },
          { key: "three", label: "Another item" },
        ]}
        defaultValue={["one"]}
      />
    </div>

    <div className="demo-group">
      <h3>Without search</h3>
      <Transfer
        searchable={false}
        items={[
          { key: "a", label: "Option A" },
          { key: "b", label: "Option B" },
          { key: "c", label: "Option C" },
        ]}
        defaultValue={["b"]}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Cascader</h2>
    <p>
      Select an option from a hierarchical data structure.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic cascader</h3>
      <Cascader
        label="Location"
        placeholder="Select location"
        options={[
          {
            value: "pakistan",
            label: "Pakistan",
            children: [
              {
                value: "punjab",
                label: "Punjab",
                children: [
                  { value: "rawalpindi", label: "Rawalpindi" },
                  { value: "lahore", label: "Lahore" },
                ],
              },
              {
                value: "sindh",
                label: "Sindh",
                children: [
                  { value: "karachi", label: "Karachi" },
                  { value: "hyderabad", label: "Hyderabad" },
                ],
              },
            ],
          },
          {
            value: "uae",
            label: "United Arab Emirates",
            children: [
              {
                value: "dubai",
                label: "Dubai",
                children: [
                  { value: "downtown", label: "Downtown" },
                  { value: "marina", label: "Dubai Marina" },
                ],
              },
            ],
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Preselected value</h3>
      <Cascader
        label="Department"
        defaultValue={["engineering", "frontend", "react"]}
        options={[
          {
            value: "engineering",
            label: "Engineering",
            children: [
              {
                value: "frontend",
                label: "Frontend",
                children: [
                  { value: "react", label: "React" },
                  { value: "vue", label: "Vue" },
                ],
              },
              {
                value: "backend",
                label: "Backend",
                children: [
                  { value: "node", label: "Node.js" },
                  { value: "php", label: "PHP" },
                ],
              },
            ],
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Disabled option</h3>
      <Cascader
        label="Product category"
        options={[
          {
            value: "electronics",
            label: "Electronics",
            children: [
              { value: "mobile", label: "Mobile phones" },
              {
                value: "computers",
                label: "Computers",
                disabled: true,
                children: [
                  { value: "laptop", label: "Laptops" },
                ],
              },
            ],
          },
          {
            value: "clothing",
            label: "Clothing",
            children: [
              { value: "men", label: "Men" },
              { value: "women", label: "Women" },
            ],
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Without search</h3>
      <Cascader
        label="Select category"
        searchable={false}
        options={[
          {
            value: "web",
            label: "Web Development",
            children: [
              { value: "react", label: "React" },
              { value: "next", label: "Next.js" },
            ],
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Validation</h3>
      <Cascader
        label="Required location"
        required
        error="Please select a location."
        options={[
          {
            value: "asia",
            label: "Asia",
            children: [
              { value: "pakistan", label: "Pakistan" },
              { value: "india", label: "India" },
            ],
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>
      <Cascader
        size="sm"
        placeholder="Small"
        options={[
          { value: "one", label: "Option one" },
        ]}
      />

      <Cascader
        size="md"
        placeholder="Medium"
        options={[
          { value: "one", label: "Option one" },
        ]}
      />

      <Cascader
        size="lg"
        placeholder="Large"
        options={[
          { value: "one", label: "Option one" },
        ]}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>File Upload</h2>
    <p>
      Upload files using drag and drop or the file browser.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Upload</h3>
      <FileUpload
        label="Upload documents"
        description="Select one or more files."
        helperText="Supported documents and images."
      />
    </div>

    <div className="demo-group">
      <h3>Images Only</h3>
      <FileUpload
        label="Upload images"
        accept="image/*"
        multiple
        maxFiles={5}
        maxSize={5 * 1024 * 1024}
        helperText="Maximum 5 images, 5 MB each."
      />
    </div>

    <div className="demo-group">
      <h3>Single File</h3>
      <FileUpload
        label="Upload profile document"
        accept=".pdf,.doc,.docx"
        multiple={false}
        maxSize={10 * 1024 * 1024}
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>
      <FileUpload
        label="Upload unavailable"
        disabled
        helperText="File uploads are currently disabled."
      />
    </div>

    <div className="demo-group">
      <h3>Large Dropzone</h3>
      <FileUpload
        label="Project attachments"
        size="lg"
        dropzoneText="Drop your project files here"
        browseText="choose files"
        multiple
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Color Picker</h2>
    <p>
      Select colors visually, enter HEX values, or choose from presets.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Color Picker</h3>
      <ColorPicker
        label="Brand color"
        defaultValue="#2563EB"
        helperText="Choose your brand color."
      />
    </div>

    <div className="demo-group">
      <h3>Custom Presets</h3>
      <ColorPicker
        label="Theme color"
        defaultValue="#7C3AED"
        presets={[
          "#7C3AED",
          "#2563EB",
          "#059669",
          "#DC2626",
          "#D97706",
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Without Presets</h3>
      <ColorPicker
        label="Custom color"
        showPresets={false}
        defaultValue="#0D9488"
      />
    </div>

    <div className="demo-group">
      <h3>Without HEX Input</h3>
      <ColorPicker
        label="Choose a color"
        showHexInput={false}
        defaultValue="#DB2777"
      />
    </div>

    <div className="demo-group">
      <h3>Small Size</h3>
      <ColorPicker
        label="Small picker"
        size="sm"
        defaultValue="#EA580C"
      />
    </div>

    <div className="demo-group">
      <h3>Large Size</h3>
      <ColorPicker
        label="Large picker"
        size="lg"
        defaultValue="#16A34A"
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>
      <ColorPicker
        label="Disabled picker"
        defaultValue="#475569"
        disabled
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Rating</h2>
    <p>
      Interactive star ratings with half-star support and read-only states.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Rating</h3>
      <Rating
        label="Product rating"
        defaultValue={3}
      />
    </div>

    <div className="demo-group">
      <h3>Half Star Rating</h3>
      <Rating
        label="Average rating"
        defaultValue={3.5}
        allowHalf
        showValue
      />
    </div>

    <div className="demo-group">
      <h3>Read Only</h3>
      <Rating
        label="Customer rating"
        value={4.5}
        allowHalf
        readOnly
        showValue
      />
    </div>

    <div className="demo-group">
      <h3>Custom Maximum</h3>
      <Rating
        label="Out of ten"
        defaultValue={7}
        max={10}
        showValue
      />
    </div>

    <div className="demo-group">
      <h3>Small</h3>
      <Rating
        defaultValue={4}
        size="sm"
      />
    </div>

    <div className="demo-group">
      <h3>Large</h3>
      <Rating
        defaultValue={4}
        size="lg"
      />
    </div>

    <div className="demo-group">
      <h3>Custom Color</h3>
      <Rating
        defaultValue={4}
        color="#7C3AED"
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>
      <Rating
        value={3}
        disabled
      />
    </div>

    <div className="demo-group">
      <h3>Clearable</h3>
      <Rating
        defaultValue={3}
        allowClear
        helperText="Click the selected rating again to clear it."
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Slider Range</h2>
    <p>
      Select a minimum and maximum value using two interactive slider handles.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Range</h3>
      <SliderRange
        label="Price range"
        defaultValue={[20, 80]}
      />
    </div>

    <div className="demo-group">
      <h3>Custom Limits</h3>
      <SliderRange
        label="Temperature range"
        min={-20}
        max={50}
        step={5}
        defaultValue={[-5, 30]}
        formatValue={(value) => `${value}°C`}
      />
    </div>

    <div className="demo-group">
      <h3>With Marks</h3>
      <SliderRange
        label="Experience range"
        min={0}
        max={10}
        defaultValue={[2, 8]}
        marks={[
          { value: 0, label: "0" },
          { value: 5, label: "5 years" },
          { value: 10, label: "10" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Minimum Distance</h3>
      <SliderRange
        label="Select a range"
        defaultValue={[30, 70]}
        minDistance={15}
        helperText="The selected values must remain at least 15 units apart."
      />
    </div>

    <div className="demo-group">
      <h3>Small</h3>
      <SliderRange
        defaultValue={[25, 75]}
        size="sm"
      />
    </div>

    <div className="demo-group">
      <h3>Large</h3>
      <SliderRange
        defaultValue={[25, 75]}
        size="lg"
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>
      <SliderRange
        label="Disabled range"
        value={[20, 60]}
        disabled
      />
    </div>

    <div className="demo-group">
      <h3>Controlled Range</h3>
      <SliderRange
        label="Controlled values"
        value={[35, 85]}
        onChange={(nextValue) => console.log("Range:", nextValue)}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Table</h2>
    <p>
      Display structured data with sorting, selection, loading and empty states.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Table</h3>

      <Table
        rowKey="id"
        columns={[
          { key: "name", title: "Name", dataIndex: "name" },
          { key: "email", title: "Email", dataIndex: "email" },
          { key: "role", title: "Role", dataIndex: "role" },
          { key: "status", title: "Status", dataIndex: "status" },
        ]}
        data={[
          {
            id: 1,
            name: "John Smith",
            email: "john@example.com",
            role: "Administrator",
            status: "Active",
          },
          {
            id: 2,
            name: "Sarah Johnson",
            email: "sarah@example.com",
            role: "Editor",
            status: "Active",
          },
          {
            id: 3,
            name: "Michael Brown",
            email: "michael@example.com",
            role: "Developer",
            status: "Inactive",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Sortable Table</h3>

      <Table
        rowKey="id"
        columns={[
          {
            key: "name",
            title: "Product",
            dataIndex: "name",
            sortable: true,
          },
          {
            key: "price",
            title: "Price",
            dataIndex: "price",
            sortable: true,
            align: "right",
            render: (value) => `$${Number(value).toFixed(2)}`,
          },
          {
            key: "stock",
            title: "Stock",
            dataIndex: "stock",
            sortable: true,
            align: "right",
          },
        ]}
        data={[
          { id: 1, name: "Laptop", price: 899.99, stock: 12 },
          { id: 2, name: "Keyboard", price: 49.99, stock: 35 },
          { id: 3, name: "Monitor", price: 249.99, stock: 8 },
          { id: 4, name: "Mouse", price: 24.99, stock: 50 },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Selectable Rows</h3>

      <Table
        rowKey="id"
        selectable
        striped
        columns={[
          { key: "name", title: "Name", dataIndex: "name" },
          { key: "department", title: "Department", dataIndex: "department" },
          { key: "location", title: "Location", dataIndex: "location" },
        ]}
        data={[
          { id: 1, name: "Alex", department: "Engineering", location: "London" },
          { id: 2, name: "Emma", department: "Design", location: "New York" },
          { id: 3, name: "David", department: "Marketing", location: "Dubai" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Compact Table</h3>

      <Table
        rowKey="id"
        size="sm"
        bordered
        columns={[
          { key: "name", title: "Name", dataIndex: "name" },
          { key: "type", title: "Type", dataIndex: "type" },
          { key: "status", title: "Status", dataIndex: "status" },
        ]}
        data={[
          { id: 1, name: "Invoice", type: "PDF", status: "Complete" },
          { id: 2, name: "Report", type: "XLSX", status: "Pending" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Loading State</h3>

      <Table
        rowKey="id"
        loading
        columns={[
          { key: "name", title: "Name", dataIndex: "name" },
          { key: "email", title: "Email", dataIndex: "email" },
          { key: "role", title: "Role", dataIndex: "role" },
        ]}
        data={[]}
      />
    </div>

    <div className="demo-group">
      <h3>Empty State</h3>

      <Table
        rowKey="id"
        emptyText="No employees found."
        columns={[
          { key: "name", title: "Name", dataIndex: "name" },
          { key: "role", title: "Role", dataIndex: "role" },
        ]}
        data={[]}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>DataGrid</h2>
    <p>
      Advanced data presentation with global search, pagination,
      selection, bulk actions, column visibility, reordering and pinning.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Search and Pagination</h3>

      <DataGrid
        rowKey="id"
        pageSize={5}
        columns={[
          { key: "name", title: "Name", dataIndex: "name", sortable: true },
          { key: "email", title: "Email", dataIndex: "email" },
          { key: "department", title: "Department", dataIndex: "department", sortable: true },
        ]}
        data={[
          { id: 1, name: "John Smith", email: "john@example.com", department: "Engineering" },
          { id: 2, name: "Sarah Johnson", email: "sarah@example.com", department: "Design" },
          { id: 3, name: "Michael Brown", email: "michael@example.com", department: "Marketing" },
          { id: 4, name: "Emma Wilson", email: "emma@example.com", department: "Engineering" },
          { id: 5, name: "David Taylor", email: "david@example.com", department: "Finance" },
          { id: 6, name: "Olivia Martin", email: "olivia@example.com", department: "Design" },
          { id: 7, name: "James Anderson", email: "james@example.com", department: "Marketing" },
          { id: 8, name: "Sophia Thomas", email: "sophia@example.com", department: "Finance" },
          { id: 9, name: "William Jackson", email: "william@example.com", department: "Engineering" },
          { id: 10, name: "Isabella White", email: "isabella@example.com", department: "Design" },
          { id: 11, name: "Benjamin Harris", email: "benjamin@example.com", department: "Finance" },
          { id: 12, name: "Mia Clark", email: "mia@example.com", department: "Marketing" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Selectable DataGrid</h3>

      <DataGrid
        rowKey="id"
        selectable
        striped
        pageSize={5}
        columns={[
          { key: "product", title: "Product", dataIndex: "product", sortable: true },
          { key: "category", title: "Category", dataIndex: "category" },
          {
            key: "price",
            title: "Price",
            dataIndex: "price",
            align: "right",
            sortable: true,
            render: (value) => `$${Number(value).toFixed(2)}`,
          },
        ]}
        data={[
          { id: 1, product: "Laptop", category: "Electronics", price: 899.99 },
          { id: 2, product: "Keyboard", category: "Accessories", price: 49.99 },
          { id: 3, product: "Monitor", category: "Electronics", price: 249.99 },
          { id: 4, product: "Mouse", category: "Accessories", price: 24.99 },
          { id: 5, product: "Headphones", category: "Audio", price: 79.99 },
          { id: 6, product: "Webcam", category: "Electronics", price: 59.99 },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Bulk Actions</h3>
      <p>
        Select multiple employees to perform actions on the
        selected records. Try selecting rows across different pages.
      </p>

      <DataGrid
        rowKey="id"
        selectable
        striped
        pageSize={5}
        searchable
        searchPlaceholder="Search employees..."
        bulkActions={[
          {
            key: "notify",
            label: "Notify selected",
            onClick: (selectedKeys, selectedRows) => {
              window.alert(
                `Notification demo\n\nSelected ${selectedRows.length} employees:\n${selectedRows
                  .map((row) => row.name)
                  .join(", ")}\n\nIDs: ${selectedKeys.join(", ")}`
              );
            },
          },
          {
            key: "delete",
            label: "Delete selected",
            variant: "danger",
            onClick: (selectedKeys, selectedRows) => {
              window.alert(
                `Delete action demo only.\n\n${selectedRows.length} employees selected:\n${selectedRows
                  .map((row) => row.name)
                  .join(", ")}\n\nIDs: ${selectedKeys.join(", ")}`
              );
            },
          },
        ]}
        clearSelectionLabel="Clear selection"
        columns={[
          { key: "name", title: "Employee", dataIndex: "name", sortable: true },
          { key: "department", title: "Department", dataIndex: "department" },
          { key: "role", title: "Role", dataIndex: "role" },
          { key: "status", title: "Status", dataIndex: "status" },
        ]}
        data={[
          { id: 1, name: "John Smith", department: "Engineering", role: "Frontend Developer", status: "Active" },
          { id: 2, name: "Sarah Johnson", department: "Design", role: "UI Designer", status: "Active" },
          { id: 3, name: "Michael Brown", department: "Marketing", role: "Marketing Manager", status: "Active" },
          { id: 4, name: "Emma Wilson", department: "Engineering", role: "Backend Developer", status: "Active" },
          { id: 5, name: "David Taylor", department: "Finance", role: "Accountant", status: "Inactive" },
          { id: 6, name: "Olivia Martin", department: "Design", role: "UX Designer", status: "Active" },
          { id: 7, name: "James Anderson", department: "Marketing", role: "SEO Specialist", status: "Active" },
          { id: 8, name: "Sophia Thomas", department: "Finance", role: "Financial Analyst", status: "Inactive" },
          { id: 9, name: "William Jackson", department: "Engineering", role: "Tech Lead", status: "Active" },
          { id: 10, name: "Isabella White", department: "Design", role: "Product Designer", status: "Active" },
          { id: 11, name: "Benjamin Harris", department: "Finance", role: "Financial Analyst", status: "Active" },
          { id: 12, name: "Mia Clark", department: "Marketing", role: "Content Strategist", status: "Inactive" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Custom Search</h3>

      <DataGrid
        rowKey="id"
        searchPlaceholder="Search employee name or department..."
        searchAccessor={(record) =>
          `${record.name} ${record.department} ${record.email}`
        }
        pageSize={5}
        columns={[
          { key: "name", title: "Employee", dataIndex: "name" },
          { key: "department", title: "Department", dataIndex: "department" },
        ]}
        data={[
          { id: 1, name: "John Smith", department: "Engineering", email: "john@example.com" },
          { id: 2, name: "Sarah Johnson", department: "Design", email: "sarah@example.com" },
          { id: 3, name: "Michael Brown", department: "Marketing", email: "michael@example.com" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Without Search</h3>

      <DataGrid
        rowKey="id"
        searchable={false}
        pagination={false}
        columnVisibility={false}
        columnReordering={false}
        columns={[
          { key: "name", title: "Name", dataIndex: "name" },
          { key: "status", title: "Status", dataIndex: "status" },
        ]}
        data={[
          { id: 1, name: "Order #1001", status: "Completed" },
          { id: 2, name: "Order #1002", status: "Processing" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Column Visibility</h3>
      <p>
        Show or hide individual columns using the Columns menu.
        You can also show all or hide all columns.
      </p>

      <DataGrid
        rowKey="id"
        pageSize={5}
        searchable
        columnVisibility
        columnReordering={false}
        columns={[
          { key: "name", title: "Employee", dataIndex: "name", sortable: true },
          { key: "email", title: "Email", dataIndex: "email" },
          { key: "department", title: "Department", dataIndex: "department", sortable: true },
          { key: "role", title: "Role", dataIndex: "role" },
          { key: "status", title: "Status", dataIndex: "status" },
        ]}
        data={[
          { id: 1, name: "John Smith", email: "john@example.com", department: "Engineering", role: "Frontend Developer", status: "Active" },
          { id: 2, name: "Sarah Johnson", email: "sarah@example.com", department: "Design", role: "UI Designer", status: "Active" },
          { id: 3, name: "Michael Brown", email: "michael@example.com", department: "Marketing", role: "Marketing Manager", status: "Active" },
          { id: 4, name: "Emma Wilson", email: "emma@example.com", department: "Engineering", role: "Backend Developer", status: "Active" },
          { id: 5, name: "David Taylor", email: "david@example.com", department: "Finance", role: "Accountant", status: "Inactive" },
          { id: 6, name: "Olivia Martin", email: "olivia@example.com", department: "Design", role: "UX Designer", status: "Active" },
          { id: 7, name: "James Anderson", email: "james@example.com", department: "Marketing", role: "SEO Specialist", status: "Active" },
          { id: 8, name: "Sophia Thomas", email: "sophia@example.com", department: "Finance", role: "Financial Analyst", status: "Inactive" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Column Reordering</h3>
      <p>
        Drag columns using the handle or use the arrow controls
        to change their order. Reset restores the original order.
        Visibility and reordering can also be used together.
      </p>

      <DataGrid
        rowKey="id"
        pageSize={5}
        searchable
        columnVisibility
        columnReordering
        columns={[
          { key: "name", title: "Employee", dataIndex: "name", sortable: true },
          { key: "department", title: "Department", dataIndex: "department", sortable: true },
          { key: "role", title: "Role", dataIndex: "role" },
          { key: "email", title: "Email", dataIndex: "email" },
          { key: "status", title: "Status", dataIndex: "status" },
        ]}
        data={[
          { id: 1, name: "John Smith", department: "Engineering", role: "Frontend Developer", email: "john@example.com", status: "Active" },
          { id: 2, name: "Sarah Johnson", department: "Design", role: "UI Designer", email: "sarah@example.com", status: "Active" },
          { id: 3, name: "Michael Brown", department: "Marketing", role: "Marketing Manager", email: "michael@example.com", status: "Active" },
          { id: 4, name: "Emma Wilson", department: "Engineering", role: "Backend Developer", email: "emma@example.com", status: "Active" },
          { id: 5, name: "David Taylor", department: "Finance", role: "Accountant", email: "david@example.com", status: "Inactive" },
          { id: 6, name: "Olivia Martin", department: "Design", role: "UX Designer", email: "olivia@example.com", status: "Active" },
          { id: 7, name: "James Anderson", department: "Marketing", role: "SEO Specialist", email: "james@example.com", status: "Active" },
          { id: 8, name: "Sophia Thomas", department: "Finance", role: "Financial Analyst", email: "sophia@example.com", status: "Inactive" },
          { id: 9, name: "William Jackson", department: "Engineering", role: "Tech Lead", email: "william@example.com", status: "Active" },
          { id: 10, name: "Isabella White", department: "Design", role: "Product Designer", email: "isabella@example.com", status: "Active" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Column Pinning</h3>
      <p>
        Keep important columns visible while horizontally scrolling
        through wide tables. The Employee column is pinned to the
        left, and the Status column is pinned to the right.
      </p>

      <DataGrid
        rowKey="id"
        pageSize={5}
        searchable
        columnVisibility
        columnReordering
        columns={[
          {
            key: "employee",
            title: "Employee",
            dataIndex: "employee",
            width: 160,
            fixed: "left",
          },
          {
            key: "department",
            title: "Department",
            dataIndex: "department",
            width: 150,
          },
          {
            key: "role",
            title: "Role",
            dataIndex: "role",
            width: 180,
          },
          {
            key: "email",
            title: "Email",
            dataIndex: "email",
            width: 210,
          },
          {
            key: "location",
            title: "Location",
            dataIndex: "location",
            width: 140,
          },
          {
            key: "status",
            title: "Status",
            dataIndex: "status",
            width: 120,
            fixed: "right",
          },
        ]}
        data={[
          { id: 1, employee: "John Smith", department: "Engineering", role: "Frontend Developer", email: "john@example.com", location: "New York", status: "Active" },
          { id: 2, employee: "Sarah Johnson", department: "Design", role: "UI Designer", email: "sarah@example.com", location: "London", status: "Active" },
          { id: 3, employee: "Michael Brown", department: "Marketing", role: "Marketing Manager", email: "michael@example.com", location: "Toronto", status: "Active" },
          { id: 4, employee: "Emma Wilson", department: "Engineering", role: "Backend Developer", email: "emma@example.com", location: "Dubai", status: "Active" },
          { id: 5, employee: "David Taylor", department: "Finance", role: "Accountant", email: "david@example.com", location: "Sydney", status: "Inactive" },
          { id: 6, employee: "Olivia Martin", department: "Design", role: "UX Designer", email: "olivia@example.com", location: "Berlin", status: "Active" },
          { id: 7, employee: "James Anderson", department: "Marketing", role: "SEO Specialist", email: "james@example.com", location: "Manchester", status: "Active" },
          { id: 8, employee: "Sophia Thomas", department: "Finance", role: "Financial Analyst", email: "sophia@example.com", location: "Paris", status: "Inactive" },
        ]}
      />
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>List</h2>
    <p>
      Flexible content lists with leading elements, descriptions, metadata and custom rendering.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic List</h3>

      <List
        items={[
          {
            id: 1,
            title: "Getting Started",
            description: "Learn the basics of the platform.",
          },
          {
            id: 2,
            title: "Documentation",
            description: "Explore guides and API references.",
          },
          {
            id: 3,
            title: "Support",
            description: "Get help with your questions.",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Leading and Trailing Content</h3>

      <List
        variant="bordered"
        items={[
          {
            id: 1,
            leading: <span>📄</span>,
            title: "Project proposal.pdf",
            description: "Updated 2 hours ago",
            trailing: "2.4 MB",
          },
          {
            id: 2,
            leading: <span>📊</span>,
            title: "Annual report.xlsx",
            description: "Updated yesterday",
            trailing: "1.8 MB",
          },
          {
            id: 3,
            leading: <span>🖼️</span>,
            title: "Company logo.png",
            description: "Updated 3 days ago",
            trailing: "540 KB",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>User List</h3>

      <List
        variant="card"
        items={[
          {
            id: 1,
            leading: <span>👨</span>,
            title: "John Smith",
            description: "john@example.com",
            meta: "Administrator",
            trailing: "Active",
          },
          {
            id: 2,
            leading: <span>👩</span>,
            title: "Sarah Johnson",
            description: "sarah@example.com",
            meta: "Editor",
            trailing: "Active",
          },
          {
            id: 3,
            leading: <span>👨</span>,
            title: "Michael Brown",
            description: "michael@example.com",
            meta: "Developer",
            trailing: "Offline",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Ordered List</h3>

      <List
        ordered
        divided
        items={[
          { id: 1, title: "Create an account" },
          { id: 2, title: "Complete your profile" },
          { id: 3, title: "Configure your workspace" },
          { id: 4, title: "Invite your team" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Clickable Items</h3>

      <List
        hoverable
        items={[
          { id: 1, title: "Dashboard", description: "View your overview" },
          { id: 2, title: "Projects", description: "Manage your projects" },
          { id: 3, title: "Settings", description: "Configure preferences" },
          { id: 4, title: "Disabled item", description: "This item cannot be selected", disabled: true },
        ]}
        onItemClick={(item) => console.log("Selected:", item.title)}
      />
    </div>

    <div className="demo-group">
      <h3>Custom Item Rendering</h3>

      <List
        items={[
          { id: 1, title: "Order #1001", description: "Customer: John Smith" },
          { id: 2, title: "Order #1002", description: "Customer: Sarah Johnson" },
        ]}
        renderItem={(item) => (
          <>
            <div className="infinity-list__content">
              <strong>{item.title}</strong>
              <span className="infinity-list__description">
                {item.description}
              </span>
            </div>
            <span>View details →</span>
          </>
        )}
      />
    </div>

    <div className="demo-group">
      <h3>Loading State</h3>

      <List items={[]} loading loadingCount={3} />
    </div>

    <div className="demo-group">
      <h3>Empty State</h3>

      <List
        items={[]}
        emptyText="No notifications available."
        variant="bordered"
      />
    </div>

    <div className="demo-group">
      <h3>Compact List</h3>

      <List
        size="sm"
        divided
        items={[
          { id: 1, title: "Home" },
          { id: 2, title: "Products" },
          { id: 3, title: "Orders" },
          { id: 4, title: "Customers" },
        ]}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Timeline</h2>
    <p>
      Display chronological events, activity histories, project milestones
      and process progress.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Timeline</h3>

      <Timeline
        items={[
          {
            id: 1,
            title: "Account created",
            description: "Your account was successfully created.",
            timestamp: "09:00 AM",
            status: "success",
          },
          {
            id: 2,
            title: "Profile completed",
            description: "Your profile information has been saved.",
            timestamp: "10:30 AM",
            status: "success",
          },
          {
            id: 3,
            title: "Verification in progress",
            description: "We are reviewing your submitted information.",
            timestamp: "11:45 AM",
            status: "processing",
          },
          {
            id: 4,
            title: "Account activated",
            description: "Waiting for verification to finish.",
            timestamp: "Pending",
            status: "pending",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Order Tracking</h3>

      <Timeline
        items={[
          {
            id: 1,
            title: "Order placed",
            description: "Your order has been received.",
            timestamp: "December 20, 09:15 AM",
            status: "success",
          },
          {
            id: 2,
            title: "Payment confirmed",
            description: "Payment was successfully received.",
            timestamp: "December 20, 09:18 AM",
            status: "success",
          },
          {
            id: 3,
            title: "Preparing shipment",
            description: "Your items are being packed.",
            timestamp: "December 21, 02:00 PM",
            status: "processing",
          },
          {
            id: 4,
            title: "Delivered",
            description: "Waiting for shipment.",
            timestamp: "Not started",
            status: "pending",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Alternate Timeline</h3>

      <Timeline
        mode="alternate"
        items={[
          {
            id: 1,
            title: "Project started",
            description: "Initial planning and requirements.",
            timestamp: "January 2026",
            status: "success",
          },
          {
            id: 2,
            title: "Design completed",
            description: "Interface and visual design approved.",
            timestamp: "February 2026",
            status: "success",
          },
          {
            id: 3,
            title: "Development",
            description: "Implementation is underway.",
            timestamp: "March 2026",
            status: "processing",
          },
          {
            id: 4,
            title: "Launch",
            description: "Production release.",
            timestamp: "Upcoming",
            status: "pending",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Right Aligned</h3>

      <Timeline
        mode="right"
        items={[
          {
            id: 1,
            title: "Request submitted",
            description: "Support request received.",
            timestamp: "Yesterday",
            status: "success",
          },
          {
            id: 2,
            title: "Under review",
            description: "Our support team is investigating.",
            timestamp: "Today",
            status: "processing",
          },
          {
            id: 3,
            title: "Resolved",
            description: "Resolution is pending.",
            timestamp: "Upcoming",
            status: "pending",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Horizontal Timeline</h3>

      <Timeline
        orientation="horizontal"
        items={[
          {
            id: 1,
            title: "Order",
            description: "Received",
            status: "success",
          },
          {
            id: 2,
            title: "Processing",
            description: "Preparing",
            status: "success",
          },
          {
            id: 3,
            title: "Shipping",
            description: "In transit",
            status: "processing",
          },
          {
            id: 4,
            title: "Delivery",
            description: "Upcoming",
            status: "pending",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Error Status</h3>

      <Timeline
        items={[
          {
            id: 1,
            title: "Deployment started",
            description: "Build process initiated.",
            status: "success",
          },
          {
            id: 2,
            title: "Build failed",
            description: "An error occurred during compilation.",
            timestamp: "10:42 AM",
            status: "error",
          },
          {
            id: 3,
            title: "Retry deployment",
            description: "Waiting for another attempt.",
            status: "pending",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Custom Icons</h3>

      <Timeline
        items={[
          {
            id: 1,
            title: "New message",
            description: "You received a new message.",
            icon: "✉",
            status: "success",
          },
          {
            id: 2,
            title: "Meeting scheduled",
            description: "A meeting was added to your calendar.",
            icon: "📅",
            status: "processing",
          },
          {
            id: 3,
            title: "Reminder",
            description: "Upcoming task reminder.",
            icon: "🔔",
            status: "pending",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Pending Item</h3>

      <Timeline
        items={[
          {
            id: 1,
            title: "Registration",
            description: "Registration completed.",
            status: "success",
          },
          {
            id: 2,
            title: "Email verification",
            description: "Email address verified.",
            status: "success",
          },
        ]}
        pending
        pendingText="Waiting for final approval..."
      />
    </div>

    <div className="demo-group">
      <h3>Compact Timeline</h3>

      <Timeline
        size="sm"
        items={[
          { id: 1, title: "Created", timestamp: "09:00", status: "success" },
          { id: 2, title: "Updated", timestamp: "10:00", status: "success" },
          { id: 3, title: "In progress", timestamp: "11:00", status: "processing" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Without Connectors</h3>

      <Timeline
        showConnector={false}
        items={[
          { id: 1, title: "First activity", status: "success" },
          { id: 2, title: "Second activity", status: "warning" },
          { id: 3, title: "Third activity", status: "error" },
        ]}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Description List</h2>
    <p>
      Display structured information using flexible label-and-value layouts.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Description</h3>

      <DescriptionList
        items={[
          { label: "Name", value: "John Smith" },
          { label: "Email", value: "john@example.com" },
          { label: "Phone", value: "+1 555 123 4567" },
          { label: "Department", value: "Engineering" },
          { label: "Role", value: "Senior Developer" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Bordered Description</h3>

      <DescriptionList
        bordered
        columns={2}
        items={[
          { label: "Order ID", value: "#ORD-10025" },
          { label: "Status", value: "Processing" },
          { label: "Customer", value: "Sarah Johnson" },
          { label: "Payment", value: "Paid" },
          { label: "Order Date", value: "December 20, 2026" },
          { label: "Total", value: "$249.00" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Vertical Layout</h3>

      <DescriptionList
        layout="vertical"
        columns={3}
        items={[
          {
            label: "Total Revenue",
            value: "$24,500",
            description: "Revenue generated this month.",
          },
          {
            label: "Total Orders",
            value: "1,248",
            description: "Orders received this month.",
          },
          {
            label: "Customers",
            value: "856",
            description: "Registered customers.",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Card Variant</h3>

      <DescriptionList
        variant="card"
        columns={2}
        items={[
          { label: "Product", value: "Wireless Headphones" },
          { label: "SKU", value: "WH-2026-001" },
          { label: "Category", value: "Electronics" },
          { label: "Brand", value: "Infinity Audio" },
          { label: "Price", value: "$129.99" },
          { label: "Stock", value: "245 units" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Custom Label Width</h3>

      <DescriptionList
        labelWidth={180}
        colon
        items={[
          { label: "Company Name", value: "Infinity Solutions" },
          { label: "Website", value: "infinitysolutions.pages.dev" },
          { label: "Industry", value: "Software Development" },
          { label: "Location", value: "Pakistan" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Different Sizes</h3>

      <DescriptionList
        size="lg"
        items={[
          { label: "Account", value: "Premium" },
          { label: "Subscription", value: "Annual" },
          { label: "Renewal", value: "January 2027" },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Spanning Items</h3>

      <DescriptionList
        bordered
        columns={2}
        items={[
          { label: "First Name", value: "John" },
          { label: "Last Name", value: "Smith" },
          { label: "Email", value: "john@example.com", span: 2 },
          {
            label: "Address",
            value: "123 Main Street, New York, NY, United States",
            span: 2,
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Empty State</h3>

      <DescriptionList
        items={[]}
        emptyText="No customer information available."
        bordered
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Stat</h2>
    <p>
      Display key performance indicators, business metrics and statistics.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Statistics</h3>

      <div className="demo-grid">
        <Stat title="Total Users" value="12,450" />
        <Stat title="Total Orders" value="1,284" />
        <Stat title="Conversion Rate" value="4.8" suffix="%" />
      </div>
    </div>

    <div className="demo-group">
      <h3>Revenue Statistics</h3>

      <div className="demo-grid">
        <Stat
          title="Total Revenue"
          value="24,500"
          prefix="$"
          trend="up"
          trendValue="+12.5%"
          trendLabel="vs last month"
        />

        <Stat
          title="Expenses"
          value="8,250"
          prefix="$"
          trend="down"
          trendValue="-4.2%"
          trendLabel="vs last month"
        />

        <Stat
          title="Net Profit"
          value="16,250"
          prefix="$"
          trend="up"
          trendValue="+18.3%"
          trendLabel="vs last month"
        />
      </div>
    </div>

    <div className="demo-group">
      <h3>Card Variant</h3>

      <div className="demo-grid">
        <Stat
          variant="card"
          title="Active Customers"
          value="8,542"
          icon="👥"
          trend="up"
          trendValue="8.2%"
          trendLabel="growth this month"
        />

        <Stat
          variant="card"
          title="Pending Orders"
          value="128"
          icon="📦"
          trend="neutral"
          trendValue="0%"
          trendLabel="no change"
        />

        <Stat
          variant="card"
          title="Failed Payments"
          value="14"
          icon="⚠️"
          trend="down"
          trendValue="2.4%"
          trendLabel="vs last month"
        />
      </div>
    </div>

    <div className="demo-group">
      <h3>Bordered Variant</h3>

      <div className="demo-grid">
        <Stat
          variant="bordered"
          title="Total Products"
          value={2450}
          trend="up"
          trendValue="+120"
          trendLabel="new products"
        />

        <Stat
          variant="bordered"
          title="Low Stock"
          value={28}
          trend="down"
          trendValue="5"
          trendLabel="fewer than last week"
        />
      </div>
    </div>

    <div className="demo-group">
      <h3>Different Sizes</h3>

      <div className="demo-grid">
        <Stat size="sm" title="Small Stat" value="1,250" />
        <Stat size="md" title="Medium Stat" value="1,250" />
        <Stat size="lg" title="Large Stat" value="1,250" />
      </div>
    </div>

    <div className="demo-group">
      <h3>Custom Value Color</h3>

      <div className="demo-grid">
        <Stat
          title="Successful Payments"
          value="985"
          valueColor="#16a34a"
        />

        <Stat
          title="Failed Transactions"
          value="12"
          valueColor="#dc2626"
        />
      </div>
    </div>

    <div className="demo-group">
      <h3>Custom Formatter</h3>

      <Stat
        title="Storage Used"
        value={75.456}
        formatter={(value) =>
          Number(value).toFixed(1)
        }
        suffix="GB"
        description="Out of 100 GB available"
      />
    </div>

    <div className="demo-group">
      <h3>Footer Content</h3>

      <Stat
        variant="card"
        title="Monthly Sales"
        value="1,850"
        prefix="$"
        trend="up"
        trendValue="+15%"
        footer="Last updated: December 28, 2026"
      />
    </div>

    <div className="demo-group">
      <h3>Loading State</h3>

      <div className="demo-grid">
        <Stat title="Total Revenue" value="0" loading />
        <Stat title="Total Customers" value="0" loading variant="card" />
      </div>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Image</h2>
    <p>Responsive images with fitting, aspect ratios, loading states and fallbacks.</p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Image</h3>
      <Image
        src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800"
        alt="Mountain landscape"
        aspectRatio="16 / 9"
      />
    </div>

    <div className="demo-group">
      <h3>Object Fit</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Image
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500"
          alt="Landscape cover"
          aspectRatio="4 / 3"
          fit="cover"
        />
        <Image
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500"
          alt="Landscape contain"
          aspectRatio="4 / 3"
          fit="contain"
        />
      </div>
    </div>

    <div className="demo-group">
      <h3>Aspect Ratios</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Image
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=500"
          alt="Landscape"
          aspectRatio="1 / 1"
        />
        <Image
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=500"
          alt="Landscape"
          aspectRatio="3 / 4"
        />
      </div>
    </div>

    <div className="demo-group">
      <h3>Border Radius</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Image
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500"
          alt="Rounded landscape"
          aspectRatio="1 / 1"
          radius="lg"
        />
        <Image
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500"
          alt="Circular landscape"
          aspectRatio="1 / 1"
          radius="full"
        />
      </div>
    </div>

    <div className="demo-group">
      <h3>Custom Fallback</h3>
      <Image
        src="/image-that-does-not-exist.jpg"
        alt="Unavailable product"
        aspectRatio="16 / 9"
        fallback={<strong>Product image not available</strong>}
      />
    </div>

    <div className="demo-group">
      <h3>Loading Placeholder Disabled</h3>
      <Image
        src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800"
        alt="Mountain lake"
        aspectRatio="16 / 9"
        showLoading={false}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Container</h2>
    <p>Responsive content wrapper with consistent spacing and maximum widths.</p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Default Container</h3>
      <Container style={{ background: "#eff6ff", padding: 16 }}>
        Default XL container
      </Container>
    </div>

    <div className="demo-group">
      <h3>Size Variants</h3>
      <Container size="sm" style={{ background: "#eff6ff", padding: 12 }}>
        Small
      </Container>
      <Container size="md" style={{ background: "#ecfdf5", padding: 12 }}>
        Medium
      </Container>
      <Container size="lg" style={{ background: "#fef3c7", padding: 12 }}>
        Large
      </Container>
    </div>

    <div className="demo-group">
      <h3>Fluid Container</h3>
      <Container fluid style={{ background: "#f3e8ff", padding: 16 }}>
        Full available width
      </Container>
    </div>

    <div className="demo-group">
      <h3>Custom Maximum Width</h3>
      <Container
        maxWidth={500}
        style={{ background: "#fce7f3", padding: 16 }}
      >
        Custom 500px maximum width
      </Container>
    </div>

    <div className="demo-group">
      <h3>Without Horizontal Padding</h3>
      <Container
        padded={false}
        style={{ background: "#f3f4f6", padding: 16 }}
      >
        No automatic horizontal padding
      </Container>
    </div>

    <div className="demo-group">
      <h3>Custom HTML Element</h3>
      <Container
        as="section"
        size="md"
        style={{ background: "#ecfdf5", padding: 16 }}
      >
        Rendered as a section element
      </Container>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Grid</h2>
    <p>Responsive CSS Grid layout with configurable columns, gaps and alignment.</p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Two Columns</h3>
      <Grid columns={2}>
        <div className="demo-card">Item 1</div>
        <div className="demo-card">Item 2</div>
        <div className="demo-card">Item 3</div>
        <div className="demo-card">Item 4</div>
      </Grid>
    </div>

    <div className="demo-group">
      <h3>Responsive Columns</h3>
      <Grid columns={1} sm={2} lg={3} xl={4}>
        {Array.from({ length: 8 }, (_, index) => (
          <div className="demo-card" key={index}>
            Item {index + 1}
          </div>
        ))}
      </Grid>
    </div>

    <div className="demo-group">
      <h3>Automatic Columns</h3>
      <Grid columns="auto" minColumnWidth={150}>
        {Array.from({ length: 6 }, (_, index) => (
          <div className="demo-card" key={index}>
            Item {index + 1}
          </div>
        ))}
      </Grid>
    </div>

    <div className="demo-group">
      <h3>Custom Gaps</h3>
      <Grid columns={3} rowGap={24} columnGap={8}>
        {Array.from({ length: 6 }, (_, index) => (
          <div className="demo-card" key={index}>
            Item {index + 1}
          </div>
        ))}
      </Grid>
    </div>

    <div className="demo-group">
      <h3>Alignment</h3>
      <Grid
        columns={3}
        alignItems="center"
        justifyItems="center"
        style={{ minHeight: 140, background: "#f3f4f6", padding: 12 }}
      >
        <div className="demo-card">A</div>
        <div className="demo-card">B</div>
        <div className="demo-card">C</div>
      </Grid>
    </div>

    <div className="demo-group">
      <h3>Custom HTML Element</h3>
      <Grid as="section" columns={2}>
        <div className="demo-card">Section item 1</div>
        <div className="demo-card">Section item 2</div>
      </Grid>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Stack</h2>
    <p>Flexible horizontal and vertical layouts with consistent spacing.</p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Vertical Stack</h3>
      <Stack gap={3}>
        <div className="demo-card">First item</div>
        <div className="demo-card">Second item</div>
        <div className="demo-card">Third item</div>
      </Stack>
    </div>

    <div className="demo-group">
      <h3>Horizontal Stack</h3>
      <Stack direction="row" gap={3} wrap>
        <div className="demo-card">First</div>
        <div className="demo-card">Second</div>
        <div className="demo-card">Third</div>
      </Stack>
    </div>

    <div className="demo-group">
      <h3>Alignment and Justification</h3>
      <Stack
        direction="row"
        align="center"
        justify="between"
        style={{ minHeight: 80, background: "#f3f4f6", padding: 12 }}
      >
        <div className="demo-card">Left</div>
        <div className="demo-card">Center</div>
        <div className="demo-card">Right</div>
      </Stack>
    </div>

    <div className="demo-group">
      <h3>Reverse Direction</h3>
      <Stack direction="row" reverse gap={3}>
        <div className="demo-card">One</div>
        <div className="demo-card">Two</div>
        <div className="demo-card">Three</div>
      </Stack>
    </div>

    <div className="demo-group">
      <h3>With Dividers</h3>
      <Stack direction="row" gap={3} divider="|">
        <span>Overview</span>
        <span>Products</span>
        <span>Settings</span>
      </Stack>
    </div>

    <div className="demo-group">
      <h3>Responsive Direction</h3>
      <Stack
        direction="column"
        responsiveDirection={{ md: "row" }}
        gap={3}
      >
        <div className="demo-card">Item one</div>
        <div className="demo-card">Item two</div>
        <div className="demo-card">Item three</div>
      </Stack>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Flex</h2>
    <p>Flexible layouts with control over direction, alignment, wrapping and individual item sizing.</p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Horizontal Flex</h3>
      <Flex gap={3}>
        <div className="demo-card">First</div>
        <div className="demo-card">Second</div>
        <div className="demo-card">Third</div>
      </Flex>
    </div>

    <div className="demo-group">
      <h3>Vertical Flex</h3>
      <Flex direction="column" gap={3}>
        <div className="demo-card">First</div>
        <div className="demo-card">Second</div>
        <div className="demo-card">Third</div>
      </Flex>
    </div>

    <div className="demo-group">
      <h3>Justification</h3>
      <Flex
        justify="between"
        align="center"
        style={{ minHeight: 70, background: "#f3f4f6", padding: 12 }}
      >
        <div className="demo-card">Left</div>
        <div className="demo-card">Right</div>
      </Flex>
    </div>

    <div className="demo-group">
      <h3>Wrapping</h3>
      <Flex wrap gap={3}>
        {Array.from({ length: 6 }, (_, index) => (
          <div className="demo-card" key={index}>
            Item {index + 1}
          </div>
        ))}
      </Flex>
    </div>

    <div className="demo-group">
      <h3>Grow and Shrink</h3>
      <Flex gap={3}>
        <FlexItem grow={1}>
          <div className="demo-card">Grow 1</div>
        </FlexItem>
        <FlexItem grow={2}>
          <div className="demo-card">Grow 2</div>
        </FlexItem>
        <FlexItem shrink={0} basis={100}>
          <div className="demo-card">Fixed</div>
        </FlexItem>
      </Flex>
    </div>

    <div className="demo-group">
      <h3>Individual Alignment</h3>
      <Flex
        align="start"
        gap={3}
        style={{ minHeight: 120, background: "#f3f4f6", padding: 12 }}
      >
        <FlexItem>
          <div className="demo-card">Start</div>
        </FlexItem>
        <FlexItem alignSelf="center">
          <div className="demo-card">Center</div>
        </FlexItem>
        <FlexItem alignSelf="end">
          <div className="demo-card">End</div>
        </FlexItem>
      </Flex>
    </div>

    <div className="demo-group">
      <h3>Responsive Direction</h3>
      <Flex
        direction="column"
        responsiveDirection={{ md: "row" }}
        gap={3}
      >
        <div className="demo-card">One</div>
        <div className="demo-card">Two</div>
        <div className="demo-card">Three</div>
      </Flex>
    </div>

    <div className="demo-group">
      <h3>Inline Flex</h3>
      <Flex inline align="center" gap={2}>
        <div className="demo-card">Inline one</div>
        <div className="demo-card">Inline two</div>
      </Flex>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>AspectRatio</h2>
    <p>Maintain consistent proportions for images, videos and other content.</p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Square (1:1)</h3>
      <AspectRatio ratio="square" style={{ maxWidth: 220 }}>
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500"
          alt="Square landscape"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AspectRatio>
    </div>

    <div className="demo-group">
      <h3>Standard (4:3)</h3>
      <AspectRatio ratio="standard">
        <img
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800"
          alt="Standard landscape"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AspectRatio>
    </div>

    <div className="demo-group">
      <h3>Wide (16:9)</h3>
      <AspectRatio ratio="wide">
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800"
          alt="Wide landscape"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AspectRatio>
    </div>

    <div className="demo-group">
      <h3>Portrait (9:16)</h3>
      <AspectRatio ratio="portrait" style={{ maxWidth: 180 }}>
        <img
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=500"
          alt="Portrait landscape"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AspectRatio>
    </div>

    <div className="demo-group">
      <h3>Custom Ratio</h3>
      <AspectRatio ratio="5 / 2">
        <div
          style={{
            display: "flex",
            width: "100%",
            height: "100%",
            alignItems: "center",
            justifyContent: "center",
            background: "#e0e7ff",
            color: "#3730a3",
          }}
        >
          Custom 5:2 content
        </div>
      </AspectRatio>
    </div>

    <div className="demo-group">
      <h3>Numeric Ratio</h3>
      <AspectRatio ratio={2}>
        <div
          style={{
            display: "flex",
            width: "100%",
            height: "100%",
            alignItems: "center",
            justifyContent: "center",
            background: "#dcfce7",
            color: "#166534",
          }}
        >
          2:1 ratio
        </div>
      </AspectRatio>
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Splitter</h2>
    <p>Resizable panels with mouse and keyboard interaction.</p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Horizontal Splitter</h3>
      <Splitter
        defaultSize={35}
        minSize={20}
        maxSize={70}
        style={{ height: 220, border: "1px solid #e5e7eb", borderRadius: 8 }}
        firstPanel={
          <div style={{ padding: 16, height: "100%", background: "#eff6ff" }}>
            <strong>Sidebar</strong>
            <p>Drag the divider to resize this panel.</p>
          </div>
        }
        secondPanel={
          <div style={{ padding: 16, height: "100%", background: "#f9fafb" }}>
            <strong>Main Content</strong>
            <p>This panel uses the remaining space.</p>
          </div>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Vertical Splitter</h3>
      <Splitter
        orientation="vertical"
        defaultSize={60}
        style={{ height: 280, border: "1px solid #e5e7eb", borderRadius: 8 }}
        firstPanel={
          <div style={{ padding: 16, height: "100%", background: "#ecfdf5" }}>
            <strong>Editor</strong>
            <p>Upper panel</p>
          </div>
        }
        secondPanel={
          <div style={{ padding: 16, height: "100%", background: "#fef3c7" }}>
            <strong>Preview</strong>
            <p>Lower panel</p>
          </div>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Custom Initial Size</h3>
      <Splitter
        defaultSize={70}
        minSize={30}
        maxSize={85}
        style={{ height: 160, border: "1px solid #e5e7eb" }}
        firstPanel={
          <div style={{ padding: 16, height: "100%", background: "#f3e8ff" }}>
            Large panel (70%)
          </div>
        }
        secondPanel={
          <div style={{ padding: 16, height: "100%", background: "#fce7f3" }}>
            Small panel
          </div>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Disabled Splitter</h3>
      <Splitter
        disabled
        defaultSize={50}
        style={{ height: 140, border: "1px solid #e5e7eb" }}
        firstPanel={
          <div style={{ padding: 16, height: "100%", background: "#f3f4f6" }}>
            Fixed panel
          </div>
        }
        secondPanel={
          <div style={{ padding: 16, height: "100%", background: "#f9fafb" }}>
            Fixed panel
          </div>
        }
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>CodeBlock</h2>
    <p>Display formatted source code with line numbers, copying and highlighting.</p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Basic Code</h3>
      <CodeBlock
        language="typescript"
        code={`const greeting = "Hello World";

function sayHello() {
  console.log(greeting);
}

sayHello();`}
      />
    </div>

    <div className="demo-group">
      <h3>Filename</h3>
      <CodeBlock
        language="tsx"
        filename="Button.tsx"
        code={`export function Button() {
  return (
    <button type="button">
      Click me
    </button>
  );
}`}
      />
    </div>

    <div className="demo-group">
      <h3>Light Theme</h3>
      <CodeBlock
        language="javascript"
        theme="light"
        code={`const user = {
  name: "Hammad",
  role: "Developer",
};

console.log(user);`}
      />
    </div>

    <div className="demo-group">
      <h3>Without Line Numbers</h3>
      <CodeBlock
        language="css"
        showLineNumbers={false}
        code={`.button {
  padding: 12px 20px;
  border-radius: 8px;
  cursor: pointer;
}`}
      />
    </div>

    <div className="demo-group">
      <h3>Highlighted Lines</h3>
      <CodeBlock
        language="typescript"
        highlightLines={[3, 4]}
        code={`function calculateTotal(
  price: number,
  quantity: number
) {
  return price * quantity;
}`}
      />
    </div>

    <div className="demo-group">
      <h3>Custom Starting Line</h3>
      <CodeBlock
        language="typescript"
        startLineNumber={10}
        code={`const first = 10;
const second = 20;
const total = first + second;`}
      />
    </div>

    <div className="demo-group">
      <h3>Line Wrapping</h3>
      <CodeBlock
        language="javascript"
        wrap
        code={`const description = "This is a deliberately long line of code to demonstrate how the code block wraps text when line wrapping is enabled.";`}
      />
    </div>

    <div className="demo-group">
      <h3>Maximum Height</h3>
      <CodeBlock
        language="typescript"
        maxHeight={140}
        code={`const items = [
  "Button",
  "Input",
  "Select",
  "Checkbox",
  "RadioGroup",
  "Switch",
  "Badge",
  "Avatar",
  "Card",
  "Modal",
];`}
      />
    </div>

    <div className="demo-group">
      <h3>Without Header</h3>
      <CodeBlock
        showHeader={false}
        code={`npm install @infinity/ui`}
      />
    </div>

    <div className="demo-group">
      <h3>Without Copy Button</h3>
      <CodeBlock
        language="bash"
        copyable={false}
        code={`pnpm install
pnpm build
pnpm test`}
      />
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>CopyButton</h2>
    <p>
      Reusable copy button with copied feedback and customizable labels.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Default</h3>
      <CopyButton text="Hello from Infinity UI" />
    </div>

    <div className="demo-group">
      <h3>Custom Labels</h3>
      <CopyButton
        text="https://infinitysolutions.pages.dev"
        label="Copy Website URL"
        copiedLabel="URL Copied"
      />
    </div>

    <div className="demo-group">
      <h3>Icon Only</h3>
      <CopyButton
        text="INFINITY-2026-001"
        showLabel={false}
        aria-label="Copy reference ID"
      />
    </div>

    <div className="demo-group">
      <h3>Custom Feedback</h3>
      <CopyButton
        text="support@infinitysolution.com"
        label="Copy Email"
        copiedLabel="Email Copied"
        resetDelay={3000}
        onCopied={(value) => {
          console.log("Copied:", value);
        }}
        onCopyError={(error) => {
          console.error("Copy failed:", error);
        }}
      />
    </div>

    <div className="demo-group">
      <h3>Disabled</h3>
      <CopyButton
        text="This cannot be copied"
        disabled
      />
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>VisuallyHidden</h2>
    <p>
      Hides content visually while keeping it available to assistive technologies.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Screen Reader Only Text</h3>

      <button type="button">
        <span aria-hidden="true">🔍</span>
        <VisuallyHidden>Search</VisuallyHidden>
      </button>
    </div>

    <div className="demo-group">
      <h3>Accessible Input Label</h3>

      <VisuallyHidden as="label" htmlFor="visually-hidden-search">
        Search products
      </VisuallyHidden>

      <input
        id="visually-hidden-search"
        type="search"
        placeholder="Search products..."
      />
    </div>

    <div className="demo-group">
      <h3>Additional Screen Reader Context</h3>

      <button type="button">
        Delete
        <VisuallyHidden> selected product</VisuallyHidden>
      </button>
    </div>

    <div className="demo-group">
      <h3>Focusable Hidden Content</h3>

      <p>Press Tab to focus the hidden content below.</p>

      <VisuallyHidden focusable>
        This content becomes visible when focused using the keyboard.
      </VisuallyHidden>
    </div>

    <div className="demo-group">
      <h3>Div Element</h3>

      <VisuallyHidden as="div">
        Additional instructions for screen reader users.
      </VisuallyHidden>

      <p>The additional instructions are visually hidden.</p>
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>Portal</h2>
    <p>
      Renders content outside its parent DOM hierarchy without adding a wrapper.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Default Portal</h3>
      <p>
        This content is rendered directly inside document.body.
      </p>

      <Portal>
        <div
          style={{
            position: "fixed",
            right: "20px",
            bottom: "20px",
            zIndex: 9999,
            padding: "14px 20px",
            background: "#1f2937",
            color: "#ffffff",
            borderRadius: "8px",
            boxShadow: "0 4px 14px rgba(0,0,0,0.2)",
          }}
        >
          Rendered through Portal
        </div>
      </Portal>
    </div>

    <div className="demo-group">
      <h3>Custom Container</h3>

      <Portal container={document.body}>
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            zIndex: 9999,
            padding: "12px 18px",
            background: "#2563eb",
            color: "#ffffff",
            borderRadius: "8px",
          }}
        >
          Rendered in custom container
        </div>
      </Portal>
    </div>

    <div className="demo-group">
      <h3>Disabled Portal</h3>

      <Portal disabled>
        <div
          style={{
            padding: "12px",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
          }}
        >
          Rendered inside the normal parent DOM hierarchy.
        </div>
      </Portal>
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>ScrollArea</h2>
    <p>
      Themed scrolling containers supporting vertical, horizontal and
      bidirectional scrolling.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Vertical Scrolling</h3>

      <ScrollArea
        orientation="vertical"
        maxHeight={180}
        style={{
          width: "100%",
          maxWidth: 350,
          padding: 12,
          border: "1px solid var(--ds-color-border, #d9dee7)",
          borderRadius: 8,
        }}
      >
        {Array.from({ length: 12 }, (_, index) => (
          <div
            key={index}
            style={{
              padding: 12,
              marginBottom: 8,
              background: "var(--ds-color-surface, #f5f6f8)",
              borderRadius: 6,
            }}
          >
            Scrollable item {index + 1}
          </div>
        ))}
      </ScrollArea>
    </div>

    <div className="demo-group">
      <h3>Horizontal Scrolling</h3>

      <ScrollArea
        orientation="horizontal"
        scrollbar="thin"
        maxWidth={350}
        style={{
          padding: 12,
          border: "1px solid var(--ds-color-border, #d9dee7)",
          borderRadius: 8,
        }}
      >
        <div style={{ display: "flex", gap: 10, width: "max-content" }}>
          {Array.from({ length: 10 }, (_, index) => (
            <div
              key={index}
              style={{
                width: 110,
                height: 90,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "var(--ds-color-surface, #f5f6f8)",
                borderRadius: 6,
              }}
            >
              Item {index + 1}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>

    <div className="demo-group">
      <h3>Both Directions</h3>

      <ScrollArea
        orientation="both"
        maxHeight={160}
        maxWidth={350}
        style={{
          padding: 12,
          border: "1px solid var(--ds-color-border, #d9dee7)",
          borderRadius: 8,
        }}
      >
        <div style={{ width: 550 }}>
          {Array.from({ length: 10 }, (_, index) => (
            <div
              key={index}
              style={{
                padding: 14,
                marginBottom: 8,
                background: "var(--ds-color-surface, #f5f6f8)",
                borderRadius: 6,
              }}
            >
              Wide content row {index + 1}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>

    <div className="demo-group">
      <h3>Hidden Scrollbar</h3>

      <ScrollArea
        orientation="vertical"
        scrollbar="hidden"
        maxHeight={150}
        style={{
          width: "100%",
          maxWidth: 350,
          padding: 12,
          border: "1px solid var(--ds-color-border, #d9dee7)",
          borderRadius: 8,
        }}
      >
        {Array.from({ length: 10 }, (_, index) => (
          <div key={index} style={{ padding: 12 }}>
            Hidden scrollbar item {index + 1}
          </div>
        ))}
      </ScrollArea>
    </div>

    <div className="demo-group">
      <h3>Thin Scrollbar</h3>

      <ScrollArea
        orientation="vertical"
        scrollbar="thin"
        maxHeight={150}
        style={{
          width: "100%",
          maxWidth: 350,
          padding: 12,
          border: "1px solid var(--ds-color-border, #d9dee7)",
          borderRadius: 8,
        }}
      >
        {Array.from({ length: 10 }, (_, index) => (
          <div key={index} style={{ padding: 12 }}>
            Thin scrollbar item {index + 1}
          </div>
        ))}
      </ScrollArea>
    </div>

    <div className="demo-group">
      <h3>Smooth Scrolling</h3>

      <ScrollArea
        orientation="vertical"
        smooth
        maxHeight={150}
        style={{
          width: "100%",
          maxWidth: 350,
          padding: 12,
          border: "1px solid var(--ds-color-border, #d9dee7)",
          borderRadius: 8,
        }}
      >
        {Array.from({ length: 10 }, (_, index) => (
          <div key={index} style={{ padding: 12 }}>
            Smooth scrolling item {index + 1}
          </div>
        ))}
      </ScrollArea>
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>ResizablePanel</h2>
    <p>
      Independently resizable panels with mouse, touch, and keyboard support.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Horizontal Resizing</h3>

      <div
        style={{
          display: "flex",
          width: "100%",
          height: 180,
          border: "1px solid var(--ds-color-border, #d9dee7)",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <ResizablePanel
          defaultSize={200}
          minSize={120}
          maxSize={350}
          onResize={(value) => console.log("Panel width:", value)}
          style={{
            background: "var(--ds-color-surface, #f5f6f8)",
          }}
        >
          <div style={{ padding: 16 }}>
            <strong>Resizable panel</strong>
            <p>Drag the right edge to resize.</p>
          </div>
        </ResizablePanel>

        <div style={{ flex: 1, padding: 16 }}>
          Remaining content
        </div>
      </div>
    </div>

    <div className="demo-group">
      <h3>Vertical Resizing</h3>

      <div
        style={{
          width: "100%",
          height: 300,
          display: "flex",
          flexDirection: "column",
          border: "1px solid var(--ds-color-border, #d9dee7)",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <ResizablePanel
          direction="vertical"
          defaultSize={140}
          minSize={80}
          maxSize={220}
        >
          <div
            style={{
              padding: 16,
              background: "var(--ds-color-surface, #f5f6f8)",
            }}
          >
            <strong>Resizable top panel</strong>
            <p>Drag the bottom edge.</p>
          </div>
        </ResizablePanel>

        <div style={{ flex: 1, padding: 16 }}>
          Remaining content
        </div>
      </div>
    </div>

    <div className="demo-group">
      <h3>Custom Size Limits</h3>

      <div
        style={{
          display: "flex",
          width: "100%",
          height: 140,
          border: "1px solid var(--ds-color-border, #d9dee7)",
          borderRadius: 8,
        }}
      >
        <ResizablePanel
          defaultSize={180}
          minSize={150}
          maxSize={250}
          handleLabel="Resize limited panel"
        >
          <div style={{ padding: 16 }}>
            <strong>Limited panel</strong>
            <p>150px – 250px</p>
          </div>
        </ResizablePanel>

        <div style={{ flex: 1, padding: 16 }}>
          Remaining area
        </div>
      </div>
    </div>

    <div className="demo-group">
      <h3>Disabled Resizing</h3>

      <div
        style={{
          display: "flex",
          width: "100%",
          height: 140,
          border: "1px solid var(--ds-color-border, #d9dee7)",
          borderRadius: 8,
        }}
      >
        <ResizablePanel
          defaultSize={200}
          disabled
        >
          <div style={{ padding: 16 }}>
            <strong>Fixed panel</strong>
            <p>Resizing disabled.</p>
          </div>
        </ResizablePanel>

        <div style={{ flex: 1, padding: 16 }}>
          Remaining area
        </div>
      </div>
    </div>

    <div className="demo-group">
      <h3>Without Resize Handle</h3>

      <ResizablePanel
        defaultSize={250}
        showHandle={false}
        style={{
          height: 120,
          border: "1px solid var(--ds-color-border, #d9dee7)",
          borderRadius: 8,
        }}
      >
        <div style={{ padding: 16 }}>
          Panel without a resize handle.
        </div>
      </ResizablePanel>
    </div>

    <div className="demo-group">
      <h3>Keyboard Resizing</h3>

      <p>
        Focus a resize handle and use arrow keys. Hold Shift for
        larger increments. Home and End move to the minimum and
        maximum sizes.
      </p>
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>KanbanBoard</h2>
    <p>
      Workflow board with draggable cards, configurable columns,
      custom card rendering, and controlled data support.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Project Management Board</h3>

      <KanbanBoard
        defaultColumns={[
          {
            id: "todo",
            title: "To Do",
            cards: [
              {
                id: "task-1",
                title: "Create landing page",
                description: "Design and implement the homepage.",
                badge: "Design",
                metadata: "Due: January 5",
              },
              {
                id: "task-2",
                title: "Setup authentication",
                description: "Implement login and registration.",
                badge: "Development",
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
                description: "Create dashboard layout and widgets.",
                badge: "Development",
              },
            ],
          },
          {
            id: "done",
            title: "Completed",
            cards: [
              {
                id: "task-4",
                title: "Project setup",
                description: "Initialize repository and dependencies.",
                badge: "Completed",
              },
            ],
          },
        ]}
        onCardMove={(move) => {
          console.log("Card moved:", move);
        }}
        onColumnsChange={(updatedColumns) => {
          console.log("Board updated:", updatedColumns);
        }}
        onCardClick={(card) => {
          console.log("Card clicked:", card);
        }}
      />
    </div>

    <div className="demo-group">
      <h3>Custom Card Rendering</h3>

      <KanbanBoard
        defaultColumns={[
          {
            id: "new",
            title: "New Leads",
            cards: [
              {
                id: "lead-1",
                title: "Acme Corporation",
                description: "Website redesign enquiry.",
                badge: "High Priority",
              },
              {
                id: "lead-2",
                title: "Bright Solutions",
                description: "E-commerce development enquiry.",
                badge: "New",
              },
            ],
          },
          {
            id: "contacted",
            title: "Contacted",
            cards: [],
          },
        ]}
        renderCard={(card) => (
          <div>
            <strong>{card.title}</strong>
            <p
              style={{
                margin: "6px 0",
                color: "var(--ds-color-text-secondary, #667085)",
                fontSize: 12,
              }}
            >
              {card.description}
            </p>
            <span
              style={{
                display: "inline-block",
                padding: "3px 8px",
                borderRadius: 20,
                background: "#eff6ff",
                color: "#2563eb",
                fontSize: 11,
              }}
            >
              {card.badge}
            </span>
          </div>
        )}
      />
    </div>

    <div className="demo-group">
      <h3>Disabled Board</h3>

      <KanbanBoard
        disabled
        defaultColumns={[
          {
            id: "fixed",
            title: "Fixed Workflow",
            cards: [
              {
                id: "fixed-1",
                title: "Cannot be moved",
                description: "Drag and drop is disabled.",
              },
            ],
          },
          {
            id: "fixed-2",
            title: "Another Column",
            cards: [],
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Empty Column Message</h3>

      <KanbanBoard
        emptyColumnText="Nothing assigned yet"
        defaultColumns={[
          {
            id: "empty",
            title: "Backlog",
            cards: [],
          },
        ]}
      />
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>Rich Text Editor</h2>
    <p>
      Create and format rich text content with headings, lists,
      links, alignment and text styling.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Default Editor</h3>

      <RichTextEditor
        label="Article content"
        placeholder="Start writing your article..."
        helperText="Use the toolbar to format your content."
        minHeight={220}
      />
    </div>

    <div className="demo-group">
      <h3>Pre-filled Editor</h3>

      <RichTextEditor
        label="Product description"
        defaultValue="<h2>Premium Product</h2><p>This is an example of a <strong>formatted product description</strong> with rich text content.</p><ul><li>High quality</li><li>Responsive design</li><li>Easy to use</li></ul>"
        minHeight={220}
      />
    </div>

    <div className="demo-group">
      <h3>Read-only Editor</h3>

      <RichTextEditor
        label="Published content"
        readOnly
        defaultValue="<h2>Welcome to Infinity UI</h2><p>This content is displayed in <strong>read-only mode</strong>.</p>"
        minHeight={150}
      />
    </div>

    <div className="demo-group">
      <h3>Disabled Editor</h3>

      <RichTextEditor
        label="Disabled content"
        disabled
        defaultValue="<p>This editor is disabled.</p>"
        minHeight={120}
      />
    </div>

    <div className="demo-group">
      <h3>Validation Error</h3>

      <RichTextEditor
        label="Description"
        placeholder="Enter a description..."
        errorMessage="Description is required."
        minHeight={120}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Form Builder</h2>
    <p>
      Build schema-driven forms with multiple field types,
      validation, responsive layouts and submission handling.
    </p>
  </div>

  <div className="demo-grid">
    <div className="demo-group">
      <h3>Complete Form</h3>

      <FormBuilder
        columns={2}
        fields={[
          {
            name: "fullName",
            label: "Full Name",
            type: "text",
            placeholder: "Enter your full name",
            required: true,
          },
          {
            name: "email",
            label: "Email Address",
            type: "email",
            placeholder: "name@example.com",
            required: true,
          },
          {
            name: "phone",
            label: "Phone Number",
            type: "tel",
            placeholder: "+1 234 567 890",
          },
          {
            name: "website",
            label: "Website",
            type: "url",
            placeholder: "https://example.com",
          },
          {
            name: "service",
            label: "Interested Service",
            type: "select",
            placeholder: "Select a service",
            required: true,
            options: [
              { label: "Web Development", value: "web" },
              { label: "E-commerce", value: "ecommerce" },
              { label: "UI/UX Design", value: "design" },
              { label: "Consulting", value: "consulting" },
            ],
          },
          {
            name: "budget",
            label: "Estimated Budget",
            type: "number",
            min: 0,
            placeholder: "Enter budget",
          },
          {
            name: "projectType",
            label: "Project Type",
            type: "radio",
            required: true,
            options: [
              { label: "New Project", value: "new" },
              { label: "Existing Project", value: "existing" },
            ],
          },
          {
            name: "message",
            label: "Project Details",
            type: "textarea",
            placeholder: "Tell us about your project...",
            rows: 4,
            required: true,
            minLength: 10,
          },
          {
            name: "newsletter",
            label: "Subscribe to updates",
            type: "checkbox",
            defaultValue: true,
          },
          {
            name: "notifications",
            label: "Enable notifications",
            type: "switch",
            defaultValue: false,
          },
        ]}
        onSubmit={(values) => {
          window.alert(JSON.stringify(values, null, 2));
        }}
        submitLabel="Submit Form"
      />
    </div>

    <div className="demo-group">
      <h3>Single Column Form</h3>

      <FormBuilder
        fields={[
          {
            name: "username",
            label: "Username",
            type: "text",
            placeholder: "Choose a username",
            required: true,
            minLength: 3,
          },
          {
            name: "password",
            label: "Password",
            type: "password",
            placeholder: "Enter password",
            required: true,
            minLength: 8,
          },
          {
            name: "role",
            label: "Account Type",
            type: "select",
            required: true,
            options: [
              { label: "Administrator", value: "admin" },
              { label: "Editor", value: "editor" },
              { label: "Viewer", value: "viewer" },
            ],
          },
        ]}
        onSubmit={(values) => {
          window.alert(JSON.stringify(values, null, 2));
        }}
      />
    </div>

    <div className="demo-group">
      <h3>Disabled Form</h3>

      <FormBuilder
        disabled
        fields={[
          {
            name: "name",
            label: "Name",
            type: "text",
            defaultValue: "John Doe",
          },
          {
            name: "email",
            label: "Email",
            type: "email",
            defaultValue: "john@example.com",
          },
        ]}
        onSubmit={() => {}}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Visual Form Builder</h2>
    <p>
      Visually create, configure, arrange and preview forms.
      Export the resulting schema for use with FormBuilder.
    </p>
  </div>

  <div className="demo-grid full-width">
    <div className="demo-group">
      <h3>Visual Form Designer</h3>

      <VisualFormBuilder
        initialFields={[
          {
            name: "fullName",
            label: "Full Name",
            type: "text",
            placeholder: "Enter your full name",
            required: true,
          },
          {
            name: "email",
            label: "Email Address",
            type: "email",
            placeholder: "name@example.com",
            required: true,
          },
          {
            name: "service",
            label: "Service",
            type: "select",
            placeholder: "Choose a service",
            options: [
              { label: "Web Development", value: "web" },
              { label: "E-commerce", value: "ecommerce" },
              { label: "Consulting", value: "consulting" },
            ],
          },
          {
            name: "message",
            label: "Project Details",
            type: "textarea",
            placeholder: "Describe your project...",
            rows: 4,
          },
          {
            name: "updates",
            label: "Receive project updates",
            type: "checkbox",
            defaultValue: true,
          },
        ]}
        onChange={(fields) => {
          console.log("Form schema updated:", fields);
        }}
        onSubmit={(values) => {
          window.alert(JSON.stringify(values, null, 2));
        }}
        onSchemaExport={(schema) => {
          console.log("Exported form schema:", schema);
          window.alert("Form schema exported. Check the browser console.");
        }}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>File Manager</h2>
    <p>
      Browse, search, organize, preview and manage files and folders.
    </p>
  </div>

  <div className="demo-grid full-width">
    <div className="demo-group">
      <h3>File Management</h3>

      <FileManager
        defaultFolders={[
          {
            id: "folder_design",
            name: "Design Assets",
          },
          {
            id: "folder_documents",
            name: "Documents",
          },
        ]}
        defaultFiles={[
          {
            id: "file_image_1",
            name: "website-banner.png",
            type: "image",
            size: 245760,
            updatedAt: "2026-12-28",
            folderId: "folder_design",
          },
          {
            id: "file_image_2",
            name: "product-preview.jpg",
            type: "image",
            size: 512000,
            updatedAt: "2026-12-27",
            folderId: "folder_design",
          },
          {
            id: "file_doc_1",
            name: "project-requirements.pdf",
            type: "document",
            size: 1048576,
            updatedAt: "2026-12-26",
            folderId: "folder_documents",
          },
          {
            id: "file_sheet_1",
            name: "project-budget.xlsx",
            type: "spreadsheet",
            size: 81920,
            updatedAt: "2026-12-25",
          },
          {
            id: "file_archive_1",
            name: "website-backup.zip",
            type: "archive",
            size: 5242880,
            updatedAt: "2026-12-24",
          },
        ]}
        onFilesChange={(files) => {
          console.log("Files updated:", files);
        }}
        onFoldersChange={(folders) => {
          console.log("Folders updated:", folders);
        }}
        onDelete={(files) => {
          console.log("Files deleted:", files);
        }}
        onDownload={(file) => {
          console.log("Download requested:", file);
        }}
        onOpen={(file) => {
          console.log("File opened:", file);
        }}
        onError={(message) => {
          window.alert(message);
        }}
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Line Chart</h2>
    <p>
      Responsive line charts with multiple series, data points,
      grid lines, legends, and tooltips.
    </p>
  </div>

  <div className="demo-grid full-width">
    <div className="demo-group">
      <h3>Single Series</h3>

      <LineChart
        title="Monthly Revenue"
        description="Revenue performance throughout the year"
        labels={[
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
        ]}
        series={[
          {
            id: "revenue",
            name: "Revenue",
            data: [12000, 18000, 15000, 24000, 22000, 30000, 35000],
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Multiple Series</h3>

      <LineChart
        title="Sales Comparison"
        description="Compare sales across different product categories"
        labels={[
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
        ]}
        series={[
          {
            id: "products",
            name: "Products",
            data: [120, 180, 150, 240, 220, 300, 350],
            color: "#2563eb",
          },
          {
            id: "services",
            name: "Services",
            data: [80, 110, 130, 160, 190, 210, 250],
            color: "#16a34a",
          },
          {
            id: "subscriptions",
            name: "Subscriptions",
            data: [40, 70, 90, 120, 150, 180, 220],
            color: "#ea580c",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Without Grid and Points</h3>

      <LineChart
        title="Website Traffic"
        labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
        series={[
          {
            id: "visitors",
            name: "Visitors",
            data: [450, 620, 580, 750, 900, 820, 1100],
          },
        ]}
        showGrid={false}
        showPoints={false}
      />
    </div>

    <div className="demo-group">
      <h3>Empty State</h3>

      <LineChart
        title="No Data"
        labels={[]}
        series={[]}
        emptyMessage="No analytics data is available yet."
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Bar Chart</h2>
    <p>
      Vertical and horizontal bar charts with grouped data,
      custom colors, labels, and shared interactive tooltips.
    </p>
  </div>

  <div className="demo-grid full-width">
    <div className="demo-group">
      <h3>Vertical Bar Chart</h3>

      <BarChart
        title="Monthly Revenue"
        description="Revenue performance throughout the year"
        labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
        series={[
          {
            id: "revenue",
            name: "Revenue",
            data: [12000, 18000, 15000, 24000, 22000, 30000],
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Grouped Bar Chart</h3>

      <BarChart
        title="Sales Comparison"
        description="Compare sales across product categories"
        labels={["Jan", "Feb", "Mar", "Apr", "May"]}
        series={[
          {
            id: "products",
            name: "Products",
            data: [120, 180, 150, 240, 220],
            color: "#2563eb",
          },
          {
            id: "services",
            name: "Services",
            data: [80, 110, 130, 160, 190],
            color: "#16a34a",
          },
          {
            id: "subscriptions",
            name: "Subscriptions",
            data: [40, 70, 90, 120, 150],
            color: "#ea580c",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Horizontal Bar Chart</h3>

      <BarChart
        title="Sales by Category"
        labels={[
          "Electronics",
          "Clothing",
          "Furniture",
          "Accessories",
          "Books",
        ]}
        series={[
          {
            id: "sales",
            name: "Sales",
            data: [850, 620, 480, 390, 250],
          },
        ]}
        orientation="horizontal"
      />
    </div>

    <div className="demo-group">
      <h3>Values and Custom Colors</h3>

      <BarChart
        title="Quarterly Performance"
        labels={["Q1", "Q2", "Q3", "Q4"]}
        series={[
          {
            id: "performance",
            name: "Performance",
            data: [65, 82, 74, 95],
            color: "#9333ea",
          },
        ]}
        showValues
        showLegend={false}
        barRadius={6}
      />
    </div>

    <div className="demo-group">
      <h3>Negative and Positive Values</h3>

      <BarChart
        title="Profit and Loss"
        labels={["Jan", "Feb", "Mar", "Apr", "May"]}
        series={[
          {
            id: "profit",
            name: "Profit / Loss",
            data: [120, -45, 85, -20, 160],
            color: "#2563eb",
          },
        ]}
        showValues
      />
    </div>

    <div className="demo-group">
      <h3>Empty State</h3>

      <BarChart
        title="No Data"
        labels={[]}
        series={[]}
        emptyMessage="No sales data is available yet."
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Area Chart</h2>
    <p>
      Area charts with multiple series, stacked mode,
      configurable fill opacity, and shared interactive tooltips.
    </p>
  </div>

  <div className="demo-grid full-width">
    <div className="demo-group">
      <h3>Single Series</h3>

      <AreaChart
        title="Monthly Revenue"
        description="Revenue growth throughout the year"
        labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"]}
        series={[
          {
            id: "revenue",
            name: "Revenue",
            data: [12000, 18000, 15000, 24000, 22000, 30000, 35000],
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Multiple Series</h3>

      <AreaChart
        title="Traffic Sources"
        labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
        series={[
          {
            id: "organic",
            name: "Organic",
            data: [120, 180, 150, 240, 220, 300],
            color: "#2563eb",
          },
          {
            id: "direct",
            name: "Direct",
            data: [80, 110, 130, 160, 190, 210],
            color: "#16a34a",
          },
          {
            id: "referral",
            name: "Referral",
            data: [40, 70, 90, 120, 150, 180],
            color: "#ea580c",
          },
        ]}
        fillOpacity={0.15}
      />
    </div>

    <div className="demo-group">
      <h3>Stacked Area Chart</h3>

      <AreaChart
        title="Revenue by Channel"
        labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
        stacked
        series={[
          {
            id: "online",
            name: "Online",
            data: [120, 150, 180, 210, 240, 280],
            color: "#2563eb",
          },
          {
            id: "retail",
            name: "Retail",
            data: [80, 90, 110, 130, 140, 160],
            color: "#16a34a",
          },
          {
            id: "wholesale",
            name: "Wholesale",
            data: [40, 50, 60, 70, 85, 100],
            color: "#ea580c",
          },
        ]}
        fillOpacity={0.25}
      />
    </div>

    <div className="demo-group">
      <h3>Without Points and Grid</h3>

      <AreaChart
        title="Website Visitors"
        labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
        series={[
          {
            id: "visitors",
            name: "Visitors",
            data: [450, 620, 580, 750, 900, 820, 1100],
            color: "#9333ea",
          },
        ]}
        showGrid={false}
        showPoints={false}
        showLegend={false}
        fillOpacity={0.3}
      />
    </div>

    <div className="demo-group">
      <h3>Empty State</h3>

      <AreaChart
        title="No Data"
        labels={[]}
        series={[]}
        emptyMessage="No analytics data is available yet."
      />
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>Pie Chart</h2>
    <p>
      Display proportional data using interactive pie slices,
      percentage labels, legends, and custom colors.
    </p>
  </div>

  <div className="demo-grid full-width">
    <div className="demo-group">
      <h3>Basic Pie Chart</h3>

      <PieChart
        title="Sales Distribution"
        description="Sales by product category"
        data={[
          { label: "Electronics", value: 450 },
          { label: "Clothing", value: 300 },
          { label: "Home & Living", value: 180 },
          { label: "Sports", value: 120 },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Pie Chart with Values</h3>

      <PieChart
        title="Revenue by Channel"
        data={[
          {
            label: "Online Store",
            value: 52000,
            color: "#6366f1",
          },
          {
            label: "Retail",
            value: 32000,
            color: "#10b981",
          },
          {
            label: "Wholesale",
            value: 16000,
            color: "#f59e0b",
          },
        ]}
        showValues
        showPercentages
      />
    </div>

    <div className="demo-group">
      <h3>Pie Chart with Total</h3>

      <PieChart
        title="Website Traffic"
        data={[
          { label: "Organic", value: 4800 },
          { label: "Direct", value: 2600 },
          { label: "Social", value: 1800 },
          { label: "Referral", value: 800 },
        ]}
        showTotal
        totalLabel="Visitors"
      />
    </div>

    <div className="demo-group">
      <h3>Compact Pie Chart</h3>

      <PieChart
        data={[
          { label: "Completed", value: 65, color: "#10b981" },
          { label: "Pending", value: 25, color: "#f59e0b" },
          { label: "Failed", value: 10, color: "#ef4444" },
        ]}
        size={220}
        showLegend
        showPercentages
      />
    </div>

    <div className="demo-group">
      <h3>Pie Chart with Labels</h3>

      <PieChart
        title="Project Distribution"
        data={[
          { label: "Development", value: 40 },
          { label: "Design", value: 25 },
          { label: "Testing", value: 20 },
          { label: "Deployment", value: 15 },
        ]}
        showLabels
        showLegend={false}
      />
    </div>

    <div className="demo-group">
      <h3>Empty State</h3>

      <PieChart
        title="No Data"
        data={[]}
        emptyMessage="There is no distribution data to display."
      />
    </div>
  </div>
</section>
<section className="component-section">
  <div className="section-heading">
    <h2>Donut Chart</h2>
    <p>
      Display proportional data with an adjustable ring,
      center totals, custom colors, and interactive legends.
    </p>
  </div>

  <div className="demo-grid full-width">
    <div className="demo-group">
      <h3>Basic Donut Chart</h3>

      <DonutChart
        title="Sales Distribution"
        description="Sales by product category"
        data={[
          { label: "Electronics", value: 450 },
          { label: "Clothing", value: 300 },
          { label: "Home & Living", value: 180 },
          { label: "Sports", value: 120 },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Revenue with Values</h3>

      <DonutChart
        title="Revenue by Channel"
        data={[
          {
            label: "Online Store",
            value: 52000,
            color: "#6366f1",
          },
          {
            label: "Retail",
            value: 32000,
            color: "#10b981",
          },
          {
            label: "Wholesale",
            value: 16000,
            color: "#f59e0b",
          },
        ]}
        showValues
        showPercentages
      />
    </div>

    <div className="demo-group">
      <h3>Adjustable Ring Thickness</h3>

      <DonutChart
        title="Project Progress"
        data={[
          { label: "Completed", value: 72, color: "#10b981" },
          { label: "Remaining", value: 28, color: "#e5e7eb" },
        ]}
        thickness={18}
        showLegend
      />
    </div>

    <div className="demo-group">
      <h3>Compact Donut</h3>

      <DonutChart
        data={[
          { label: "Active", value: 65, color: "#6366f1" },
          { label: "Pending", value: 25, color: "#f59e0b" },
          { label: "Failed", value: 10, color: "#ef4444" },
        ]}
        size={220}
        thickness={48}
      />
    </div>

    <div className="demo-group">
      <h3>Custom Center Content</h3>

      <DonutChart
        title="Customer Satisfaction"
        data={[
          { label: "Satisfied", value: 85, color: "#10b981" },
          { label: "Neutral", value: 10, color: "#f59e0b" },
          { label: "Unsatisfied", value: 5, color: "#ef4444" },
        ]}
        centerContent={
          <>
            <strong style={{ fontSize: 28, color: "#10b981" }}>
              85%
            </strong>
            <span style={{ fontSize: 12, color: "#6b7280" }}>
              Satisfaction
            </span>
          </>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Empty State</h3>

      <DonutChart
        title="No Data"
        data={[]}
        emptyMessage="There is no distribution data to display."
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Scatter Chart</h2>
    <p>
      Visualize relationships between two numerical variables
      using interactive data points and multiple series.
    </p>
  </div>

  <div className="demo-grid full-width">
    <div className="demo-group">
      <h3>Basic Scatter Chart</h3>

      <ScatterChart
        title="Product Performance"
        description="Relationship between price and sales"
        xAxisLabel="Product Price"
        yAxisLabel="Units Sold"
        series={[
          {
            name: "Products",
            data: [
              { x: 10, y: 85 },
              { x: 15, y: 72 },
              { x: 20, y: 95 },
              { x: 25, y: 60 },
              { x: 30, y: 78 },
              { x: 35, y: 48 },
              { x: 40, y: 65 },
              { x: 45, y: 42 },
              { x: 50, y: 55 },
              { x: 60, y: 35 },
            ],
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Multiple Series</h3>

      <ScatterChart
        title="Student Performance"
        description="Study hours compared with examination scores"
        xAxisLabel="Study Hours"
        yAxisLabel="Score"
        series={[
          {
            name: "Class A",
            color: "#6366f1",
            data: [
              { x: 2, y: 45 },
              { x: 3, y: 55 },
              { x: 4, y: 62 },
              { x: 5, y: 68 },
              { x: 6, y: 78 },
              { x: 7, y: 85 },
            ],
          },
          {
            name: "Class B",
            color: "#10b981",
            data: [
              { x: 2, y: 40 },
              { x: 3, y: 50 },
              { x: 4, y: 58 },
              { x: 5, y: 72 },
              { x: 6, y: 74 },
              { x: 7, y: 90 },
            ],
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Connected Scatter Points</h3>

      <ScatterChart
        title="Growth Trend"
        description="Connected observations over time"
        showLines
        xAxisLabel="Month"
        yAxisLabel="Growth"
        series={[
          {
            name: "Growth",
            color: "#8b5cf6",
            data: [
              { x: 1, y: 12 },
              { x: 2, y: 18 },
              { x: 3, y: 15 },
              { x: 4, y: 27 },
              { x: 5, y: 24 },
              { x: 6, y: 38 },
              { x: 7, y: 45 },
            ],
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Variable Point Sizes</h3>

      <ScatterChart
        title="Market Analysis"
        description="Different point sizes represent different market segments"
        xAxisLabel="Market Growth"
        yAxisLabel="Market Share"
        series={[
          {
            name: "Markets",
            data: [
              { x: 10, y: 20, size: 5, label: "Market A" },
              { x: 20, y: 35, size: 9, label: "Market B" },
              { x: 35, y: 25, size: 13, label: "Market C" },
              { x: 45, y: 55, size: 7, label: "Market D" },
              { x: 60, y: 70, size: 15, label: "Market E" },
              { x: 75, y: 45, size: 10, label: "Market F" },
            ],
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Custom Axis Range</h3>

      <ScatterChart
        title="Sales Analysis"
        xMin={0}
        xMax={100}
        yMin={0}
        yMax={100}
        xAxisLabel="Marketing Spend"
        yAxisLabel="Revenue"
        series={[
          {
            name: "Sales",
            data: [
              { x: 15, y: 20 },
              { x: 30, y: 35 },
              { x: 45, y: 55 },
              { x: 60, y: 68 },
              { x: 75, y: 82 },
              { x: 90, y: 95 },
            ],
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Empty State</h3>

      <ScatterChart
        title="No Data"
        series={[]}
        emptyMessage="There are no data points to display."
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Activity Feed</h2>
    <p>
      Display recent user actions, system events and notifications.
    </p>
  </div>

  <div className="demo-grid full-width">
    <div className="demo-group">
      <h3>Basic Activity Feed</h3>

      <ActivityFeed
        title="Recent Activity"
        subtitle="Latest updates from your workspace"
        items={[
          {
            id: 1,
            name: "Sarah Johnson",
            description: "created a new project",
            timestamp: "2 minutes ago",
            avatar: "SJ",
            status: "success",
          },
          {
            id: 2,
            name: "Michael Brown",
            description: "updated the project settings",
            timestamp: "15 minutes ago",
            avatar: "MB",
          },
          {
            id: 3,
            name: "Emily Davis",
            description: "uploaded 3 new documents",
            timestamp: "1 hour ago",
            avatar: "ED",
            status: "info",
          },
          {
            id: 4,
            name: "System",
            description: "scheduled maintenance is approaching",
            timestamp: "3 hours ago",
            icon: "!",
            status: "warning",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Different Sizes</h3>

      <ActivityFeed
        title="Compact Feed"
        size="sm"
        items={[
          {
            id: 1,
            name: "John",
            description: "created an invoice",
            timestamp: "5 min ago",
            avatar: "J",
          },
          {
            id: 2,
            name: "Sarah",
            description: "approved a payment",
            timestamp: "20 min ago",
            avatar: "S",
            status: "success",
          },
        ]}
      />

      <ActivityFeed
        title="Comfortable Feed"
        size="md"
        items={[
          {
            id: 1,
            name: "John",
            description: "created an invoice",
            timestamp: "5 min ago",
            avatar: "J",
          },
        ]}
      />

      <ActivityFeed
        title="Large Feed"
        size="lg"
        items={[
          {
            id: 1,
            name: "John",
            description: "created an invoice",
            timestamp: "5 min ago",
            avatar: "J",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Custom Content</h3>

      <ActivityFeed
        title="Project Updates"
        items={[
          {
            id: 1,
            name: "Alex Morgan",
            description: "created a new project",
            timestamp: "10 minutes ago",
            avatar: "AM",
            content: (
              <div>
                <strong>Website Redesign</strong>
                <p>New project workspace created successfully.</p>
              </div>
            ),
            status: "success",
          },
          {
            id: 2,
            name: "Daniel Smith",
            description: "reported an issue",
            timestamp: "30 minutes ago",
            avatar: "DS",
            content: "The checkout page needs attention.",
            status: "danger",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Limited Items and Footer</h3>

      <ActivityFeed
        title="Latest Updates"
        maxItems={2}
        footer={
          <button
            type="button"
            onClick={() => alert("View all activities")}
          >
            View all activities →
          </button>
        }
        items={[
          {
            id: 1,
            name: "Sarah",
            description: "created a customer",
            timestamp: "2 min ago",
            avatar: "S",
          },
          {
            id: 2,
            name: "John",
            description: "updated an order",
            timestamp: "10 min ago",
            avatar: "J",
          },
          {
            id: 3,
            name: "Admin",
            description: "changed system settings",
            timestamp: "1 hour ago",
            icon: "⚙",
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Interactive Items</h3>

      <ActivityFeed
        title="Clickable Activities"
        items={[
          {
            id: 1,
            name: "Customer profile",
            description: "View customer details",
            timestamp: "Today",
            icon: "👤",
            href: "#customer",
          },
          {
            id: 2,
            name: "Payment received",
            description: "View payment details",
            timestamp: "Yesterday",
            icon: "✓",
            status: "success",
            onClick: () => alert("Payment activity clicked"),
          },
        ]}
      />
    </div>

    <div className="demo-group">
      <h3>Loading State</h3>

      <ActivityFeed
        title="Loading Activities"
        loading
        items={[]}
      />
    </div>

    <div className="demo-group">
      <h3>Empty State</h3>

      <ActivityFeed
        title="Recent Activity"
        items={[]}
        emptyText="There are no activities to display."
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Dashboard Toolbar</h2>
    <p>
      Flexible dashboard toolbar with content areas, search,
      filters and actions.
    </p>
  </div>

  <div className="demo-grid full-width">
    <div className="demo-group">
      <h3>Basic Toolbar</h3>

      <DashboardToolbar
        start={
          <strong>Sales Overview</strong>
        }
        end={
          <>
            <button type="button">Export</button>
            <button type="button">Refresh</button>
          </>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Search and Filters</h3>

      <DashboardToolbar
        start={<strong>Orders</strong>}
        search={
          <input
            type="search"
            placeholder="Search orders..."
            aria-label="Search orders"
          />
        }
        filters={
          <>
            <select aria-label="Order status" defaultValue="all">
              <option value="all">All statuses</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>

            <select aria-label="Date range" defaultValue="30">
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
            </select>
          </>
        }
        actions={
          <button type="button">Create Order</button>
        }
        separator
      />
    </div>

    <div className="demo-group">
      <h3>Three Content Areas</h3>

      <DashboardToolbar
        bordered
        start={<strong>Dashboard</strong>}
        center={<span>December 2026</span>}
        end={
          <button type="button">Settings</button>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Different Sizes</h3>

      <DashboardToolbar
        size="sm"
        start={<strong>Compact Toolbar</strong>}
        end={<button type="button">Action</button>}
      />

      <DashboardToolbar
        size="md"
        start={<strong>Medium Toolbar</strong>}
        end={<button type="button">Action</button>}
      />

      <DashboardToolbar
        size="lg"
        start={<strong>Large Toolbar</strong>}
        end={<button type="button">Action</button>}
      />
    </div>

    <div className="demo-group">
      <h3>Without Border</h3>

      <DashboardToolbar
        bordered={false}
        start={<strong>Customer Management</strong>}
        end={
          <>
            <button type="button">Import</button>
            <button type="button">Add Customer</button>
          </>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Custom Content</h3>

      <DashboardToolbar
        start={
          <div>
            <strong>Project Workspace</strong>
            <span style={{ marginLeft: 8 }}>
              12 active projects
            </span>
          </div>
        }
        actions={
          <>
            <button type="button">Filter</button>
            <button type="button">Sort</button>
            <button type="button">New Project</button>
          </>
        }
        separator
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Dashboard Header</h2>
    <p>
      Page headings with navigation, descriptions, metadata and actions.
    </p>
  </div>

  <div className="demo-grid full-width">
    <div className="demo-group">
      <h3>Basic Header</h3>

      <DashboardHeader
        title="Dashboard"
        subtitle="Welcome back! Here is your business overview."
      />
    </div>

    <div className="demo-group">
      <h3>Header with Actions</h3>

      <DashboardHeader
        title="Sales Overview"
        subtitle="Monitor your sales performance."
        actions={
          <>
            <button type="button">Export</button>
            <button type="button">Add Report</button>
          </>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Breadcrumbs and Back Button</h3>

      <DashboardHeader
        breadcrumbs={
          <span>Dashboard / Customers / Customer Details</span>
        }
        title="Customer Details"
        subtitle="Manage customer information and activity."
        onBack={() => alert("Back clicked")}
      />
    </div>

    <div className="demo-group">
      <h3>Status and Metadata</h3>

      <DashboardHeader
        title="Project Alpha"
        badge={
          <span
            style={{
              padding: "4px 9px",
              borderRadius: 20,
              background: "#dcfce7",
              color: "#166534",
              fontSize: 12,
            }}
          >
            Active
          </span>
        }
        subtitle="Website redesign project"
        metadata={
          <>
            <span>Created: Dec 10, 2026</span>
            <span>Owner: Sarah Johnson</span>
            <span>12 tasks</span>
          </>
        }
        actions={
          <>
            <button type="button">Edit Project</button>
            <button type="button">More</button>
          </>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Different Sizes</h3>

      <DashboardHeader
        size="sm"
        title="Small Header"
        subtitle="Compact dashboard heading."
      />

      <DashboardHeader
        size="md"
        title="Medium Header"
        subtitle="Standard dashboard heading."
      />

      <DashboardHeader
        size="lg"
        title="Large Header"
        subtitle="Prominent dashboard heading."
      />
    </div>

    <div className="demo-group">
      <h3>Centered Header</h3>

      <DashboardHeader
        align="center"
        title="Analytics Dashboard"
        subtitle="Your business performance at a glance."
        description="Review trends, performance and important business metrics."
        actions={
          <>
            <button type="button">Download Report</button>
            <button type="button">Share</button>
          </>
        }
      />
    </div>

    <div className="demo-group">
      <h3>Extra Content</h3>

      <DashboardHeader
        title="Employee Management"
        subtitle="Manage your organization's employees."
        bordered
        actions={
          <button type="button">Add Employee</button>
        }
        extra={
          <>
            <span>All Employees</span>
            <span>Departments</span>
            <span>Attendance</span>
            <span>Reports</span>
          </>
        }
      />
    </div>
  </div>
</section>

<section className="component-section">
  <div className="section-heading">
    <h2>Dashboard Panel</h2>
    <p>
      Dashboard section container with heading, actions, footer,
      loading, empty, and collapsible states.
    </p>
  </div>

  <div className="demo-grid full-width">
    <div className="demo-group">
      <h3>Basic Panel</h3>

      <DashboardPanel
        title="Revenue Overview"
        subtitle="Monthly performance"
        description="A summary of revenue generated across your business."
        actions={
          <button type="button" className="demo-button">
            View Report
          </button>
        }
        footer={
          <span>Last updated: Today</span>
        }
      >
        <div style={{ minHeight: 100 }}>
          <strong style={{ fontSize: 28 }}>$48,250</strong>
          <p style={{ color: "var(--infinity-text-secondary, #6b7280)" }}>
            Total revenue this month
          </p>
        </div>
      </DashboardPanel>
    </div>

    <div className="demo-group">
      <h3>Collapsible Panel</h3>

      <DashboardPanel
        title="Recent Activity"
        subtitle="Latest updates from your workspace"
        collapsible
        defaultCollapsed={false}
      >
        <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 2 }}>
          <li>New order received</li>
          <li>Customer account created</li>
          <li>Product inventory updated</li>
        </ul>
      </DashboardPanel>
    </div>

    <div className="demo-group">
      <h3>Loading State</h3>

      <DashboardPanel
        title="Sales Summary"
        loading
      />
    </div>

    <div className="demo-group">
      <h3>Empty State</h3>

      <DashboardPanel
        title="Notifications"
        empty
        emptyText="You're all caught up. No notifications to display."
      />
    </div>

    <div className="demo-group">
      <h3>Panel Variants</h3>

      <div style={{ display: "grid", gap: 16 }}>
        <DashboardPanel
          title="Default Variant"
          variant="default"
        >
          Default panel appearance.
        </DashboardPanel>

        <DashboardPanel
          title="Subtle Variant"
          variant="subtle"
        >
          Subtle background appearance.
        </DashboardPanel>

        <DashboardPanel
          title="Outlined Variant"
          variant="outlined"
        >
          Transparent background with an outline.
        </DashboardPanel>
      </div>
    </div>

    <div className="demo-group">
      <h3>Sizes</h3>

      <div style={{ display: "grid", gap: 16 }}>
        <DashboardPanel title="Small Panel" size="sm">
          Compact spacing.
        </DashboardPanel>

        <DashboardPanel title="Medium Panel" size="md">
          Standard spacing.
        </DashboardPanel>

        <DashboardPanel title="Large Panel" size="lg">
          Spacious layout.
        </DashboardPanel>
      </div>
    </div>
  </div>
</section>
<InfinityIconGallery />
      <footer className="playground-footer">
        Infinity Solution · Design System · Version 0.1.0
      </footer>
    </main>
  );
}

function InfinityIconGallery() {
  const [search, setSearch] = useState("");

  const filteredIcons = iconNames.filter((name) =>
    name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="component-section">
      <div className="section-heading">
        <h2>Infinity Icon Library</h2>
        <p>
          Browse and search the custom Infinity icon font.
          Select an icon name to identify it.
        </p>
      </div>

      <div className="demo-grid full-width">
        <div className="demo-group">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
              marginBottom: 20,
            }}
          >
            <div>
              <strong>{filteredIcons.length}</strong>
              {" "}of{" "}
              <strong>{iconNames.length}</strong>
              {" "}icons
            </div>

            <input
              type="search"
              placeholder="Search icons..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              style={{
                width: "min(100%, 320px)",
                padding: "10px 14px",
                border: "1px solid var(--infinity-border, #d1d5db)",
                borderRadius: 8,
                fontSize: 14,
              }}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(135px, 1fr))",
              gap: 12,
            }}
          >
            {filteredIcons.map((name) => (
              <div
                key={name}
                title={name}
                style={{
                  display: "flex",
                  minWidth: 0,
                  minHeight: 105,
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                  padding: 12,
                  border: "1px solid var(--infinity-border, #e5e7eb)",
                  borderRadius: 10,
                  background: "var(--infinity-surface, #fff)",
                  textAlign: "center",
                }}
              >
                <InfinityIcon
                  name={name}
                  size={28}
                />

                <span
                  style={{
                    width: "100%",
                    fontSize: 11,
                    overflowWrap: "anywhere",
                    color: "var(--infinity-text-secondary, #6b7280)",
                  }}
                >
                  {name}
                </span>
              </div>
            ))}
          </div>

          {filteredIcons.length === 0 && (
            <p style={{ padding: 24, textAlign: "center" }}>
              No icons found.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
