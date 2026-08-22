'use client';

import React, { useState } from 'react';
import { CustomerStatus } from '@/types/customer';
import { FilterCriteria, SavedFilter } from '@/types/filter';
import { SavedFiltersList } from './saved-filters-list';
import { useSavedFilters, useSaveFilterMutation, useDeleteFilterMutation, useReorderFiltersMutation } from '@/hooks/use-saved-filters';
import { useUniqueCompanies } from '@/hooks/use-customers';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faCheck, faBookmark, faCalendarDays, faPhone, faEnvelope, faBuilding, faFilter } from '@fortawesome/free-solid-svg-icons';
import { toast } from 'sonner';

interface AdvancedFiltersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  criteria: FilterCriteria;
  onApplyCriteria: (criteria: FilterCriteria) => void;
  onResetCriteria: () => void;
  activeFilterCount: number;
}

const ALL_STATUSES: CustomerStatus[] = ['Active', 'Prospect', 'Lead', 'Inactive', 'Archive'];

export function AdvancedFiltersDrawer({ isOpen, onClose, criteria, onApplyCriteria, onResetCriteria, activeFilterCount }: AdvancedFiltersDrawerProps) {
  const [draft, setDraft] = useState<FilterCriteria>(criteria);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [newFilterName, setNewFilterName] = useState('');
  const [activePresetId, setActivePresetId] = useState<string | undefined>(undefined);

  const { data: savedFilters = [] } = useSavedFilters();
  const { data: companyList = [] } = useUniqueCompanies();
  const saveFilterMutation = useSaveFilterMutation();
  const deleteFilterMutation = useDeleteFilterMutation();
  const reorderFiltersMutation = useReorderFiltersMutation();

  React.useEffect(() => { setDraft(criteria); }, [criteria, isOpen]);

  if (!isOpen) return null;

  const toggleStatus = (status: CustomerStatus) => {
    setDraft(prev => ({
      ...prev,
      statuses: prev.statuses.includes(status) ? prev.statuses.filter(s => s !== status) : [...prev.statuses, status]
    }));
  };

  const toggleCompany = (company: string) => {
    setDraft(prev => ({
      ...prev,
      companies: prev.companies.includes(company) ? prev.companies.filter(c => c !== company) : [...prev.companies, company]
    }));
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-gray-900/30 backdrop-blur-sm flex justify-end">
      <div className="relative w-full sm:max-w-md h-full bg-white border-l border-gray-200 shadow-xl flex flex-col ml-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center">
              <FontAwesomeIcon icon={faFilter} className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900">Advanced Filters</h2>
              <p className="text-xs text-gray-400">{activeFilterCount} filter{activeFilterCount !== 1 ? 's' : ''} active</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => { onResetCriteria(); setActivePresetId(undefined); }}
              className="text-xs text-gray-500 hover:text-red-500 font-medium px-2 py-1 rounded hover:bg-red-50 transition-colors">
              Clear All
            </button>
            <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
              <FontAwesomeIcon icon={faXmark} className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Save Filter */}
          <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-100 rounded-xl">
            <p className="text-xs text-blue-700 font-medium">Save current filter configuration</p>
            <button onClick={() => setSaveModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-600 bg-white border border-blue-200 hover:bg-blue-50 rounded-lg transition-colors">
              <FontAwesomeIcon icon={faBookmark} className="w-3 h-3" /> Save Filter
            </button>
          </div>

          {/* Status */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">Customer Status</label>
            <div className="grid grid-cols-2 gap-2">
              {ALL_STATUSES.map(status => {
                const checked = draft.statuses.includes(status);
                return (
                  <button key={status} onClick={() => toggleStatus(status)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
                      checked ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                    }`}>
                    <div className={`w-4 h-4 rounded flex items-center justify-center border ${checked ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-300'}`}>
                      {checked && <FontAwesomeIcon icon={faCheck} className="w-2.5 h-2.5" />}
                    </div>
                    {status}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Company */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">
              <FontAwesomeIcon icon={faBuilding} className="w-3 h-3 mr-1" />
              Companies ({draft.companies.length} selected)
            </label>
            <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-2 bg-gray-50 border border-gray-200 rounded-xl">
              {companyList.map(comp => {
                const sel = draft.companies.includes(comp);
                return (
                  <button key={comp} onClick={() => toggleCompany(comp)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition-all ${
                      sel ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                    }`}>
                    {comp}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date Range */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">
              <FontAwesomeIcon icon={faCalendarDays} className="w-3 h-3 mr-1" />
              Date Range (Last Contact)
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-[11px] text-gray-400 block mb-1">From</span>
                <input type="date" value={draft.dateFrom} onChange={e => setDraft(p => ({ ...p, dateFrom: e.target.value }))}
                  className="w-full px-3 py-2 text-xs bg-white border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400" />
              </div>
              <div>
                <span className="text-[11px] text-gray-400 block mb-1">To</span>
                <input type="date" value={draft.dateTo} onChange={e => setDraft(p => ({ ...p, dateTo: e.target.value }))}
                  className="w-full px-3 py-2 text-xs bg-white border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400" />
              </div>
            </div>
          </div>

          {/* Phone Filter */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">
              <FontAwesomeIcon icon={faPhone} className="w-3 h-3 mr-1" /> Phone Number
            </label>
            <input type="text" value={draft.phone} onChange={e => setDraft(p => ({ ...p, phone: e.target.value }))}
              placeholder="e.g. 555-123" className="w-full px-3.5 py-2 text-xs bg-white border border-gray-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          {/* Email Filter */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">
              <FontAwesomeIcon icon={faEnvelope} className="w-3 h-3 mr-1" /> Email Contains
            </label>
            <input type="text" value={draft.email} onChange={e => setDraft(p => ({ ...p, email: e.target.value }))}
              placeholder="e.g. @acme.com" className="w-full px-3.5 py-2 text-xs bg-white border border-gray-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          {/* Saved Filters */}
          <div className="space-y-3 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Saved Filters & Presets</label>
              <span className="text-[11px] text-gray-400">Drag to reorder</span>
            </div>
            <SavedFiltersList
              filters={savedFilters}
              activeFilterId={activePresetId}
              onSelectFilter={(f) => {
                setDraft(f.criteria);
                setActivePresetId(f.id);
                onApplyCriteria(f.criteria);
                toast.info(`Applied: "${f.name}"`);
              }}
              onDeleteFilter={(id) => deleteFilterMutation.mutate(id)}
              onReorderFilters={(updated) => reorderFiltersMutation.mutate(updated)}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center gap-3">
          <button onClick={() => { onResetCriteria(); setActivePresetId(undefined); }}
            className="flex-1 py-2.5 text-xs font-semibold text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors">
            Clear All
          </button>
          <button onClick={() => { onApplyCriteria(draft); onClose(); }}
            className="flex-1 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-all">
            Apply Filters
          </button>
        </div>
      </div>

      {/* Save Filter Modal */}
      {saveModalOpen && (
        <div className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white border border-gray-200 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-gray-900">Save Custom Filter</h3>
            <p className="text-xs text-gray-500">Give your current filter a name to quickly reapply it later.</p>
            <input type="text" value={newFilterName} onChange={e => setNewFilterName(e.target.value)}
              placeholder="e.g., Active Enterprise Customers"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400"
              autoFocus />
            <div className="flex items-center justify-end gap-2 pt-1">
              <button onClick={() => setSaveModalOpen(false)}
                className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">
                Cancel
              </button>
              <button onClick={() => {
                if (!newFilterName.trim()) { toast.error('Enter a filter name'); return; }
                saveFilterMutation.mutate({ name: newFilterName.trim(), criteria: draft });
                setNewFilterName(''); setSaveModalOpen(false);
              }} className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg">
                Save Filter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
