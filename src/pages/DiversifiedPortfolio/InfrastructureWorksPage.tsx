import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import DiversifiedPortfolioSidebar from '../../components/DiversifiedPortfolioSidebar/DiversifiedPortfolioSidebar';
import '../../styles/diversified-portfolio.css';

const InfrastructureWorksPage = () => {
  const swiperRefs = useRef<any[]>([]);

  useEffect(() => {
    // Accordion functionality is now handled by DiversifiedPortfolioSidebar component

    // Initialize all Swipers if available
    if (typeof window !== 'undefined' && (window as any).Swiper) {
      try {
        const Swiper = (window as any).Swiper;
        const swiperContainers = document.querySelectorAll('.bus-list-con');
        
        swiperContainers.forEach((container, index) => {
          const containerEl = container as HTMLElement;
          const nextBtn = containerEl.querySelector('.bus-next-btn') as HTMLElement;
          const prevBtn = containerEl.querySelector('.bus-prev-btn') as HTMLElement;
          const pagination = containerEl.querySelector('.swiper-pagination') as HTMLElement;
          
          const swiperInstance = new Swiper(containerEl, {
            paginationClickable: true,
            nextButton: nextBtn,
            prevButton: prevBtn,
            slidesPerView: 1,
            calculateHeight: true,
            spaceBetween: 30,
            pagination: pagination,
            paginationType: 'fraction',
          });
          swiperRefs.current[index] = swiperInstance;
        });
      } catch (e) {
        console.error('Swiper initialization error:', e);
      }
    }

    return () => {
      // Cleanup all Swipers
      swiperRefs.current.forEach((swiper) => {
        if (swiper) {
          swiper.destroy(true, true);
        }
      });
    };
  }, []);

  return (
    <div className="wrapper" id="wrapper">
      <Header />
      <div id="full_bg"></div>

      <div className="today-top-wrap">
        <div className="today-banner">
          <div className="today-con">
            <div className="today-banner-date">
              <img src="/images/diversified_02.svg" style={{ height: '450px', objectFit: 'cover' }} alt="CITIC Group Image" className="tod-banner" />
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
          <div className="infrastructure-page-layout">
            <p className="position-tit" style={{ marginBottom: '15px', width: '100%', whiteSpace: 'nowrap', padding: '0 24px' }}>
              <Link to="/" title="Home">Home</Link>
              <span>/</span>
              <Link to="/diversified-portfolio/comprehensive-design-service">Diversified Portfolio</Link>
              <span>/</span>
              <Link to="/diversified-portfolio/infrastructure-works" title="Infrastructure Works">Infrastructure Works</Link>
              <span>/</span>
              <Link to="/diversified-portfolio/infrastructure-works" title="CNA Projects">CNA Projects</Link>
            </p>
            
            <div className="infrastructure-content-wrapper">
              <aside className="infrastructure-sidebar">
                <DiversifiedPortfolioSidebar />
              </aside>
              
              <main className="infrastructure-main-content">
                <article className="infrastructure-project-card">
                  <h1 className="infrastructure-project-title">Construction of Hanger for SAAB 2000 at PAF Base Minhas</h1>
                  <div className="infrastructure-title-underline"></div>

                  <div className="infrastructure-project-image-wrapper">
                    <img src="/images/infra_01.svg" alt="Construction of Hanger for SAAB 2000" className="infrastructure-project-image" />
                  </div>

                  <div className="infrastructure-project-description">
                    <p>Successfully delivered a state-of-the-art hangar facility for the SAAB 2000 aircraft at PAF Base Minhas, demonstrating our capability to execute complex and technically demanding military infrastructure projects. This facility was designed and constructed with precision engineering standards to ensure the safe housing, maintenance, and operational readiness of the aircraft.</p>
                    <p>The completion of this project highlights our strong commitment to quality, innovation, and efficiency. It also reflects our dedication to supporting the specialized requirements of the Military Engineering Services by providing reliable, high-performance infrastructure solutions. Through this achievement, CNA reinforces its role as a trusted partner in delivering mission-critical projects for defense and aviation sectors.</p>
                  </div>
                </article>

                <article className="infrastructure-project-card">
                  <h1 className="infrastructure-project-title">Construction of Apartment Building at DHA Phase III, Islamabad (MAGAN)</h1>
                  <div className="infrastructure-title-underline"></div>

                  <div className="infrastructure-project-image-wrapper">
                    <img src="/images/infra_02.svg" alt="Construction of Apartment Building" className="infrastructure-project-image" />
                  </div>

                  <div className="infrastructure-project-description">
                    <p>Currently engaged in the prestigious construction of a modern apartment building at DHA Phase III, Islamabad (MAGAN). This project exemplifies our dedication to delivering high-end residential developments that blend engineering excellence with contemporary architectural design. With a focus on durability, functionality, and aesthetic appeal, we are creating a living environment that meets the expectations of modern urban lifestyles.</p>
                    <p>Our involvement in this project highlights our commitment to innovation and quality at every stage—from structural planning and material selection to advanced construction techniques. Located in one of the prime areas of the capital city, this development is set to redefine urban living by providing residents with a sophisticated, comfortable, and future-ready living space. Through this project, CNA continues to set new benchmarks in residential construction and urban development.</p>
                  </div>
                </article>

                <article className="infrastructure-project-card">
                  <h1 className="infrastructure-project-title">Construction of 1 x Block of 16 x D Type Flats (B+G+7) at HIT Taxila</h1>
                  <div className="infrastructure-title-underline"></div>

                  <div className="infrastructure-project-image-wrapper">
                    <img src="/images/infra_03.svg" alt="Construction of Flats at HIT Taxila" className="infrastructure-project-image" />
                  </div>

                  <div className="infrastructure-project-description">
                    <p>Successfully managed and executed the construction of one block comprising 16 D-Type flats at HIT Taxila, overseeing the entire development from the basement up to the seventh floor. The project was completed with strict adherence to high-quality construction standards, safety protocols, and the specified timelines.</p>
                    <p>This achievement highlights CNA Engineering and Services' strong capabilities in project planning, structural execution, and construction management. By delivering the project efficiently and within all defined parameters, we demonstrated our expertise in handling complex residential structures and our commitment to excellence in engineering and client satisfaction.</p>
                  </div>
                </article>

                <article className="infrastructure-project-card">
                  <h1 className="infrastructure-project-title">Construction of Army Welfare Trust Lake resort, near Attabad Lake, Hunza</h1>
                  <div className="infrastructure-title-underline"></div>

                  <div className="infrastructure-project-image-wrapper">
                    <img src="/images/infra_04.svg" alt="Army Welfare Trust Lake resort" className="infrastructure-project-image" />
                  </div>

                  <div className="infrastructure-project-description">
                    <p>Successfully managed and executed the construction of a block consisting of 16 D-Type flats at HIT Taxila, overseeing the development from the basement to the seventh floor. The project was carried out with strict adherence to high-quality construction standards, safety protocols, and the scheduled timelines, ensuring a smooth and efficient workflow throughout every phase of construction.</p>
                    <p>This accomplishment reflects CNA Engineering and Services' expertise in project planning, structural execution, and overall construction management. By completing the project efficiently and within all defined specifications, we demonstrated our ability to handle complex residential structures while maintaining a strong commitment to engineering excellence and client satisfaction.</p>
                  </div>
                </article>

                <article className="infrastructure-project-card">
                  <h1 className="infrastructure-project-title">Construction of main entrance, fcs building & library at ndu islamabad</h1>
                  <div className="infrastructure-title-underline"></div>

                  <div className="infrastructure-project-image-wrapper">
                    <img src="/images/infra_05.svg" alt="NDU Islamabad Main Entrance" className="infrastructure-project-image" />
                  </div>

                  <div className="infrastructure-project-description">
                    <p>Successfully executed the construction of NDU Islamabad's Main Entrance, FCS Building, and Library, demonstrating CNA Engineering Services' ability to deliver sophisticated and functional academic spaces. The project was carried out with precision, ensuring seamless coordination between architectural design and structural execution.</p>
                    <p>This accomplishment highlights CNA Engineering Services' excellence in project management, precision engineering, and architectural innovation. By integrating these key facilities into the National Defence University campus, we enhanced its infrastructure while reinforcing our commitment to high-quality, impactful, and sustainable construction solutions.</p>
                  </div>

                  <div className="infrastructure-explore-button-wrapper">
                    <a href="/pdf/CNA Projects.pdf" className="infrastructure-explore-button" target="_blank" rel="noopener noreferrer">
                      Explore more
                    </a>
                  </div>
                </article>
              </main>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default InfrastructureWorksPage;
