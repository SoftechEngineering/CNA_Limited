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

const ComprehensiveDesignServicePage = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  // Images for Comprehensive Design Service slider
  const sliderImages = [
    { src: '/images/comprihensive_1.svg', alt: 'Comprehensive Design Service', label: 'Comprehensive Design Service' },
    { src: '/images/comprehensive_2.svg', alt: 'Comprehensive Design Service', label: 'Comprehensive Design Service' },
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
              <a href="#" title="Comprehensive Design Service">Comprehensive Design Service</a>
              <span>/</span>
              <a href="#" title="CNA Comprehensive Design Service">CNA Comprehensive Design Service</a>
            </p>
            
            <DiversifiedPortfolioSidebar />

            <div className="multivar-r fl">
              <h2 style={{ display: 'inline-block', fontSize: '38px', color: '#333', marginTop: '20px', marginBottom: '20px' }}>
                Comprehensive Design Service
                <span style={{ display: 'block', width: '100%', maxWidth: '700px', height: '3px', backgroundColor: 'blue', marginTop: '5px' }}></span>
              </h2>

              <div className="yh-business" style={{ position: 'relative', marginBottom: '0', paddingBottom: '0' }}>
                <div className="slider-wrapper" style={{ position: 'relative', width: '100%', display: 'block', marginBottom: '0', paddingBottom: '0' }}>
                  <div style={{ position: 'relative', width: '100%', marginBottom: '0', paddingBottom: '0' }}>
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
                      style={{ marginBottom: '0', marginTop: '0', paddingBottom: '0', paddingTop: '0' }}
                      onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                      }}
                    >
                      {sliderImages.map((image, index) => (
                        <SwiperSlide key={index}>
                          <div className="busItem" style={{ position: 'relative', marginBottom: '0' }}>
                            <div className="slider-image-container" style={{ position: 'relative', width: '100%', marginBottom: '0' }}>
                              <img 
                                src={image.src} 
                                alt={image.alt} 
                                style={{ borderRadius: '6px', width: '100%', height: 'auto', display: 'block', marginBottom: '0' }} 
                              />
                            </div>
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                    <button 
                      className="modern-slider-prev" 
                      aria-label="Previous slide"
                      style={{ 
                        position: 'absolute',
                        top: '50%',
                        left: '15px',
                        transform: 'translateY(-50%)',
                        zIndex: 10,
                        width: '40px',
                        height: '40px',
                        background: 'rgba(255, 255, 255, 0.9)',
                        border: 'none',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                        transition: 'all 0.3s ease',
                        color: '#333',
                        margin: 0,
                        padding: 0
                      }}
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                    <button 
                      className="modern-slider-next" 
                      aria-label="Next slide"
                      style={{ 
                        position: 'absolute',
                        top: '50%',
                        right: '15px',
                        transform: 'translateY(-50%)',
                        zIndex: 10,
                        width: '40px',
                        height: '40px',
                        background: 'rgba(255, 255, 255, 0.9)',
                        border: 'none',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                        transition: 'all 0.3s ease',
                        color: '#333',
                        margin: 0,
                        padding: 0
                      }}
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <p className="zxyh-js" style={{ marginTop: '0', marginBottom: '10px', color: '#000', textAlign: 'justify' }}>
                CNA offers comprehensive design services that encompass the full spectrum of project planning, technical studies and engineering development. Our approach includes detailed feasibility assessments, conceptual and preliminary design, basic engineering and coordination of multi disciplinary inputs to establish a strong and reliable foundation for project execution. By integrating innovative design principles, industry best practices and advanced engineering tools, we ensure that every project is optimized for performance, safety, sustainability and cost efficiency. Through careful evaluation of client requirements and site conditions. CNA delivers developed, practical and future ready design solutions that support seamless implementation and operational success.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ComprehensiveDesignServicePage;
