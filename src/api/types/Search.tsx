
export type SearchInSortedArrayRequest = {
  array: number[];
  target: number;
};

export type SearchInSortedArrayResponse = {
  walk: number[];
};

export type SearchInGraphRequest = {
  graph: Record<string, string[]>;
  target: string;
};

export type SearchInGraphResponse = {
  walk: string[];
};
