import { Link } from "react-router-dom";
import Rating from "../bookSlider/Rating";
import "./modal.css";
import { IoCloseCircleSharp } from "react-icons/io5";
import { useContext, useState } from "react";
import CartContext from "../../cartContext/cartContext";

const Modal = ({ bookData, setOpenModal }) => {
  const [qty, setQty] = useState(1);
  const { addToCart } = useContext(CartContext);
  return (
    <div className="modal-container" onClick={() => setOpenModal(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <IoCloseCircleSharp
          className="close-icon"
          onClick={() => setOpenModal(false)}
        />
        <div className="modal-content-img">
          <img src={`/books/${bookData.image}`} alt={bookData.title} />
        </div>
        <div className="model-content-info">
          <h5 className="model-content-title">{bookData.title}</h5>
          <div className="model-content-info-stock">
            <b>Status: </b> {bookData.inStock ? "In Stock" : "Not In Stock"}
          </div>
          <Rating rating={bookData.rating} reviews={bookData.reviews} />
          <div className="modal-content-info-author">
            <b>Author:</b> <span className="m-author">{bookData.author}</span>
          </div>
          <div className="modal-content-info-price">
            <b>Price:</b>
            <span className="m-price">${bookData.price}</span>
          </div>
          <div className="modal-content-add-cart">
            <input
              type="number"
              min="1"
              className="model-add-cart-input"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
            />
            <button
              className="modal-add-cart"
              onClick={() => addToCart({ ...bookData, quantity: qty })}
            >
              Add To Cart
            </button>
          </div>
          <Link
            className="modal-content-info-link"
            to={`/books/${bookData.id}`}
          >
            see more details
          </Link>
        </div>
      </div>
    </div>
  );
};
export default Modal;
