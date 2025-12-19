import "./Product.css";
import products from "../data/products"; // تأكد المسار صحيح حسب فولدراتك

export default function Product({ addToCart }) {
  return (
    <section className="products">
      <h2 className="products__title">Our Products</h2>

      <div className="products__grid">
        {products.map((p) => (
          <div className="product" key={p.id}>
            <img src={p.image} alt={p.title} />
            <h3>{p.title}</h3>
            <p className="price">${p.price}</p>

            <button className="add-to-cart" onClick={() => addToCart(p)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
