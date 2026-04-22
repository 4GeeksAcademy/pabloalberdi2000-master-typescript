function computeAverageOfNumbers(nums: number[]): number {
  if (nums.length === 0) return 0;
  const sum = nums.reduce((acc, num) => acc + num, 0);
  return sum / nums.length;
}

export {};
