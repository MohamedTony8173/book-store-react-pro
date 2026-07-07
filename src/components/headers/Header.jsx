import { useState } from "react";
import HeaderMiddle from "./HeaderMiddle";
import Navbar from "./Navbar";
import TopHeader from "./TopHeader";
import "./header.css";
const Header = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <div className="header">
      <TopHeader toggle={toggle} setToggle={setToggle} />
      <HeaderMiddle />
      <Navbar toggle={toggle} setToggle={setToggle} />
    </div>
  );
};
export default Header;
