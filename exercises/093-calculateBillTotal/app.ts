function calculateBillTotal(preTaxAndTipAmount: number): number {
  const tax = preTaxAndTipAmount * 0.095;
  const tip = preTaxAndTipAmount * 0.15;
  return preTaxAndTipAmount + tax + tip;
}

export {};
