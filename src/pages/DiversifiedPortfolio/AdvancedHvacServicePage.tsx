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

const AdvancedHvacServicePage = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  // Images for Advanced HVAC Service slider
  const sliderImages = [
    { src: '/images/hvac_1.svg', alt: 'HVAC Systems', label: 'HVAC Systems' },
    { src: '/images/hvac_2.svg', alt: 'HVAC Solutions', label: 'HVAC Solutions' },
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
              <a href="#" title="Advanced HVAC Service">Advanced HVAC Service</a>
              <span>/</span>
              <a href="#" title="CNA Heating, Ventilation, & Air Conditioning">CNA Heating, Ventilation, & Air Conditioning</a>
            </p>
            
            <DiversifiedPortfolioSidebar />

            <div className="multivar-r fl">
              <h2 className="mul-r-tit" style={{ marginTop: '20px' }}>
                Advanced HVAC Service
                <span style={{ display: 'block', width: '100%', maxWidth: '450px', height: '3px', backgroundColor: 'blue', marginTop: '5px' }}></span>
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
                CNA provides specialized HVAC services that ensure every system is expertly designed, installed and operated to the highest technical standards. Our team manages the complete design process with a focus on system performance, reliability and long term sustainability. Through rigorous quality control, we verify that all HVAC components and installations fully meet project specifications, operational demands and established industry best practices. This meticulous oversight minimizes potential issues, optimizes system functionality and extends equipment lifespan. In addition to system monitoring. CNA offers tailored energy efficiency solutions that significantly reduce operating costs and environmental impact. We evaluate system performance to identify optimization opportunities, recommending targeted upgrades or adjustments that enhance overall efficiency. CNA also ensures full compliance with local and international regulations, providing clients with confidence that their HVAC systems meet essential safety, environmental and performance standards. Together these services support high performing, compliant and cost-effective HVAC systems across all project types.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AdvancedHvacServicePage;
