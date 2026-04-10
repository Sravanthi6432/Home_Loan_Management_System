import { useNavigate } from "react-router-dom";
 
function HomePage() {
  const navigate = useNavigate();
 
  return (
    <div
  id="carouselExampleIndicators"
  className="carousel slide"
  data-bs-ride="carousel">
  <div className="carousel-inner">
 
    <div className="carousel-item active">
      <img
        src="https://images.unsplash.com/photo-1570129477492-45c003edd2be"
        className="d-block w-100 carousel-img"
        alt="Home Loan"
      />
      <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100">
        <h1 className="fw-bold mb-3">Home Loans at Just 7% p.a.</h1>
        <p className="mb-4 fs-5 text-center">
          Easy approvals, flexible EMIs, and full repayment tracking
        </p>
 
        <button
          className="btn btn-success btn-lg"
          onClick={() => navigate("/home-loan")}
        >
          Apply Home Loan
        </button>
        <button
  className="btn btn-outline-light btn-lg mt-3"
  onClick={() => navigate("/signup")}
>
  Sign Up
</button>
      </div>
    </div>
 
  </div>
</div>
 
  );
}
 
export default HomePage;
 