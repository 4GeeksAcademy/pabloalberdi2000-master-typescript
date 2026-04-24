function findSmallestNumberAmongMixedElements(arr: unknown[]): number {
  const numbers = arr.filter((el) => typeof el === 'number') as number[];
  return Math.min(...numbers);
}

export {};
