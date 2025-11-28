import React, { useContext } from 'react';
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from '../Assets/cart_cross_icon.png';

const CartItems = () => {
  const { getTotalCartAmount, all_product, cartItems, removeFromCart } = useContext(ShopContext);

  return (
    <div className="container my-5">

      {/* TABLE HEADERS */}
      <div className="row fw-bold text-secondary align-items-center py-3 border-bottom">
        <div className="col-1">Products</div>
        <div className="col-3">Title</div>
        <div className="col-2">Price</div>
        <div className="col-2">Quantity</div>
        <div className="col-2">Total</div>
        <div className="col-2">Remove</div>
      </div>

      {/* CART ITEMS */}
      {all_product.map((e) => cartItems[e.id] > 0 && (
        <div key={e.id} className="row align-items-center py-3 border-bottom">
          <div className="col-1">
            <img src={e.image} alt={e.name} className="img-fluid" style={{ height: '62px' }} />
          </div>
          <div className="col-3">{e.name}</div>
          <div className="col-2">${e.new_price}</div>
          <div className="col-2">
            <input
              type="text"
              className="form-control text-center"
              value={cartItems[e.id]}
              readOnly
              style={{ maxWidth: '70px', margin: '0 auto' }}
            />
          </div>
          <div className="col-2">${e.new_price * cartItems[e.id]}</div>
          <div className="col-2">
            <img
              src={remove_icon}
              onClick={() => removeFromCart(e.id)}
              alt="remove"
              className="img-fluid"
              style={{ width: '20px', cursor: 'pointer' }}
            />
          </div>
        </div>
      ))}

      {/* CART TOTALS & PROMO CODE */}
      <div className="row mt-5 g-4">
        
        {/* Cart Totals */}
        <div className="col-md-6">
          <div className="p-4 border rounded">
            <h4 className="mb-4">Cart Totals</h4>
            <div className="d-flex justify-content-between py-2 border-bottom">
              <span>Subtotal</span>
              <span>${getTotalCartAmount()}</span>
            </div>
            <div className="d-flex justify-content-between py-2 border-bottom">
              <span>Shipping Fee</span>
              <span>Free</span>
            </div>
            <div className="d-flex justify-content-between py-2 fw-bold">
              <span>Total</span>
              <span>${getTotalCartAmount()}</span>
            </div>
            <button className="btn btn-danger w-100 mt-4">PROCEED TO CHECKOUT</button>
          </div>
        </div>

        {/* Promo Code */}
        <div className="col-md-6">
          <div className="p-4 border rounded">
            <p className="mb-3">If you have a promo code, Enter it here</p>
            <div className="input-group">
              <input type="text" className="form-control" placeholder="Promo code" />
              <button className="btn btn-dark">Submit</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CartItems;
