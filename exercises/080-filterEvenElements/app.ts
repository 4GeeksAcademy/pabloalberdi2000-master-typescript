function filterEvenElements(arr: unknown[]): unknown[] {
  return (arr as number[]).filter((num) => num % 2 === 0);
}

export {};
