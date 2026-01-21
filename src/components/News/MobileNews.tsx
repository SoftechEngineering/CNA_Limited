import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
// @ts-ignore - CSS imports
import 'swiper/css';
// @ts-ignore - CSS imports
import 'swiper/css/pagination';
import { newsItems } from '../../data/sliderData';
import './News.css';

const MobileNews = () => {
  return (
    <div className="section-content-m mobile-content-el">
      <div className="m-section-menu m-zhongxin-news">
        <p>
          <a href="#">
            <span className="tit">CNA NEWS</span>
            <i></i>
          </a>
        </p>
      </div>
      <div className="m-section-news-list">
        <Swiper
          className="m-news-slider"
          id="m-news-slider1"
          modules={[Pagination]}
          pagination={{
            el: '.m-index-new-pagination'
          }}
        >
          {newsItems.slice(0, 3).map((item, index) => (
            <SwiperSlide key={index}>
              <div className="m-news-cont new">
                <p className="m-news-time">{item.date}</p>
                <p className="m-news-txt">
                  <a href="" title={item.content}>{item.content}</a>
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="swiper-pagination m-index-new-pagination"></div>
      </div>
    </div>
  );
};

export default MobileNews;
