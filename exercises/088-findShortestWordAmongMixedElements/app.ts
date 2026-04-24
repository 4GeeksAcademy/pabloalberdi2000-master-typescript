function findShortestWordAmongMixedElements(arr: unknown[]): string {
  const words = arr.filter((el) => typeof el === 'string') as string[];
  return words.reduce((shortest, current) =>
    current.length < shortest.length ? current : shortest
  );
}

export {};
