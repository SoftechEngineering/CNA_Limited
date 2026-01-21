import './SocialResponsibility.css';

const SocialResponsibility = () => {
  const items = [
    {
      image: '/images/20170427101706448.png',
      title: 'Employees'
    },
    {
      image: '/images/Safety T.avif',
      title: 'Compliance and Risk Control'
    },
    {
      image: '/images/Sustainable efforts.avif',
      title: 'Green Development'
    },
    {
      image: '/images/20170427101735676.png',
      title: 'Excellence'
    }
  ];

  return (
    <>
      <div className="bg">
        <img src="/images/20170602015032319.png" alt="CITIC Group Image" loading="lazy" />
      </div>
      <div className="section-content">
        <div className="section-txt">
          <div className="section-txt-tit" style={{ fontSize: '29px' }}>Social Responsibilities</div>
          <p className="section-txt-p" style={{ fontSize: '14px' }}>
            CNA Engineering & Services is committed to fulfilling its social responsibilities by contributing positively to the communities in which it operates. We prioritize sustainable practices, environmental protection and responsible resource management across all projects. The company actively promotes workplace safety, employee well being and skills development through training and capacity building programs.CNA champions community welfare and ethical practices for lasting social and environmental impact.
          </p>
        </div>
        <div className="section-cont-box clearfix pc-content-el">
          {items.map((item, index) => (
            <div
              key={index}
              className={`section-box-img ${index < 2 ? 'box-type-one' : 'box-type-two'}`}
            >
              <div className="section-box-bg">
                <img src={item.image} alt="CITIC Group Image" loading="lazy" />
              </div>
              <div className="section-box-txt txt-padding">
                <p className="main-tit">{item.title}</p>
              </div>
              <p className="ui-box-link-btn">
                <a className="bfd" href="" data-event-id="B_column_click" bfd-type="8" data-id="489">
                  <i></i>
                </a>
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="section-content-m mobile-content-el m-cont-memu-list">
        {items.map((item, index) => (
          <div key={index} className="m-section-menu">
            <p>
              <a href="">
                <span>{item.title}</span>
                <i></i>
              </a>
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default SocialResponsibility;
