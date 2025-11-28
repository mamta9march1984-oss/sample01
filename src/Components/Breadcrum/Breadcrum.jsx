import React from 'react';
import arrow_icon from '../Assets/breadcrum_arrow.png';

const Breadcrum = ({ product }) => {
  return (
    <nav aria-label="breadcrumb" className="my-4 mx-5">
      <ol className="breadcrumb">
        <li className="breadcrumb-item">
          HOME <img src={arrow_icon} alt="arrow" className="ms-1" />
        </li>
        <li className="breadcrumb-item">
          SHOP <img src={arrow_icon} alt="arrow" className="ms-1" />
        </li>
        <li className="breadcrumb-item">
          {product.category} <img src={arrow_icon} alt="arrow" className="ms-1" />
        </li>
        <li className="breadcrumb-item active text-capitalize" aria-current="page">
          {product.name}
        </li>
      </ol>
    </nav>
  );
};

export default Breadcrum;
