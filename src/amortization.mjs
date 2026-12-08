// Educational amortization model; all monetary fields are integer cents.
export function amortize(principalCents, annualBasisPoints, months) {
  if (!Number.isSafeInteger(principalCents) || principalCents < 1 || principalCents > 1000000000000) throw new RangeError("principalCents must be an integer from 1 to 1e12");
  if (!Number.isInteger(annualBasisPoints) || annualBasisPoints < 0 || annualBasisPoints > 3000) throw new RangeError("annualBasisPoints must be an integer from 0 to 3000");
  if (!Number.isInteger(months) || months < 1 || months > 600) throw new RangeError("months must be an integer from 1 to 600");
  const rate = annualBasisPoints / 120000;
  const payment = rate === 0 ? Math.ceil(principalCents / months) : Math.ceil(principalCents * rate / (-Math.expm1(-months * Math.log1p(rate))));
  const rows = [];
  let balance = principalCents;
  for (let month = 1; month <= months && balance > 0; month++) {
    const interest = Math.round(balance * rate);
    const paid = month === months ? balance + interest : Math.min(payment, balance + interest);
    const principal = paid - interest;
    if (principal < 0) throw new Error("Payment does not cover interest");
    balance -= principal;
    rows.push({ month, paymentCents: paid, principalCents: principal, interestCents: interest, balanceCents: balance });
  }
  return { rows, totalInterestCents: rows.reduce((sum, row) => sum + row.interestCents, 0), totalPaidCents: rows.reduce((sum, row) => sum + row.paymentCents, 0) };
}
