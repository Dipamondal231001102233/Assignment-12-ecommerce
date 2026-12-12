import { useSelector, useDispatch } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = useSelector(
    (state) => state.products.entities[id]
  );

  if (!product) {
    return <h2 className="message">Product not found.</h2>;
  }

  return (
    <div className="details-page">
      <Link to="/" className="back-link">
        ← Back to Shop
      </Link>

      <div className="details-card">
        <img src={product.image} alt={product.title} />

        <div className="details-info">
          <h1>{product.title}</h1>
          <p className="category">{product.category}</p>
          <h2>${product.price.toFixed(2)}</h2>
          <p>⭐ {product.rating?.rate} / 5</p>
          <p>{product.description}</p>

          <button onClick={() => dispatch(addToCart(product))}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;