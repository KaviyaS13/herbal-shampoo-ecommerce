import { useState } from "react";
import ProductCard from "./components/ProductCard.jsx";
import Cart from "./components/Cart.jsx";

// Sample product data. Prices are sample prices only.
const products = [
  { id: 1, name: "Aloe Vera Herbal Shampoo", benefit: "Soothes the scalp and keeps hair soft and smooth.", price: 249, size: "200 ml", initials: "AV" },
  { id: 2, name: "Hibiscus Hair Shampoo", benefit: "Helps reduce hair fall and supports healthy growth.", price: 299, size: "200 ml", initials: "HH" },
  { id: 3, name: "Neem Anti-Dandruff Shampoo", benefit: "Cleans the scalp and helps control dandruff and itching.", price: 279, size: "200 ml", initials: "NA" },
  { id: 4, name: "Coconut Milk Shampoo", benefit: "Gives deep moisture to dry and frizzy hair.", price: 329, size: "200 ml", initials: "CM" },
];

// App is the main component. It joins products and cart together.
function App() {
  const [cartItems, setCartItems] = useState([]);

  function addToCart(product) {
    const existingItem = cartItems.find((item) => item.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  }

  function increaseQuantity(id) {
    setCartItems(cartItems.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  }

  function decreaseQuantity(id) {
    setCartItems(cartItems.map((item) => item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item));
  }

  function removeItem(id) {
    setCartItems(cartItems.filter((item) => item.id !== id));
  }

  function placeOrder() {
    setCartItems([]);
  }

  return (
    <div className="page">
      <header>
        <h1>Herbal Shampoo Store</h1>
        <p>Homemade herbal shampoos made with simple, natural ingredients for everyday hair care.</p>
      </header>
      <main>
        <section>
          <h2>Our Shampoos</h2>
          <p>Choose a shampoo and add it to your cart.</p>
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
            ))}
          </div>
        </section>
        <Cart cartItems={cartItems} onIncrease={increaseQuantity} onDecrease={decreaseQuantity} onRemove={removeItem} onPlaceOrder={placeOrder} />
      </main>
      <footer>Herbal Shampoo Store — a freelance e-commerce project (in progress) by Kaviya S</footer>
    </div>
  );
}

export default App;
