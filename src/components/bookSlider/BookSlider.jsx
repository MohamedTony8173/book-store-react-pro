import "./bookSlider.css";
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import { RiShoppingBasket2Fill } from "react-icons/ri";
import { FaEye } from "react-icons/fa6";
import { useContext, useState } from "react";
import Rating from "./Rating";
import Modal from "../modal/Modal";
import CartContext from "../../cartContext/cartContext";

const BookSlider = ({ data }) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [openModal, setOpenModal] = useState(false);
  const [bookData, setBookData] = useState(null);
  const { addToCart } = useContext(CartContext);
  const handleModal = (book) => {
    setBookData(book);
    setOpenModal(true);
  };
  const handleSlideClick = (direction) => {
    if (direction === "left") {
      setSlideIndex(slideIndex - 1);
    } else {
      setSlideIndex(slideIndex > data.length ? 0 : slideIndex + 1);
    }
  };
  return (
    <div className="book-slider-container">
      {slideIndex > 0 && (
        <FaChevronLeft
          size={24}
          className="book-slider-left"
          onClick={() => handleSlideClick("left")}
        />
      )}
      <div
        className="book-slider-wrap"
        style={{ transform: `translateX(${slideIndex * -254}px)` }}
      >
        {data.map((item) => {
          return (
            <div className="book-slider-item" key={item.id}>
              <img
                src={`/books/${item.image}`}
                alt={item.title}
                className="book-slider-item-img"
              />
              <div className="book-wrap-info-card">
                <h2 className="book-slider-item-title"></h2>
                <div className="star-price-wrap">
                  <div className="rating">
                    <Rating rating={item.rating} reviews={item.reviews} />
                  </div>
                  <div className="book-slider-item-price">${item.price}</div>
                </div>
                <div className="book-slider-icon-wrap">
                  <FaEye
                    size={24}
                    className="eye-item"
                    onClick={() => handleModal(item)}
                  />
                  <RiShoppingBasket2Fill
                    size={24}
                    className="basket-item"
                    onClick={() => addToCart({ ...item, quantity: 1 })}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {slideIndex < data.length - 1 && (
        <FaChevronRight
          size={24}
          className="book-slider-right"
          onClick={() => handleSlideClick("right")}
        />
      )}
      {openModal && <Modal bookData={bookData} setOpenModal={setOpenModal} />}
    </div>
  );
};
export default BookSlider;
