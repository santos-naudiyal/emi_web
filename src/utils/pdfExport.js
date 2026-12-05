import { jsPDF } from 'jspdf';
import { formatIndianNumber } from './emiCalculator';

function formatPdfINR(amount) {
  return `INR ${formatIndianNumber(Math.round(amount))}`;
}

/**
 * Generates and downloads a formatted PDF loan EMI summary report.
 *
 * @param {object} params
 * @param {object} params.result - Output from calculateEMI
 * @param {number} params.annualRate - Annual interest rate (%)
 * @param {number} params.tenureMonths - Total tenure in months
 */
export function exportLoanSummaryPDF({ result, annualRate, tenureMonths }) {
  if (!result) return;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;

  // Header Banner
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, pageWidth, 38, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('LoanWise', margin, 18);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(191, 219, 254); // blue-200
  doc.text('Smart Loan EMI Summary Report', margin, 26);

  const generatedOn = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  doc.setFontSize(9);
  doc.text(`Generated: ${generatedOn}`, pageWidth - margin, 18, { align: 'right' });

  // Monthly EMI Hero Card
  let y = 50;
  doc.setFillColor(239, 246, 255); // blue-50
  doc.setDrawColor(191, 219, 254); // blue-200
  doc.roundedRect(margin, y, contentWidth, 30, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(30, 58, 138); // blue-900
  doc.text('MONTHLY EMI', margin + 7, y + 10);

  doc.setFontSize(22);
  doc.setTextColor(15, 23, 42);
  doc.text(formatPdfINR(result.monthlyEMI), margin + 7, y + 22);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `${tenureMonths} monthly ${tenureMonths === 1 ? 'installment' : 'installments'} @ ${annualRate}% p.a.`,
    pageWidth - margin - 7,
    y + 22,
    { align: 'right' }
  );

  // Section 1: Loan Parameters
  y += 42;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('Loan Parameters', margin, y);

  y += 4;
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, y, pageWidth - margin, y);

  const yearsLabel = (tenureMonths / 12).toFixed(1).replace(/\.0$/, '');
  const paramRows = [
    ['Loan Amount (Principal)', formatPdfINR(result.principal)],
    ['Annual Interest Rate', `${annualRate}% p.a.`],
    ['Loan Tenure', `${tenureMonths} months (${yearsLabel} ${Number(yearsLabel) === 1 ? 'year' : 'years'})`],
  ];

  y += 8;
  paramRows.forEach(([label, value], index) => {
    if (index % 2 === 0) {
      doc.setFillColor(248, 250, 252);
      doc.rect(margin, y - 5, contentWidth, 10, 'F');
    }
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(71, 85, 105);
    doc.text(label, margin + 4, y + 1.5);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(value, pageWidth - margin - 4, y + 1.5, { align: 'right' });
    y += 10;
  });

  // Section 2: Repayment Breakdown
  y += 10;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('Repayment Breakdown', margin, y);

  y += 4;
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, y, pageWidth - margin, y);

  const breakdownRows = [
    [
      'Total Loan Amount',
      `${formatPdfINR(result.principal)} (${result.principalPercentage.toFixed(1)}%)`,
    ],
    [
      'Total Interest Payable',
      `${formatPdfINR(result.totalInterest)} (${result.interestPercentage.toFixed(1)}%)`,
    ],
    ['Total Repayment Amount', formatPdfINR(result.totalRepayment)],
  ];

  y += 8;
  breakdownRows.forEach(([label, value], index) => {
    const isTotal = index === breakdownRows.length - 1;
    if (isTotal) {
      doc.setFillColor(236, 253, 245); // emerald-50
      doc.rect(margin, y - 5, contentWidth, 11, 'F');
    } else if (index % 2 === 0) {
      doc.setFillColor(248, 250, 252);
      doc.rect(margin, y - 5, contentWidth, 10, 'F');
    }

    doc.setFont('helvetica', isTotal ? 'bold' : 'normal');
    doc.setFontSize(10);
    doc.setTextColor(isTotal ? 6 : 71, isTotal ? 95 : 85, isTotal ? 70 : 105);
    doc.text(label, margin + 4, y + 1.5);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(isTotal ? 6 : 15, isTotal ? 95 : 23, isTotal ? 70 : 42);
    doc.text(value, pageWidth - margin - 4, y + 1.5, { align: 'right' });
    y += 11;
  });

  // Visual Split Bar
  y += 8;
  const barHeight = 5;
  const principalWidth = (contentWidth * result.principalPercentage) / 100;
  doc.setFillColor(30, 58, 138); // navy
  doc.rect(margin, y, principalWidth, barHeight, 'F');

  if (result.interestPercentage > 0) {
    doc.setFillColor(16, 185, 129); // emerald
    doc.rect(margin + principalWidth, y, contentWidth - principalWidth, barHeight, 'F');
  }

  y += 11;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `Principal: ${result.principalPercentage.toFixed(1)}%   |   Interest: ${result.interestPercentage.toFixed(1)}%`,
    margin,
    y
  );

  // Formula Note Footer
  y += 18;
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, y, pageWidth - margin, y);
  y += 7;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  doc.text('Reducing-Balance EMI Formula:', margin, y);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text(
    'EMI = P x R x (1 + R)^N / ((1 + R)^N - 1), where P = Principal, R = Monthly Rate, N = Months.',
    margin,
    y + 5
  );
  doc.text(
    'Note: Figures are rounded to the nearest Rupee for display purposes.',
    margin,
    y + 10
  );

  doc.save('LoanWise-EMI-Report.pdf');
}
