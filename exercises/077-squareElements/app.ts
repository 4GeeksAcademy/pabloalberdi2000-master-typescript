function squareElements(arr: unknown[]): unknown[] {
  return (arr as number[]).map((num) => num * num);
}

export {};
