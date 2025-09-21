// Banner.js
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const images = [
  "https://images-eu.ssl-images-amazon.com/images/G/31/img21/Books/BXJupiter25/PC_PB_Leadup_Lifestyle_DR._CB800802168_.jpg",
  "https://images-eu.ssl-images-amazon.com/images/G/31/img24/Fresh/Jup25/GW/LU_19thSept/MRL/Rv1/19th_GW_PC1x_Hero_RC._CB800988290_.jpg",
  "https://images-eu.ssl-images-amazon.com/images/G/31/img24/prime/Deals/1/Jupiter_Early-Deals_PC_hero_Non_Prime_Deals-Revealed_2x._CB800791215_.jpg",
  "https://images-eu.ssl-images-amazon.com/images/G/31/2025/GW/Jupiter/Leadup/KSD/Reveal/PC/2090537744._CB800834474_.jpg",
  "https://images-eu.ssl-images-amazon.com/images/G/31/2025/Auto/Jupiter/WD/GW/KSD/2/3000x1200_DEALS_1._CB800848327_.jpg",
  "https://images-eu.ssl-images-amazon.com/images/G/31/img21/CEPC/Jup25/MainEvent/PC_Elec1_DR_3000x1200._CB800835849_.jpg",
  "https://images-eu.ssl-images-amazon.com/images/G/31/img23/Wireless/Isha/Xiaomi/Jup25/tiles/D300618917_IN_WLD_RedmiA4_Jup25_PC_PB_Leadup_3000x1200._CB800638377_.jpg"
];

const TopCarousel = () => (
  <div className="w-full">
    <Swiper
      modules={[Autoplay, Navigation, Pagination]}
      spaceBetween={0}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000 }}
      loop={true}
      className="banner-carousel"
    >
      {images.map((img, i) => (
        <SwiperSlide key={i}>
          <img
            src={img}
            alt={`slide-${i}`}
            className="w-full h-30 sm:h-50 md:h-60 lg:h-[300px] xl:h-[400px] object-cover object-top"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
);

export default TopCarousel;
