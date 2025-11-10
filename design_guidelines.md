# CodeBuddy Design Guidelines

## Design Approach
**System Selected:** Linear + VS Code Hybrid
- Linear's clean interface and typography for dashboard/navigation
- VS Code's code presentation patterns for editors and comparisons
- GitHub's security advisory styling for vulnerability displays
- Justification: Developer tool requiring both data density and code readability

## Core Design Elements

### Typography
- **Primary Font:** Inter (via Google Fonts)
- **Code Font:** JetBrains Mono
- **Hierarchy:**
  - H1: text-3xl font-bold (Dashboard titles)
  - H2: text-2xl font-semibold (Section headers)
  - H3: text-lg font-medium (Card titles)
  - Body: text-base (General content)
  - Code: text-sm font-mono (All code displays)
  - Labels: text-xs font-medium uppercase tracking-wide (Status badges)

### Layout System
**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8
- Component padding: p-4 to p-6
- Section spacing: space-y-6 to space-y-8
- Card gaps: gap-4
- Generous code block padding: p-8

### Component Library

**Dashboard Layout:**
- Left sidebar navigation (64px icons + labels on hover, w-16 collapsed, w-56 expanded)
- Main content area with max-w-7xl container
- Stats cards grid (grid-cols-1 md:grid-cols-3) showing scans completed, vulnerabilities found, severity breakdown

**Code Input Area:**
- Large textarea with syntax highlighting using CodeMirror/Monaco
- File upload dropzone with drag-and-drop visual feedback
- GitHub URL input with "Fetch PR" button
- Language selector dropdown (Python, JavaScript, etc.)

**Vulnerability Report Dashboard:**
- Severity badges: Critical (filled), High, Medium, Low with consistent sizing (px-3 py-1 rounded-full text-xs)
- Expandable accordion list of vulnerabilities
- Each item shows: OWASP category, file path, line number, severity, description
- Click to expand shows AI-suggested fix with side-by-side comparison

**Side-by-Side Code Comparison:**
- Split view (grid-cols-2) with synchronized scrolling
- Left: Original code with highlighted vulnerable lines
- Right: Suggested secure alternative
- Line numbers in gutter
- Diff highlighting (subtle background on changed lines)

**Navigation:**
- Top bar: Logo, breadcrumbs, user profile, settings icon
- Primary actions: "New Scan", "View Reports", "Integration Settings"
- Tab navigation for: Manual Upload / GitHub PR / Scan History

**Vulnerability Cards:**
- Card design with border-l-4 using severity-based accent
- Header: Icon + OWASP category + severity badge
- Body: File location, code snippet preview (4-6 lines max)
- Footer: "View Details" link + timestamp

**Export Controls:**
- Floating action menu (bottom-right) with PDF and JSON export options
- Download button with icon (HeroIcons: ArrowDownTray)

**Forms & Inputs:**
- Consistent input styling: border rounded-lg p-3 focus:ring-2
- GitHub token input with visibility toggle
- API key management in settings with masked display

### Icons
**Library:** Heroicons (via CDN)
- Navigation: HomeIcon, DocumentTextIcon, ChartBarIcon, Cog6ToothIcon
- Actions: PlusIcon, ArrowDownTrayIcon, CheckCircleIcon
- Severity: ExclamationTriangleIcon, ShieldExclamationIcon

### Images
**No hero image required** - this is a utility application focused on functionality

**Dashboard accent:**
- Abstract security-themed illustration in empty states (when no scans exist)
- Small security shield icon in navbar logo area
- Placeholder: "<!-- Security illustration: abstract lock/shield graphic -->"

## Key Interactions
- Hover states on vulnerability cards: subtle elevation increase (shadow-md to shadow-lg)
- Accordion expand/collapse with smooth transitions (transition-all duration-200)
- Loading states: Skeleton screens for scan results with pulsing animation
- Toast notifications for scan completion/errors (top-right positioned)

## Accessibility
- ARIA labels on all interactive elements
- Keyboard navigation through vulnerability list
- Focus visible states on all inputs and buttons
- High contrast severity indicators readable in any mode