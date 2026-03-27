import {
  useMutation,
} from '@tanstack/react-query';
import type {
  UseMutationResult,
} from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { EApiPath } from '../apiPath';
import { useApiClient } from '../../providers';
import type { HelloRequest, HelloResponse } from '../types';


export function useLoadCustomHelloWorld(): UseMutationResult<HelloResponse, AxiosError, HelloRequest> {
  const axiosInstance = useApiClient();

  return useMutation({
    mutationKey: [EApiPath.HELLO, 'loadHelloWorld'],
    mutationFn: async (hello_request: HelloRequest) => {
      const res = await axiosInstance.post<HelloResponse>(
        `${EApiPath.HELLO}/loadHelloWorld`,
        hello_request
      );
      return res.data;
    },
  });
};

