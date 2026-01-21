import './Contact.css';

const Contact = () => {
  return (
    <div className="block51 clearfix">
      <div className="cards cards-left" style={{ borderRadius: '8px' }}>
        <div className="cards-top">
          <div className="cards-top-img">
            <img style={{ borderRadius: '8px' }} src="/images/20170427102120289.png" alt="CITIC Group Image" />
          </div>
          <p className="cards-top-tit">Careers</p>
        </div>
        <div className="cards-txt">
          <p>
            CNA Engineering & Services offers a growth-oriented, collaborative work environment that values innovation, integrity, and technical excellence, providing employees opportunities for skill development and meaningful contribution to impactful engineering solutions.
          </p>
          <p>
            We believe in nurturing talent and fostering professional growth through challenging projects and continuous learning opportunities. Our team members work on diverse engineering challenges that make a real difference in communities and industries.
          </p>
        </div>
      </div>
      <div className="cards cards-right contact-section-wrapper">
        <div className="contact-hero">
          <div className="contact-hero-img">
            <img src="/images/contact.jpg" alt="Contact Us" loading="lazy" />
          </div>
          <p className="contact-hero-title">Contact Us</p>
        </div>
        <div className="contact-info-box">
          <div className="contact-info-item">
            <span className="contact-icon">📞</span>
            <div className="contact-details">
              <span className="contact-label">Mobile #:</span>
              <a href="tel:+923335386185" className="contact-value">+92 333 5386 185</a>
            </div>
          </div>
          <div className="contact-info-item">
            <span className="contact-icon">📠</span>
            <div className="contact-details">
              <span className="contact-label">Fax:</span>
              <span className="contact-value">+92 51 5244057</span>
            </div>
          </div>
          <div className="contact-info-item">
            <span className="contact-icon">✉️</span>
            <div className="contact-details">
              <span className="contact-label">Company Email:</span>
              <a href="mailto:info@cnalimited.com" className="contact-value">info@cnalimited.com</a>
            </div>
          </div>
          <div className="contact-info-item">
            <span className="contact-icon">✉️</span>
            <div className="contact-details">
              <span className="contact-label">CNA Email:</span>
              <a href="mailto:ch.niaz@cnalimited.com" className="contact-value">ch.niaz@cnalimited.com</a>
            </div>
          </div>
          <div className="contact-info-item contact-address">
            <span className="contact-icon">📍</span>
            <div className="contact-details">
              <span className="contact-label">Address:</span>
              <span className="contact-value">
                Office# 201, Block 04, Second Floor, Time Square, Bahria Town Phase – 7 Islamabad Pakistan.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
