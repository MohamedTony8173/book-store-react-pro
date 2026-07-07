import "./footer.css";
import FooterLinks from "./FooterLinks";

import SocialMedia from "./SocialMedia";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-wrap">
        <SocialMedia />
        <FooterLinks />
      </div>
    </footer>
  );
};
export default Footer;
