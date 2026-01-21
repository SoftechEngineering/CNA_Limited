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

const AdvancedSupervisionServicePage = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  // Images for Advanced Supervision Service slider
  const sliderImages = [
    { src: '/images/BTM.avif', alt: 'Construction Supervision', label: 'Advanced Supervision Service' },
    { src: '/images/advance_02.svg', alt: 'Advanced Supervision', label: 'Advanced Supervision' },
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
              <a href="#" title="Advanced Supervision Service">Advanced Supervision Service</a>
              <span>/</span>
              <a href="#" title="CNA Construction supervision activities">CNA Construction supervision activities</a>
            </p>
            
            <DiversifiedPortfolioSidebar />

            <div className="multivar-r fl">
              <h2 className="mul-r-tit" style={{ marginTop: '20px' }}>
                Advanced Supervision Service
                <span style={{ display: 'block', width: '100%', maxWidth: '400px', height: '3px', backgroundColor: 'blue', marginTop: '5px' }}></span>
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

              <p className="zxyh-js" style={{ marginBottom: '20px', color: '#000', textAlign: 'justify' }}>
                CNA provides comprehensive construction supervision services to ensure every project is delivered safely, efficiently and fully in line with approved specifications. Our team manages all aspects of site coordination, maintaining seamless communication between contractors, suppliers and stakeholders. We oversee project scheduling, field activity monitoring and workflow control to keep progress on track, proactively resolving issues to prevent delays and ensure uninterrupted operations. CNA also delivers professional supervision, certification and reporting services that uphold the highest standards of quality and compliance. 

                Our certification process verifies that all executed work meets regulatory requirements and project expectations, while structured and transparent reporting keeps clients fully informed through accurate updates on progress, risks and performance. Together, these capabilities provide strong project governance and support the successful, reliable completion of construction projects with confidence.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AdvancedSupervisionServicePage;
