

const EApiPath = {
  HELLO: 'hello',
  SEARCH: 'search',
} as const;

type EApiPath = (typeof EApiPath)[keyof typeof EApiPath];

export { EApiPath };

