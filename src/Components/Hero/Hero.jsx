import React from "react";
import hand_icon from "../Assets/hand_icon.png";
import arrow_icon from "../Assets/arrow.png";
import hero_image from "../Assets/hero_image.png";
import "./Hero.css";

const Hero = () => {
  return (
    <div
      className="hero-wrapper d-flex flex-column flex-lg-row align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #fde1ff, #e1ffea22 60%)",
      }}
    >
      {/* LEFT SECTION */}
      <div className="hero-left d-flex flex-column justify-content-center flex-1 px-3 px-lg-5">
        <h2 className="fw-semibold mb-3" style={{ fontSize: "26px", color: "#090909" }}>
          NEW ARRIVALS ONLY
        </h2>

        <div className="main-title d-flex flex-column" style={{ lineHeight: 1, gap: "0.2em" }}>
          <div className="d-flex align-items-center mb-2" style={{ gap: "10px" }}>
            <p className="fw-bold mb-0" style={{ fontSize: "5vw", color: "#171717" }}>
              new
            </p>
            <img src={hand_icon} alt="hand" className="hand-icon" style={{ width: "10vw", maxWidth: "105px" }} />
          </div>

          <p className="fw-bold mb-1" style={{ fontSize: "5vw", color: "#171717" }}>
            collections
          </p>
          <p className="fw-bold mb-0" style={{ fontSize: "5vw", color: "#171717" }}>
            for everyone
          </p>
        </div>

        <div
          className="hero-btn d-flex align-items-center justify-content-center mt-3"
          style={{
            width: "80%",
            maxWidth: "310px",
            height: "70px",
            borderRadius: "75px",
            backgroundColor: "#ff4141",
            color: "white",
            fontSize: "22px",
            fontWeight: "500",
            cursor: "pointer",
            gap: "15px",
          }}
        >
          <div>Latest Collection</div>
          <img src={arrow_icon} alt="arrow" />
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="hero-right d-flex flex-1 justify-content-center align-items-center p-3 ps-lg-5">
        <img src={hero_image} alt="hero" className="img-fluid" />
      </div>
    </div>
  );
};

export default Hero;
