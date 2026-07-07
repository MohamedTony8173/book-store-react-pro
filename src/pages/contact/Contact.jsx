import "./contact.css";
import { FaMapLocation } from "react-icons/fa6";
import { BsFillTelephoneForwardFill } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import book3 from "../../assets/images/book3.png";

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="contact-wrapper">
        <div className="contact-item">
          <div className="contact-item-icon">
            <FaMapLocation className="house" />
          </div>
          <p className="contact-item-text">
            egypt - alexandria - al_Khalifa st
          </p>
        </div>{" "}
        <div className="contact-item">
          <div className="contact-item-icon">
            <BsFillTelephoneForwardFill className="telephone" />
          </div>
          <p className="contact-item-text">020 1031078173</p>
        </div>{" "}
        <div className="contact-item">
          <div className="contact-item-icon">
            <MdEmail className="house" />
          </div>
          <p className="contact-item-text">mahmedtony12@gmail.com</p>
        </div>
      </div>
      <div className="form-container-">
        <form className="contact-form">
          <h2 className="contact-form-title">Contact us</h2>
          <div className="form-b">
            <label htmlFor="email">email</label>
            <input type="email" name="email" id="email" />
          </div>{" "}
          <div className="form-b">
            <label htmlFor="subject">subject</label>
            <input type="text" name="subject" id="subject" />
          </div>{" "}
          <div className="form-b">
            <label htmlFor="message">message</label>
            <textarea name="message" id="message" rows={5}></textarea>
          </div>{" "}
          <div className="form-b">
            <button className="btn-contact">send message</button>
          </div>
        </form>
        <div className="right-contact">
          <img src={book3} alt="book" />
        </div>
      </div>
    </div>
  );
};
export default Contact;
