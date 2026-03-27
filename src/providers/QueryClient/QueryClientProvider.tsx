import { QueryClientProvider as ClientProvider } from '@tanstack/react-query';
import { QueryClient } from '@tanstack/react-query';
import type { FC, PropsWithChildren } from 'react';


const queryClient = new QueryClient({
  defaultOptions: {
    queries: { refetchOnMount: false, refetchOnWindowFocus: false },
  },
});

export const QueryClientProvider: FC<PropsWithChildren> = ({ children }) => {
  return <ClientProvider client={queryClient}>{children}</ClientProvider>;
};

