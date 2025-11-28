import React from 'react'
import data_product from '../Assets/data'
import Item from '../Item/Item'

const Popular = () => {
  return (
    <div className="popular container py-5 d-flex flex-column align-items-center">
      {/* TITLE */}
      <h1 className="text-dark fw-bold mb-3 display-6 text-center">
        POPULAR IN WOMEN
      </h1>
      <hr className="bg-dark" style={{ width: "200px", height: "6px", borderRadius: "10px" }} />

      {/* ITEMS */}
      <div className="popular-item row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 mt-4 w-100 justify-content-center">
        {data_product.map((item, i) => (
          <div key={i} className="col d-flex justify-content-center">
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
  )
}

export default Popular
