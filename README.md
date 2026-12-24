# Loan EMI Calculator

A React calculator for monthly loan repayments, total interest and total payment.

## Open the calculator

Double-click `index.html` to open the included built version. Keep `style.css`, `app.bundle.js` and `finance-background.svg` in the same folder.

## Edit and build

Install Node.js, then run:

```sh
npm install
npm run build
```

The editable React interface is in `src/main.jsx`. The calculation and validation functions are in `src/loan.js`. Rebuild after changing the source.

The calculator assumes a fixed annual rate and monthly repayments. It excludes fees and taxes.
