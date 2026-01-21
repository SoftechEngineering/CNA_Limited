import './CorporateCulture.css';

const CorporateCulture = () => {
  return (
    <>
      <div className="bg">
        <img src="/images/main_corporate.svg" alt="CITIC Group Image" loading="lazy" />
      </div>
      <div className="section-content">
        <div className="section-txt">
          <div className="section-txt-tit">Corporate Culture</div>
          <p className="section-txt-p"></p>
        </div>
        <div className="section-cont-box clearfix pc-content-el">
          <div className="section-box-img">
            <div className="section-box-bg">
              <img src="/images/Employ & Work place culture.jpeg" alt="CITIC Group Image" loading="lazy" />
            </div>
          </div>
          <div className="section-box-desTxt on txt-padding">
            <p className="main-tit">Corporate Culture Cornerstone</p>
            <p className="section-box-p" style={{ fontSize: '14px' }}>
              CNA's corporate culture, grounded in integrity, professionalism, and accountability, fosters collaboration, innovation, and ethical practices. By emphasizing transparency, fairness, and employee empowerment, it drives team performance, ensures quality and safety, and strengthens client trust. This culture encourages proactive problem-solving, continuous learning, and adherence to the highest standards, making it a key pillar of organizational growth and long-term success.
            </p>
          </div>
        </div>
      </div>
      <div className="section-content-m mobile-content-el m-cont-memu-list">
        <div className="m-section-menu">
          <p>
            <a href="../CORPORATE%20CULTURE/corporate_culture-corporate/index.html">
              <span>Cultural Cornerstone</span>
              <i></i>
            </a>
          </p>
        </div>
      </div>
    </>
  );
};

export default CorporateCulture;
