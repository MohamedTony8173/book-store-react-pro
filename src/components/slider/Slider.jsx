import "./slider.css";
import fBook from "../../assets/images/book1.png";
import sBook from "../../assets/images/book2.png";
import tBook from "../../assets/images/book3.png";
import { FiChevronsLeft } from "react-icons/fi";
import { FiChevronsRight } from "react-icons/fi";
import { useState } from "react";
const Slider = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const handleSlide = (direction) => {
    if (direction === "left") {
      setSlideIndex(slideIndex > 0 ? slideIndex - 1 : 2);
    } else {
      setSlideIndex(slideIndex < 2 ? slideIndex + 1 : 0);
    }
  };
  return (
    <div className="slider-container">
      <FiChevronsLeft
        className="left-arrow"
        onClick={() => handleSlide("left")}
      />

      <div
        className="slider-warp"
        style={{ transform: `translateX(${slideIndex * -100}vw)` }}
      >
        {/* first slide */}
        <div className="slide first-slide">
          <div className="slide-img-wrap">
            <img src={fBook} alt="book" />
          </div>
          <div className="slide-info-wrap">
            <h1 className="slide-info-title">Best for independent shops</h1>
            <p className="slide-info-desc">
              Welcome to Book Store, a cozy haven for book lovers. We believe in
              the magic of the printed page and the joy of getting lost in a
              good story. Whether you are hunting for a bestseller or a hidden
              gem, our shelves are stocked with adventures waiting to be
              discovered. Grab a cup of coffee, stay a while, and find your next
              great read
            </p>
          </div>
        </div>
        {/* second slide  */}
        <div className="slide second-slide">
          <div className="slide-img-wrap">
            <img src={sBook} alt="book" />
          </div>
          <div className="slide-info-wrap">
            <h1 className="slide-info-title">Best for a neighborhood shop</h1>
            <p className="slide-info-desc">
              At Book Store, we are passionate about connecting people with
              stories. As an independent bookstore, we pride ourselves on our
              knowledgeable staff, personalized recommendations, and a warm,
              welcoming atmosphere that feels like home
            </p>
          </div>
        </div>
        {/* third slide  */}
        <div className="slide third-slide">
          <div className="slide-img-wrap">
            <img src={tBook} alt="book" />
          </div>
          <div className="slide-info-wrap">
            <h1 className="slide-info-title">
              Best for a bookstore with a cafe or events
            </h1>
            <p className="slide-info-desc">
              Welcome to Book Store, where stories come to life. We are a
              curated space for the modern reader, blending a carefully selected
              inventory of literature with a vibrant atmosphere. Join us for
              author events, book clubs, and the simple pleasure of browsing
            </p>
          </div>
        </div>
      </div>
      <FiChevronsRight
        className="right-arrow"
        onClick={() => handleSlide("right")}
      />
    </div>
  );
};
export default Slider;
