# 🚀 Advanced CRM Dashboard

A modern, high-performance **Customer Relationship Management (CRM) Dashboard** built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, **TanStack Query**, and **@dnd-kit**.

![CRM Dashboard](https://raw.githubusercontent.com/shadcn-ui/ui/main/apps/www/public/og.png)

---

## ✨ Features

### 📊 Customer Management (CRUD)
- **Customer List View**: Responsive table view for desktop and card layout for mobile devices.
- **Add / Edit Customer Modal**: Built with `react-hook-form` + `zod` for real-time validation (email formatting, phone numbers, required fields).
- **Customer Profile Details**: Modal displaying customer information, title, deal value, status, and interaction history.
- **Delete Confirmation Dialog**: Prevents accidental record deletion.

### 🔍 Search, Sorting & Pagination
- **Debounced Real-Time Search**: Search customers by name, email, or company without triggering unnecessary renders.
- **Multi-Column Sorting**: Sort by Name, Email, Company, or Last Contact Date in ascending or descending order.
- **Dynamic Pagination**: Choose between 10, 25, or 50 records per page.

### 🎯 Advanced Filtering & Drag-and-Drop
- **Multi-Criteria Filter Drawer**: Filter by Status (Active, Prospect, Lead, Inactive, Archive), Company, Date Range, Phone, and Email.
- **Saved Filter Presets**: Save custom filter combinations or use built-in presets.
- **Drag-and-Drop Reordering**: Built with `@dnd-kit` to reorder saved filter presets with persistent storage.
- **Keyboard Shortcuts**: Press `Ctrl+K` or `Cmd+K` anywhere to quickly open the filter panel.

### ⚡ Bulk Actions & Data Export
- **Bulk Selection**: Checkbox selection for individual rows or select all records on the current page.
- **Bulk Status Update**: Change status for multiple customers simultaneously.
- **Bulk Delete**: Delete multiple customer records in one step.
- **Export to CSV**: Export filtered customer records to a downloadable `.csv` file.

### 🌙 Dark / Light Theme Support
- Integrated Light & Dark mode toggle with preference persistence in `localStorage`.

---

## 🛠️ Required Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Data Fetching & Caching**: TanStack Query (React Query v5)
- **Drag and Drop**: `@dnd-kit/core` & `@dnd-kit/sortable`
- **Forms & Validation**: `react-hook-form` + `zod`
- **Icons**: FontAwesome (`@fortawesome/react-fontawesome`)
- **Notifications**: Sonner

---

## 🚀 Getting Started

### Prerequisites

- Node.js `v18.0.0` or higher
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/advanced-crm-dashboard.git
   cd advanced-crm-dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

---

## 📂 Project Architecture

```text
src/
├── app/                  # Next.js App Router (layout, page router, CSS)
├── components/
│   ├── customers/        # Customer List, Form Modal, Profile Details, Delete Dialog
│   ├── dashboard/        # Dashboard layout, KPI stat cards, charts
│   ├── filters/          # Filter Drawer, @dnd-kit Drag and Drop Saved Filters
│   ├── layout/           # Sticky Header & Responsive Sidebar
│   └── ui/               # Reusable UI primitives
├── data/                 # Seed data (60 realistic customer records)
├── hooks/                # TanStack Query & custom hooks (useCustomers, useDebounce, etc.)
├── lib/
│   └── storage/          # localStorage data engine (CRUD, filter, sort, CSV export)
├── providers/            # ReactQueryProvider wrapper
└── types/                # TypeScript interfaces (Customer, FilterCriteria)
```

---

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
