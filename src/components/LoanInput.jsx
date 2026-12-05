import { AlertCircle, IndianRupee, Percent, CalendarClock } from 'lucide-react';
import { LOAN_LIMITS, formatINR } from '../utils/emiCalculator';

const PRINCIPAL_PRESETS = [
  { label: '₹5L', value: 500000 },
  { label: '₹10L', value: 1000000 },
  { label: '₹25L', value: 2500000 },
  { label: '₹50L', value: 5000000 },
  { label: '₹1Cr', value: 10000000 },
];

function getProgressPercent(value, min, max) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return 0;
  const clamped = Math.min(Math.max(numeric, min), max);
  return ((clamped - min) / (max - min)) * 100;
}

export function LoanInput({
  principal,
  annualRate,
  tenureValue,
  tenureUnit,
  errors,
  onPrincipalChange,
  onRateChange,
  onTenureChange,
  onTenureUnitChange,
}) {
  const tenureConfig =
    tenureUnit === 'years' ? LOAN_LIMITS.tenureYears : LOAN_LIMITS.tenureMonths;

  const principalProgress = getProgressPercent(
    principal,
    LOAN_LIMITS.principal.min,
    LOAN_LIMITS.principal.max
  );
  const rateProgress = getProgressPercent(
    annualRate,
    LOAN_LIMITS.annualRate.min,
    LOAN_LIMITS.annualRate.max
  );
  const tenureProgress = getProgressPercent(
    tenureValue,
    tenureConfig.min,
    tenureConfig.max
  );

  const numericPrincipal = Number(principal);
  const numericTenure = Number(tenureValue);
  const equivalentTenureLabel =
    Number.isFinite(numericTenure) && numericTenure > 0
      ? tenureUnit === 'years'
        ? `${Math.round(numericTenure * 12)} monthly installments`
        : `${(numericTenure / 12).toFixed(1).replace(/\.0$/, '')} years`
      : '';

  return (
    <section
      aria-labelledby="loan-inputs-heading"
      className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-7"
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 id="loan-inputs-heading" className="text-lg font-semibold text-slate-900">
            Loan Details
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Adjust sliders or enter exact values to calculate your EMI
          </p>
        </div>
      </div>

      <div className="space-y-7">
        {/* Loan Amount */}
        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <label
              htmlFor="loan-amount-input"
              className="flex items-center gap-2 text-sm font-medium text-slate-700"
            >
              <IndianRupee className="h-4 w-4 text-blue-900" aria-hidden="true" />
              Loan Amount
            </label>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {Number.isFinite(numericPrincipal) && numericPrincipal > 0
                ? formatINR(numericPrincipal)
                : '—'}
            </span>
          </div>

          <div className="relative">
            <span
              className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-sm font-semibold text-slate-500"
              aria-hidden="true"
            >
              ₹
            </span>
            <input
              id="loan-amount-input"
              type="number"
              inputMode="numeric"
              min={LOAN_LIMITS.principal.min}
              max={LOAN_LIMITS.principal.max}
              step={LOAN_LIMITS.principal.step}
              value={principal}
              onChange={(e) => onPrincipalChange(e.target.value)}
              aria-invalid={Boolean(errors.principal)}
              aria-describedby={errors.principal ? 'loan-amount-error' : undefined}
              className={`w-full rounded-xl border bg-slate-50/70 py-2.5 pr-4 pl-8 text-base font-semibold text-slate-900 tabular-nums transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                errors.principal
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-slate-200 focus:border-blue-900 focus:ring-blue-900/15'
              }`}
              placeholder="e.g. 500000"
            />
          </div>

          {errors.principal && (
            <p
              id="loan-amount-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.principal}
            </p>
          )}

          <div className="mt-3.5">
            <input
              type="range"
              aria-label="Loan Amount Slider"
              min={LOAN_LIMITS.principal.min}
              max={LOAN_LIMITS.principal.max}
              step={LOAN_LIMITS.principal.step}
              value={
                Number.isFinite(numericPrincipal)
                  ? Math.min(
                      Math.max(numericPrincipal, LOAN_LIMITS.principal.min),
                      LOAN_LIMITS.principal.max
                    )
                  : LOAN_LIMITS.principal.min
              }
              onChange={(e) => onPrincipalChange(e.target.value)}
              style={{ '--slider-progress': `${principalProgress}%` }}
              className="fintech-slider"
            />
            <div className="mt-1.5 flex justify-between text-xs text-slate-400 tabular-nums">
              <span>₹1,000</span>
              <span>₹10,00,00,000</span>
            </div>
          </div>

          <div className="no-print mt-3 flex flex-wrap gap-1.5">
            {PRINCIPAL_PRESETS.map((preset) => {
              const isActive = Number(principal) === preset.value;
              return (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => onPrincipalChange(String(preset.value))}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Annual Interest Rate */}
        <div className="border-t border-slate-100 pt-6">
          <div className="mb-2 flex items-center justify-between gap-3">
            <label
              htmlFor="interest-rate-input"
              className="flex items-center gap-2 text-sm font-medium text-slate-700"
            >
              <Percent className="h-4 w-4 text-blue-900" aria-hidden="true" />
              Annual Interest Rate
            </label>
            <span className="text-xs font-medium text-slate-500">p.a.</span>
          </div>

          <div className="relative">
            <input
              id="interest-rate-input"
              type="number"
              inputMode="decimal"
              min={LOAN_LIMITS.annualRate.min}
              max={LOAN_LIMITS.annualRate.max}
              step={LOAN_LIMITS.annualRate.step}
              value={annualRate}
              onChange={(e) => onRateChange(e.target.value)}
              aria-invalid={Boolean(errors.annualRate)}
              aria-describedby={errors.annualRate ? 'interest-rate-error' : undefined}
              className={`w-full rounded-xl border bg-slate-50/70 py-2.5 pr-10 pl-4 text-base font-semibold text-slate-900 tabular-nums transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                errors.annualRate
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-slate-200 focus:border-blue-900 focus:ring-blue-900/15'
              }`}
              placeholder="e.g. 10"
            />
            <span
              className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-sm font-semibold text-slate-500"
              aria-hidden="true"
            >
              %
            </span>
          </div>

          {errors.annualRate && (
            <p
              id="interest-rate-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.annualRate}
            </p>
          )}

          <div className="mt-3.5">
            <input
              type="range"
              aria-label="Annual Interest Rate Slider"
              min={LOAN_LIMITS.annualRate.min}
              max={LOAN_LIMITS.annualRate.max}
              step={LOAN_LIMITS.annualRate.step}
              value={
                annualRate !== '' && Number.isFinite(Number(annualRate))
                  ? Math.min(
                      Math.max(Number(annualRate), LOAN_LIMITS.annualRate.min),
                      LOAN_LIMITS.annualRate.max
                    )
                  : LOAN_LIMITS.annualRate.min
              }
              onChange={(e) => onRateChange(e.target.value)}
              style={{ '--slider-progress': `${rateProgress}%` }}
              className="fintech-slider"
            />
            <div className="mt-1.5 flex justify-between text-xs text-slate-400 tabular-nums">
              <span>0%</span>
              <span>40%</span>
            </div>
          </div>
        </div>

        {/* Loan Tenure */}
        <div className="border-t border-slate-100 pt-6">
          <div className="mb-2 flex items-center justify-between gap-3">
            <label
              htmlFor="loan-tenure-input"
              className="flex items-center gap-2 text-sm font-medium text-slate-700"
            >
              <CalendarClock className="h-4 w-4 text-blue-900" aria-hidden="true" />
              Loan Tenure
            </label>

            <div
              role="group"
              aria-label="Tenure unit"
              className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
            >
              <button
                type="button"
                onClick={() => onTenureUnitChange('years')}
                aria-pressed={tenureUnit === 'years'}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-all ${
                  tenureUnit === 'years'
                    ? 'bg-white text-blue-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Years
              </button>
              <button
                type="button"
                onClick={() => onTenureUnitChange('months')}
                aria-pressed={tenureUnit === 'months'}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-all ${
                  tenureUnit === 'months'
                    ? 'bg-white text-blue-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Months
              </button>
            </div>
          </div>

          <div className="relative">
            <input
              id="loan-tenure-input"
              type="number"
              inputMode="decimal"
              min={tenureConfig.min}
              max={tenureConfig.max}
              step={tenureUnit === 'years' ? '0.5' : '1'}
              value={tenureValue}
              onChange={(e) => onTenureChange(e.target.value)}
              aria-invalid={Boolean(errors.tenure)}
              aria-describedby={errors.tenure ? 'loan-tenure-error' : undefined}
              className={`w-full rounded-xl border bg-slate-50/70 py-2.5 pr-20 pl-4 text-base font-semibold text-slate-900 tabular-nums transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                errors.tenure
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-slate-200 focus:border-blue-900 focus:ring-blue-900/15'
              }`}
              placeholder={tenureUnit === 'years' ? 'e.g. 5' : 'e.g. 60'}
            />
            <span
              className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-xs font-semibold uppercase tracking-wide text-slate-500"
              aria-hidden="true"
            >
              {tenureUnit}
            </span>
          </div>

          {errors.tenure ? (
            <p
              id="loan-tenure-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.tenure}
            </p>
          ) : (
            equivalentTenureLabel && (
              <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
                Equivalent to {equivalentTenureLabel}
              </p>
            )
          )}

          <div className="mt-3.5">
            <input
              type="range"
              aria-label="Loan Tenure Slider"
              min={tenureConfig.min}
              max={tenureConfig.max}
              step={tenureConfig.step}
              value={
                Number.isFinite(numericTenure)
                  ? Math.min(Math.max(numericTenure, tenureConfig.min), tenureConfig.max)
                  : tenureConfig.min
              }
              onChange={(e) => onTenureChange(e.target.value)}
              style={{ '--slider-progress': `${tenureProgress}%` }}
              className="fintech-slider"
            />
            <div className="mt-1.5 flex justify-between text-xs text-slate-400 tabular-nums">
              <span>
                {tenureConfig.min} {tenureUnit === 'years' ? 'Yr' : 'Mo'}
              </span>
              <span>
                {tenureConfig.max} {tenureUnit === 'years' ? 'Yrs' : 'Mos'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
