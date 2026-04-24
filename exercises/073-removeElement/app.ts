function removeElement(arr: unknown[], discarder: unknown): unknown[] {
  return arr.filter((element) => element !== discarder);
}

export {};
