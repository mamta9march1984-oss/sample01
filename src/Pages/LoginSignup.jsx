import React, { useState } from "react";

const LoginSignup = () => {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "#fce3fe",
        padding: "40px 20px",
      }}
    >
      <div className="bg-white rounded shadow-lg w-100"
           style={{ maxWidth: "400px", padding: "30px" }}>
        {/* TITLE */}
        <h1 className="text-center mb-4 fw-bold" style={{ fontSize: "24px" }}>
          {isLogin ? "Login" : "Sign Up"}
        </h1>

        {/* FORM FIELDS */}
        <div className="d-flex flex-column gap-3">
          {!isLogin && (
            <input
              type="text"
              className="form-control"
              placeholder="Your Name"
              style={{ fontSize: "16px", padding: "12px" }}
            />
          )}

          <input
            type="email"
            className="form-control"
            placeholder="Email Address"
            style={{ fontSize: "16px", padding: "12px" }}
          />

          <input
            type="password"
            className="form-control"
            placeholder="Password"
            style={{ fontSize: "16px", padding: "12px" }}
          />
        </div>

        {/* BUTTON */}
        <button
          className="btn w-100 mt-3"
          style={{
            background: "#ff4141",
            color: "white",
            fontSize: "18px",
            fontWeight: "600",
            padding: "12px",
          }}
        >
          {isLogin ? "Login" : "Continue"}
        </button>

        {/* SWITCH TEXT */}
        <p className="text-center mt-3" style={{ fontSize: "14px", color: "#5c5c5c" }}>
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span
            onClick={() => setIsLogin(!isLogin)}
            style={{ color: "#ff4141", fontWeight: "600", cursor: "pointer" }}
          >
            {isLogin ? " Sign Up" : " Login here"}
          </span>
        </p>

        {/* CHECKBOX */}
        {!isLogin && (
          <div className="d-flex align-items-start gap-2 mt-2 flex-wrap">
            <input
              type="checkbox"
              className="form-check-input mt-1"
              style={{ width: "16px", height: "16px" }}
            />
            <p className="m-0" style={{ fontSize: "13px", color: "#5c5c5c", flex: "1 1 100%" }}>
              By continuing, I agree to the terms of use & privacy policy.
            </p>
          </div>
        )}

        {/* MEDIA QUERY FOR SMALL SCREENS */}
        <style>
          {`
            @media (max-width: 360px) {
              .form-control { font-size: 14px; padding: 10px; }
              button { font-size: 16px; padding: 10px; }
              h1 { font-size: 20px; }
              p { font-size: 12px; }
            }
          `}
        </style>
      </div>
    </div>
  );
};

export default LoginSignup;
