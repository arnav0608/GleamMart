import { useSelector } from "react-redux";
import CartItem from "./CartItem";

export default function Cart() {
  const items = useSelector(state => state.cart.items);

  if (!items.length) return <p>Your cart is empty.</p>;

  return (
    <div style={{ padding: "1rem" }}>
      {items.map(item => (
        <CartItem key={item.id} item={item} />
      ))}
    </div>
  );
}