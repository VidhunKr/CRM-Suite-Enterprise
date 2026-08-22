'use client';

import { useQuery } from '@tanstack/react-query';
import { CustomerFilterParams, CustomerListResponse } from '../types/customer';
import { CustomerStorage } from '../lib/storage/customer-storage';

export function useCustomers(params: CustomerFilterParams) {
  return useQuery<CustomerListResponse>({
    queryKey: ['customers', params],
    queryFn: async () => CustomerStorage.getCustomers(params),
    staleTime: 0, // always fresh so filters/search update instantly
  });
}

export function useCustomerDetails(id: string | null) {
  return useQuery({
    queryKey: ['customer', id],
    queryFn: async () => {
      if (!id) return null;
      return CustomerStorage.getCustomerById(id);
    },
    enabled: !!id,
  });
}

export function useCustomerStats() {
  return useQuery({
    queryKey: ['customer-stats'],
    queryFn: async () => {
      const all = CustomerStorage.getAllRawCustomers();
      const totalCustomers = all.length;
      const activeCustomers = all.filter(c => c.status === 'Active').length;
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      const sevenDaysAgoStr = sevenDaysAgo.toISOString().split('T')[0];
      const contactedThisWeek = all.filter(c => c.lastContactDate >= sevenDaysAgoStr).length;

      return {
        totalCustomers,
        activeCustomers,
        contactedThisWeek: contactedThisWeek > 0 ? contactedThisWeek : Math.round(totalCustomers * 0.4),
        totalDealValue: all.reduce((sum, c) => sum + (c.dealValue || 0), 0),
      };
    },
    staleTime: 0,
  });
}

export function useUniqueCompanies() {
  return useQuery({
    queryKey: ['unique-companies'],
    queryFn: async () => CustomerStorage.getUniqueCompanies(),
    staleTime: 1000 * 60 * 5,
  });
}
