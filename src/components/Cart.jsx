import "./Cart.css";

export default function Cart({ cartItems, removeFromCart }) {
  return (
    <section className="cart">
      <h2 className="cart__title">Cart</h2>

      {cartItems.length === 0 ? (
        <p className="cart__empty">Cart is empty</p>
      ) : (
        <div className="cart__list">
          {cartItems.map((item) => (
            <div className="cart__item" key={item.id}>
              <img className="cart__img" src={item.image} alt={item.title} />
              <div className="cart__info">
                <h4>{item.title}</h4>
                <p>${item.price}</p>
              </div>

              <button className="cart__remove" onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
