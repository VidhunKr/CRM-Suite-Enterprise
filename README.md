# Advanced CRM Dashboard

A customer management dashboard built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, TanStack Query, and @dnd-kit.

- **Live Demo**: [https://crm-suite-enterprise.vercel.app/](https://crm-suite-enterprise.vercel.app/)
- **GitHub Repository**: [https://github.com/VidhunKr/CRM-Suite-Enterprise](https://github.com/VidhunKr/CRM-Suite-Enterprise)

## Features

### Customer Management (CRUD)
- Customer List View: Responsive desktop table and mobile card layout.
- Add / Edit Customer Modal: Form validation powered by react-hook-form and zod.
- Customer Profile Details: Profile overview modal with interaction notes and contact details.
- Delete Confirmation Dialog: Confirmation prompt before record deletion.

### Search, Sorting & Pagination
- Debounced Real-Time Search: Fast search by name, email, or company.
- Multi-Column Sorting: Sort by Name, Email, Company, or Last Contact Date.
- Dynamic Pagination: Select 10, 25, or 50 records per page.

### Advanced Filtering & Drag-and-Drop
- Multi-Criteria Filter Drawer: Filter by Status, Company, Date Range, Phone, and Email.
- Saved Filter Presets: Save custom filter combinations or use built-in presets.
- Drag-and-Drop Reordering: Reorder saved filters using @dnd-kit with persistent storage.
- Keyboard Shortcuts: Press Ctrl+K or Cmd+K to toggle the filter panel.

### Bulk Actions & Data Export
- Bulk Selection: Multi-select rows with Select All support.
- Bulk Status Update: Change status for multiple customers at once.
- Bulk Delete: Remove multiple records simultaneously.
- Export to CSV: Download filtered customer data as a CSV file.

### Dark & Light Mode
- Light/Dark theme toggle button with persistence in localStorage.

## Technology Stack
- Framework: Next.js 15 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- Data Fetching & Caching: TanStack Query (React Query v5)
- Drag and Drop: @dnd-kit/core & @dnd-kit/sortable
- Form Validation: react-hook-form + zod
- Icons: FontAwesome (@fortawesome/react-fontawesome)
- Notifications: Sonner

## Getting Started

### Prerequisites

- Node.js v18.0.0 or higher
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/VidhunKr/CRM-Suite-Enterprise.git
   cd CRM-Suite-Enterprise
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open browser:
   Navigate to http://localhost:3000

## Project Structure

```text
src/
├── app/                  # Next.js App Router (layout, page router, CSS)
├── components/
│   ├── customers/        # Customer List, Form Modal, Profile Details, Delete Dialog
│   ├── dashboard/        # Dashboard layout, KPI stat cards, overview panels
│   ├── filters/          # Filter Drawer, @dnd-kit Drag and Drop Saved Filters
│   ├── layout/           # Header & Sidebar
│   └── ui/               # Reusable UI primitives
├── data/                 # Initial seed customer records
├── hooks/                # TanStack Query & custom hooks
├── lib/
│   └── storage/          # localStorage data engine (CRUD, filtering, CSV export)
├── providers/            # ReactQueryProvider wrapper
└── types/                # TypeScript type definitions
```

## License

This project is licensed under the MIT License.
