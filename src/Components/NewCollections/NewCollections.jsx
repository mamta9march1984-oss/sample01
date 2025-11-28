import React from 'react'
import new_collection from '../Assets/new_collections'
import Item from '../Item/Item'

const NewCollections = () => {
  return (
    <div className="new-collections container my-5">

      {/* TITLE */}
      <h1 className="fw-bold text-center mb-3" style={{ color: "#171717", fontSize: "50px" }}>
        NEW COLLECTIONS
      </h1>

      <hr 
        className="mx-auto mb-4" 
        style={{ 
          width: "200px", 
          height: "6px", 
          borderRadius: "10px", 
          backgroundColor: "#252525", 
          border: "none" 
        }} 
      />

      {/* COLLECTIONS GRID */}
      <div className="row g-4 mt-3">
        {new_collection.map((item, i) => (
          <div key={i} className="col-12 col-sm-6 col-md-4 col-lg-3">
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

export default NewCollections
