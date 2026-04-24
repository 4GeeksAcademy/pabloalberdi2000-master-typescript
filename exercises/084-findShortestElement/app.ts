function findShortestElement(arr: unknown[]): string {
  return (arr as string[]).reduce((shortest, current) =>
    (current as string).length < (shortest as string).length ? current : shortest
  ) as string;
}

export {};
