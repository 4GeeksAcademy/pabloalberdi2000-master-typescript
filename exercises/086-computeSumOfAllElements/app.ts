function computeSumOfAllElements(arr: unknown[]): number {
  return (arr as number[]).reduce((sum, num) => sum + num, 0);
}

export {};
