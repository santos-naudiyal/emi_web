import { describe, expect, it } from 'vitest';
import {
  calculateEMI,
  formatINR,
  validateLoanInputs,
} from './emiCalculator';

describe('emiCalculator', () => {
  it('calculates Scenario 1: ₹5,00,000 at 10% for 5 years (60 months)', () => {
    const result = calculateEMI(500000, 10, 60);
    expect(result).not.toBeNull();
    expect(Math.round(result.monthlyEMI)).toBe(10624);
    expect(Math.round(result.totalInterest)).toBe(137411);
    expect(Math.round(result.totalRepayment)).toBe(637411);
    expect(result.principalPercentage + result.interestPercentage).toBeCloseTo(100, 5);
  });

  it('calculates Scenario 2: ₹10,00,000 at 8.5% for 10 years (120 months)', () => {
    const result = calculateEMI(1000000, 8.5, 120);
    expect(result).not.toBeNull();
    expect(Math.round(result.monthlyEMI)).toBe(12399);
    expect(Math.round(result.totalInterest)).toBe(487828);
    expect(Math.round(result.totalRepayment)).toBe(1487828);
  });

  it('calculates Scenario 3: ₹2,00,000 at 12% for 3 years (36 months)', () => {
    const result = calculateEMI(200000, 12, 36);
    expect(result).not.toBeNull();
    expect(Math.round(result.monthlyEMI)).toBe(6643);
    expect(Math.round(result.totalInterest)).toBe(39143);
    expect(Math.round(result.totalRepayment)).toBe(239143);
  });

  it('calculates Scenario 4: Zero-interest loan', () => {
    const result = calculateEMI(120000, 0, 12);
    expect(result).not.toBeNull();
    expect(result.monthlyEMI).toBe(10000);
    expect(result.totalInterest).toBe(0);
    expect(result.totalRepayment).toBe(120000);
    expect(result.principalPercentage).toBe(100);
    expect(result.interestPercentage).toBe(0);
  });

  it('handles Scenario 5: Invalid and empty input values', () => {
    expect(calculateEMI(0, 10, 60)).toBeNull();
    expect(calculateEMI(-50000, 10, 60)).toBeNull();
    expect(calculateEMI(500000, -5, 60)).toBeNull();
    expect(calculateEMI(500000, 10, 0)).toBeNull();
    expect(calculateEMI(NaN, 10, 60)).toBeNull();

    const emptyInputs = validateLoanInputs({
      principal: '',
      annualRate: '',
      tenureValue: '',
      tenureUnit: 'years',
    });
    expect(emptyInputs.isValid).toBe(false);
    expect(emptyInputs.errors.principal).toBeDefined();
    expect(emptyInputs.errors.annualRate).toBeDefined();
    expect(emptyInputs.errors.tenure).toBeDefined();

    const negativeAndZeroTenure = validateLoanInputs({
      principal: '-1000',
      annualRate: '-1',
      tenureValue: '0',
      tenureUnit: 'months',
    });
    expect(negativeAndZeroTenure.isValid).toBe(false);
    expect(negativeAndZeroTenure.errors.principal).toMatch(/negative/i);
    expect(negativeAndZeroTenure.errors.annualRate).toMatch(/negative/i);
    expect(negativeAndZeroTenure.errors.tenure).toMatch(/greater than zero/i);

    const outOfBounds = validateLoanInputs({
      principal: '200000000',
      annualRate: '45',
      tenureValue: '40',
      tenureUnit: 'years',
    });
    expect(outOfBounds.isValid).toBe(false);
    expect(outOfBounds.errors.principal).toBeDefined();
    expect(outOfBounds.errors.annualRate).toBeDefined();
    expect(outOfBounds.errors.tenure).toBeDefined();
  });

  it('formats currency values in Indian Rupee (INR) format', () => {
    expect(formatINR(500000)).toBe('₹5,00,000');
    expect(formatINR(100000000)).toBe('₹10,00,00,000');
    expect(formatINR(10624)).toBe('₹10,624');
  });
});
