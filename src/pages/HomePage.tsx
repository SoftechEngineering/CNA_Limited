import { useEffect, useState } from 'react';
import ReactFullpage from '@fullpage/react-fullpage';
import Header from '../components/Header/Header';
import Banner from '../components/Banner/Banner';
import News from '../components/News/News';
import MobileNews from '../components/News/MobileNews';
import Portfolio from '../components/Portfolio/Portfolio';
import CorporateCulture from '../components/CorporateCulture/CorporateCulture';
import SocialResponsibility from '../components/SocialResponsibility/SocialResponsibility';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';

const HomePage = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const anchors = ['firstPage', 'secondPage', 'thirdPage', 'fourthPage', 'lastPage'];

  return (
    <div className="wrapper index" id="wrapper">
      <Header />
      <ReactFullpage
        anchors={anchors}
        navigation={false}
        navigationPosition="right"
        scrollingSpeed={700}
        css3={true}
        easingcss3="ease"
        scrollBar={false}
        fitToSection={true}
        fitToSectionDelay={1000}
        scrollOverflow={true}
        sectionsColor={['#f9fbfc', '#fff', '#fff', '#fff', '#e8e8ea']}
        credits={{ enabled: false, label: '', position: 'right' }}
        onLeave={(_origin, destination) => {
          if (destination.index > 0) {
            document.querySelector('#wrapper > .header')?.classList.add('lite');
          } else {
            document.querySelector('#wrapper > .header')?.classList.remove('lite');
          }
        }}
        render={() => {
          return (
            <ReactFullpage.Wrapper>
              {/* Section 1: Banner & News */}
              <div className="section section1">
                <div className="page-warp">
                  <Banner />
                  <div className="section-content">
                    {!isMobile && <News />}
                  </div>
                  {isMobile && <MobileNews />}
                </div>
              </div>

              {/* Section 2: Portfolio */}
              <div className="section section2">
                <Portfolio />
              </div>

              {/* Section 3: Corporate Culture */}
              <div className="section section3">
                <CorporateCulture />
              </div>

              {/* Section 4: Social Responsibility */}
              <div className="section section4">
                <SocialResponsibility />
              </div>

              {/* Section 5: Contact & Footer */}
              <div className="section section5 fp-auto-height">
                <div className="page-warp">
                  <Contact />
                </div>
                <Footer />
              </div>
            </ReactFullpage.Wrapper>
          );
        }}
      />
    </div>
  );
};

export default HomePage;
