import { Helmet } from "react-helmet-async";
import Banner from "../banner/Banner";
import Boss from "../boss/Boss";
import Category from "../category/Category";
import FeaturedItem from "../featured/FeaturedItem";
import PopularMenu from "../popularMenu/PopularMenu";
import Testimonials from "../testimonials/Testimonials";

const Home = () => {
  return (
    <div>
      <Helmet>
        <title>Bistro || Home</title>
      </Helmet>
      <Banner></Banner>
      <Category></Category>
      <Boss></Boss>
      <PopularMenu></PopularMenu>
      <FeaturedItem></FeaturedItem>
      <Testimonials></Testimonials>
    </div>
  );
};

export default Home;
