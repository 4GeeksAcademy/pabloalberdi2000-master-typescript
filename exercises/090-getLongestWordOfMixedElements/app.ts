function getLongestWordOfMixedElements(arr: unknown[]): string {
  const words = arr.filter((el) => typeof el === 'string') as string[];
  return words.reduce((longest, current) =>
    current.length > longest.length ? current : longest
  );
}

export {};
