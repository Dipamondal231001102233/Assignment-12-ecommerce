import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchProducts,
  setSearch,
  setCategory,
  setSort,
  selectFilteredProducts,
} from "../features/products/productSlice";

import ProductCard from "../components/ProductCard";

function Home() {
  const dispatch = useDispatch();

  const products = useSelector(selectFilteredProducts);
  const status = useSelector((state) => state.products.status);
  const error = useSelector((state) => state.products.error);
  const search = useSelector((state) => state.products.search);
  const category = useSelector((state) => state.products.category);
  const sort = useSelector((state) => state.products.sort);
  const allProducts = useSelector((state) => state.products.ids.map(
    (id) => state.products.entities[id]
  ));

  const categories = [
    "All",
    ...new Set(allProducts.map((product) => product.category)),
  ];

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  return (
    <main className="home-page">
      <section className="hero">
        <h1>Welcome to ShopEase</h1>
        <p>Find your favourite products at great prices.</p>
      </section>

      <section className="shop-section">
        <h2>Our Products</h2>

        <div className="filters">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
          />

          <select
            value={category}
            onChange={(e) => dispatch(setCategory(e.target.value))}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => dispatch(setSort(e.target.value))}
          >
            <option value="default">Default Sorting</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Highest Rating</option>
          </select>
        </div>

        {status === "loading" && <p>Loading products...</p>}

        {status === "failed" && (
          <div>
            <p>{error}</p>
            <button onClick={() => dispatch(fetchProducts())}>
              Try Again
            </button>
          </div>
        )}

        {status === "succeeded" && products.length === 0 && (
          <p>No products found.</p>
        )}

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;