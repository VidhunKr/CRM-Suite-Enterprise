'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, ReactNode } from 'react';

export default function ReactQueryProvider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 0,          // Always refetch — localStorage is instant
            refetchOnWindowFocus: true,  // Refetch when window gets focus
            retry: 1,              // Only retry once on error
            gcTime: 1000 * 60 * 10, // Keep unused data in memory 10 min
          },
          mutations: {
            retry: 0,
          },
        },
      })
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
