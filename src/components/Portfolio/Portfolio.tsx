import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
// @ts-ignore - CSS imports
import 'swiper/css';
// @ts-ignore - CSS imports
import 'swiper/css/navigation';
import { portfolioData, mobilePortfolioData } from '../../data/sliderData';
import './Portfolio.css';

const Portfolio = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNavClick = (index: number) => {
    setActiveIndex(index);
  };

  const portfolioTitles = [
    'Comprehensive Design Service',
    'Advanced Supervision Service',
    'Advanced HVAC Service',
    'Vertical Transportation Service',
    'Electrical Service',
    'Mechanical Services'
  ];

  return (
    <>
      <div className="s2bg">
        {portfolioData.map((item, index) => (
          <img
            key={index}
            className={`blur ${index === activeIndex ? 'curr' : ''}`}
            src={item.image}
            alt={item.imageAlt}
            style={{ position: 'relative', zIndex: 1 }}
            loading="lazy"
          />
        ))}
      </div>
      <div className="section-content">
        <div className="section-txt">
          <div className="section-txt-tit">Diversified Portfolio</div>
          <p className="section-txt-p" style={{ fontSize: '15px' }}>
            CNA Engineering & Services aligns its mission with Gov. Sectors, Pakistan & International industry standards while contributing to national infrastructure development guided by a vision of "delivering high quality EPC projects and consultancy services that provide lasting value to clients." As a leading EPC contractor, our company prioritizes professionalism, integrity, fairness, fostering strong and enduring partnerships with its clients. Operating across multiple sectors including Civil and Electromechanical Works, Scheduling and executed OPEX & CAPEX, Management Services, Construction and Preliminary Design Studies. We are dedicated to delivering innovative, reliable and efficient solutions, establishing itself as a trusted and premier leading EPC contractor service provider in the region.
          </p>
        </div>
        <div className="section-nav-box clearfix pc-content-el">
          <ul className="section-nav-list-tit nav-cont-items">
            {portfolioTitles.map((title, index) => (
              <li
                key={index}
                className={index === activeIndex ? 'on' : ''}
                onClick={() => handleNavClick(index)}
              >
                <p>
                  <i></i>
                  <span>{title}</span>
                </p>
              </li>
            ))}
            <li className="nav-cont-item-bg" style={{ top: `${activeIndex * 60}px` }}></li>
          </ul>
          <ul className="section-nav-list-cont">
            {portfolioData.map((item, index) => (
              <li key={index} className={index === activeIndex ? 'on' : ''}>
                <div className="section-nav-list-imgs">
                  <Swiper
                    id={`j${index + 1}-slider`}
                    modules={[Navigation]}
                    navigation={{
                      nextEl: `.img-slider-rightBtn-${index}`,
                      prevEl: `.img-slider-leftBtn-${index}`
                    }}
                  >
                    <SwiperSlide>
                      <div className="sl-bg">
                        <img src={item.image} alt={item.imageAlt} loading="lazy" />
                      </div>
                      <p className="txt">{item.slideText}</p>
                    </SwiperSlide>
                  </Swiper>
                  <div className={`img-slider-leftBtn img-slider-btn img-slider-leftBtn-${index}`}></div>
                  <div className={`img-slider-rightBtn img-slider-btn img-slider-rightBtn-${index}`}></div>
                </div>
                <div className="section-nav-list-txt">
                  <div className="section-sub-txt">
                    <p className="tit">{item.title}</p>
                    <p>{item.description}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* Mobile Portfolio */}
      <div className="section-content-m mobile-content-el">
        <Swiper
          className="m-duoyuan-slider"
          id="m-duoyuan-slider"
          slidesPerView={1.15}
          spaceBetween={30}
          freeMode={true}
        >
          {mobilePortfolioData.map((item, index) => (
            <SwiperSlide key={index} style={{ width: '300px' }}>
              <div className="m-sl-cont">
                <div className="m-sl-img">
                  <img src={item.image} alt={item.imageAlt} loading="lazy" />
                </div>
                <div className="m-sl-txt txt-padding">
                  <p className="m-sl-tit">{item.title}</p>
                  <p className="m-sl-p">{item.description}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default Portfolio;
