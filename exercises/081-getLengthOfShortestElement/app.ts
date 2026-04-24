function getLengthOfShortestElement(arr: unknown[]): number {
  return Math.min(...(arr as string[]).map((el) => (el as string).length));
}

export {};
