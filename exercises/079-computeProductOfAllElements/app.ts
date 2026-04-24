function computeProductOfAllElements(arr: unknown[]): number {
  return (arr as number[]).reduce((acc, num) => acc * num, 1);
}

export {};
