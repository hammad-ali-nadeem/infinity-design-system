# Infinity Solution — Product Specification v0.1

## Product vision
A design-to-development ecosystem that combines a Figma design system, reusable React/Next.js component framework, visual website builder, external data integrations and export/self-host publishing.

## Audiences
1. Developers: use packages directly, customize components, integrate APIs and export projects.
2. Visual creators: build pages using simple or advanced editing modes without writing code.

## Product boundaries
- No proprietary CMS or database in the initial scope.
- External data sources are connected through provider adapters.
- No Infinity-managed hosting requirement.
- The builder stores portable page documents and exports them to supported targets.
- React components and Figma components share design tokens and specifications.

## Core products
### Infinity Design
Figma foundations, components, patterns, templates, icon source library and design documentation.

### Infinity UI
Accessible, typed, themeable React components. React and Next.js compatibility, SSR-safe defaults, tree-shakeable packages and documented APIs.

### Infinity Builder
Visual editor with component palette, canvas, layers, property inspector, responsive previews, reusable sections, templates, history, project/page management and preview.

### Infinity Data
External provider adapters for WordPress, WooCommerce, Shopify, REST, GraphQL and custom backends. Includes schema discovery, field bindings, collection/repeater support, formatting, conditions and safe server-side credential handling.

### Infinity Publish
Validated export to Next.js and supported static output, build manifests, external deployment guides and self-hosting documentation.

## Editor modes
### Simple mode
Curated controls, templates, common layout settings and guided workflows.

### Advanced mode
Full layout, spacing, typography, responsive, positioning, interaction and data-binding controls.

Both modes edit the same page schema.

## Page document
A versioned JSON document with:
- document metadata
- pages and routes
- component nodes
- stable node IDs
- component type and version
- serializable props
- children and slots
- responsive overrides
- theme references
- dynamic binding descriptors

Never persist executable JavaScript as a page property. Validate documents against versioned schemas.

## Dynamic data
Bindings reference named provider connections and allowlisted resources/fields. Support scalar values, images, links, collections, repeaters, formatting, fallbacks and conditional visibility. Credentials remain server-side. Provider responses are validated and normalized.

## Component requirements
- TypeScript public API.
- Keyboard and screen-reader support.
- Responsive behaviour.
- Theme token usage.
- Defined loading, empty, error, disabled and focus states where applicable.
- Unit and interaction tests.
- Storybook documentation.
- Figma counterpart or documented exception.

## Non-functional requirements
- SSR and hydration safety.
- No mandatory Tailwind dependency.
- No arbitrary code execution from page documents.
- Tree-shakeable packages.
- Stable semantic versioning.
- Accessible defaults.
- Explicit component and schema migrations.
- No secrets in browser bundles.
- External export must not require Infinity runtime services unless an integration explicitly needs them.

## Release gates
A component is production-ready only when its API, Figma spec, theme behaviour, accessibility, responsive behaviour, tests and documentation are complete.
