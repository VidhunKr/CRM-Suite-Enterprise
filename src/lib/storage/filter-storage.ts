import { SavedFilter } from '../../types/filter';

const SAVED_FILTERS_STORAGE_KEY = 'crm_saved_filters_v1';

export const DEFAULT_FILTER_TEMPLATES: SavedFilter[] = [
  {
    id: 'template-active',
    name: 'Active Customers',
    isTemplate: true,
    order: 0,
    criteria: {
      statuses: ['Active'],
      companies: [],
      dateFrom: '',
      dateTo: '',
      phone: '',
      email: '',
      search: '',
    }
  },
  {
    id: 'template-recent',
    name: 'Recent Contacts',
    isTemplate: true,
    order: 1,
    criteria: {
      statuses: [],
      companies: [],
      dateFrom: '2023-11-01',
      dateTo: '2023-12-31',
      phone: '',
      email: '',
      search: '',
    }
  },
  {
    id: 'template-inactive',
    name: 'Inactive Leads',
    isTemplate: true,
    order: 2,
    criteria: {
      statuses: ['Inactive', 'Lead'],
      companies: [],
      dateFrom: '',
      dateTo: '',
      phone: '',
      email: '',
      search: '',
    }
  },
  {
    id: 'template-prospects',
    name: 'High-value Prospects',
    isTemplate: true,
    order: 3,
    criteria: {
      statuses: ['Prospect'],
      companies: [],
      dateFrom: '',
      dateTo: '',
      phone: '',
      email: '',
      search: '',
    }
  }
];

export class FilterStorage {
  private static isClient(): boolean {
    return typeof window !== 'undefined';
  }

  public static getSavedFilters(): SavedFilter[] {
    if (!this.isClient()) return DEFAULT_FILTER_TEMPLATES;
    try {
      const stored = localStorage.getItem(SAVED_FILTERS_STORAGE_KEY);
      if (!stored) {
        localStorage.setItem(SAVED_FILTERS_STORAGE_KEY, JSON.stringify(DEFAULT_FILTER_TEMPLATES));
        return DEFAULT_FILTER_TEMPLATES;
      }
      const parsed: SavedFilter[] = JSON.parse(stored);
      return parsed.sort((a, b) => a.order - b.order);
    } catch (e) {
      console.error('Error reading saved filters from localStorage:', e);
      return DEFAULT_FILTER_TEMPLATES;
    }
  }

  public static saveFilter(name: string, criteria: SavedFilter['criteria']): SavedFilter {
    const list = this.getSavedFilters();
    const newFilter: SavedFilter = {
      id: `filter-${Date.now()}`,
      name,
      criteria,
      order: list.length,
      isTemplate: false
    };

    const updated = [...list, newFilter];
    this.persistFilters(updated);
    return newFilter;
  }

  public static deleteSavedFilter(id: string): boolean {
    const list = this.getSavedFilters();
    const updated = list.filter(f => f.id !== id);
    if (updated.length === list.length) return false;
    
    // Re-index order
    const reordered = updated.map((item, idx) => ({ ...item, order: idx }));
    this.persistFilters(reordered);
    return true;
  }

  public static reorderSavedFilters(filters: SavedFilter[]): SavedFilter[] {
    const updated = filters.map((item, idx) => ({ ...item, order: idx }));
    this.persistFilters(updated);
    return updated;
  }

  private static persistFilters(filters: SavedFilter[]): void {
    if (!this.isClient()) return;
    try {
      localStorage.setItem(SAVED_FILTERS_STORAGE_KEY, JSON.stringify(filters));
    } catch (e) {
      console.error('Error saving filters to localStorage:', e);
    }
  }
}
