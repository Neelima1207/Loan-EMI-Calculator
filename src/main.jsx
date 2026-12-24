import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { calculateLoan, validateLoan } from "./loan.js";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2
});

function LoanCalculator() {
  const [values, setValues] = useState({ amount: "", rate: "", years: "" });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function updateField(event) {
    const { name, value } = event.target;
    setValues(previous => ({ ...previous, [name]: value }));
    setResult(null);
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const amount = Number(values.amount);
    const rate = Number(values.rate);
    const years = Number(values.years);
    if (!validateLoan(values.amount === "" ? "" : amount,
      values.rate === "" ? "" : rate, values.years === "" ? "" : years)) {
      setError("Enter a positive amount, a rate in 0.5% steps, and 1 to 50 whole years.");
      setResult(null);
      return;
    }
    setResult(calculateLoan(amount, rate, years));
    setError("");
  }

  return (
    <main className="page">
      <header>
        <div className="brand"><span aria-hidden="true">₹</span> Finance tools</div>
        <h1>Loan EMI Calculator</h1>
        <p>Calculate your monthly payment and total interest.</p>
      </header>
      <div className="grid">
        <section className="card">
          <h2>Loan details</h2>
          <p className="section-note">Enter your loan details to estimate your repayment.</p>
          <form onSubmit={handleSubmit}>
            <label htmlFor="amount">Loan amount (₹)</label>
            <input id="amount" name="amount" type="number" min="0" max="10000000000"
              step="any" placeholder="e.g. 500000" value={values.amount} onChange={updateField} required />
            <label htmlFor="rate">Annual interest rate (%)</label>
            <input id="rate" name="rate" type="number" min="0" max="100"
              step="0.5" placeholder="e.g. 10.5" value={values.rate} onChange={updateField} required />
            <label htmlFor="years">Tenure (years)</label>
            <input id="years" name="years" type="number" min="1" max="50"
              step="1" placeholder="e.g. 5" value={values.years} onChange={updateField} required />
            <button type="submit">Calculate EMI</button>
          </form>
        </section>
        <section className="card" aria-live="polite">
          <h2>Loan estimate</h2>
          <p className="section-note">Your monthly payment and total loan cost.</p>
          {error && <p id="error" role="alert">{error}</p>}
          <div id="results">
            <p>Monthly EMI</p>
            <strong id="emi">{result ? money.format(result.emi) : ""}</strong>
            <dl>
              <div><dt>Total interest</dt><dd id="interest">{result ? money.format(result.interest) : ""}</dd></div>
              <div><dt>Total payment</dt><dd id="payment">{result ? money.format(result.total) : ""}</dd></div>
            </dl>
          </div>
        </section>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<LoanCalculator />);
