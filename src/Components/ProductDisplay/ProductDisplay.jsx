import React, { useContext } from "react";
import { ShopContext } from "../../Context/ShopContext";
import star_icon from "../Assets/star_icon.png";
import star_dull_icon from "../Assets/star_dull_icon.png";

const ProductDisplay = ({ product }) => {
  const { addToCart } = useContext(ShopContext);

  return (
    <div className="container my-5">
      <div className="row g-4">
        {/* Left Section: Images */}
        <div className="col-lg-6 d-flex">
          <div className="d-flex flex-column me-3">
            {[...Array(4)].map((_, idx) => (
              <img
                key={idx}
                src={product.image}
                alt={`thumb-${idx}`}
                className="mb-3 img-thumbnail"
                style={{ height: "120px", width: "auto" }}
              />
            ))}
          </div>
          <div className="flex-shrink-1">
            <img
              src={product.image}
              alt="main"
              className="img-fluid border"
              style={{ maxHeight: "700px" }}
            />
          </div>
        </div>

        {/* Right Section: Details */}
        <div className="col-lg-6">
          <h1 className="fw-bold">{product.name}</h1>

          <div className="d-flex align-items-center mt-2 mb-4">
            {[...Array(4)].map((_, idx) => (
              <img key={idx} src={star_icon} alt="star" className="me-1" />
            ))}
            <img src={star_dull_icon} alt="dull-star" className="me-2" />
            <small className="text-muted">(122)</small>
          </div>

          <div className="d-flex align-items-center gap-3 mb-4 fs-4 fw-bold">
            <span className="text-muted text-decoration-line-through">
              ${product.old_price}
            </span>
            <span className="text-danger">${product.new_price}</span>
          </div>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis, ut
            eaque cupiditate ex dolorum eum sunt nam, ipsa dolore dicta ipsam
            quisquam. Debitis, iusto! Vitae qui unde soluta voluptas aspernatur!
          </p>

          <div className="mb-3">
            <h5 className="text-secondary fw-semibold mt-4">Select Size</h5>
            <div className="d-flex gap-2 mt-2">
              {["S", "M", "L", "XL", "XXL"].map((size) => (
                <div
                  key={size}
                  className="border rounded p-2 text-center bg-light"
                  style={{ minWidth: "40px", cursor: "pointer" }}
                >
                  {size}
                </div>
              ))}
            </div>
          </div>

          <button
            className="btn btn-danger btn-lg mb-4"
            onClick={() => addToCart(product.id)}
          >
            ADD TO CART
          </button>

          <p className="mb-1">
            <span className="fw-semibold">Category: </span>
            Women, T-Shirt, Crop Top
          </p>
          <p>
            <span className="fw-semibold">Tags: </span>
            Modern, Latest
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;
