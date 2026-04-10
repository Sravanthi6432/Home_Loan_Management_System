import { useLocation, useNavigate } from "react-router-dom";
 
function Receipt() {
  const navigate = useNavigate();
  const { state } = useLocation();
 
  return (
    <div className="container mt-5 text-center">
      <h3> Payment Successful</h3>
      <p>Loan ID: {state.loanId}</p>
      <p>Type: {state.type}</p>
      <p>Amount: {state.amount}</p>
      <p>Method: {state.method}</p>
 
      <button
        className="btn btn-primary mt-3"
        onClick={() => navigate("/apply")}
      >
        Back to Dashboard
      </button>
    </div>
  );
}
 
export default Receipt;
 