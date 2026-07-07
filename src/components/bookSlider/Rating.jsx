import { FaStar } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa";
import { FaStarHalfStroke } from "react-icons/fa6";
import "./bookSlider.css";
const Rating = ({ rating, reviews }) => {
  return (
    <div className="rating">
      {rating >= 1 ? (
        <FaStar className="star" />
      ) : rating >= 0.5 ? (
        <FaStarHalfStroke className="star" />
      ) : (
        <FaRegStar className="star" />
      )}
      {rating >= 2 ? (
        <FaStar className="star" />
      ) : rating >= 1.5 ? (
        <FaStarHalfStroke className="star" />
      ) : (
        <FaRegStar className="star" />
      )}
      {rating >= 3 ? (
        <FaStar className="star" />
      ) : rating >= 2.5 ? (
        <FaStarHalfStroke className="star" />
      ) : (
        <FaRegStar className="star" />
      )}
      {rating >= 4 ? (
        <FaStar className="star" />
      ) : rating >= 3.5 ? (
        <FaStarHalfStroke className="star" />
      ) : (
        <FaRegStar className="star" />
      )}{" "}
      {rating >= 5 ? (
        <FaStar className="star" />
      ) : rating >= 4.5 ? (
        <FaStarHalfStroke className="star" />
      ) : (
        <FaRegStar className="star" />
      )}
      <div className="rating-container-star-review">
        <small className="span-reviews">
          {reviews} <span className="span-review">reviews</span>
        </small>
      </div>
    </div>
  );
};
export default Rating;
