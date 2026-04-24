function convertScoreToGradeWithPlusAndMinus(score: number): string {
  if (score > 100 || score < 0) return 'INVALID SCORE';

  const lastDigit = score % 10;

  if (score >= 90) {
    if (lastDigit >= 8) return 'A+';
    if (lastDigit <= 2) return 'A-';
    return 'A';
  }
  if (score >= 80) {
    if (lastDigit >= 8) return 'B+';
    if (lastDigit <= 2) return 'B-';
    return 'B';
  }
  if (score >= 70) {
    if (lastDigit >= 8) return 'C+';
    if (lastDigit <= 2) return 'C-';
    return 'C';
  }
  if (score >= 60) {
    if (lastDigit >= 8) return 'D+';
    if (lastDigit <= 2) return 'D-';
    return 'D';
  }
  return 'F';
}

export {};
