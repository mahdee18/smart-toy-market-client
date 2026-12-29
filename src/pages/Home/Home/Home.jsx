import useTitle from "../../../hooks/useTitle";
import { Carousel2 } from "../Slider/Carousel2";
import Facilities from "../Facilities/Facilities";
import Category from "../Category/Category";
import GallerySection from "../GallerySection/GallerySection";
import Discount from "../../Discount/Discount";
import ParralaxBanner from "../ParralaxBanner/ParralaxBanner";
import Testimonials from "../Testimonials/Testimonials";
import CallToAction from "../CallToAction/CallToAction";
import NewsLetter from "../NewsLetter/NewsLetter";

export default function Home() {
  useTitle("Smart Toy Market — Curated STEM & Educational Toys");

  return (
    <div className="space-y-20 pb-8 sm:space-y-24">
      <Carousel2 />
      <Facilities />
      <Category />
      <GallerySection />
      <Discount />
      <ParralaxBanner />
      <Testimonials />
      <CallToAction />
      <NewsLetter />
    </div>
  );
}