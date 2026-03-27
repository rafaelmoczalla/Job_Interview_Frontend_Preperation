import { useAppConfig } from "../../store";
import type { FC, PropsWithChildren } from "react";
import { ApiClientProvider } from ".";


export const ApiClientConfigProvider: FC<PropsWithChildren> = ({
  children,
}) => {
  const appConfig = useAppConfig();

  return (
    <ApiClientProvider baseUrl={appConfig?.backendUrl}>
      {children}
    </ApiClientProvider>
  )
};
