import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
// @ts-ignore - CSS imports
import 'swiper/css';
// @ts-ignore - CSS imports
import 'swiper/css/pagination';
import { bannerSlides } from '../../data/sliderData';
import './Banner.css';

const Banner = () => {

  return (
    <div className="index-banner-warp">
      <Swiper
        className="index-banner"
        modules={[Pagination, Autoplay]}
        pagination={{
          clickable: true,
          el: '.index-banner-pagination'
        }}
        autoplay={{
          delay: 6300,
          disableOnInteraction: false
        }}
        speed={500}
        spaceBetween={30}
        loop={true}
      >
        {bannerSlides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="banner-bg">
              <a href={slide.link || ''}>
                <img
                  src={slide.desktopImage}
                  alt={slide.imageAlt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : undefined}
                />
              </a>
            </div>
            <div className="banner-bg-mobile">
              <a href={slide.link || ''}>
                <img
                  src={slide.mobileImage}
                  alt={slide.imageAlt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </a>
            </div>
            <div className="banner-cont-txt">
              <p className="banner-cont-txt-tit"></p>
              <p className=""></p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="swiper-pagination index-banner-pagination"></div>
    </div>
  );
};

export default Banner;
