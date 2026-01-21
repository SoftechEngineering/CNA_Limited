import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
// @ts-ignore - CSS imports
import 'swiper/css';
// @ts-ignore - CSS imports
import 'swiper/css/navigation';
// @ts-ignore - CSS imports
import 'swiper/css/pagination';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import DiversifiedPortfolioSidebar from '../../components/DiversifiedPortfolioSidebar/DiversifiedPortfolioSidebar';
import '../../styles/diversified-portfolio.css';

const ElectricalServicePage = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  // Images for Electrical Service slider
  const sliderImages = [
    { src: '/images/elcetricali_1.svg', alt: 'Electrical Systems', label: 'Electrical Systems' },
    { src: '/images/elcetricali_2.svg', alt: 'Power Distribution', label: 'Power Distribution' },
    { src: '/images/elcetricali_3.svg', alt: 'Electrical Projects', label: 'Electrical Projects' },
    { src: '/images/elcetricali_4.svg', alt: 'CNA Electrification', label: 'CNA Electrification' },
  ];

  return (
    <div className="wrapper" id="wrapper">
      <Header />
      <div id="full_bg"></div>

      <div className="today-top-wrap">
        <div className="today-banner">
          <div className="today-con">
            <div className="today-banner-date">
              <img 
                src="/images/diversified_02.svg" 
                style={{ height: '450px', objectFit: 'cover' }} 
                alt="Diversified Portfolio" 
                className="tod-banner" 
              />
            </div>
            <div className="today-text">
              <div className="today-text-date">
                <h3>Diversified Portfolio</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="today-con-wrap">
        <div className="to-opacity-bg">
          <div className="multivar clearfix">
            <p className="position-tit" style={{ marginBottom: '15px', width: '100%', whiteSpace: 'nowrap' }}>
              <Link to="/" title="Home">Home</Link>
              <span>/</span>
              <Link to="/diversified-portfolio/comprehensive-design-service">Diversified Portfolio</Link>
              <span>/</span>
              <a href="#" title="Electrical Service">Electrical Service</a>
              <span>/</span>
              <a href="#" title="CNA Electrification Service">CNA Electrification Service</a>
            </p>
            
            <DiversifiedPortfolioSidebar />

            <div className="multivar-r fl">
              <h2 className="mul-r-tit" style={{ marginTop: '20px' }}>
                CNA Electrification Service
                <span style={{ display: 'block', width: '360px', height: '3px', backgroundColor: 'blue', marginTop: '5px' }}></span>
              </h2>

              <div className="yh-business" style={{ position: 'relative' }}>
                <Swiper
                  className="bus-list-con modern-slider"
                  modules={[Navigation, Pagination]}
                  navigation={{
                    nextEl: '.modern-slider-next',
                    prevEl: '.modern-slider-prev',
                  }}
                  pagination={{
                    clickable: true,
                    type: 'bullets',
                  }}
                  slidesPerView={1}
                  spaceBetween={0}
                  onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                  }}
                >
                  {sliderImages.map((image, index) => (
                    <SwiperSlide key={index}>
                      <div className="busItem" style={{ position: 'relative' }}>
                        <img 
                          src={image.src} 
                          alt={image.alt} 
                          style={{ borderRadius: '6px', width: '100%', height: 'auto', display: 'block' }} 
                        />
                        <p style={{ borderRadius: '6px', marginTop: '10px', textAlign: 'center', color: '#333', fontSize: '14px' }}>{image.label}</p>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                <button className="modern-slider-prev" aria-label="Previous slide">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <button className="modern-slider-next" aria-label="Next slide">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

              <p className="zxyh-js" style={{ marginBottom: '10px', color: '#000' }}>
                CNA offers comprehensive electrification solutions designed to meet the demands of modern infrastructure and strategic developments. Our services ensure safe, efficient and reliable electrical systems from initial planning and design to installation, commissioning and long term operations.
                With strict adherence to international safety standards, our team manages all phases of electrical works, including power distribution, lighting systems, grounding, earthing and low-voltage/medium-voltage networks. We conduct detailed inspections, performance evaluations and preventive maintenance to ensure uninterrupted operations and system longevity.
                CNA also supports energy efficient upgrades, system optimization and integration of advanced technologies to reduce operational costs and enhance overall system performance. Through precise coordination with contractors and project stakeholders, we ensure timely execution, quality workmanship and compliance with all regulatory requirements.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ElectricalServicePage;
