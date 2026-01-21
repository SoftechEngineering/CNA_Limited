import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import '../../styles/corporate-culture.css';

const CorporateCulturePage = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    'Leadership philosophy',
    'Communication approach',
    'Commitment & innovation',
    'Development Vision',
    'Work Ethic'
  ];

  const tabContents = [
    {
      title: 'Leadership philosophy',
      content: (
        <>
          <p style={{ margin: '5px 0px', fontSize: '16px', textWrap: 'wrap', textAlign: 'center' }}>
            <span style={{ fontSize: '18px' }}>
              CNA Engineering leadership philosophy is grounded in clarity, accountability and forward thinking vision that drives every aspect of our EPC delivery. We believe that strong leadership is not just about directing teams it is about inspiring excellence, enabling growth and leading by example.
            </span>
          </p>
          <p style={{ margin: '5px 0px', fontSize: '16px', textWrap: 'wrap', textAlign: 'center' }}>
            <span style={{ fontSize: '18px' }}>
              Our leaders uphold the highest professional standards, ensuring that every project reflects precision, safety and integrity.
            </span>
          </p>
        </>
      )
    },
    {
      title: 'Communication approach',
      content: (
        <>
          <p>
            <span style={{ fontSize: '16px', fontStyle: 'normal', fontVariantLigatures: 'normal', fontVariantCaps: 'normal', fontWeight: '400', letterSpacing: 'normal', orphans: '2', textAlign: 'center', textIndent: '0px', textTransform: 'none', widows: '2', wordSpacing: '0px', whiteSpace: 'normal', display: 'block !important', float: 'none' }}>
              We believe that strong communication is important for successful project execution. Our communication approach is built on clarity, transparency and timely information sharing across all project stages. We maintain structured coordination between engineering, procurement, construction, QA/QC and HSE teams to ensure seamless workflow and avoid misunderstandings. Regular progress meetings, technical reporting, and real time updates keep clients fully informed and aligned with project objectives. We prioritize accurate documentation and use both digital tools and traditional channels to ensure smooth information flow.
            </span>
          </p>
          <p>
            <span style={{ fontSize: '16px', fontStyle: 'normal', fontVariantLigatures: 'normal', fontVariantCaps: 'normal', fontWeight: '400', letterSpacing: 'normal', orphans: '2', textAlign: 'center', textIndent: '0px', textTransform: 'none', widows: '2', wordSpacing: '0px', whiteSpace: 'normal', display: 'block !important', float: 'none' }}>
              Our teams are trained to communicate professionally, listen actively and respond promptly to queries or changes. By maintaining an respectful and solution focused communication culture, we strengthen teamwork, enhance decision making and build long term trust with our clients and partners.
            </span>
          </p>
        </>
      )
    },
    {
      title: 'Commitment to quality and innovation',
      content: (
        <>
          <p>
            <span style={{ fontSize: '16px', fontStyle: 'normal', fontVariantLigatures: 'normal', fontVariantCaps: 'normal', fontWeight: '400', letterSpacing: 'normal', orphans: '2', textAlign: 'center', textIndent: '0px', textTransform: 'none', widows: '2', wordSpacing: '0px', whiteSpace: 'normal', display: 'block !important', float: 'none' }}>
              Quality is embedded in every phase of our EPC operations. We follow rigorous QA/QC procedures, industry standards and international best practices to ensure that each project is delivered with precision and reliability. Our commitment to quality goes beyond compliance, we pursue continual improvement and performance excellence in all engineering, procurement and construction activities.
            </span>
          </p>
          <p>
            <span style={{ fontSize: '16px', fontStyle: 'normal', fontVariantLigatures: 'normal', fontVariantCaps: 'normal', fontWeight: '400', letterSpacing: 'normal', orphans: '2', textAlign: 'center', textIndent: '0px', textTransform: 'none', widows: '2', wordSpacing: '0px', whiteSpace: 'normal', display: 'block !important', float: 'none' }}>
              Innovation is a driving force in our approach. We adopt modern technologies, advanced engineering tools and optimized construction methodologies to enhance efficiency and reduce project timelines. Our teams stay updated with evolving industry trends to deliver solutions that are smarter and more sustainable.
            </span>
          </p>
        </>
      )
    },
    {
      title: 'CNA Development Vision',
      content: (
        <>
          <p>
            <span style={{ fontSize: '16px', fontStyle: 'normal', fontVariantLigatures: 'normal', fontVariantCaps: 'normal', fontWeight: '400', letterSpacing: 'normal', orphans: '2', textAlign: 'center', textIndent: '0px', textTransform: 'none', widows: '2', wordSpacing: '0px', whiteSpace: 'normal', display: 'block !important', float: 'none' }}>
              We take pride in contributing to Pakistan's national development through sustainable, reliable and engineering solutions. Our EPC projects directly support the growth of key sectors including infrastructure, energy, industrial development and public works. By delivering modern construction practices, employing local talent and engaging regional suppliers, we strengthen the national economy and promote skill development across communities
            </span>
          </p>
          <p>
            <span style={{ fontSize: '16px', fontStyle: 'normal', fontVariantLigatures: 'normal', fontVariantCaps: 'normal', fontWeight: '400', letterSpacing: 'normal', orphans: '2', textAlign: 'center', textIndent: '0px', textTransform: 'none', widows: '2', wordSpacing: '0px', whiteSpace: 'normal', display: 'block !important', float: 'none' }}>
              We actively participate in projects that enhance connectivity, improve public facilities and support industrial expansion, enabling long term socioeconomic progress. Our focus on safety, quality and innovation ensures that every project serves the country's future needs with resilience and efficiency. Through responsible engineering, job creation and the continuous transfer of technical knowledge, we remain committed to playing a meaningful role in Pakistan's sustainable development and prosperity.
            </span>
          </p>
        </>
      )
    },
    {
      title: 'CNA Work Ethic',
      content: (
        <>
          <p>
            <span style={{ fontSize: '16px', fontStyle: 'normal', fontVariantLigatures: 'normal', fontVariantCaps: 'normal', fontWeight: '400', letterSpacing: 'normal', orphans: '2', textAlign: 'center', textIndent: '0px', textTransform: 'none', widows: '2', wordSpacing: '0px', whiteSpace: 'normal', display: 'block !important', float: 'none' }}>
              CNA Engineering & Services upholds a strong professional work ethic that emphasizes integrity, accountability, and excellence in every aspect of our operations. Our teams are committed to delivering high-quality results through disciplined work practices, attention to detail, and a proactive approach to problem-solving. We encourage employees to take ownership of their responsibilities, demonstrate reliability, and uphold the highest standards of professionalism both on-site and in office environments.
            </span>
          </p>
          <p>
            <span style={{ fontSize: '16px', fontStyle: 'normal', fontVariantLigatures: 'normal', fontVariantCaps: 'normal', fontWeight: '400', letterSpacing: 'normal', orphans: '2', textAlign: 'center', textIndent: '0px', textTransform: 'none', widows: '2', wordSpacing: '0px', whiteSpace: 'normal', display: 'block !important', float: 'none' }}>
              CNA Engineering & Services also promotes innovation and adaptability. Our workforce is trained to embrace new technologies, follow best industry practices, and remain flexible in rapidly changing project environments. Through strong leadership guidance, continuous training, and a commitment to operational excellence, we ensure that our work ethic reflects the company's values and contributes to sustainable, long-term success.
            </span>
          </p>
        </>
      )
    }
  ];

  return (
    <div className="wrapper" id="wrapper">
      <Header />
      <div id="full_bg"></div>

      <div className="banner_party">
        <img src="/images/corporate_culture.svg" style={{ height: '450px', objectFit: 'cover' }} alt="Corporate Culture Image" className="larger" />
        <div className="banner_max_width">
          <ul>
            <li className="title">CORPORATE CULTURE</li>
          </ul>
        </div>
      </div>

      <div className="zxparty_culture">
        <div className="max_width padding_china_width">
          <p className="position-tit" style={{ width: '100%', whiteSpace: 'nowrap' }}>
            <Link to="/" title="Home">Home</Link>
            <span>/</span>
            <Link to="/corporate-culture" title="Corporate Culture">Corporate Culture</Link>
            <span>/</span>
            <Link to="/corporate-culture" title="Corporate Culture Cornerstone">Corporate Culture Cornerstone</Link>
            <span>/</span>
            <Link to="/corporate-culture" title="Corporate Culture">Corporate Culture</Link>
          </p>
          <ul className="nav_zx_left">
            <li className="title">Corporate Culture</li>
            <li className="drop_in active">
              <Link to="/corporate-culture" title="Corporate Culture">
                <i></i><span className="sub-item-indent">- Corporate Culture</span>
              </Link>
            </li>
          </ul>
          <div className="right_content">
            <h3>Corporate Culture</h3>
            
            <div className="zx_tab_box">
              <ul className="label">
                {tabs.map((tab, index) => (
                  <li
                    key={index}
                    className={activeTab === index ? 'active' : ''}
                    onClick={() => setActiveTab(index)}
                  >
                    {tab}
                  </li>
                ))}
              </ul>

              <div className="tab_content_box">
                {tabContents.map((content, index) => (
                  <div
                    key={index}
                    className="box"
                    style={{ display: activeTab === index ? 'block' : 'none' }}
                  >
                    <div className="wh-txt">
                      <h4>{content.title}</h4>
                      <span className="wh-tit-bord"></span>
                    </div>
                    {content.content}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CorporateCulturePage;
