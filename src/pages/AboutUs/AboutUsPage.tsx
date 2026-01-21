import { Link } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import '../../styles/aboutus.css';

const AboutUsPage = () => {
  return (
    <div className="wrapper" id="wrapper">
      <Header />
      <div id="full_bg"></div>

      <div className="public_abthed">
        <img src="/images/about_us.png" alt="About Us" />
        <h2>About Us</h2>
      </div>

      <div className="abt_cent_main">
        <div className="abt_cent_cont">
          <div className="about-us-wrap zx-wrap">
            <div className="about-us-con zx-wrap-con clearfix">
              <div className="about-con-l fl">
                <h2 className="zx-red-tit">Corporate Profile</h2>
                <div className="profile-text">
                  <p style={{ whiteSpace: 'normal', textAlign: 'justify' }}>
                    CNA Engineering & Services is a multidisciplinary engineering and construction company established in 2016, delivering comprehensive Engineering, Procurement and Construction (EPC) solutions across a wide range of sectors. The company operates as a trusted contractor and consultancy service provider, offering integrated services in civil works, electromechanical systems, construction management, IT services and preliminary design studies. With a strong focus on quality, safety and technical excellence. CNA supports the development of modern and resilient infrastructure.
                  </p>
                  <p style={{ whiteSpace: 'normal', textAlign: 'justify' }}>
                    From its early foundation in structural and architectural design, CNA has steadily expanded its capabilities to provide complete project solutions. The company combines advanced engineering practices, modern construction technologies and disciplined management systems to deliver projects efficiently and in full compliance with regulatory and international standards. CNA's expertise extends to strategic EPCC projects, BIM integration, HVAC systems, vertical transportation, electrification and complete mechanical works, enabling the successful execution of complex and mission-critical projects.
                  </p>
                  <p style={{ whiteSpace: 'normal', textAlign: 'justify' }}>
                    Over the years, CNA has strengthened its reputation through consistent performance, professional integrity and client-focused delivery. The company emphasizes innovation, sustainability and operational efficiency to create long term value for its clients and stakeholders. By investing in skilled human resources, digital engineering tools and structured project governance, CNA continues to enhance its execution capability and service quality.
                  </p>
                  <p style={{ whiteSpace: 'normal', textAlign: 'justify' }}>
                    Guided by a vision to be a leading EPC contractor with lasting client trust. CNA Engineering & Services remains committed to supporting national infrastructure development and delivering reliable, future ready engineering solutions. Through continuous improvement, strategic partnerships and adherence to the highest professional standards the company continues to grow as a dependable and progressive force in the engineering and construction industry.
                  </p>
                  <Link to="/about-us/corporate-profile" className="profile-more-btn bfd" title="Corporate Profile">
                    Read more
                  </Link>
                </div>

                <div className="about-us-history zx-wrap-con02">
                  <h3 className="his-tit zx-black-tit">History</h3>
                  <p style={{ textAlign: 'justify' }}>
                    CNA Engineering & Services was founded in 2016 with a vision to deliver high quality construction and engineering solutions. From the beginning the company set out to integrate advanced construction technologies with efficient management practices, providing clients with innovative, reliable and cost-effective outcomes. CNA initially focused on structural and architectural design, establishing a strong technical foundation that supported its gradual expansion within the construction industry.
                  </p>
                  <p style={{ textAlign: 'justify' }}>
                    As the company grew it expanded its capabilities into consultancy and construction management, offering end-to-end services for small and medium scale projects. By introducing modern construction management methodologies, CNA enhanced project scheduling, strengthened task coordination and ensured timely and efficient project delivery. Its expertise now includes design engineering, technical bid evaluations, vendor drawing reviews and comprehensive site supervision, positioning the company as a dependable partner for diverse engineering and construction assignments.
                  </p>
                  <p style={{ textAlign: 'justify' }}>
                    Beyond its core services, CNA has developed specialized competencies in strategic EPCC projects, BIM implementation, HVAC systems, elevators, escalators and complete electromechanical works with a strong emphasis on safety compliance, energy efficiency, quality assurance and regulatory adherence, the company continues to deliver sustainable and modern engineering solutions. Committed to precision, innovation and excellence, CNA consistently strengthens its reputation and meets the evolving expectations of clients across the construction sector.
                  </p>
                  <Link to="/about-us/history" className="history-more-btn bfd" title="History">
                    Read more
                  </Link>
                </div>
              </div>
              <div className="about-con-r fl">
                {/* Right column content if any */}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AboutUsPage;
