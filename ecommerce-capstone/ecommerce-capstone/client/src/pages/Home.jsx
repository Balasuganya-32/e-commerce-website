import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import './Home.css';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await getProducts({ limit: 4, sort: 'rating_desc' });
        setFeatured(res.data);
      } catch (error) {
        console.error('Failed to load featured products', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <h1>Discover Quality Products at Unbeatable Prices</h1>
          <p>Shop electronics, fashion, home essentials, and more — all in one place.</p>
          <Link to="/products" className="btn-primary hero-btn">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="page-wrapper">
        <h2 className="section-title">Featured Products</h2>
        {loading ? (
          <Loader />
        ) : featured.length === 0 ? (
          <p className="empty-state">No products available right now.</p>
        ) : (
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="category-grid">
            {['Electronics', 'Fashion', 'Home & Kitchen', 'Books', 'Sports', 'Beauty'].map(
              (cat) => (
                <Link
                  key={cat}
                  to={`/products?category=${encodeURIComponent(cat)}`}
                  className="category-tile"
                >
                  {cat}
                </Link>
              )
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
