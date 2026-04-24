function getLongestElement(arr: unknown[]): string {
  return (arr as string[]).reduce((longest, current) =>
    (current as string).length > (longest as string).length ? current : longest
  ) as string;
}

export {};
