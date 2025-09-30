// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import CarouselSlide from "./CarouseSlide";
import book from "../../../assets/images/book.png";
import fashion from "../../../assets/images/fashion.png";
import technology from "../../../assets/images/technology.png";
import iphone from "../../../assets/images/swappie-iphone-13-pro-max-sierra-blue-back.avif";
import T_shirt from "../../../assets/images/photo-1521498542256-5aeb47ba2b36.jpeg";
import iphene14 from "../../../assets/images/apple-iphone-14-pro-max-1.jpg";
const HeroCarousel = () => {
  const slides = [
    {
      title: "This Fine Print Book Collections",
      subtitle: "Discount available. Grab it now!",
      image: book,
    },
    {
      title: "Exclusive Fashion Collections",
      subtitle: "A specialists label creating luxury essentials!",
      image: fashion,
    },
    {
      title: "Your Digital World, Connected.",
      subtitle: "Explore a range of devices for seamless living.",
      image: technology,
    },
    {
      title: "iPhone 13 Pro Max.",
      subtitle: "iPhone can provide subtitles, closed captions, and transcriptions so you can follow along more easily with audio and video.",
      image: iphone,
    },
    {
      title:"T-Shirt",
      subtitle:"this is Tealers",
      image:T_shirt
    },
    {
      title:"Apple iPhone 14 Pro Max",
      subtitle:" use the Visual Look Up feature by opening a photo and tapping the Info button, then the Look Up icon, to get web-based information about the image's content",
      image:iphene14
    },
  ];

  return (
    <>
      <Swiper
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <CarouselSlide
              title={slide.title}
              subtitle={slide.subtitle}
              image={slide.image}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
};

export default HeroCarousel;