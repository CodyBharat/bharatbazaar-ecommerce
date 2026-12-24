import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useShop } from "../context/ShopContext";
import { formatInr, prettyCategory } from "../utils/format";

const PAGE_SIZE = 12;

const sortOptions = [
  { value: "popularity", label: "Popularity" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Rating: High to Low" },
];

// Products page with search, filters, sorting and pagination.
export default function Products() {
  const { products, productsLoading } = useShop();
  const [searchParams] = useSearchParams();

  // These states store the selected filters.
  const [searchText, setSearchText] = useState(searchParams.get("search") || "");
  const [selectedCategories, setSelectedCategories] = useState(() => {
    const category = searchParams.get("category");
    return category ? [category] : [];
  });
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(null); // null = no price limit yet
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "popularity");
  const [page, setPage] = useState(1);

  // When user comes from home page category or header search,
  // update the filters from the URL.
  useEffect(() => {
    setSearchText(searchParams.get("search") || "");
    const category = searchParams.get("category");
    setSelectedCategories(category ? [category] : []);
    setSortBy(searchParams.get("sort") || "popularity");
    setPage(1);
  }, [searchParams]);

  // Get unique category and brand names for the filter options.
  const allCategories = [...new Set(products.map((p) => p.category))].sort();
  const allBrands = [...new Set(products.map((p) => p.brand))].sort();
  const highestPrice = products.length
    ? Math.max(...products.map((p) => p.priceInr))
    : 0;
  const selectedMaxPrice = maxPrice ?? highestPrice;

  // First filter the products, then sort the final list.
  // For popularity I used rating and number of reviews together.
  const filteredProducts = (() => {
    const query = searchText.trim().toLowerCase();

    const matches = products.filter((product) => {
      if (query) {
        const productText =
          `${product.title} ${product.brand} ${product.category}`.toLowerCase();
        if (!productText.includes(query)) return false;
      }
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.category)
      ) {
        return false;
      }
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
        return false;
      }
      if (product.priceInr > selectedMaxPrice) return false;
      if (product.rating < minRating) return false;
      return true;
    });

    const sorted = [...matches];
    switch (sortBy) {
      case "price-low":
        sorted.sort((a, b) => a.priceInr - b.priceInr);
        break;
      case "price-high":
        sorted.sort((a, b) => b.priceInr - a.priceInr);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        sorted.sort(
          (a, b) =>
            b.rating * (b.reviews.length + 1) - a.rating * (a.reviews.length + 1)
        );
    }
    return sorted;
  })();

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function toggleInList(list, setList, value) {
    setList(
      list.includes(value) ? list.filter((item) => item !== value) : [...list, value]
    );
    setPage(1);
  }

  function clearFilters() {
    setSearchText("");
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMaxPrice(null);
    setMinRating(0);
    setSortBy("popularity");
    setPage(1);
  }

  return (
    <main className="container section">
      <div className="section-heading">
        <h1>All Electronics</h1>
        <span className="muted">
          {productsLoading
            ? "Loading…"
            : `${filteredProducts.length} product${filteredProducts.length === 1 ? "" : "s"} found`}
        </span>
      </div>

      <div className="listing-layout">
        {/* Filters sidebar */}
        <aside className="filters-panel">
          <div className="filters-header">
            <h2>Filters</h2>
            <button type="button" className="btn btn-ghost btn-small" onClick={clearFilters}>
              Clear all
            </button>
          </div>

          <label className="filter-group">
            <span>Search</span>
            <input
              type="search"
              value={searchText}
              onChange={(event) => {
                setSearchText(event.target.value);
                setPage(1);
              }}
              placeholder="Search by name or brand"
            />
          </label>

          <fieldset className="filter-group">
            <legend>Category</legend>
            <div className="filter-scroll">
              {allCategories.map((category) => (
                <label key={category} className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() =>
                      toggleInList(selectedCategories, setSelectedCategories, category)
                    }
                  />
                  {prettyCategory(category)}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="filter-group">
            <legend>Brand</legend>
            <div className="filter-scroll">
              {allBrands.map((brand) => (
                <label key={brand} className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() =>
                      toggleInList(selectedBrands, setSelectedBrands, brand)
                    }
                  />
                  {brand}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="filter-group">
            <span>Max price: {formatInr(selectedMaxPrice)}</span>
            <input
              type="range"
              min="0"
              max={highestPrice || 0}
              step="100"
              value={selectedMaxPrice}
              onChange={(event) => {
                setMaxPrice(Number(event.target.value));
                setPage(1);
              }}
            />
          </label>

          <fieldset className="filter-group">
            <legend>Minimum rating</legend>
            {[0, 3, 4, 4.5].map((rating) => (
              <label key={rating} className="checkbox-row">
                <input
                  type="radio"
                  name="min-rating"
                  checked={minRating === rating}
                  onChange={() => {
                    setMinRating(rating);
                    setPage(1);
                  }}
                />
                {rating === 0 ? "All ratings" : `${rating}★ & above`}
              </label>
            ))}
          </fieldset>
        </aside>

        {/* Results */}
        <section>
          <div className="listing-toolbar">
            <label>
              Sort by{" "}
              <select
                value={sortBy}
                onChange={(event) => {
                  setSortBy(event.target.value);
                  setPage(1);
                }}
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {productsLoading ? (
            <p className="muted">Loading products…</p>
          ) : pageProducts.length === 0 ? (
            <div className="empty-state">
              <h2>No products match your filters</h2>
              <p>Try a different search, or clear the filters to see everything.</p>
              <button type="button" className="btn btn-primary" onClick={clearFilters}>
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="product-grid">
                {pageProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination controls */}
              <nav className="pagination" aria-label="Product pages">
                <button
                  type="button"
                  className="btn btn-outline btn-small"
                  disabled={currentPage <= 1}
                  onClick={() => setPage(currentPage - 1)}
                >
                  ← Previous
                </button>
                <span>
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  type="button"
                  className="btn btn-outline btn-small"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage(currentPage + 1)}
                >
                  Next →
                </button>
              </nav>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
