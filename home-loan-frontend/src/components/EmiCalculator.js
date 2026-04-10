import { useState } from "react";
 
function EmiCalculator({ onClose }) {
  const [salary, setSalary] = useState("");
  const [amount, setAmount] = useState("");
  const [tenure, setTenure] = useState("");
  const [emi, setEmi] = useState(null);
  const [eligible, setEligible] = useState(null);
 
  const calculate = () => {
    const monthlySalary = Number(salary);
    const loanAmount = Number(amount);
    const years = Number(tenure);
 
    if (!monthlySalary || !loanAmount || !years) {
      alert("Please fill all fields");
      return;
    }
 
    const maxAllowedEmi = monthlySalary * 0.4;
    const rate = 7 / 12 / 100;
    const months = years * 12;
 
    const calculatedEmi =
      (loanAmount * rate * Math.pow(1 + rate, months)) /
      (Math.pow(1 + rate, months) - 1);
 
    setEmi(calculatedEmi.toFixed(2));
 
    const eligibleLoan =
      (maxAllowedEmi * (Math.pow(1 + rate, months) - 1)) /
      (rate * Math.pow(1 + rate, months));
 
    setEligible(Math.floor(eligibleLoan));
  };
 
  return (
    <div className="emi-overlay">
      <div className="emi-card shadow-lg">
        <h4 className="mb-3 text-primary"> EMI Calculator</h4>
 
        <div className="row mb-3">
          <div className="col">
            <label className="form-label">Monthly Salary</label>
            <input
              className="form-control"
              placeholder="₹ 50,000"
              onChange={(e) => setSalary(e.target.value)}
            />
          </div>
          <div className="col">
            <label className="form-label">Loan Amount</label>
            <input
              className="form-control"
              placeholder="₹ 5,00,000"
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        </div>
 
        <div className="mb-3">
          <label className="form-label">Tenure (Years)</label>
          <input
            className="form-control"
            placeholder="5"
            onChange={(e) => setTenure(e.target.value)}
          />
        </div>
 
        <button className="btn btn-primary w-100 mb-3" onClick={calculate}>
          Calculate EMI
        </button>
 
        {emi && (
          <div className="result-box">
            <div className="result">
              <span>Estimated EMI</span>
              <strong>₹ {emi}</strong>
            </div>
            <div className="result">
              <span>Eligible Loan</span>
              <strong>₹ {eligible}</strong>
            </div>
          </div>
        )}
 
        <button className="btn btn-link text-danger mt-3" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
 
export default EmiCalculator;
 