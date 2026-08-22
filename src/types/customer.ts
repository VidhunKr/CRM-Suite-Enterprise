export type CustomerStatus = 'Active' | 'Inactive' | 'Prospect' | 'Lead' | 'Archive';

export interface Customer {
  id: string;
  name: string;
  title: string;
  email: string;
  phone: string;
  company: string;
  status: CustomerStatus;
  dealValue: number;
  owner: string;
  lastContactDate: string; // ISO format or YYYY-MM-DD
  createdAt: string;
  notes: string;
  avatarUrl?: string;
  avatarBg?: string;
}

export type CustomerSortField = 'name' | 'email' | 'lastContactDate' | 'company';
export type SortOrder = 'asc' | 'desc';

export interface CustomerFilterParams {
  search?: string;
  statuses?: CustomerStatus[];
  companies?: string[];
  dateFrom?: string;
  dateTo?: string;
  phone?: string;
  email?: string;
  sortBy?: CustomerSortField;
  sortOrder?: SortOrder;
  page?: number;
  pageSize?: number;
}

export interface CustomerListResponse {
  customers: Customer[];
  totalCount: number;
  filteredCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
