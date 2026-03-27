import axios from "axios";
import { useMemo } from "react";
import type { FC, ReactNode } from "react";
import { ApiClientContext } from ".";


type BackendApiProviderProps = {
  baseUrl: string | undefined;
  children?: ReactNode;
}

export const ApiClientProvider: FC<BackendApiProviderProps> = ({
  baseUrl,
  children,
}) => {
  const axiosInstance = useMemo(() => {
    const instance = axios.create({
      baseURL: baseUrl + '/api/v1/',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return instance;
  }, [baseUrl]);

  return baseUrl != null ? (
    <ApiClientContext.Provider value={axiosInstance}>
      {children}
    </ApiClientContext.Provider>
  ) : null;
};
