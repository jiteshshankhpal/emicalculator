export default class EmiCalculator extends HTMLElement {
  constructor() {
    super();

    const root = this.attachShadow({ mode: "open" });

    root.innerHTML = `
      <link rel="stylesheet" href="${process.env.PUBLIC_URL}/emi-calculator.css" />

      <main class="calculator">
        <form class="loan-inputs">
          <h1>Loan details</h1>

          <label>Loan amount (₹)</label>
          <input id="amount" type="number" required />

          <label>Annual interest rate (%)</label>
          <input id="interest" type="number" step="any" required />

          <label>Loan tenure (months)</label>
          <input id="tenure" type="number" min="1" required />

          <button type="submit">Calculate</button>
        </form>

        <section class="repayment">
          <h2>Monthly payment (EMI)</h2>
          <strong>₹<span id="emi">0</span></strong>

          <p>Total interest: ₹<span id="totalInterest">0</span></p>
          <p>Total payment: ₹<span id="totalPayment">0</span></p>
        </section>
      </main>
    `;

    root.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      this.calculateEMI();
    });
  }

  calculateEMI() {
    const root = this.shadowRoot;

    const amount = Number(root.getElementById("amount").value);
    const interest = Number(root.getElementById("interest").value);
    const months = Number(root.getElementById("tenure").value);

    const rate = interest / 12 / 100;

    let emi;

    if (rate === 0) {
      emi = amount / months;
    } else {
      emi = (amount * rate * (1 + rate) ** months) /
            ((1 + rate) ** months - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - amount;

    root.getElementById("emi").textContent = emi.toFixed(2);
    root.getElementById("totalInterest").textContent = totalInterest.toFixed(2);
    root.getElementById("totalPayment").textContent = totalPayment.toFixed(2);
  }
}
window.customElements.define("emi-calculator", EmiCalculator);
