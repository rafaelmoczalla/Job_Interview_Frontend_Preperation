

export function numberArrayShuffle<T>(array: T[]): T[] {
  return array.sort(() => Math.random() - 0.5);
}

export function numberArrayToString(array: number[] | undefined) {
  if (array) {
    return array.join(" -> ");
  }

  return "";
}

export function stringArrayToString(array: string[] | undefined, delimiter: string = " -> ") {
  if (array) {
    return array.join(delimiter);
  }

  return "";
}

export function graphToString(graph: Record<string, string[]>) {
  const entries = Object.entries(graph).map(([key, value]) => {
    return key + ": [" + value.join(", ") + "]";
  });

  return entries.join("\n");
}

