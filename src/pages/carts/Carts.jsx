import "./carts.css";
import CartSummary from "./CartSummary";
import CartItem from "./CartItem";
import { useContext } from "react";
import CartContext from "../../cartContext/cartContext";
const Carts = () => {
  const { cartItems, addToCart, removeFromCart } = useContext(CartContext);
  const totalPrice = cartItems.reduce(
    (acc, cur) => acc + cur.price * cur.quantity,
    0,
  );
  return (
    <div className="cart">
      <div className="cart-title">Your shopping cart</div>
      <div className="cart-wrapper">
        <div className="cart-items">
          {cartItems.map((item, index) => {
            return (
              <CartItem
                item={item}
                key={index}
                addToCart={addToCart}
                removeFromCart={removeFromCart}
              />
            );
          })}
        </div>
        <CartSummary totalPrice={totalPrice.toFixed(2)} />
      </div>
    </div>
  );
};
export default Carts;
