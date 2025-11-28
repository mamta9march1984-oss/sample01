import React from 'react'

const NewsLetter = () => {
  return (
    <div
      className="newsletter d-flex flex-column align-items-center justify-content-center my-5 mx-auto py-5 px-3 w-100"
      style={{
        maxWidth: "1000px",
        background: "linear-gradient(180deg, #fde1ff 0%, #e1ffea22 60%)",
        gap: "25px",
        borderRadius: "20px",
      }}
    >
      {/* TITLE */}
      <h1
        className="fw-bold text-center px-2"
        style={{ fontSize: "clamp(22px, 6vw, 50px)", color: "#454545" }}
      >
        Get Exclusive Offers On Your Email
      </h1>

      {/* DESCRIPTION */}
      <p
        className="text-center mb-0 px-3"
        style={{ fontSize: "clamp(14px, 3vw, 20px)", color: "#454545" }}
      >
        Subscribe to our newsletter and stay updated
      </p>

      {/* INPUT + BUTTON */}
      <div
        className="d-flex w-100 flex-column flex-sm-row align-items-center justify-content-center gap-3 mt-3"
        style={{
          maxWidth: "700px",
        }}
      >
        <input
          type="email"
          className="form-control"
          placeholder="Your Email"
          style={{
            height: "55px",
            fontSize: "16px",
            borderRadius: "50px",
            paddingLeft: "20px",
            border: "1px solid #e3e3e3",
          }}
        />

        <button
          className="btn btn-dark w-100 w-sm-auto"
          style={{
            minHeight: "55px",
            padding: "0 35px",
            fontSize: "16px",
            borderRadius: "50px",
            whiteSpace: "nowrap",
          }}
        >
          Subscribe
        </button>
      </div>
    </div>
  )
}

export default NewsLetter
