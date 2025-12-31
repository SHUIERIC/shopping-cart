import { useState } from 'react'
import "./Shop.css"


function Shop({ products, updateCart }) {
  const [quantities, setQuantities] = useState({});

  const handleChange = (id, value) => {
    const val = parseInt(value);
    setQuantities((prev) => ({
      ...prev,
      [id]: isNaN(val) || val < 0 ? 0 : val,
    }));
  };

  const increment = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const decrement = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max((prev[id] || 0) - 1, 0),
    }));
  };

  const handleAddToCart = (id) => {
    const amount = quantities[id] || 0;
    if (amount > 0) {
      updateCart(id, amount);
      setQuantities((prev) => ({ ...prev, [id]: 0 }));
    }
  };

return (
  <div className="shop-container">
    {products.map((product) => (
      <div className="product-card" key={product.id}>
        <h3>{product.title}</h3>
        <p>{product.description}</p>

        <div>
          <button onClick={() => decrement(product.id)}>-</button>
          <input
            type="number"
            value={quantities[product.id] || 0}
            onChange={(e) => handleChange(product.id, e.target.value)}
            min="0"
          />
          <button onClick={() => increment(product.id)}>+</button>
        </div>

        <button onClick={() => handleAddToCart(product.id)}>
          Add To Cart
        </button>
      </div>
    ))}
  </div>
);

}

export default Shop;
