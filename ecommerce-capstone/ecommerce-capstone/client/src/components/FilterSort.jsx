import './FilterSort.css';

const FilterSort = ({
  categories,
  selectedCategory,
  onCategoryChange,
  sortValue,
  onSortChange,
}) => {
  return (
    <div className="filter-sort">
      <div className="filter-group">
        <label htmlFor="category-select">Category:</label>
        <select
          id="category-select"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="All">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sort-select">Sort By:</label>
        <select
          id="sort-select"
          value={sortValue}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating_desc">Rating: High to Low</option>
        </select>
      </div>
    </div>
  );
};

export default FilterSort;
