import { FaPlus } from "react-icons/fa";
import { FaMinus } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import { CgDollar } from "react-icons/cg";
const CartItem = ({ item, addToCart, removeFromCart }) => {
  return (
    <div className="cart-item">
      <img
        src={`/books/${item.image}`}
        alt={item.title}
        className="cart-item-img"
      />
      <div className="cart-item-info">
        <div>
          <div className="cart-item-title">
            <b>Title:</b> {item.title}
          </div>
          <div className="cart-item-author">
            <b>Author:</b> {item.author}
          </div>
        </div>
        <div className="cart-wrap-qty-price">
          <small style={{ fontSize: ".9rem" }}>
            <CgDollar />
            {item.price.toFixed(2)}
          </small>
          <div className="cart-item-quantity">
            <button>
              <FaPlus
                onClick={() =>
                  addToCart({ ...item, quantity: item.quantity + 1 })
                }
              />
            </button>
            {item.quantity}
            {item.quantity > 1 ? (
              <button>
                <FaMinus
                  onClick={() =>
                    addToCart({ ...item, quantity: item.quantity - 1 })
                  }
                />
              </button>
            ) : (
              <button>
                <FaMinus disabled />
              </button>
            )}
          </div>
          <div className="cart-item-price">
            <CgDollar />
            {(item.price * item.quantity).toFixed(2)}
          </div>
          <FaTrash
            className="cart-trash"
            onClick={() => removeFromCart(item.id)}
          />
        </div>
      </div>
    </div>
  );
};
export default CartItem;
