# PROJECT_STRUCTURE.md
# CRM Dashboard — Complete Folder & File Structure Guide

> **For Angular developers learning React:** This document maps every file to its Angular equivalent so you can understand the project by comparing it to what you already know.

---

## Complete Folder Structure

```
crm-dashboard/                        ← Project root
│
├── public/                           ← Static assets (served as-is)
│
├── src/                              ← All source code lives here
│   │
│   ├── app/                          ← Next.js App Router (like Angular's app module)
│   │   ├── globals.css               ← Global CSS (like Angular's styles.css)
│   │   ├── layout.tsx                ← Root layout / shell (like AppComponent)
│   │   └── page.tsx                  ← Main dashboard page (root route component)
│   │
│   ├── components/                   ← Reusable UI components (like Angular components)
│   │   ├── layout/
│   │   │   ├── header.tsx            ← Top navigation bar component
│   │   │   └── sidebar.tsx           ← Left navigation sidebar component
│   │   │
│   │   ├── dashboard/
│   │   │   └── stat-cards.tsx        ← KPI stat cards (Total, Active, Contacted)
│   │   │
│   │   ├── customers/
│   │   │   ├── customer-list.tsx     ← Customer data table with pagination & sorting
│   │   │   ├── customer-details-modal.tsx  ← View customer details popup
│   │   │   ├── customer-form-modal.tsx     ← Add/Edit customer form popup
│   │   │   └── delete-confirm-dialog.tsx   ← Delete confirmation popup
│   │   │
│   │   └── filters/
│   │       ├── advanced-filters-drawer.tsx ← Right-side filter panel (slide-in)
│   │       └── saved-filters-list.tsx      ← Draggable saved filter presets
│   │
│   ├── hooks/                        ← Custom hooks (like Angular services for state/data)
│   │   ├── use-customers.ts          ← Read: fetch customer list, stats, companies
│   │   ├── use-customer-mutations.ts ← Write: add, update, delete customers
│   │   └── use-saved-filters.ts      ← Read/Write: saved filter CRUD
│   │
│   ├── lib/                          ← Utility/infrastructure code
│   │   └── storage/
│   │       ├── customer-storage.ts   ← localStorage service for customers
│   │       └── filter-storage.ts     ← localStorage service for saved filters
│   │
│   ├── providers/
│   │   └── query-provider.tsx        ← TanStack Query setup (like Angular's providers[])
│   │
│   ├── types/                        ← TypeScript type definitions (like Angular interfaces)
│   │   ├── customer.ts               ← Customer, CustomerStatus, sort types
│   │   └── filter.ts                 ← FilterCriteria, SavedFilter types
│   │
│   └── data/
│       └── seed-customers.ts         ← Initial 60 mock customer records
│
├── docs/                             ← 📚 YOU ARE HERE — learning documentation
│
├── package.json                      ← Dependencies & scripts (like Angular's package.json)
├── tsconfig.json                     ← TypeScript config
├── tailwind.config.ts                ← Tailwind CSS configuration
├── next.config.ts                    ← Next.js framework config
└── postcss.config.js                 ← PostCSS (needed for Tailwind)
```

---

## File-by-File Explanation

### `src/app/layout.tsx` — Root Application Shell

**What is this file?**
The root layout that wraps every page. It imports global styles, sets up providers (TanStack Query), and adds the toast notification system.

**Why is it needed?**
In Next.js App Router, `layout.tsx` at the root level is the equivalent of your Angular `AppComponent`. It defines the HTML shell that never re-renders between page navigations.

**Responsibility:**
- Sets HTML `<head>` metadata (title, description for SEO)
- Wraps children in `<ReactQueryProvider>` so every component can use TanStack Query
- Imports Font Awesome CSS fix (`config.autoAddCss = false`)
- Renders the `<Toaster>` for toast notifications globally

**Communicates with:**
- `src/providers/query-provider.tsx` — wraps children in query context
- `src/app/globals.css` — imports global styles
- `src/app/page.tsx` — renders as `children`

**Angular equivalent:**
```
layout.tsx  ≈  AppComponent + AppModule providers[] + app.component.html
```

In Angular, you'd register providers in `AppModule` or `bootstrapApplication`. In Next.js, you do it by wrapping `{children}` in a provider component inside `layout.tsx`.

---

### `src/app/page.tsx` — Main Dashboard Page (Root Route)

**What is this file?**
The main page component. This is the only page/route in the entire CRM. It is a large component that orchestrates all child components by managing the global UI state.

**Why is it needed?**
In Next.js App Router, every `page.tsx` file is a route. This one lives at `/` (root) so it renders at `http://localhost:3000/`.

**Responsibility:**
- Holds ALL UI state: `searchTerm`, `filterCriteria`, `sortBy`, `sortOrder`, `page`, `pageSize`
- Holds modal/drawer open state: `filterDrawerOpen`, `isAddModalOpen`, `customerToEdit`, etc.
- Calls `useCustomers(queryParams)` to fetch filtered/sorted/paginated customer data
- Passes data and callbacks down to child components as **props**
- Acts as the "state container" or "smart component" for the whole app

**Communicates with:**
- All child components (Sidebar, Header, StatCards, CustomerList, modals, drawer)
- `useCustomers` hook for data fetching

**Angular equivalent:**
```
page.tsx  ≈  A smart container component with many @Input-bound child components
```

Think of it like your Angular `DashboardComponent` that has many child components receiving data via `@Input()` and sending events via `@Output()`.

---

### `src/app/globals.css` — Global Styles

**What is this file?**
CSS file imported in `layout.tsx`. It contains Tailwind's `@tailwind base`, `@tailwind components`, and `@tailwind utilities` directives.

**Angular equivalent:**
```
globals.css  ≈  src/styles.css
```

---

### `src/components/layout/sidebar.tsx` — Navigation Sidebar

**What is this file?**
A presentational component that renders the left sidebar navigation. It receives `activeTab` and `setActiveTab` as props.

**Responsibility:**
- Renders brand logo/name ("CRM Suite")
- Renders nav items: Dashboard, Customers, Settings
- Highlights the active tab
- Supports collapsing to icon-only mode

**Props received (from `page.tsx`):**
```typescript
interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}
```

**Angular equivalent:**
```
sidebar.tsx  ≈  SidebarComponent with @Input() activeTab and @Output() tabChange
```

In Angular: `<app-sidebar [activeTab]="active" (tabChange)="onTabChange($event)">`
In React: `<Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />`

---

### `src/components/layout/header.tsx` — Top Navigation Bar

**What is this file?**
The sticky top header with search input, filter button, Add Customer button, and reset button.

**Responsibility:**
- Renders search input with real-time search
- Shows filter count badge on the Filter button
- Opens Add Customer modal and Filter Drawer
- Provides a "Reset Data" button that clears localStorage back to seed data

**Props received:**
```typescript
interface HeaderProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onOpenAddModal: () => void;
  onOpenFilterDrawer: () => void;
  activeFilterCount: number;
  pageTitle?: string;
}
```

**Key React concept shown:**
`setSearchTerm` is a callback prop — the same pattern as Angular's `@Output()` EventEmitter but simpler. Instead of emitting an event, you just call the function.

---

### `src/components/dashboard/stat-cards.tsx` — KPI Cards

**What is this file?**
Displays 3 metric cards: Total Customers, Active Customers, Contacted This Week.

**Responsibility:**
- Calls `useCustomerStats()` hook to fetch live stats from localStorage
- Renders loading state while stats are being fetched
- Shows trend percentages

**Angular equivalent:**
This is a "smart component" that fetches its own data — like an Angular component that injects a service and calls it in `ngOnInit()`.

---

### `src/components/customers/customer-list.tsx` — Customer Table

**What is this file?**
The main data table showing all customers with sorting, pagination, and row actions.

**Responsibility:**
- Desktop: renders full HTML table
- Mobile: renders card view (responsive design)
- Renders sort icons (up/down arrows from Font Awesome)
- Renders pagination controls
- Calls `onSortChange`, `onPageChange`, `onSelectCustomer`, `onEditCustomer`, `onDeleteCustomer` callbacks

**Props received:** All data and callbacks from `page.tsx`. This is a "dumb/presentational" component — it has no state of its own. Everything comes through props.

**Angular equivalent:**
```
customer-list.tsx  ≈  A pure presentational component with many @Input() and @Output()
```

---

### `src/components/customers/customer-form-modal.tsx` — Add/Edit Form

**What is this file?**
A modal dialog with a form for adding or editing a customer. Uses `react-hook-form` + `zod` for validation.

**Responsibility:**
- In "Add" mode: renders blank form
- In "Edit" mode: pre-fills form with existing customer data
- Validates: name (min 2 chars), email (valid format), phone (regex), company (required), date (required)
- On submit: calls `addMutation.mutateAsync()` or `updateMutation.mutateAsync()`
- Shows spinner while submitting

**Key React concepts shown:**
1. `useForm()` from react-hook-form — manages form state
2. `zodResolver(schema)` — connects Zod validation to react-hook-form
3. `useEffect` — resets form values when `customerToEdit` changes (edit mode sync)
4. `useMutation` (via `useAddCustomer`, `useUpdateCustomer`) — handles async write operations

**Angular equivalent:**
```
customer-form-modal.tsx  ≈  ReactiveFormsModule with FormBuilder + dialog component
```

In Angular you'd use `FormBuilder.group({...})` + validators. In React, you use `useForm({resolver: zodResolver(schema)})`.

---

### `src/components/customers/customer-details-modal.tsx` — View Customer

**What is this file?**
A read-only popup showing full customer details: name, company, status, contact info, deal value, notes.

**Responsibility:**
- Shows customer avatar (initials + color)
- Shows all customer fields in a grid layout
- Has "Edit" and "Delete" action buttons
- Pure presentational: receives `customer` object as prop

**Angular equivalent:**
```
customer-details-modal.tsx  ≈  A dialog component with @Input() customer: Customer
```

---

### `src/components/customers/delete-confirm-dialog.tsx` — Delete Confirmation

**What is this file?**
A confirmation popup that asks the user to confirm before deleting a customer.

**Responsibility:**
- Shows customer name and company in warning message
- Calls `useDeleteCustomer()` hook's `mutateAsync(customer.id)` on confirm
- Shows loading spinner while deleting

---

### `src/components/filters/advanced-filters-drawer.tsx` — Filter Slide-Out Panel

**What is this file?**
A slide-in panel from the right side of the screen with all filtering options.

**Responsibility:**
- Status filter (checkboxes)
- Company filter (tag-style toggles)
- Date range (from/to date pickers)
- Phone partial match
- Email partial match
- Save current filter as a named preset
- Show saved filters list with drag-and-drop reordering

**Key React concept — draft state:**
The drawer has a local `draft` state that mirrors the actual `criteria`. When you modify filters inside the drawer, it only updates `draft`. Only when you click "Apply Filters" does it call `onApplyCriteria(draft)` to update the parent's real state. This is the "controlled component + draft pattern."

---

### `src/components/filters/saved-filters-list.tsx` — Draggable Filter List

**What is this file?**
Renders the list of saved/preset filters with drag-and-drop reordering powered by `@dnd-kit`.

**Responsibility:**
- Wraps items in `<DndContext>` (the drag context)
- Uses `<SortableContext>` with `verticalListSortingStrategy`
- Each item uses `useSortable()` hook to get drag handle, transform, and transition styles
- On drag end: reorders the array and calls `onReorderFilters(updated)`

**Angular equivalent:**
There is no direct Angular equivalent. In Angular, you'd typically use a library like `@angular/cdk/drag-drop`. The API is similar but more directive-based.

---

### `src/hooks/use-customers.ts` — Customer Query Hooks

**What is this file?**
Custom hooks that wrap TanStack Query's `useQuery` to fetch customer data from localStorage.

**Exports:**
```typescript
useCustomers(params)        // Fetch paginated/filtered/sorted list
useCustomerDetails(id)      // Fetch single customer by ID
useCustomerStats()          // Fetch total, active, contacted stats
useUniqueCompanies()        // Fetch distinct company names for filter
```

**Why custom hooks instead of calling `useQuery` directly in components?**
Separation of concerns. Components shouldn't know *how* data is fetched. The hook is the "service layer." If you ever switch from localStorage to a real API, you only change the hook — not every component.

**Angular equivalent:**
```
use-customers.ts  ≈  CustomerService with methods that return Observables
```

In Angular, you'd inject `CustomerService` and call `this.customerService.getCustomers(params)`. In React, you call `useCustomers(params)` which returns `{ data, isLoading, error }`.

---

### `src/hooks/use-customer-mutations.ts` — Customer Mutation Hooks

**What is this file?**
Custom hooks that wrap TanStack Query's `useMutation` for write operations.

**Exports:**
```typescript
useAddCustomer()      // Returns mutation for adding a customer
useUpdateCustomer()   // Returns mutation for updating a customer  
useDeleteCustomer()   // Returns mutation for deleting a customer
```

**What happens on success:**
```typescript
onSuccess: () => {
  queryClient.invalidateQueries({ queryKey: ['customers'] });  // Re-fetch list
  queryClient.invalidateQueries({ queryKey: ['customer-stats'] }); // Re-fetch stats
  toast.success('Customer added successfully!');
}
```

**Angular equivalent:**
```
use-customer-mutations.ts  ≈  CustomerService methods that POST/PUT/DELETE + trigger data refresh
```

---

### `src/hooks/use-saved-filters.ts` — Saved Filter Hooks

**What is this file?**
Custom hooks for saved filter CRUD operations (read, save, delete, reorder).

**Exports:**
```typescript
useSavedFilters()           // Query: get all saved filters
useSaveFilterMutation()     // Mutation: save new filter
useDeleteFilterMutation()   // Mutation: delete a filter
useReorderFiltersMutation() // Mutation: update order after drag
```

---

### `src/lib/storage/customer-storage.ts` — Customer localStorage Service

**What is this file?**
A static class that handles all localStorage read/write operations for customers. It also contains all the filtering, sorting, and pagination logic.

**Why a class with static methods?**
Centralization. Instead of sprinkling `localStorage.getItem('crm_customers_v1')` calls throughout the codebase, ALL localStorage access for customers goes through this class. If you change the storage key, you change it in one place.

**Angular equivalent:**
```
customer-storage.ts  ≈  CustomerStorageService with @Injectable()
```

---

### `src/lib/storage/filter-storage.ts` — Filter localStorage Service

**What is this file?**
Same pattern as `customer-storage.ts` but for saved filters. Also contains the default filter templates (presets).

---

### `src/providers/query-provider.tsx` — TanStack Query Provider

**What is this file?**
Creates a `QueryClient` instance and wraps the app in `QueryClientProvider`. This makes TanStack Query available to all components via React Context.

**Angular equivalent:**
```
query-provider.tsx  ≈  Adding TanStack Query to Angular's providers[] array
```

---

### `src/types/customer.ts` — Customer TypeScript Types

**What is this file?**
TypeScript interface definitions for the customer domain.

```typescript
Customer              // The main entity shape
CustomerStatus        // Union type: 'Active' | 'Inactive' | 'Prospect' | 'Lead' | 'Archive'
CustomerSortField     // Union type: 'name' | 'email' | 'lastContactDate' | 'company'
SortOrder             // Union type: 'asc' | 'desc'
CustomerFilterParams  // Parameters for querying customers
CustomerListResponse  // What the storage service returns
```

**Angular equivalent:**
```
customer.ts  ≈  customer.model.ts or customer.interface.ts
```

---

### `src/types/filter.ts` — Filter TypeScript Types

```typescript
FilterCriteria  // The complete set of filter options
SavedFilter     // A named, saved filter with criteria and order
```

---

### `src/data/seed-customers.ts` — Initial Mock Data

**What is this file?**
An array of 60 realistic mock customers used to pre-populate localStorage on first load.

**Angular equivalent:**
```
seed-customers.ts  ≈  A mock-data JSON file or in-memory data service
```

---

## Technology Summary

| Technology | Purpose | Angular Equivalent |
|---|---|---|
| Next.js | Full-stack framework + routing | Angular + Angular Router |
| TypeScript | Type safety | TypeScript (same) |
| Tailwind CSS | Utility-first CSS | CSS / SCSS modules |
| TanStack Query | Server-state management | NgRx / signals + HTTP |
| react-hook-form | Form state management | ReactiveFormsModule |
| zod | Schema validation | Angular Validators |
| @dnd-kit | Drag and drop | @angular/cdk/drag-drop |
| Font Awesome | Icons | Font Awesome (same library) |
| sonner | Toast notifications | Angular Material Snackbar |
| localStorage | Client-side persistence | localStorage (same) |
