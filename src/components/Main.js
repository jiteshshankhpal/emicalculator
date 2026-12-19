import { Component } from "react";

class Main extends Component {
  state = {
    amount: "",
    interest: "",
    tenure: "",
    emi: "—",
    totalInterest: "—",
    totalPayment: "—",
  };

  handleChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value,
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    const amount = Number(this.state.amount);
    const interest = Number(this.state.interest) / 12 / 100;
    const months = Number(this.state.tenure);

    let emi;

    if (interest === 0) {
      emi = amount / months;
    } else {
      emi = (amount * interest) / (1 - (1 + interest) ** -months);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - amount;

    this.setState({
      emi: emi.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
      totalPayment: totalPayment.toFixed(2),
    });
  };

  render() {
    return (
      <main className="calculator">
        <form className="loan-inputs" onSubmit={this.handleSubmit}>
          <h1>Loan details</h1>

          <label>Loan amount (₹)</label>
          <input
            name="amount"
            value={this.state.amount}
            onChange={this.handleChange}
            placeholder="e.g. 50,000"
            required
          />

          <label>Annual interest rate (%)</label>
          <input
            name="interest"
            type="number"
            step="any"
            min="0"
            value={this.state.interest}
            onChange={this.handleChange}
            required
          />

          <label>Loan tenure (months)</label>
          <input
            name="tenure"
            type="number"
            min="1"
            value={this.state.tenure}
            onChange={this.handleChange}
            required
          />

          <button type="submit">Calculate</button>
        </form>

        <section className="repayment">
          <h2>Monthly payment (EMI)</h2>
          <strong>₹{this.state.emi}</strong>

          <p>Total interest: ₹{this.state.totalInterest}</p>
          <p>Total payment: ₹{this.state.totalPayment}</p>
        </section>
      </main>
    );
  }
}

export default Main;
