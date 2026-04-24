function joinArrayOfArrays(arr: unknown[]): unknown[] {
  return (arr as unknown[][]).flat();
}

export {};
