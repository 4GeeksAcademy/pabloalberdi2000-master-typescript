function getStringLength(string) {
  let count = 0;
  while (string[count] !== undefined) {
    count++;
  }
  return count;
}
