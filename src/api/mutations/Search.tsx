import {
  useMutation,
} from '@tanstack/react-query';
import type {
  UseMutationResult,
} from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { EApiPath } from '../apiPath';
import { useApiClient } from '../../providers';
import type { SearchInSortedArrayRequest, SearchInSortedArrayResponse, SearchInGraphRequest, SearchInGraphResponse } from '../types';


export function useBinarySearch(): UseMutationResult<SearchInSortedArrayResponse, AxiosError, SearchInSortedArrayRequest> {
  const axiosInstance = useApiClient();

  return useMutation({
    mutationKey: [EApiPath.SEARCH, 'binary-search'],
    mutationFn: async (binary_search_request: SearchInSortedArrayRequest) => {
      const res = await axiosInstance.post<SearchInSortedArrayResponse>(
        `${EApiPath.SEARCH}/binary-search`,
        binary_search_request
      );
      return res.data;
    },
  });
};

export function useBFS(): UseMutationResult<SearchInGraphResponse, AxiosError, SearchInGraphRequest> {
  const axiosInstance = useApiClient();

  return useMutation({
    mutationKey: [EApiPath.SEARCH, 'bfs'],
    mutationFn: async (bfs_request: SearchInGraphRequest) => {
      const res = await axiosInstance.post<SearchInGraphResponse>(
        `${EApiPath.SEARCH}/bfs`,
        bfs_request
      );
      return res.data;
    },
  });
};

export function useDFS(): UseMutationResult<SearchInGraphResponse, AxiosError, SearchInGraphRequest> {
  const axiosInstance = useApiClient();

  return useMutation({
    mutationKey: [EApiPath.SEARCH, 'dfs'],
    mutationFn: async (bfs_request: SearchInGraphRequest) => {
      const res = await axiosInstance.post<SearchInGraphResponse>(
        `${EApiPath.SEARCH}/dfs`,
        bfs_request
      );
      return res.data;
    },
  });
};

