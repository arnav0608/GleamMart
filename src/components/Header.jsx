import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Header() {
  const cartCount = useSelector(state => state.cart.items.length);

  return (
    <header>
      <h1>GleamMart</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
      </nav>
    </header>
  );
}
