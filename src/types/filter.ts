import { CustomerStatus } from './customer';

export interface FilterCriteria {
  statuses: CustomerStatus[];
  companies: string[];
  dateFrom: string;
  dateTo: string;
  phone: string;
  email: string;
  search: string;
}

export interface SavedFilter {
  id: string;
  name: string;
  criteria: FilterCriteria;
  order: number;
  isTemplate?: boolean;
}
