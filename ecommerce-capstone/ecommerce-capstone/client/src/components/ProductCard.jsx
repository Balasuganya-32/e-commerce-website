import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`} className="product-card-link">
        <div className="product-card-image-wrapper">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="product-card-image"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
            }}
          />
        </div>
        <div className="product-card-body">
          <span className="product-card-category">{product.category}</span>
          <h3 className="product-card-title">{product.title}</h3>
          <p className="product-card-rating">⭐ {product.rating?.toFixed(1) || 'N/A'}</p>
          <p className="product-card-price">₹{product.price.toLocaleString('en-IN')}</p>
        </div>
      </Link>
      <button className="product-card-btn" onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
