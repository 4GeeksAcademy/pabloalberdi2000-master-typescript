function findSmallestElement(arr: unknown[]): number {
  return Math.min(...(arr as number[]));
}

export {};
