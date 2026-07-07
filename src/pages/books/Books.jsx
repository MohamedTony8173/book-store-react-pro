import { useParams } from "react-router-dom";
import { books } from "../../data/books";
import Rating from "../../components/bookSlider/Rating";
import { MdInsertPageBreak } from "react-icons/md";
import { IoLanguageSharp } from "react-icons/io5";
import { BsCalendarDateFill } from "react-icons/bs";
import "./books.css";
import { useContext, useState } from "react";
import CartContext from "../../cartContext/cartContext";

const Books = () => {
  const { id } = useParams();
  const book = books.find((b) => b.id === +id); // + parseInt
  const { addToCart } = useContext(CartContext);
  const [qty, setQty] = useState(1);
  return (
    <div className="book">
      <div className="book-content">
        <img
          src={`/books/${book.image}`}
          alt={book.title}
          className="book-image"
        />
        <div className="book-content-info">
          <h2 className="book-title">{book.title}</h2>
          <div className="author-wrap">
            By <span className="book-author">{book.author}</span> (
            <span className="author">Author</span>)
          </div>
          <Rating rating={book.rating} reviews={book.reviews} />
          <div className="book-price">
            <b>price </b>
            <span className="price">${book.price}</span>
          </div>
          <div className="book-add-to-cart">
            <input
              type="number"
              className="num-input"
              min={"1"}
              value={qty}
              onChange={(e) => setQty(e.target.value)}
            />
            <button
              className="add-to-cart"
              onClick={() => addToCart({ ...book, quantity: qty })}
            >
              add to cart
            </button>
          </div>
        </div>
      </div>
      <div className="wrap-desc">
        <p className="book-description">
          <span className="desc-book-head">Description</span>
          Embark on an unforgettable journey through hidden kingdoms, ancient
          mysteries, and unexpected friendships. Every chapter uncovers new
          secrets, keeping readers captivated until the very last page. A
          perfect adventure for dreamers of all ages.
        </p>
        <div className="book-icons">
          <div className="book-icon">
            <small>Print Length</small>
            <MdInsertPageBreak />
            <b>{book.printLength} pages</b>
          </div>{" "}
          <div className="book-icon">
            <small>Language</small>
            <IoLanguageSharp />
            <b>{book.language}</b>
          </div>{" "}
          <div className="book-icon">
            <small>Publication Date</small>
            <BsCalendarDateFill />
            <b>{book.PublicationDate}</b>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Books;
