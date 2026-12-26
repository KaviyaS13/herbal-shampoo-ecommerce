// ProductCard shows one shampoo product.
// It gets product details from App using props.
function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-tile">{product.initials}</div>
      <h3>{product.name}</h3>
      <p className="benefit">{product.benefit}</p>
      <p className="size">{product.size}</p>
      <div className="price-row">
        <span className="price">₹{product.price}</span>
        <button onClick={() => onAddToCart(product)}>Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
