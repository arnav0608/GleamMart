import { useDispatch } from "react-redux";
import { removeFromCart, updateQuantity } from "../redux/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <img src={item.thumbnail} alt={item.title} width="80" />
      <div>
        <h3>{item.title}</h3>
        <p>${item.price}</p>
        <input
          type="number"
          value={item.quantity}
          min="1"
          onChange={e => dispatch(updateQuantity({ id: item.id, quantity: +e.target.value }))}
        />
        <button onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
      </div>
    </div>
  );
}