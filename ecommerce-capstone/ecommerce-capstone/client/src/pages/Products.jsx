import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts, getCategories } from '../services/productService';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import FilterSort from '../components/FilterSort';
import Pagination from '../components/Pagination';
import Loader from '../components/Loader';
import './Products.css';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || 'All';
  const sort = searchParams.get('sort') || 'newest';
  const page = Number(searchParams.get('page')) || 1;

  const fetchCategories = useCallback(async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch (err) {
      console.error('Failed to fetch categories', err);
    }
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getProducts({
        search,
        category,
        sort,
        page,
        limit: 8,
      });
      setProducts(res.data);
      setTotalPages(res.totalPages);
      setCurrentPage(res.currentPage);
    } catch (err) {
      setError('Failed to load products. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [search, category, sort, page]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const updateParams = (updates) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    if (!('page' in updates)) {
      params.set('page', '1');
    }
    setSearchParams(params);
  };

  const handleSearch = (term) => updateParams({ search: term });
  const handleCategoryChange = (cat) => updateParams({ category: cat === 'All' ? '' : cat });
  const handleSortChange = (sortVal) => updateParams({ sort: sortVal });
  const handlePageChange = (newPage) => updateParams({ page: String(newPage) });

  return (
    <div className="page-wrapper">
      <h1 className="products-heading">All Products</h1>

      <SearchBar onSearch={handleSearch} initialValue={search} />

      <FilterSort
        categories={categories}
        selectedCategory={category}
        onCategoryChange={handleCategoryChange}
        sortValue={sort}
        onSortChange={handleSortChange}
      />

      {loading ? (
        <Loader />
      ) : error ? (
        <p className="error-text">{error}</p>
      ) : products.length === 0 ? (
        <p className="empty-state">No products found matching your criteria.</p>
      ) : (
        <>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
};

export default Products;
