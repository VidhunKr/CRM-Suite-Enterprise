'use client';

import React, { useState } from 'react';
import { Customer, CustomerStatus, CustomerSortField, SortOrder } from '@/types/customer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faSort, faSortUp, faSortDown,
  faPen, faTrashCan, faEye,
  faChevronLeft, faChevronRight,
  faEnvelope, faPhone, faCalendarDay,
  faFileCsv, faCheckSquare, faXmark, faListCheck
} from '@fortawesome/free-solid-svg-icons';
import { CustomerStorage } from '@/lib/storage/customer-storage';
import { useBulkDeleteCustomers, useBulkUpdateStatus } from '@/hooks/use-customer-mutations';

interface CustomerListProps {
  customers: Customer[];
  totalCount: number;
  filteredCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  sortBy: CustomerSortField;
  sortOrder: SortOrder;
  onSortChange: (field: CustomerSortField) => void;
  onPageChange: (newPage: number) => void;
  onPageSizeChange: (newPageSize: number) => void;
  onSelectCustomer: (customer: Customer) => void;
  onEditCustomer: (customer: Customer) => void;
  onDeleteCustomer: (customer: Customer) => void;
  isLoading: boolean;
}

const STATUS_STYLES: Record<CustomerStatus, string> = {
  Active: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  Inactive: 'bg-red-50 text-red-600 ring-1 ring-red-200',
  Prospect: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
  Lead: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  Archive: 'bg-gray-100 text-gray-500 ring-1 ring-gray-200',
};

const ALL_STATUSES: CustomerStatus[] = ['Active', 'Prospect', 'Lead', 'Inactive', 'Archive'];
const AVATAR_COLORS = ['bg-blue-500', 'bg-emerald-500', 'bg-purple-500', 'bg-amber-500', 'bg-cyan-500', 'bg-rose-500'];

function getInitials(name: string) {
  const parts = name.split(' ');
  return parts.length >= 2 ? `${parts[0][0]}${parts[1][0]}`.toUpperCase() : name.substring(0, 2).toUpperCase();
}
function getAvatarColor(name: string) {
  return AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];
}

export function CustomerList({
  customers, totalCount, filteredCount, page, pageSize, totalPages,
  sortBy, sortOrder, onSortChange, onPageChange, onPageSizeChange,
  onSelectCustomer, onEditCustomer, onDeleteCustomer, isLoading,
}: CustomerListProps) {
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const bulkDeleteMutation = useBulkDeleteCustomers();
  const bulkStatusMutation = useBulkUpdateStatus();

  // Show checkboxes if user toggled Select Mode or has items selected
  const showCheckboxes = selectMode || selectedIds.length > 0;

  // Handle select all on current page
  const allCurrentSelected = customers.length > 0 && customers.every(c => selectedIds.includes(c.id));
  const toggleSelectAll = () => {
    if (allCurrentSelected) {
      setSelectedIds(prev => prev.filter(id => !customers.some(c => c.id === id)));
    } else {
      const pageIds = customers.map(c => c.id);
      setSelectedIds(prev => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  const toggleSelectOne = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleBulkDelete = () => {
    if (!selectedIds.length) return;
    if (confirm(`Are you sure you want to delete ${selectedIds.length} selected customers?`)) {
      bulkDeleteMutation.mutate(selectedIds, {
        onSuccess: () => {
          setSelectedIds([]);
          setSelectMode(false);
        },
      });
    }
  };

  const handleBulkStatusChange = (newStatus: CustomerStatus) => {
    if (!selectedIds.length || !newStatus) return;
    bulkStatusMutation.mutate({ ids: selectedIds, status: newStatus }, {
      onSuccess: () => {
        setSelectedIds([]);
        setSelectMode(false);
      },
    });
  };

  const handleExportCSV = () => {
    CustomerStorage.exportToCSV(customers, `customers-page-${page}.csv`);
  };

  const renderSortIcon = (field: CustomerSortField) => {
    if (sortBy !== field) return <FontAwesomeIcon icon={faSort} className="w-3 h-3 text-gray-300 ml-1" />;
    return sortOrder === 'asc'
      ? <FontAwesomeIcon icon={faSortUp} className="w-3 h-3 text-blue-600 ml-1" />
      : <FontAwesomeIcon icon={faSortDown} className="w-3 h-3 text-blue-600 ml-1" />;
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      {/* Table Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-gray-100">
        <div>
          <h2 className="text-base font-bold text-gray-900">All Customers</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            {filteredCount.toLocaleString()} of {totalCount.toLocaleString()} records
          </p>
        </div>

        {/* Right actions: Select Multiple toggle + Export CSV + Page size */}
        <div className="flex items-center gap-2">
          {/* Select Multiple toggle button */}
          <button
            onClick={() => {
              if (showCheckboxes) {
                setSelectMode(false);
                setSelectedIds([]);
              } else {
                setSelectMode(true);
              }
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
              showCheckboxes
                ? 'bg-blue-50 text-blue-700 border-blue-200'
                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:text-gray-800'
            }`}
            title="Toggle multi-select mode"
          >
            <FontAwesomeIcon icon={showCheckboxes ? faXmark : faListCheck} className="w-3.5 h-3.5" />
            <span>{showCheckboxes ? 'Cancel Select' : 'Select'}</span>
          </button>

          {/* Export CSV button */}
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
            title="Export current list to CSV"
          >
            <FontAwesomeIcon icon={faFileCsv} className="w-3.5 h-3.5 text-emerald-600" />
            <span>Export CSV</span>
          </button>

          <span className="text-xs text-gray-500 ml-1">Per page:</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="px-2.5 py-1.5 text-xs font-medium bg-gray-50 border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>

      {/* ── Bulk Actions Bar (visible when select mode is active) ── */}
      {showCheckboxes && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-2.5 bg-blue-50/90 border-b border-blue-100 text-xs text-blue-900">
          <div className="flex items-center gap-2 font-medium">
            <FontAwesomeIcon icon={faCheckSquare} className="w-4 h-4 text-blue-600" />
            <span><strong className="font-bold">{selectedIds.length}</strong> customers selected</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Bulk Status Select */}
            <div className="flex items-center gap-1">
              <span className="text-gray-600 font-medium hidden sm:inline">Set Status:</span>
              <select
                onChange={(e) => handleBulkStatusChange(e.target.value as CustomerStatus)}
                defaultValue=""
                disabled={selectedIds.length === 0}
                className="px-2 py-1 text-xs font-semibold bg-white border border-blue-200 rounded-md text-gray-700 focus:outline-none disabled:opacity-50"
              >
                <option value="" disabled>Change Status...</option>
                {ALL_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {/* Bulk Delete Button */}
            <button
              onClick={handleBulkDelete}
              disabled={selectedIds.length === 0 || bulkDeleteMutation.isPending}
              className="flex items-center gap-1 px-3 py-1 text-xs font-semibold text-red-700 bg-white hover:bg-red-50 border border-red-200 rounded-md transition-colors disabled:opacity-50"
            >
              <FontAwesomeIcon icon={faTrashCan} className="w-3 h-3 text-red-600" />
              <span>Bulk Delete</span>
            </button>
          </div>
        </div>
      )}

      {/* ── Desktop Table (md+) ── */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              {/* Checkbox All column — ONLY shown if select mode active */}
              {showCheckboxes && (
                <th className="w-10 px-4 py-3 text-center">
                  <input
                    type="checkbox"
                    checked={allCurrentSelected}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300 cursor-pointer"
                  />
                </th>
              )}
              {[
                { label: 'Name', field: 'name' as CustomerSortField },
                { label: 'Email', field: 'email' as CustomerSortField },
                { label: 'Phone', field: null },
                { label: 'Company', field: 'company' as CustomerSortField },
                { label: 'Status', field: null },
                { label: 'Last Contact', field: 'lastContactDate' as CustomerSortField },
                { label: 'Actions', field: null },
              ].map(({ label, field }) => (
                <th key={label} onClick={field ? () => onSortChange(field) : undefined}
                  className={`px-4 xl:px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap ${field ? 'cursor-pointer hover:text-gray-700 select-none' : ''} ${label === 'Actions' ? 'text-right' : ''}`}>
                  <span className="inline-flex items-center gap-0.5">
                    {label}{field && renderSortIcon(field)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {isLoading ? (
              <tr>
                <td colSpan={showCheckboxes ? 8 : 7} className="py-16 text-center text-gray-400">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm">Loading customers...</span>
                  </div>
                </td>
              </tr>
            ) : customers.length === 0 ? (
              <tr>
                <td colSpan={showCheckboxes ? 8 : 7} className="py-16 text-center text-gray-400 text-sm">No customers match your filters.</td>
              </tr>
            ) : customers.map((cust) => {
              const isSelected = selectedIds.includes(cust.id);
              return (
                <tr
                  key={cust.id}
                  onClick={() => onSelectCustomer(cust)}
                  className={`hover:bg-gray-50 transition-colors cursor-pointer group ${isSelected ? 'bg-blue-50/40' : ''}`}
                >
                  {/* Checkbox column — ONLY shown if select mode active */}
                  {showCheckboxes && (
                    <td className="w-10 px-4 py-3.5 text-center" onClick={(e) => toggleSelectOne(cust.id, e)}>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => {}}
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300 cursor-pointer"
                      />
                    </td>
                  )}
                  <td className="px-4 xl:px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full ${getAvatarColor(cust.name)} flex items-center justify-center text-white font-semibold text-xs shrink-0`}>
                        {getInitials(cust.name)}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 group-hover:text-blue-700 text-sm">{cust.name}</p>
                        {cust.title && <p className="text-xs text-gray-400">{cust.title}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 xl:px-5 py-3.5 text-gray-600 text-xs">{cust.email}</td>
                  <td className="px-4 xl:px-5 py-3.5 text-gray-500 text-xs whitespace-nowrap">{cust.phone}</td>
                  <td className="px-4 xl:px-5 py-3.5 text-gray-700 text-sm font-medium">{cust.company}</td>
                  <td className="px-4 xl:px-5 py-3.5">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLES[cust.status]}`}>
                      {cust.status}
                    </span>
                  </td>
                  <td className="px-4 xl:px-5 py-3.5 text-gray-500 text-xs whitespace-nowrap">{cust.lastContactDate}</td>
                  <td className="px-4 xl:px-5 py-3.5" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => onSelectCustomer(cust)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors" title="View">
                        <FontAwesomeIcon icon={faEye} className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => onEditCustomer(cust)} className="p-1.5 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-colors" title="Edit">
                        <FontAwesomeIcon icon={faPen} className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => onDeleteCustomer(cust)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors" title="Delete">
                        <FontAwesomeIcon icon={faTrashCan} className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ── Mobile/Tablet Card View (< md) ── */}
      <div className="block md:hidden">
        {isLoading ? (
          <div className="py-12 text-center text-gray-400">
            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
            <p className="text-sm">Loading...</p>
          </div>
        ) : customers.length === 0 ? (
          <div className="py-12 text-center text-gray-400 text-sm px-4">No customers match your filters.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {customers.map((cust) => {
              const isSelected = selectedIds.includes(cust.id);
              return (
                <div
                  key={cust.id}
                  onClick={() => onSelectCustomer(cust)}
                  className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${isSelected ? 'bg-blue-50/50' : ''}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {showCheckboxes && (
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => toggleSelectOne(cust.id, e as any)}
                          onClick={(e) => e.stopPropagation()}
                          className="w-4 h-4 rounded text-blue-600 border-gray-300"
                        />
                      )}
                      <div className={`w-10 h-10 rounded-full ${getAvatarColor(cust.name)} flex items-center justify-center text-white font-semibold text-sm shrink-0`}>
                        {getInitials(cust.name)}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{cust.name}</p>
                        <p className="text-xs text-gray-500">{cust.company}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold shrink-0 ${STATUS_STYLES[cust.status]}`}>{cust.status}</span>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-1 text-xs text-gray-500 pl-7">
                    <span className="flex items-center gap-1.5"><FontAwesomeIcon icon={faEnvelope} className="w-3 h-3 text-gray-300 shrink-0" />{cust.email}</span>
                    <span className="flex items-center gap-1.5"><FontAwesomeIcon icon={faPhone} className="w-3 h-3 text-gray-300 shrink-0" />{cust.phone}</span>
                    <span className="flex items-center gap-1.5"><FontAwesomeIcon icon={faCalendarDay} className="w-3 h-3 text-gray-300 shrink-0" />Last contact: {cust.lastContactDate}</span>
                  </div>

                  <div className="mt-3 flex gap-2" onClick={(e) => e.stopPropagation()}>
                    <button onClick={() => onSelectCustomer(cust)} className="flex-1 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg">View</button>
                    <button onClick={() => onEditCustomer(cust)} className="flex-1 py-1.5 text-xs font-semibold text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-lg">Edit</button>
                    <button onClick={() => onDeleteCustomer(cust)} className="flex-1 py-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg">Delete</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Pagination ── */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-t border-gray-100 bg-gray-50">
        <p className="text-xs text-gray-500 order-2 sm:order-1">
          Page <span className="font-semibold text-gray-700">{page}</span> of <span className="font-semibold text-gray-700">{totalPages}</span>
          {' '}· {filteredCount} results
        </p>
        <div className="flex items-center gap-1 order-1 sm:order-2">
          <button disabled={page <= 1} onClick={() => onPageChange(page - 1)}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-gray-600 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
            <FontAwesomeIcon icon={faChevronLeft} className="w-3 h-3" />
            <span className="hidden sm:inline">Prev</span>
          </button>

          <div className="hidden sm:flex items-center gap-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let p = i + 1;
              if (totalPages > 5 && page > 3) { p = page - 3 + i; if (p > totalPages) p = totalPages - (4 - i); }
              if (p < 1 || p > totalPages) return null;
              return (
                <button key={p} onClick={() => onPageChange(p)}
                  className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors ${page === p ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
                  {p}
                </button>
              );
            })}
          </div>

          <span className="sm:hidden px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-lg">
            {page} / {totalPages}
          </span>

          <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-gray-600 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
            <span className="hidden sm:inline">Next</span>
            <FontAwesomeIcon icon={faChevronRight} className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
