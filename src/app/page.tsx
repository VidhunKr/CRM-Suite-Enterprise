'use client';

import React, { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';
import { DashboardView } from '@/components/dashboard/dashboard-view';
import { StatCards } from '@/components/dashboard/stat-cards';
import { CustomerList } from '@/components/customers/customer-list';
import { AdvancedFiltersDrawer } from '@/components/filters/advanced-filters-drawer';
import { CustomerDetailsModal } from '@/components/customers/customer-details-modal';
import { CustomerFormModal } from '@/components/customers/customer-form-modal';
import { DeleteConfirmDialog } from '@/components/customers/delete-confirm-dialog';
import { useCustomers } from '@/hooks/use-customers';
import { useQueryClient } from '@tanstack/react-query';
import { Customer, CustomerSortField, SortOrder } from '@/types/customer';
import { FilterCriteria } from '@/types/filter';
import { CustomerStorage } from '@/lib/storage/customer-storage';
import { toast } from 'sonner';

import { useDebounce } from '@/hooks/use-debounce';

const EMPTY_FILTER: FilterCriteria = {
  statuses: [], companies: [], dateFrom: '', dateTo: '', phone: '', email: '', search: '',
};

function DashboardApp() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 250);

  const [filterCriteria, setFilterCriteria] = useState<FilterCriteria>(EMPTY_FILTER);
  const [sortBy, setSortBy] = useState<CustomerSortField>('name');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [customerToEdit, setCustomerToEdit] = useState<Customer | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null);

  const queryClient = useQueryClient();

  // Keyboard shortcut: Cmd+K or Ctrl+K to toggle Filters Drawer
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setFilterDrawerOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const queryParams = useMemo(() => ({
    search: debouncedSearchTerm,
    statuses: filterCriteria.statuses,
    companies: filterCriteria.companies,
    dateFrom: filterCriteria.dateFrom,
    dateTo: filterCriteria.dateTo,
    phone: filterCriteria.phone,
    email: filterCriteria.email,
    sortBy, sortOrder, page, pageSize,
  }), [debouncedSearchTerm, filterCriteria, sortBy, sortOrder, page, pageSize]);

  const { data, isLoading } = useCustomers(queryParams);

  const activeFilterCount = useMemo(() => {
    let c = 0;
    if (filterCriteria.statuses.length > 0) c++;
    if (filterCriteria.companies.length > 0) c++;
    if (filterCriteria.dateFrom) c++;
    if (filterCriteria.dateTo) c++;
    if (filterCriteria.phone) c++;
    if (filterCriteria.email) c++;
    if (searchTerm) c++;
    return c;
  }, [filterCriteria, searchTerm]);

  const handleSortChange = (field: CustomerSortField) => {
    if (sortBy === field) setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    else { setSortBy(field); setSortOrder('asc'); }
    setPage(1);
  };

  const handleResetData = () => {
    if (confirm('Reset all data to seed dataset?')) {
      CustomerStorage.resetToSeedData();
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      queryClient.invalidateQueries({ queryKey: ['customer-stats'] });
      queryClient.invalidateQueries({ queryKey: ['unique-companies'] });
      toast.success('Data reset to seed dataset!');
    }
  };

  const pageTitles: Record<string, string> = {
    dashboard: 'Dashboard', customers: 'Customers', settings: 'Settings',
  };

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900 overflow-hidden">
      {/* Sidebar (handles both mobile drawer + desktop) */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isCollapsed={sidebarCollapsed}
        setIsCollapsed={setSidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        setMobileOpen={setMobileSidebarOpen}
      />

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <Header
          searchTerm={searchTerm}
          setSearchTerm={(t) => { setSearchTerm(t); setPage(1); }}
          onOpenAddModal={() => setIsAddModalOpen(true)}
          onOpenFilterDrawer={() => setFilterDrawerOpen(true)}
          activeFilterCount={activeFilterCount}
          pageTitle={pageTitles[activeTab] || activeTab}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6">
          {/* ====== DASHBOARD ====== */}
          {activeTab === 'dashboard' && (
            <DashboardView
              onNavigateToCustomers={() => setActiveTab('customers')}
              onSelectCustomer={setSelectedCustomer}
              onAddCustomer={() => setIsAddModalOpen(true)}
            />
          )}

          {/* ====== CUSTOMERS ====== */}
          {activeTab === 'customers' && (
            <div className="space-y-4 sm:space-y-5">
              <StatCards />
              <CustomerList
                customers={data?.customers || []}
                totalCount={data?.totalCount || 0}
                filteredCount={data?.filteredCount || 0}
                page={data?.page || 1}
                pageSize={data?.pageSize || 10}
                totalPages={data?.totalPages || 1}
                sortBy={sortBy}
                sortOrder={sortOrder}
                onSortChange={handleSortChange}
                onPageChange={setPage}
                onPageSizeChange={(s) => { setPageSize(s); setPage(1); }}
                onSelectCustomer={setSelectedCustomer}
                onEditCustomer={setCustomerToEdit}
                onDeleteCustomer={setCustomerToDelete}
                isLoading={isLoading}
              />
            </div>
          )}

          {/* ====== SETTINGS ====== */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl space-y-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Settings</h2>
                <p className="text-sm text-gray-500 mt-1">Application preferences and data management.</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm divide-y divide-gray-100">
                <div className="p-5">
                  <h3 className="text-sm font-bold text-gray-800 mb-1">Application Info</h3>
                  <p className="text-xs text-gray-500">CRM Suite — Advanced Dashboard v1.0.0</p>
                  <p className="text-xs text-gray-400 mt-0.5">All data is stored in your browser's localStorage.</p>
                </div>
                <div className="p-5">
                  <h3 className="text-sm font-bold text-gray-800 mb-1">Data Management</h3>
                  <p className="text-xs text-gray-500 mb-3">Reset all customer data back to the original seed dataset.</p>
                  <button
                    onClick={handleResetData}
                    className="px-4 py-2 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors"
                  >
                    Reset to Seed Data
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Filters Drawer */}
      <AdvancedFiltersDrawer
        isOpen={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        criteria={filterCriteria}
        onApplyCriteria={(c) => { setFilterCriteria(c); setPage(1); }}
        onResetCriteria={() => { setFilterCriteria(EMPTY_FILTER); setSearchTerm(''); setPage(1); }}
        activeFilterCount={activeFilterCount}
      />

      {/* Customer Details */}
      <CustomerDetailsModal
        customer={selectedCustomer}
        isOpen={!!selectedCustomer}
        onClose={() => setSelectedCustomer(null)}
        onEdit={(c) => setCustomerToEdit(c)}
        onDelete={(c) => setCustomerToDelete(c)}
      />

      {/* Add / Edit Form */}
      <CustomerFormModal
        isOpen={isAddModalOpen || !!customerToEdit}
        onClose={() => { setIsAddModalOpen(false); setCustomerToEdit(null); }}
        customerToEdit={customerToEdit}
      />

      {/* Delete Confirmation */}
      <DeleteConfirmDialog
        customer={customerToDelete}
        isOpen={!!customerToDelete}
        onClose={() => setCustomerToDelete(null)}
      />
    </div>
  );
}

export default dynamic(() => Promise.resolve(DashboardApp), { ssr: false });
