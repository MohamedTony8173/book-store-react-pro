import { FaTruck } from "react-icons/fa6";
import { IoIosGift } from "react-icons/io";
import { FaClock } from "react-icons/fa6";
import { BsFillSendFill } from "react-icons/bs";
import "./services.css";
const Services = () => {
  return (
    <div className="services">
      <div className="service-item">
        <FaTruck size={24} />
        <b>Free Shipping</b>
      </div>
      <div className="service-item">
        <IoIosGift size={24} />
        <b>Gift Card</b>
      </div>

      <div className="service-item">
        <FaClock size={24} />
        <b>7 Days Return</b>
      </div>
      <div className="service-item">
        <BsFillSendFill size={24} />
        <b>Contact Us</b>
      </div>
    </div>
  );
};
export default Services;
