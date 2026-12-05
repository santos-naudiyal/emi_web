import { useState } from 'react';
import { Check, Copy, Download, TrendingUp, AlertTriangle } from 'lucide-react';
import { formatINR } from '../utils/emiCalculator';
import { exportLoanSummaryPDF } from '../utils/pdfExport';

export function EMIResults({ result, isValid, annualRate, tenureMonths }) {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleCopySummary = async () => {
    if (!isValid || !result) return;

    const summary = [
      'LoanWise — Loan EMI Summary',
      `Monthly EMI: ${formatINR(Math.round(result.monthlyEMI))}`,
      `Loan Amount: ${formatINR(Math.round(result.principal))}`,
      `Interest Rate: ${annualRate}% p.a.`,
      `Loan Tenure: ${tenureMonths} months`,
      `Total Interest Payable: ${formatINR(Math.round(result.totalInterest))}`,
      `Total Repayment Amount: ${formatINR(Math.round(result.totalRepayment))}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement('textarea');
      textarea.value = summary;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadPDF = () => {
    if (!isValid || !result) return;
    exportLoanSummaryPDF({ result, annualRate, tenureMonths });
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <section
      aria-labelledby="emi-results-heading"
      className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-7"
    >
      <div>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 id="emi-results-heading" className="text-lg font-semibold text-slate-900">
              EMI Summary
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Instant reducing-balance repayment estimate
            </p>
          </div>
          {isValid && Number(annualRate) === 0 && (
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/20">
              0% Interest
            </span>
          )}
        </div>

        {/* Hero Monthly EMI Card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-blue-900 p-6 text-white shadow-md">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Monthly EMI
              </p>
              <p
                data-testid="monthly-emi-value"
                className="mt-2 text-3xl font-extrabold tracking-tight text-white tabular-nums sm:text-4xl"
              >
                {isValid && result ? formatINR(Math.round(result.monthlyEMI)) : '—'}
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
              <TrendingUp className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>

          <p className="mt-3 text-xs text-blue-200/90 tabular-nums">
            {isValid && result
              ? `Payable over ${tenureMonths} monthly ${tenureMonths === 1 ? 'installment' : 'installments'} at ${annualRate}% p.a.`
              : 'Enter valid loan parameters to calculate your monthly EMI.'}
          </p>
        </div>

        {!isValid ? (
          <div
            role="status"
            className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-900"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            <p>
              Please resolve the highlighted input errors to view your complete repayment
              breakdown.
            </p>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <div className="min-w-0 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:bg-slate-50">
              <p className="text-xs font-medium text-slate-500">Total Loan Amount</p>
              <p
                data-testid="principal-value"
                className="mt-1.5 truncate text-base font-bold text-slate-900 tabular-nums sm:text-lg"
              >
                {formatINR(Math.round(result.principal))}
              </p>
            </div>

            <div className="min-w-0 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:bg-slate-50">
              <p className="text-xs font-medium text-slate-500">Total Interest Payable</p>
              <p
                data-testid="interest-value"
                className="mt-1.5 truncate text-base font-bold text-emerald-700 tabular-nums sm:text-lg"
              >
                {formatINR(Math.round(result.totalInterest))}
              </p>
            </div>

            <div className="min-w-0 rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-4 transition-colors hover:bg-emerald-50/70">
              <p className="text-xs font-medium text-emerald-800">Total Repayment</p>
              <p
                data-testid="total-repayment-value"
                className="mt-1.5 truncate text-base font-bold text-emerald-900 tabular-nums sm:text-lg"
              >
                {formatINR(Math.round(result.totalRepayment))}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="no-print mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">
        <button
          type="button"
          onClick={handleCopySummary}
          disabled={!isValid}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              <span>Summary Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Copy EMI Summary</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleDownloadPDF}
          disabled={!isValid}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition-all hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 disabled:cursor-not-allowed disabled:border-slate-100 disabled:bg-slate-50 disabled:text-slate-400"
        >
          {downloaded ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>PDF Downloaded</span>
            </>
          ) : (
            <>
              <Download className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span>Download PDF</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
