function findShortestOfThreeWords(word1: string, word2: string, word3: string): string {
  if (word1.length <= word2.length && word1.length <= word3.length) return word1;
  if (word2.length <= word1.length && word2.length <= word3.length) return word2;
  return word3;
}

export {};
