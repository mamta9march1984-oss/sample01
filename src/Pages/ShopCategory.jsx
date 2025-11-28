import React, { useContext } from 'react';
import { ShopContext } from '../Context/ShopContext';
import dropdown_icon from '../Components/Assets/dropdown_icon.png';
import Item from '../Components/Item/Item';

const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);

  return (
    <div className="shop-category">

      {/* Banner */}
      <div className="text-center my-4">
        <img
          src={props.banner}
          alt=""
          className="img-fluid w-82"
          style={{ maxWidth: '82%' }}
        />
      </div>

      {/* Index & Sort */}
      <div className="container d-flex justify-content-between align-items-center my-4">
        <p className="mb-0">
          <span className="fw-semibold">Showing 1-12</span> out of 36 products
        </p>
        <div className="btn btn-outline-secondary rounded-pill d-flex align-items-center">
          Sort by <img src={dropdown_icon} alt="" className="ms-2" />
        </div>
      </div>

      {/* Products Grid */}
      <div className="container my-4">
        <div className="row g-4">
          {all_product.map((item, i) => {
            if (props.category === item.category) {
              return (
                <div className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center" key={i}>
                  <Item
                    id={item.id}
                    name={item.name}
                    image={item.image}
                    new_price={item.new_price}
                    old_price={item.old_price}
                  />
                </div>
              );
            }
            return null;
          })}
        </div>
      </div>

      {/* Load More */}
      <div className="d-flex justify-content-center my-5">
        <button
          className="btn btn-light rounded-pill px-5 py-3 fw-medium"
          style={{ color: '#787878', fontSize: '18px' }}
        >
          Explore More
        </button>
      </div>

    </div>
  );
};

export default ShopCategory;
