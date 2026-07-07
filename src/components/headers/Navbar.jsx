import { Link } from "react-router-dom";

const Navbar = ({ toggle, setToggle }) => {
  return (
    <div className="nav-wrap">
      <nav className="navbar" style={{ left: toggle && "0px" }}>
        <ul className="navbar-links">
          <li className="navbar-link" onClick={() => setToggle(false)}>
            <Link to={"/"}> Home</Link>
          </li>
          <span className="navbar-link-span "></span>
          <li className="navbar-link" onClick={() => setToggle(false)}>
            <Link to={"/authors"}> Authors</Link>
          </li>
          <span className="navbar-link-span "></span>
          <li className="navbar-link" onClick={() => setToggle(false)}>
            <Link to={"/about"}> About</Link>
          </li>
          <span className="navbar-link-span "></span>
          <li className="navbar-link" onClick={() => setToggle(false)}>
            <Link to={"register"}>Register</Link>
          </li>
          <span className="navbar-link-span "></span>
          <li className="navbar-link" onClick={() => setToggle(false)}>
            <Link to={"/contact"}> Contact</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};
export default Navbar;
