import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProductById } from '../services/productService';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await getProductById(id);
        setProduct(res.data);
      } catch (err) {
        setError('Product not found.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  if (loading) return <Loader />;

  if (error || !product) {
    return (
      <div className="page-wrapper">
        <p className="error-text">{error || 'Product not found.'}</p>
        <Link to="/products" className="btn-secondary">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="product-details">
        <div className="product-details-image">
          <img
            src={product.image}
            alt={product.title}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/500x500?text=No+Image';
            }}
          />
        </div>

        <div className="product-details-info">
          <span className="product-details-category">{product.category}</span>
          <h1>{product.title}</h1>
          <p className="product-details-rating">⭐ {product.rating?.toFixed(1) || 'N/A'} / 5</p>
          <p className="product-details-price">₹{product.price.toLocaleString('en-IN')}</p>
          <p className="product-details-description">{product.description}</p>
          <p className="product-details-stock">
            {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
          </p>

          <div className="quantity-selector">
            <label htmlFor="quantity">Quantity:</label>
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="qty-btn"
            >
              -
            </button>
            <span className="qty-value">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="qty-btn"
            >
              +
            </button>
          </div>

          <div className="product-details-actions">
            <button className="btn-secondary" onClick={handleAddToCart}>
              Add to Cart
            </button>
            <button className="btn-primary" onClick={handleBuyNow}>
              Buy Now
            </button>
          </div>

          {added && <p className="success-text">Added to cart!</p>}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
