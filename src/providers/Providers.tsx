import type { FC } from "react";
import type { SafeAreaViewProps } from "react-native-safe-area-context";
import { PrimeReactProvider } from "primereact/api";

import {
  QueryClientProvider,
  AppConfigProvider,
  ApiClientConfigProvider
} from ".";


const Providers: FC<SafeAreaViewProps> = ({
  children,
}: SafeAreaViewProps) => {
  return (
    <QueryClientProvider>
      <AppConfigProvider>
        <ApiClientConfigProvider>
          <PrimeReactProvider>
            {children}
          </PrimeReactProvider>
        </ApiClientConfigProvider>
      </AppConfigProvider>
    </QueryClientProvider>
  );
};

export default Providers;
