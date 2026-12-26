import { useState } from "react";

// Cart shows the items the customer selected.
// It also has the simple order form.
function Cart({ cartItems, onIncrease, onDecrease, onRemove, onPlaceOrder }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function handleSubmit(event) {
    event.preventDefault();
    if (cartItems.length === 0) {
      setMessage("Your cart is empty. Please add a shampoo first.");
      return;
    }
    if (name === "" || phone === "" || address === "") {
      setMessage("Please fill name, phone and address.");
      return;
    }
    onPlaceOrder();
    setMessage("Order placed successfully. Thank you, " + name + "!");
    setName("");
    setPhone("");
    setAddress("");
  }

  return (
    <section className="cart-box">
      <h2>Your Cart</h2>
      {cartItems.length === 0 && (
        <p className="empty-cart">Your cart is empty. Add a shampoo to get started.</p>
      )}
      {cartItems.map((item) => (
        <div className="cart-item" key={item.id}>
          <div>
            <h4>{item.name}</h4>
            <p>₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}</p>
          </div>
          <div className="quantity-row">
            <button onClick={() => onDecrease(item.id)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => onIncrease(item.id)}>+</button>
            <button className="remove-button" onClick={() => onRemove(item.id)}>Remove</button>
          </div>
        </div>
      ))}
      <div className="total-row">
        <span>Total</span>
        <span>₹{total}</span>
      </div>
      <h3>Order Form</h3>
      <form onSubmit={handleSubmit}>
        <label>Name<input type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" /></label>
        <label>Phone<input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Your phone number" /></label>
        <label>Address<textarea value={address} onChange={(event) => setAddress(event.target.value)} placeholder="Your address" /></label>
        <button type="submit" className="order-button">Place Order</button>
      </form>
      {message !== "" && <p className="message">{message}</p>}
    </section>
  );
}

export default Cart;
