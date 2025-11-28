import React from 'react'
import exclusive_image from '../Assets/exclusive_image.png'

const Offers = () => {
  return (
    <div
      className="offers container my-5 py-5 d-flex flex-column flex-lg-row align-items-center justify-content-between"
      style={{
        background: "linear-gradient(180deg, #fde1ff 0%, #e1ffea22 60%)",
        borderRadius: "15px",
        padding: "2rem 3rem"
      }}
    >
      {/* LEFT SECTION */}
      <div className="offers-left d-flex flex-column justify-content-center mb-4 mb-lg-0 flex-1">
        <h1 className="fw-bold display-3 mb-2 text-dark">Exclusive</h1>
        <h1 className="fw-bold display-3 mb-3 text-dark">Offers For You</h1>
        <p className="fw-semibold fs-5 text-dark">ONLY ON BEST SELLERS PRODUCTS</p>
        <button
          className="btn btn-danger mt-3"
          style={{ width: "282px", height: "70px", borderRadius: "35px", fontSize: "22px", fontWeight: "500" }}
        >
          Check Now
        </button>
      </div>

      {/* RIGHT SECTION */}
      <div className="offers-right d-flex justify-content-center justify-content-lg-end flex-1">
        <img
          src={exclusive_image}
          alt="Exclusive"
          className="img-fluid"
          style={{ maxHeight: "400px" }}
        />
      </div>
    </div>
  )
}

export default Offers
