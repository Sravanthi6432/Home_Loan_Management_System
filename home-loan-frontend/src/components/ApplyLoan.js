import { useState } from "react";
import api from "../services/api";
 
const showAlert = (value, fallback) => {
  if (!value) {
    alert(fallback);
    return;
  }
  if (typeof value === "string") {
    alert(value);
    return;
  }
  if (typeof value === "object") {
    alert(value.message || value.error || JSON.stringify(value));
    return;
  }
  alert(String(value));
};
 
function ApplyLoan({ onApplied }) {
  const [salary, setSalary] = useState("");
  const [amount, setAmount] = useState("");
  const [tenure, setTenure] = useState("");
  const [file, setFile] = useState(null);
 
  const applyLoan = async () => {
    const userId = Number(localStorage.getItem("userId"));
 
    if (!userId) {
      alert("Please login again");
      return;
    }
 
    if (Number(salary) < 10000) {
      alert(" Salary must be at least ₹10,000");
      return;
    }
 
    if (!file) {
      alert(" Please upload property document");
      return;
    }
 
    try {
      const formData = new FormData();
 
      formData.append(
        "data",
        new Blob(
          [
            JSON.stringify({
              userId,
              salary: Number(salary),
              requestedAmount: Number(amount),
              tenure: Number(tenure),
              propertyDetails: "House"
            })
          ],
          { type: "application/json" }
        )
      );
 
      formData.append("file", file);
 
      await api.post("/user/loan/apply", formData);
 
      alert(" Loan applied successfully. Waiting for admin approval.");
      onApplied();
    } catch (err) {
      showAlert(err.response?.data, "Loan apply failed");
    }
  };
 
  return (
    <div className="card p-4 shadow-sm">
      <h5 className="mb-3">Apply Home Loan</h5>
 
      <input
        type="number"
        className="form-control mb-2"
        placeholder="Monthly Salary"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
      />
 
      <input
        type="number"
        className="form-control mb-2"
        placeholder="Loan Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
 
      <input
        type="number"
        className="form-control mb-3"
        placeholder="Tenure (Years)"
        value={tenure}
        onChange={(e) => setTenure(e.target.value)}
      />
 
   
      <input
        type="file"
        className="form-control mb-3"
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={(e) => setFile(e.target.files[0])}
      />
 
      <button className="btn btn-success w-100" onClick={applyLoan}>
        Apply Loan
      </button>
    </div>
  );
}
 
export default ApplyLoan;
 