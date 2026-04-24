function filterOddLengthWords(words: unknown[]): unknown[] {
  return (words as string[]).filter((word) => word.length % 2 === 1);
}

export {};
