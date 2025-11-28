import React from 'react';
import './Footer.css';
import footer_logo from '../Assets/logo_big.png';
import instagram_icon from '../Assets/instagram_icon.png';
import pintester_icon from '../Assets/pintester_icon.png';
import whatsapp_icon from '../Assets/whatsapp_icon.png';


const Footer = () => {
  return (
    <footer className="text-center py-5" style={{ gap: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

      {/* LOGO */}
      <div className="d-flex align-items-center gap-3 footer-logo">
        <img src={footer_logo} alt="Logo" />
        <p className="fw-bold m-0" style={{ fontSize: 'clamp(24px, 5vw, 46px)', color: '#383838' }}>SHOPPER</p>
      </div>

      {/* LINKS */}
      <ul className="nav justify-content-center gap-4 flex-wrap">
        {['Company', 'Products', 'Offices', 'About', 'Contact'].map((link, index) => (
          <li key={index} className="nav-item">
            <span className="nav-link px-2 text-dark" style={{ cursor: 'pointer', fontSize: '1.25rem' }}>{link}</span>
          </li>
        ))}
      </ul>

      {/* SOCIAL ICONS */}
      <div className="d-flex gap-3 social-icons">
        {[instagram_icon, pintester_icon, whatsapp_icon].map((icon, index) => (
          <div
            key={index}
            className="d-flex justify-content-center align-items-center p-2"
            style={{ background: '#fbfbfb', border: '1px solid #ebebeb', borderRadius: '8px', width: '50px', height: '50px' }}
          >
            <img src={icon} alt="social" className="img-fluid" />
          </div>
        ))}
      </div>

      {/* COPYRIGHT */}
      <div className="d-flex flex-column align-items-center gap-3 mt-4 w-100">
        <hr className="w-75" style={{ height: '3px', background: '#c7c7c7', border: 'none', borderRadius: '10px' }} />
        <p className="m-0" style={{ fontSize: '1.25rem', color: '#1a1a1a' }}>
          Copyright @ 2025 - All Right Reserved.
        </p>
      </div>

    </footer>
  );
};

export default Footer;
