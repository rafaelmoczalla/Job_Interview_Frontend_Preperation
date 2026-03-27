import { useQuery } from "@tanstack/react-query";
import type { UseQueryResult } from "@tanstack/react-query";
import { AxiosError } from "axios";

import { useApiClient } from "../../providers";
import { EApiPath } from "../apiPath";
import type { HelloResponse } from "../types";


export function useLoadHelloWorld(): UseQueryResult<HelloResponse, AxiosError> {
  const axiosInstance = useApiClient();

  return useQuery({
    queryKey: [EApiPath.HELLO, 'loadHelloWorld'],
    queryFn: async () => {
      const res = await axiosInstance.get<HelloResponse>(
        `${EApiPath.HELLO}/loadHelloWorld`
      );
      return res.data;
    },
  });
};
