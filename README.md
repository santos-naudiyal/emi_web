# LoanWise — Smart Loan EMI Calculator

A production-quality, responsive **Loan EMI Calculator** built with React, Vite, Tailwind CSS, Lucide Icons, and Recharts. Designed with a clean fintech aesthetic, LoanWise provides instant reducing-balance EMI calculations, Indian Rupee (`₹`) formatting, interactive sliders, inline validation, and a visual Principal vs. Interest breakdown.

## Live Demo

> **Live Demo:** [Add your deployed URL here (e.g., Vercel / Netlify)]

## Features

- **Real-Time EMI Calculation:** Updates Monthly EMI, Total Loan Amount, Total Interest Payable, and Total Repayment Amount instantly as you adjust any input.
- **Synchronized Inputs & Sliders:** Supports both direct numeric entry and smooth range sliders for Loan Amount (`₹1,000` – `₹10,00,00,000`), Annual Interest Rate (`0%` – `40%`), and Loan Tenure (`1` – `360` months).
- **Flexible Tenure Unit Toggle:** Switch seamlessly between **Years** and **Months** with automatic value conversion.
- **Zero-Interest Loan Support:** Accurately handles `0%` interest loans separately (`EMI = P / N`).
- **Indian Rupee Formatting:** Formats all currency values using the Indian numbering system (`₹5,00,000`, `₹10,00,00,000`).
- **Principal vs. Interest Visualization:** Interactive Recharts donut chart with percentage breakdowns and hover tooltips.
- **Inline Validation & Error Handling:** Prevents calculations with negative, out-of-range, or empty inputs and displays clear inline alerts.
- **Quick Actions:** One-click **Copy EMI Summary**, **Download PDF** (print-optimized report layout), and **Reset** to default values.
- **Accessible & Responsive:** Keyboard-navigable controls, ARIA labels, and responsive layouts across desktop, tablet, and mobile viewports.

## Technology Stack

- **Frontend:** React 19 (Vite)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Charts:** Recharts
- **Testing:** Vitest
- **Linting:** Oxlint

## Project Structure

```text
src/
  components/
    Header.jsx
    LoanInput.jsx
    EMIResults.jsx
    LoanBreakdown.jsx
  utils/
    emiCalculator.js
    emiCalculator.test.js
  App.jsx
  index.css
  main.jsx
```

## EMI Formula Explanation

LoanWise uses the standard reducing-balance EMI formula:

```text
EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)
```

Where:
- **P** = Principal loan amount
- **R** = Monthly interest rate (`Annual Interest Rate / 12 / 100`)
- **N** = Total number of monthly installments

For **0% interest loans** (`R = 0`), the formula simplifies to:

```text
EMI = P / N
```

## Getting Started

### Prerequisites

- Node.js `v18+` and `npm`

### Installation

```bash
git clone <your-repository-url>
cd emi_cal
npm install
```

### Development & Build Commands

Start the local development server:

```bash
npm run dev
```

Run unit tests:

```bash
npm test
```

Run linter:

```bash
npm run lint
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Screenshots

> Add screenshots of the desktop and mobile views here before publishing to GitHub.

| Desktop Dashboard | Mobile View |
| --- | --- |
| _Screenshot placeholder_ | _Screenshot placeholder_ |
