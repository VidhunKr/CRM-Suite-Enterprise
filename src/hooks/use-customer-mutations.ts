'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Customer } from '../types/customer';
import { CustomerStorage } from '../lib/storage/customer-storage';
import { toast } from 'sonner';

export function useAddCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Omit<Customer, 'id' | 'createdAt'>) =>
      CustomerStorage.addCustomer(data),
    onSuccess: (newCustomer) => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      queryClient.invalidateQueries({ queryKey: ['customer-stats'] });
      queryClient.invalidateQueries({ queryKey: ['unique-companies'] });
      toast.success(`"${newCustomer.name}" added successfully!`);
    },
    onError: (error: Error) => {
      toast.error(`Failed to add customer: ${error.message}`);
    },
  });
}

export function useUpdateCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Customer> }) =>
      CustomerStorage.updateCustomer(id, data),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      queryClient.invalidateQueries({ queryKey: ['customer', updated.id] });
      queryClient.invalidateQueries({ queryKey: ['customer-stats'] });
      queryClient.invalidateQueries({ queryKey: ['unique-companies'] });
      toast.success(`"${updated.name}" updated successfully!`);
    },
    onError: (error: Error) => {
      toast.error(`Failed to update customer: ${error.message}`);
    },
  });
}

export function useDeleteCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => CustomerStorage.deleteCustomer(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      queryClient.invalidateQueries({ queryKey: ['customer-stats'] });
      queryClient.invalidateQueries({ queryKey: ['unique-companies'] });
      toast.success('Customer deleted successfully!');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete customer: ${error.message}`);
    },
  });
}

export function useBulkDeleteCustomers() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (ids: string[]) => CustomerStorage.bulkDeleteCustomers(ids),
    onSuccess: (count) => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      queryClient.invalidateQueries({ queryKey: ['customer-stats'] });
      queryClient.invalidateQueries({ queryKey: ['unique-companies'] });
      toast.success(`${count} customers deleted successfully!`);
    },
    onError: (error: Error) => {
      toast.error(`Failed bulk delete: ${error.message}`);
    },
  });
}

export function useBulkUpdateStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ ids, status }: { ids: string[]; status: Customer['status'] }) =>
      CustomerStorage.bulkUpdateStatus(ids, status),
    onSuccess: (count, { status }) => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      queryClient.invalidateQueries({ queryKey: ['customer-stats'] });
      toast.success(`Updated ${count} customers to "${status}"!`);
    },
    onError: (error: Error) => {
      toast.error(`Failed bulk status update: ${error.message}`);
    },
  });
}
