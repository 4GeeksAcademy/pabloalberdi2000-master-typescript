function getLengthOfLongestElement(arr: unknown[]): number {
  return Math.max(...(arr as string[]).map((el) => (el as string).length));
}

export {};
