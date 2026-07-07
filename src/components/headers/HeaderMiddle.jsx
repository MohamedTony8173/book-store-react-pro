import { RiSearch2Fill } from "react-icons/ri";
import { GiWhiteBook } from "react-icons/gi";
import { RiShoppingBasket2Fill } from "react-icons/ri";
import { Link } from "react-router-dom";
import { useContext } from "react";
import CartContext from "../../cartContext/cartContext";

const HeaderMiddle = () => {
  const { cartItems } = useContext(CartContext);
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <div className="header-middle-wrapper">
      <div className="header-middle">
        <div className="header-middle-logo">
          <GiWhiteBook className="logo" />{" "}
          <span className="text-logo">Book Store</span>
        </div>
        <div className="header-middle-search">
          <input
            className="input-search"
            type="search"
            placeholder="Search by Book Title or Author Name"
          />
          <RiSearch2Fill className="search-icon" />
        </div>
        <div className="header-middle-cart-wrap">
          {cartItems.length > 0 ? (
            <Link to="/carts">
              <RiShoppingBasket2Fill className="header-middle-cart-icon" />
              <span className="header-middle-cart-item">{totalItems}</span>
            </Link>
          ) : (
            <Link to={"/carts"}>
              <RiShoppingBasket2Fill className="header-middle-cart-icon" />
              <span className="header-middle-cart-item">0</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
export default HeaderMiddle;
