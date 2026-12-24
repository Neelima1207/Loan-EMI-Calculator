export function calculateLoan(amount, rate, years) {
  const months = years * 12;
  const monthlyRate = rate / 1200;
  const emi = monthlyRate === 0
    ? amount / months
    : amount * monthlyRate / -Math.expm1(-months * Math.log1p(monthlyRate));
  const total = emi * months;
  return { emi, interest: Math.max(0, total - amount), total };
}

export function validateLoan(amount, rate, years) {
  return amount !== "" && rate !== "" && years !== "" &&
    Number.isFinite(amount) && amount > 0 && amount <= 10000000000 &&
    Number.isFinite(rate) && rate >= 0 && rate <= 100 && Number.isInteger(rate * 2) &&
    Number.isInteger(years) && years >= 1 && years <= 50;
}
