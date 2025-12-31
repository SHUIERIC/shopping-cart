import { useNavigate } from "react-router-dom";
import "./NavBar.css"

function NavBar({ cartCount = 0 }) {
  const navigate = useNavigate();

  return (
    <nav>
      <button onClick={() => navigate("/")}>Home</button>
      <button onClick={() => navigate("/shop")}>Shop</button>
      <button onClick={() => navigate("/cart")}>
        Cart {cartCount > 0 && <span>{cartCount}</span>}
      </button>
    </nav>
  );
}

export default NavBar;
