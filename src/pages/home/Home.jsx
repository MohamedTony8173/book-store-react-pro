import Slider from "../../components/slider/Slider";
import { books } from "../../data/books";
import BookSlider from "../../components/bookSlider/BookSlider";
import HeadingTitle from "../../components/bookSlider/heading/HeadingTitle";
import Services from "../../components/services/Services";

const Home = () => {
  return (
    <div>
      <Slider />
      <Services />
      <HeadingTitle title="Most Gifted" />
      <BookSlider data={books} />
      <HeadingTitle title="Best Seller" />
      <BookSlider data={books} />
      <HeadingTitle title="Wished List" />
      <BookSlider data={books} />
    </div>
  );
};
export default Home;
