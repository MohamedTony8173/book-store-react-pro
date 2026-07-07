import { FaSquareInstagram } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoLinkedin } from "react-icons/io5";
import { IoLogoYoutube } from "react-icons/io";
const SocialMedia = () => {
  return (
    <div className="footer-social-media">
      <div className="footer-social-media-text">follow us on social media</div>
      <div className="footer-social-media-icons">
        <div className="footer-social-media-icon">
          <FaSquareInstagram />
        </div>{" "}
        <div className="footer-social-media-icon">
          <FaXTwitter />
        </div>{" "}
        <div className="footer-social-media-icon">
          <IoLogoLinkedin />
        </div>{" "}
        <div className="footer-social-media-icon">
          <IoLogoYoutube />
        </div>
      </div>
    </div>
  );
};
export default SocialMedia;
