import { HiBars4 } from "react-icons/hi2";
import { IoLogIn } from "react-icons/io5";
import { FaPhoneVolume } from "react-icons/fa6";
import { GiWhiteBook } from "react-icons/gi";
import { MdClose } from "react-icons/md";
import { Link } from "react-router-dom";
const TopHeader = ({ toggle, setToggle }) => {
  return (
    <div className="top-header">
      <div
        className="header-top-menu"
        onClick={() => setToggle((prev) => !prev)}
      >
        {toggle ? <MdClose size={34} /> : <HiBars4 size={34} />}
      </div>
      <div className="header-top-logo">
        <GiWhiteBook className="logo" />{" "}
        <span className="text-logo-top">Book Store</span>
      </div>
      <div className="header-top-phone">
        <FaPhoneVolume /> 123-435-3903
      </div>
      <div className="header-top-text">
        welcome to online <span className="color-text">book store</span>
      </div>
      <div className="header-top-link">
        <IoLogIn />
        <Link to={"/login"}>Login</Link>
      </div>
    </div>
  );
};
export default TopHeader;
