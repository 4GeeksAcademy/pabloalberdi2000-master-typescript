function sum(arr: unknown[]): number {
  return (arr as number[]).reduce((acc, num) => acc + num, 0);
}

function average(arr: unknown[]): number {
  return sum(arr) / (arr as number[]).length;
}

export {};
