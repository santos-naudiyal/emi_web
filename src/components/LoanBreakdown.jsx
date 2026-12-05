import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { PieChart as PieChartIcon } from 'lucide-react';
import { formatINR } from '../utils/emiCalculator';

const COLORS = {
  principal: '#1e3a8a',
  interest: '#10b981',
};

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0];
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-lg">
      <p className="text-xs font-medium text-slate-500">{item.name}</p>
      <p className="mt-0.5 text-sm font-bold text-slate-900 tabular-nums">
        {formatINR(Math.round(item.value))}
      </p>
      <p className="text-xs font-semibold text-slate-600 tabular-nums">
        {item.payload.percentage.toFixed(1)}% of total
      </p>
    </div>
  );
}

export function LoanBreakdown({ result, isValid }) {
  if (!isValid || !result) {
    return (
      <section
        aria-labelledby="loan-breakdown-heading"
        className="print-break-inside-avoid rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-7"
      >
        <div className="flex items-center gap-2.5">
          <PieChartIcon className="h-5 w-5 text-blue-900" aria-hidden="true" />
          <h2 id="loan-breakdown-heading" className="text-lg font-semibold text-slate-900">
            Loan Breakdown
          </h2>
        </div>
        <p className="mt-3 text-sm text-slate-500">
          Enter valid loan details above to visualize your Principal vs. Interest breakdown.
        </p>
      </section>
    );
  }

  const chartData = [
    {
      name: 'Principal Amount',
      value: result.principal,
      percentage: result.principalPercentage,
      color: COLORS.principal,
    },
    {
      name: 'Total Interest',
      value: result.totalInterest,
      percentage: result.interestPercentage,
      color: COLORS.interest,
    },
  ];

  return (
    <section
      aria-labelledby="loan-breakdown-heading"
      className="print-break-inside-avoid rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-7"
    >
      <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <PieChartIcon className="h-5 w-5 text-blue-900" aria-hidden="true" />
            <h2 id="loan-breakdown-heading" className="text-lg font-semibold text-slate-900">
              Principal vs. Interest Breakdown
            </h2>
          </div>
          <p className="mt-0.5 text-sm text-slate-500">
            Visualizing how your total repayment is split between principal and interest
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
        {/* Donut Chart */}
        <div className="relative h-64 min-w-0 sm:h-72 md:col-span-5">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={68}
                outerRadius={96}
                paddingAngle={result.totalInterest > 0 ? 3 : 0}
                dataKey="value"
                stroke="none"
              >
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Center Summary */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Total Payable
            </span>
            <span className="mt-0.5 text-base font-bold text-slate-900 tabular-nums sm:text-lg">
              {formatINR(Math.round(result.totalRepayment))}
            </span>
          </div>
        </div>

        {/* Breakdown Details */}
        <div className="space-y-4 md:col-span-7">
          {chartData.map((item) => (
            <div
              key={item.name}
              className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-3.5 w-3.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold text-slate-800">{item.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-base font-bold text-slate-900 tabular-nums">
                    {formatINR(Math.round(item.value))}
                  </span>
                  <span className="ml-2 rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200/80 tabular-nums">
                    {item.percentage.toFixed(1)}%
                  </span>
                </div>
              </div>

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.min(Math.max(item.percentage, 0), 100)}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </div>
          ))}

          <div className="rounded-xl border border-slate-200/70 bg-white px-4 py-3 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">Reducing-Balance Formula:</span>{' '}
            EMI = P × R × (1 + R)<sup>N</sup> / ((1 + R)<sup>N</sup> − 1), where P is principal, R
            is monthly interest rate, and N is total monthly installments.
          </div>
        </div>
      </div>
    </section>
  );
}
