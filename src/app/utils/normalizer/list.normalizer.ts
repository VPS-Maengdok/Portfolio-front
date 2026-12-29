export const normalizeList = <T,>(value: T | T[] | null | undefined): T[] =>
  value === null || value === undefined
    ? []
    : Array.isArray(value)
      ? value
      : [value];
