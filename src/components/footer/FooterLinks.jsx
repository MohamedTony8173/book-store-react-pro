import { BsFillGeoFill } from "react-icons/bs";
import { TbPhoneCallFilled } from "react-icons/tb";
import { IoMdMailUnread } from "react-icons/io";
import { Link } from "react-router-dom";
const FooterLinks = () => {
  return (
    <div className="footer-links-wrapper">
      <div className="footer-links-items">
        <h3 className="footer-links-items-title">useful links</h3>
        <ul className="footer-links">
          <div className="footer-link">
            <Link to={"/"}>Home</Link>
          </div>
          <div className="footer-link">
            <Link to={"/authors"}>Authors</Link>
          </div>
          <div className="footer-link">
            <Link to={"/about"}>About</Link>
          </div>
          <div className="footer-link">
            <Link to={"/contact"}>Contact</Link>
          </div>
        </ul>
      </div>{" "}
      <div className="footer-links-items">
        <h3 className="footer-links-items-title">contact information</h3>
        <div className="footer-links-item-address-wrap">
          <div className="footer-address-item">
            <BsFillGeoFill /> Egypt - alexandria
          </div>{" "}
          <div className="footer-address-item">
            <TbPhoneCallFilled /> 0200 1031078173
          </div>{" "}
          <div className="footer-address-item">
            <IoMdMailUnread /> mahmedtony12@gmail.com
          </div>
        </div>
      </div>
      <div className="footer-links-items des-footer">
        <h3 className="footer-links-items-title">about us</h3>
        <p className="footer-desc">
          Discover thousands of books across every genre. From timeless classics
          to today's bestsellers, we're here to help you find your next great
          read. Shop with confidence and enjoy a seamless reading experience.
        </p>
      </div>
    </div>
  );
};
export default FooterLinks;
