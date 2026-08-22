'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { FilterStorage } from '../lib/storage/filter-storage';
import { SavedFilter, FilterCriteria } from '../types/filter';
import { toast } from 'sonner';

export function useSavedFilters() {
  return useQuery<SavedFilter[]>({
    queryKey: ['saved-filters'],
    queryFn: async () => {
      return FilterStorage.getSavedFilters();
    },
  });
}

export function useSaveFilterMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, criteria }: { name: string; criteria: FilterCriteria }) => {
      return FilterStorage.saveFilter(name, criteria);
    },
    onSuccess: (newFilter) => {
      queryClient.invalidateQueries({ queryKey: ['saved-filters'] });
      toast.success(`Filter "${newFilter.name}" saved successfully!`);
    },
    onError: (error: Error) => {
      toast.error(`Failed to save filter: ${error.message}`);
    }
  });
}

export function useDeleteFilterMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      return FilterStorage.deleteSavedFilter(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['saved-filters'] });
      toast.success('Saved filter deleted!');
    },
  });
}

export function useReorderFiltersMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (filters: SavedFilter[]) => {
      return FilterStorage.reorderSavedFilters(filters);
    },
    onSuccess: (updatedFilters) => {
      queryClient.setQueryData(['saved-filters'], updatedFilters);
    },
  });
}
