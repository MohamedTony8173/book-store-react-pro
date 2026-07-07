import "./about.css";
import { GiWhiteBook } from "react-icons/gi";
const About = () => {
  return (
    <div className="about">
      <h2 className="about-header">About us</h2>

      <p className="welcome">
        Welcome to
        <span className="header-top-logo-about">
          <span className="text-logo-top-about">
            {" "}
            <GiWhiteBook
              className="logo"
              size={20}
              style={{ color: "#adadad" }}
            />
            Book Store
          </span>
        </span>
        where every book finds its human
      </p>
      <p className="text">
        We started{" "}
        <span className="header-top-logo-about">
          <span className="text-logo-top-about">Book Store</span>
        </span>{" "}
        in [2020] with a simple mission: to build a sanctuary for stories. We
        believe that a bookstore isn't just a place that sells paper and ink;
        it’s a crossroads for ideas, a quiet corner to escape a busy world, and
        a community hub where readers can connect. Our shelves are carefully
        curated by human hands (no algorithms here!), featuring everything from
        the latest bestsellers and indie press gems to deeply loved classics and
        a vibrant children's corner. Whether you’re hunting for a thriller that
        will keep you up all night, a memoir that will change your perspective,
        or just a recommendation for a rainy afternoon, we are here to help you
        find your next great read.
      </p>
      <p className="last-p">
        Grab a spot, browse a while, and let’s talk books.
      </p>
    </div>
  );
};
export default About;
