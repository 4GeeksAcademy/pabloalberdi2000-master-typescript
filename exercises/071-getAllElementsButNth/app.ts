function getAllElementsButNth(array: unknown[], n: number): unknown[] {
  return array.filter((_, i) => i !== n);
}

export {};
