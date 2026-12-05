import { Landmark, RotateCcw, ShieldCheck } from 'lucide-react';

export function Header({ onReset }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-slate-900 to-blue-900 text-white shadow-sm">
            <Landmark className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                LoanWise
              </h1>
              <span className="hidden rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/20 sm:inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                INR
              </span>
            </div>
            <p className="text-xs font-medium text-slate-500 sm:text-sm">
              Smart Loan EMI Calculator
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="no-print inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs transition-all hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 active:scale-[0.98]"
        >
          <RotateCcw className="h-4 w-4 text-slate-500" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>
    </header>
  );
}
