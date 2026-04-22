function getStringLength(string: string): number {
  let count = 0;
  while (string[count] !== undefined) {
    count++;
  }
  return count;
}

export {};
