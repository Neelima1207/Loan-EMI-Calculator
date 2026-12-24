const form = document.getElementById("loan-form");
const error = document.getElementById("error");
function clearEstimate() {
  document.getElementById("emi").textContent = "";
  document.getElementById("interest").textContent = "";
  document.getElementById("payment").textContent = "";
}

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2
});

function calculateEMI(event) {
  if (event) event.preventDefault();

  const amount = Number(document.getElementById("amount").value);
  const rate = Number(document.getElementById("rate").value);
  const years = Number(document.getElementById("years").value);

  if (!form.checkValidity() || amount <= 0 || amount > 10000000000 ||
      rate < 0 || rate > 100 || !Number.isInteger(years) || years < 1 || years > 50) {
    error.textContent = "Enter a positive amount up to 10 billion, a rate from 0 to 100, and whole years from 1 to 50.";
    clearEstimate();
    return;
  }

  const months = years * 12;
  const monthlyRate = rate / 1200;
  const emi = monthlyRate === 0
    ? amount / months
    : amount * monthlyRate / -Math.expm1(-months * Math.log1p(monthlyRate));
  const total = emi * months;

  error.textContent = "";
  
  document.getElementById("emi").textContent = money.format(emi);
  document.getElementById("interest").textContent = money.format(Math.max(0, total - amount));
  document.getElementById("payment").textContent = money.format(total);
}

form.addEventListener("submit", calculateEMI);
form.addEventListener("input", () => { clearEstimate(); error.textContent = ""; });

