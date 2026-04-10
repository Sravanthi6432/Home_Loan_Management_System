import { useNavigate } from "react-router-dom";
 
function HomeLoanIntroPage() {
  const navigate = useNavigate();
 
  return (
    <div className="container mt-4">
      <div className="row align-items-center">
        <div className="col-md-6 mb-3">
  <img
    src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80"
    alt="Loan Information"
    className="img-fluid rounded shadow"
    style={{ height: "420px", width: "100%", objectFit: "cover" }}
  />
</div>
        <div className="col-md-6">
          <div className="card p-4 shadow-sm">
 
            <h3 className="fw-bold mb-3">Build your future with easy home loans</h3>
 
            <ul className="mb-4">
              <li>Interest rates starting at 7% p.a.</li>
              <li>Loan up to ₹10 Cr</li>
              <li>Flexible tenure up to 20 years</li>
              <li>Quick approval & EMI tracking</li>
            </ul>
 
            <button
              className="btn btn-primary w-100"
              onClick={() => navigate("/apply")}
            >
              Continue to Loan Application
            </button>
 
          </div>
        </div>
 
      </div>
    </div>
  );
}
 
export default HomeLoanIntroPage;
 