import { CgDollar } from "react-icons/cg";
const CartSummary = ({ totalPrice }) => {
  return (
    <div className="cart-order-summary">
      <div className="order-summary-title">order summary</div>
      <div className="order-summary-item">
        <span>subtotal</span>
        <span>
          <CgDollar />
          {totalPrice}
        </span>
      </div>{" "}
      <div className="order-summary-item">
        <span>shopping cart</span>
        <span>0</span>
      </div>{" "}
      <div className="order-summary-item">
        <span>discount</span>
        <span>0</span>
      </div>{" "}
      <div className="order-summary-item">
        <span>Total</span>
        <span>
          <CgDollar />
          {totalPrice}
        </span>
      </div>
    </div>
  );
};
export default CartSummary;
