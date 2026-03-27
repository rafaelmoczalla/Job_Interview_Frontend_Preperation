

export function numberArrayBubbleSort(arr: number[]): { result: number[], walk: string[] } {
  const result = [...arr];
  const n = result.length;
  const walk: string[] = [];

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (result[j] > result[j + 1]) {
        const temp = result[j];
        result[j] = result[j + 1];
        result[j + 1] = temp;
        walk.push(`     Swap: <${result[j]}, ${result[j + 1]}>`);
      } else {
        walk.push(`No swap: <${result[j]}, ${result[j + 1]}>`);
      }
    }
  }

  return { result, walk };
}

export function numberArrayQuickSort(arr: number[]): { result: number[], walk: string[] } {
  const result = [...arr];
  const walk: string[] = [];

  function quickSort(low: number, high: number) {
    if (low < high) {
      const pivotIndex = partition(low, high);

      quickSort(low, pivotIndex - 1);
      quickSort(pivotIndex + 1, high);
    }
  }

  function partition(low: number, high: number): number {
    const pivot = result[high];
    walk.push(`          Pivot: ${pivot}`);

    let i = low - 1;

    for (let j = low; j < high; j++) {
      if (result[j] < pivot) {
        i++;
        [result[i], result[j]] = [result[j], result[i]];
        walk.push(`         Swap: <${result[i]}, ${result[j]}>`);
      } else {
        walk.push(`    No swap: <${result[j]}, ${pivot}>`);
      }
    }

    [result[i + 1], result[high]] = [result[high], result[i + 1]];
    walk.push(`Pivot Swap: <${pivot}, ${result[i + 1]}>`);

    return i + 1;
  }

  quickSort(0, result.length - 1);

  return { result, walk };
}

export function numberArrayMergeSort(arr: number[]): { result: number[], walk: string[] } {
  const initialIndent = "      ";
  const walk: string[] = [];

  function mergeSort(array: number[], depth = 0): number[] {
    const indent = initialIndent.repeat(depth);

    if (array.length <= 1) {
      return array;
    }

    const mid = Math.floor(array.length / 2);
    const left = array.slice(0, mid);
    const right = array.slice(mid);

    walk.push(`${indent}Split: [${left.join(', ')}] | [${right.join(', ')}]`);

    const sortedLeft = mergeSort(left, depth + 1);
    const sortedRight = mergeSort(right, depth + 1);

    return merge(sortedLeft, sortedRight, depth);
  }

  function merge(left: number[], right: number[], depth: number): number[] {
    const indent = initialIndent.repeat(depth);
    const result: number[] = [];

    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {
      if (left[i] <= right[j]) {
        result.push(left[i]);
        i++;
      } else {
        result.push(right[j]);
        j++;
      }
    }

    while (i < left.length) {
      result.push(left[i]);
      i++;
    }

    while (j < right.length) {
      result.push(right[j]);
      j++;
    }

    walk.push(`${indent}Merged: [${result.join(', ')}]`);
    return result;
  }

  const result = mergeSort([...arr]);
  return { result, walk };
}

