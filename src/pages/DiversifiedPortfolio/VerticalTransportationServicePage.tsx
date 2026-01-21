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

const VerticalTransportationServicePage = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  // Images for Vertical Transportation Service slider
  const sliderImages = [
    { src: '/images/vertical_1.svg', alt: 'Elevator Systems', label: 'Elevator Systems' },
    { src: '/images/vertical_02.svg', alt: 'Escalator Systems', label: 'Escalator Systems' },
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
              <a href="#" title="Vertical Transportation Service">Vertical Transportation Service</a>
              <span>/</span>
              <a href="#" title="CNA Elevators / Escalators">CNA Elevators / Escalators</a>
            </p>
            
            <DiversifiedPortfolioSidebar />

            <div className="multivar-r fl">
              <h2 className="mul-r-tit" style={{ marginTop: '20px' }}>
                CNA Vertical Transportation Service
                <span style={{ display: 'block', width: '480px', height: '3px', backgroundColor: 'blue', marginTop: '5px' }}></span>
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
                CNA delivers specialized support for elevator and escalator systems, ensuring they remain safe, reliable and efficiently managed. Our team enforces strict safety compliance, overseeing all installation, testing and maintenance activities in alignment with international standards and regulatory requirements.
                With strong technical expertise, we assess system performance, identify issues proactively and ensure all components function seamlessly. CNA also leads modernization initiatives upgrading outdated systems to enhance safety, energy efficiency and passenger comfort. Whether refurbishing existing equipment or integrating advanced technologies, we ensure optimal functionality with minimal operational disruption.
                Through structured installation management, our professionals coordinate contractors, schedules, inspections and quality checks to deliver smooth project execution.
                CNA's services enable clients to maintain high performance, compliant and future ready vertical transportation systems.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default VerticalTransportationServicePage;
