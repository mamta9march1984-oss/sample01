import React from 'react';
import data_product from '../Assets/data';
import Item from '../Item/Item';

const RelatedProducts = () => {
  return (
    <div className="container my-5 d-flex flex-column align-items-center">
      {/* Heading */}
      <h1 className="fw-semibold mb-3" style={{ fontSize: '50px', color: '#171717' }}>
        Related Products
      </h1>

      {/* Divider */}
      <hr
        style={{
          width: '200px',
          height: '6px',
          borderRadius: '10px',
          backgroundColor: '#252525',
          border: 'none'
        }}
      />

      {/* Products List */}
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 mt-4 w-100 justify-content-center">
        {data_product.map((item, i) => (
          <div className="col d-flex justify-content-center" key={i}>
            <Item
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
