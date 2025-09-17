# GPA Calculator High School - Design Guidelines

## Design Approach
**Reference-Based Approach**: Following the user's existing website design pattern with the specified gradient color scheme and professional calculator aesthetic.

## Core Design Elements

### A. Color Palette
**Primary Brand Colors:**
- **Gradient Background**: Linear gradient from `#288CE0` (bright blue) to `#0B8E6E` (teal green)
- **Text on Gradient**: Pure white (#FFFFFF)
- **Background**: Clean white (#FFFFFF) for main content areas
- **Text Primary**: Dark gray (#1F2937) for readability
- **Text Secondary**: Medium gray (#6B7280) for labels and secondary information
- **Success/Positive**: Green (#10B981) for GPA results and positive indicators
- **Warning**: Amber (#F59E0B) for grade warnings
- **Error**: Red (#EF4444) for validation errors
- **Input Borders**: Light gray (#D1D5DB) with blue focus states (#3B82F6)

### B. Typography
**Font Stack**: System fonts for optimal performance
- **Headings**: 'Inter', '-apple-system', 'BlinkMacSystemFont', sans-serif
- **Body Text**: 'Inter', '-apple-system', 'BlinkMacSystemFont', sans-serif
- **Numbers/Data**: 'SF Mono', 'Monaco', 'Consolas', monospace for GPA displays

**Font Hierarchy:**
- **H2 Title**: 28px, bold, white text on gradient background
- **Section Headers**: 20px, semibold, dark gray
- **Input Labels**: 14px, medium weight, secondary gray
- **Body Text**: 16px, regular, primary gray
- **GPA Results**: 24px, bold, success green

### C. Layout System
**Spacing Units**: Tailwind spacing primitives of 2, 4, 6, and 8
- **Container Padding**: p-6 (24px) on desktop, p-4 (16px) on mobile
- **Section Margins**: mb-8 (32px) between major sections
- **Input Spacing**: gap-4 (16px) between form elements
- **Card Padding**: p-6 (24px) internal padding
- **Button Spacing**: px-6 py-3 for primary actions

### D. Component Library

**Header Section:**
- H2 title with gradient background matching `.cgpa-title` specifications
- Full-width banner with white text on blue-to-teal gradient
- Clean, professional typography with adequate padding

**Calculator Cards:**
- Clean white cards with subtle shadows
- Rounded corners (8px border radius)
- Organized sections for different calculator functions
- Clear visual hierarchy with proper spacing

**Form Elements:**
- Input fields with clean borders and focus states
- Dropdown menus with consistent styling
- Number inputs with proper validation styling
- Add/remove buttons with clear iconography

**Results Display:**
- Prominent GPA display with large, bold numbers
- Color-coded results (green for good GPAs, amber for warnings)
- Progress indicators and visual feedback
- Detailed breakdown tables with clean formatting

**Navigation Tabs:**
- Clean tab interface for switching between calculator modes
- Active state styling with gradient accent
- Responsive behavior for mobile devices

**Data Tables:**
- Clean, organized course entry tables
- Sortable columns with clear headers
- Alternating row colors for readability
- Responsive table design for mobile

### E. Responsive Behavior
- **Desktop**: Full-width layout with side-by-side components where appropriate
- **Tablet**: Stacked layout with maintained spacing
- **Mobile**: Single-column layout with touch-friendly controls
- **Breakpoints**: Follow standard responsive breakpoints (sm: 640px, md: 768px, lg: 1024px)

### F. Interactive Elements
- **Buttons**: Primary buttons with gradient backgrounds, secondary buttons with outline styles
- **Hover States**: Subtle transitions on interactive elements
- **Focus States**: Clear keyboard navigation indicators
- **Loading States**: Spinner indicators for calculations
- **Form Validation**: Real-time validation with clear error messages

### G. Content Organization
- **Multi-step Process**: Clear progression through calculator steps
- **Collapsible Sections**: Expandable sections for advanced features
- **Quick Actions**: Prominent placement of common actions
- **Help Text**: Contextual help and tooltips where needed

### H. Performance Considerations
- **Minimal Animations**: Subtle transitions only where they enhance UX
- **Fast Loading**: Optimized for quick calculation responses
- **Progressive Enhancement**: Works without JavaScript for basic calculations

## WordPress Integration Notes
- No header or h1 tags included in the tool
- Full-width responsive design for WordPress content areas
- Compatible with standard WordPress themes
- Clean CSS that won't conflict with theme styles
- Self-contained functionality with minimal external dependencies