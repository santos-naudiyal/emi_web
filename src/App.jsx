import { useMemo, useState } from 'react';
import { Header } from './components/Header';
import { LoanInput } from './components/LoanInput';
import { EMIResults } from './components/EMIResults';
import { LoanBreakdown } from './components/LoanBreakdown';
import {
  LOAN_DEFAULTS,
  calculateEMI,
  validateLoanInputs,
} from './utils/emiCalculator';

export default function App() {
  const [principal, setPrincipal] = useState(String(LOAN_DEFAULTS.principal));
  const [annualRate, setAnnualRate] = useState(String(LOAN_DEFAULTS.annualRate));
  const [tenureUnit, setTenureUnit] = useState(LOAN_DEFAULTS.tenureUnit);
  const [tenureValue, setTenureValue] = useState(
    String(LOAN_DEFAULTS.tenureMonths / 12)
  );

  const handleTenureUnitChange = (nextUnit) => {
    if (nextUnit === tenureUnit) return;

    const numericTenure = Number(tenureValue);
    if (Number.isFinite(numericTenure) && numericTenure > 0) {
      if (nextUnit === 'months') {
        setTenureValue(String(Math.round(numericTenure * 12)));
      } else {
        const years = numericTenure / 12;
        setTenureValue(String(Number(years.toFixed(1))));
      }
    }
    setTenureUnit(nextUnit);
  };

  const handleReset = () => {
    setPrincipal(String(LOAN_DEFAULTS.principal));
    setAnnualRate(String(LOAN_DEFAULTS.annualRate));
    setTenureUnit(LOAN_DEFAULTS.tenureUnit);
    setTenureValue(String(LOAN_DEFAULTS.tenureMonths / 12));
  };

  const validation = useMemo(
    () =>
      validateLoanInputs({
        principal,
        annualRate,
        tenureValue,
        tenureUnit,
      }),
    [principal, annualRate, tenureValue, tenureUnit]
  );

  const emiResult = useMemo(() => {
    if (!validation.isValid) return null;
    const {
      principal: parsedPrincipal,
      annualRate: parsedRate,
      tenureMonths,
    } = validation.parsed;
    return calculateEMI(parsedPrincipal, parsedRate, tenureMonths);
  }, [validation]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header onReset={handleReset} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <LoanInput
              principal={principal}
              annualRate={annualRate}
              tenureValue={tenureValue}
              tenureUnit={tenureUnit}
              errors={validation.errors}
              onPrincipalChange={setPrincipal}
              onRateChange={setAnnualRate}
              onTenureChange={setTenureValue}
              onTenureUnitChange={handleTenureUnitChange}
            />
          </div>

          <div className="lg:col-span-6">
            <EMIResults
              result={emiResult}
              isValid={validation.isValid}
              annualRate={validation.parsed.annualRate}
              tenureMonths={validation.parsed.tenureMonths}
            />
          </div>
        </div>

        <LoanBreakdown result={emiResult} isValid={validation.isValid} />
      </main>

      <footer className="no-print border-t border-slate-200/80 bg-white/60 py-5 text-center text-xs text-slate-500">
        LoanWise Smart EMI Calculator • Calculations are indicative and rounded to the nearest Rupee.
      </footer>
    </div>
  );
}
