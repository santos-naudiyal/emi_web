export const LOAN_DEFAULTS = {
  principal: 500000,
  annualRate: 10,
  tenureMonths: 60,
  tenureUnit: 'years', // 'years' | 'months'
};

export const LOAN_LIMITS = {
  principal: {
    min: 1000,
    max: 100000000, // ₹10,00,00,000
    step: 1000,
  },
  annualRate: {
    min: 0,
    max: 40,
    step: 0.1,
  },
  tenureMonths: {
    min: 1,
    max: 360,
    step: 1,
  },
  tenureYears: {
    min: 1,
    max: 30,
    step: 1,
  },
};

/**
 * Validates raw loan input strings/numbers and returns field-level error messages.
 *
 * @param {object} params
 * @param {string|number} params.principal
 * @param {string|number} params.annualRate
 * @param {string|number} params.tenureValue
 * @param {'years'|'months'} params.tenureUnit
 * @returns {{ isValid: boolean, errors: { principal?: string, annualRate?: string, tenure?: string }, parsed: { principal: number, annualRate: number, tenureMonths: number } }}
 */
export function validateLoanInputs({ principal, annualRate, tenureValue, tenureUnit }) {
  const errors = {};

  const parsedPrincipal =
    principal === '' || principal === null || principal === undefined ? NaN : Number(principal);
  const parsedRate =
    annualRate === '' || annualRate === null || annualRate === undefined ? NaN : Number(annualRate);
  const parsedTenure =
    tenureValue === '' || tenureValue === null || tenureValue === undefined
      ? NaN
      : Number(tenureValue);

  if (Number.isNaN(parsedPrincipal)) {
    errors.principal = 'Please enter a valid loan amount.';
  } else if (parsedPrincipal < 0) {
    errors.principal = 'Loan amount cannot be negative.';
  } else if (parsedPrincipal < LOAN_LIMITS.principal.min) {
    errors.principal = `Minimum loan amount is ${formatINR(LOAN_LIMITS.principal.min)}.`;
  } else if (parsedPrincipal > LOAN_LIMITS.principal.max) {
    errors.principal = `Maximum loan amount is ${formatINR(LOAN_LIMITS.principal.max)}.`;
  }

  if (Number.isNaN(parsedRate)) {
    errors.annualRate = 'Please enter a valid interest rate.';
  } else if (parsedRate < LOAN_LIMITS.annualRate.min) {
    errors.annualRate = 'Interest rate cannot be negative.';
  } else if (parsedRate > LOAN_LIMITS.annualRate.max) {
    errors.annualRate = `Maximum interest rate is ${LOAN_LIMITS.annualRate.max}%.`;
  }

  let tenureMonths = NaN;
  if (Number.isNaN(parsedTenure)) {
    errors.tenure = 'Please enter a valid loan tenure.';
  } else if (parsedTenure <= 0) {
    errors.tenure = 'Loan tenure must be greater than zero.';
  } else {
    tenureMonths = tenureUnit === 'years' ? Math.round(parsedTenure * 12) : Math.round(parsedTenure);
    if (tenureMonths < LOAN_LIMITS.tenureMonths.min) {
      errors.tenure = 'Minimum tenure is 1 month.';
    } else if (tenureMonths > LOAN_LIMITS.tenureMonths.max) {
      errors.tenure =
        tenureUnit === 'years'
          ? `Maximum tenure is ${LOAN_LIMITS.tenureYears.max} years (360 months).`
          : `Maximum tenure is ${LOAN_LIMITS.tenureMonths.max} months.`;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    parsed: {
      principal: parsedPrincipal,
      annualRate: parsedRate,
      tenureMonths,
    },
  };
}

/**
 * Calculates Monthly EMI, Total Interest Payable, and Total Repayment Amount
 * using the standard reducing-balance EMI formula.
 * Handles zero-interest loans separately.
 *
 * @param {number} principal - Principal loan amount (P)
 * @param {number} annualRate - Annual interest rate in % (e.g. 10 for 10%)
 * @param {number} tenureMonths - Total number of monthly installments (N)
 * @returns {{
 *   monthlyEMI: number,
 *   principal: number,
 *   totalInterest: number,
 *   totalRepayment: number,
 *   principalPercentage: number,
 *   interestPercentage: number
 * } | null}
 */
export function calculateEMI(principal, annualRate, tenureMonths) {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(tenureMonths) ||
    principal <= 0 ||
    annualRate < 0 ||
    tenureMonths <= 0
  ) {
    return null;
  }

  let monthlyEMI;
  let totalRepayment;
  let totalInterest;

  if (annualRate === 0) {
    monthlyEMI = principal / tenureMonths;
    totalRepayment = principal;
    totalInterest = 0;
  } else {
    const monthlyRate = annualRate / 12 / 100;
    const compoundFactor = Math.pow(1 + monthlyRate, tenureMonths);
    monthlyEMI = (principal * monthlyRate * compoundFactor) / (compoundFactor - 1);
    totalRepayment = monthlyEMI * tenureMonths;
    totalInterest = totalRepayment - principal;
  }

  const principalPercentage = totalRepayment > 0 ? (principal / totalRepayment) * 100 : 0;
  const interestPercentage = totalRepayment > 0 ? (totalInterest / totalRepayment) * 100 : 0;

  return {
    monthlyEMI,
    principal,
    totalInterest,
    totalRepayment,
    principalPercentage,
    interestPercentage,
  };
}

/**
 * Formats a numeric value in Indian Rupee (INR) format (e.g. ₹5,00,000).
 *
 * @param {number} amount
 * @param {number} [maximumFractionDigits=0]
 * @returns {string}
 */
export function formatINR(amount, maximumFractionDigits = 0) {
  if (!Number.isFinite(amount)) {
    return '₹0';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits,
  }).format(amount);
}

/**
 * Formats a number using Indian numbering system without currency symbol (e.g. 5,00,000).
 *
 * @param {number} value
 * @returns {string}
 */
export function formatIndianNumber(value) {
  if (!Number.isFinite(value)) {
    return '0';
  }
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
  }).format(value);
}
