import { Customer, CustomerFilterParams, CustomerListResponse } from '../../types/customer';
import { INITIAL_CUSTOMERS } from '../../data/seed-customers';

const CUSTOMERS_STORAGE_KEY = 'crm_customers_v1';

/**
 * CustomerStorage Class
 * Manages CRUD operations and data filtering for customers using localStorage.
 * Keeps data persistent across page reloads without needing an external backend.
 */
export class CustomerStorage {
  
  /** Helper to safely check if code is executing in browser environment */
  private static isClient(): boolean {
    return typeof window !== 'undefined';
  }

  /** Fetch raw array of customers from localStorage or return seed data */
  public static getAllRawCustomers(): Customer[] {
    if (!this.isClient()) return INITIAL_CUSTOMERS;
    try {
      const stored = localStorage.getItem(CUSTOMERS_STORAGE_KEY);
      if (!stored) {
        localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(INITIAL_CUSTOMERS));
        return INITIAL_CUSTOMERS;
      }
      return JSON.parse(stored);
    } catch (e) {
      console.error('Error reading customers from localStorage:', e);
      return INITIAL_CUSTOMERS;
    }
  }

  /** Save updated customer array back to localStorage */
  public static saveRawCustomers(customers: Customer[]): void {
    if (!this.isClient()) return;
    try {
      localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(customers));
    } catch (e) {
      console.error('Error saving customers to localStorage:', e);
    }
  }

  /**
   * Filter, Sort, and Paginate Customer List
   * Handles search, multi-field filters, column sorting, and pagination.
   */
  public static getCustomers(params: CustomerFilterParams = {}): CustomerListResponse {
    let list = this.getAllRawCustomers();
    const totalCount = list.length;

    // 1. Search by name, email, or company
    if (params.search && params.search.trim() !== '') {
      const query = params.search.trim().toLowerCase();
      list = list.filter(c =>
        c.name.toLowerCase().includes(query) ||
        c.email.toLowerCase().includes(query) ||
        c.company.toLowerCase().includes(query)
      );
    }

    // 2. Filter by status (Active, Inactive, Prospect, etc.)
    if (params.statuses && params.statuses.length > 0) {
      list = list.filter(c => params.statuses!.includes(c.status));
    }

    // 3. Filter by company
    if (params.companies && params.companies.length > 0) {
      list = list.filter(c => params.companies!.includes(c.company));
    }

    // 4. Filter by Date Range (Last Contact Date)
    if (params.dateFrom) {
      list = list.filter(c => c.lastContactDate >= params.dateFrom!);
    }
    if (params.dateTo) {
      list = list.filter(c => c.lastContactDate <= params.dateTo!);
    }

    // 5. Filter by Phone
    if (params.phone && params.phone.trim() !== '') {
      const cleanSearchPhone = params.phone.replace(/[^0-9]/g, '');
      list = list.filter(c => {
        const cleanCustPhone = c.phone.replace(/[^0-9]/g, '');
        return cleanCustPhone.includes(cleanSearchPhone);
      });
    }

    // 6. Filter by Email
    if (params.email && params.email.trim() !== '') {
      const emailQuery = params.email.trim().toLowerCase();
      list = list.filter(c => c.email.toLowerCase().includes(emailQuery));
    }

    const filteredCount = list.length;

    // 7. Sort by column
    const sortBy = params.sortBy || 'name';
    const sortOrder = params.sortOrder || 'asc';

    list.sort((a, b) => {
      let valA = '';
      let valB = '';

      if (sortBy === 'name') {
        valA = a.name.toLowerCase();
        valB = b.name.toLowerCase();
      } else if (sortBy === 'email') {
        valA = a.email.toLowerCase();
        valB = b.email.toLowerCase();
      } else if (sortBy === 'company') {
        valA = a.company.toLowerCase();
        valB = b.company.toLowerCase();
      } else if (sortBy === 'lastContactDate') {
        valA = a.lastContactDate;
        valB = b.lastContactDate;
      }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    // 8. Apply Pagination
    const page = Math.max(1, params.page || 1);
    const pageSize = params.pageSize || 10;
    const totalPages = Math.ceil(filteredCount / pageSize) || 1;
    const startIndex = (page - 1) * pageSize;
    const paginatedCustomers = list.slice(startIndex, startIndex + pageSize);

    return {
      customers: paginatedCustomers,
      totalCount,
      filteredCount,
      page,
      pageSize,
      totalPages,
    };
  }

  /** Find single customer by ID */
  public static getCustomerById(id: string): Customer | null {
    const list = this.getAllRawCustomers();
    return list.find(c => c.id === id) || null;
  }

  /** Add new customer record */
  public static addCustomer(customerData: Omit<Customer, 'id' | 'createdAt'>): Customer {
    const list = this.getAllRawCustomers();
    const newCustomer: Customer = {
      ...customerData,
      id: `cust-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };

    const updated = [newCustomer, ...list];
    this.saveRawCustomers(updated);
    return newCustomer;
  }

  /** Update existing customer details */
  public static updateCustomer(id: string, customerData: Partial<Customer>): Customer {
    const list = this.getAllRawCustomers();
    const index = list.findIndex(c => c.id === id);

    if (index === -1) {
      throw new Error(`Customer with id ${id} not found`);
    }

    const updatedCustomer = { ...list[index], ...customerData };
    list[index] = updatedCustomer;
    this.saveRawCustomers(list);
    return updatedCustomer;
  }

  /** Delete customer by ID */
  public static deleteCustomer(id: string): boolean {
    const list = this.getAllRawCustomers();
    const updated = list.filter(c => c.id !== id);
    if (updated.length === list.length) return false;
    this.saveRawCustomers(updated);
    return true;
  }

  /** Bulk delete multiple customers by array of IDs */
  public static bulkDeleteCustomers(ids: string[]): number {
    const list = this.getAllRawCustomers();
    const updated = list.filter(c => !ids.includes(c.id));
    const count = list.length - updated.length;
    this.saveRawCustomers(updated);
    return count;
  }

  /** Bulk update status for multiple customer IDs */
  public static bulkUpdateStatus(ids: string[], newStatus: Customer['status']): number {
    const list = this.getAllRawCustomers();
    let count = 0;
    const updated = list.map(c => {
      if (ids.includes(c.id)) {
        count++;
        return { ...c, status: newStatus };
      }
      return c;
    });
    this.saveRawCustomers(updated);
    return count;
  }

  /** Export array of customers to downloadable CSV file */
  public static exportToCSV(customers: Customer[], filename = 'customers.csv'): void {
    if (!customers || !customers.length) return;
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Company', 'Title', 'Status', 'Last Contact Date', 'Deal Value'];
    const rows = customers.map(c => [
      `"${c.id}"`,
      `"${c.name.replace(/"/g, '""')}"`,
      `"${c.email}"`,
      `"${c.phone}"`,
      `"${c.company.replace(/"/g, '""')}"`,
      `"${(c.title || '').replace(/"/g, '""')}"`,
      `"${c.status}"`,
      `"${c.lastContactDate}"`,
      `"${c.dealValue || 0}"`,
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /** Reset all stored data back to initial seed customers */
  public static resetToSeedData(): Customer[] {
    this.saveRawCustomers(INITIAL_CUSTOMERS);
    return INITIAL_CUSTOMERS;
  }

  /** Get list of unique company names for dropdown filters */
  public static getUniqueCompanies(): string[] {
    const list = this.getAllRawCustomers();
    const companies = Array.from(new Set(list.map(c => c.company))).filter(Boolean);
    return companies.sort();
  }
}
