function filterEvenLengthWords(words: unknown[]): unknown[] {
  return (words as string[]).filter((word) => word.length % 2 === 0);
}

export {};
