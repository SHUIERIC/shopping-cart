import "./Cart.css"

function Cart({ products, cartItems, updateCart }) {
  if (cartItems.length === 0) {
    return <p>Your cart is empty.</p>;
  }

  return (
    <div className="cart-container">
      {cartItems.map((item) => {
        const product = products.find((product) => product.id === item.id);
        if (!product) return null;

        return (
          <div className="cart-card" key={item.id}>
            <h3>{product.title}</h3>
            <p>Quantity: {item.quantity}</p>

            <div>
              <button onClick={() => updateCart(item.id, -1)}>-</button>
              <button onClick={() => updateCart(item.id, 1)}>+</button>
              <button onClick={() => updateCart(item.id, -item.quantity)}>
                Remove
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Cart;
