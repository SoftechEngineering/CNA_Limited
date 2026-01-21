import AboutUsLayout from '../../components/AboutUsLayout/AboutUsLayout';

const CorporateProfilePage = () => {
  return (
    <AboutUsLayout pageTitle="Corporate Profile" activePage="corporate-profile">
      <h3>Corporate Profile</h3>
      <div className="abt_message_cont clearfix">
        <div className="abt_p2">
          <p style={{ textAlign: 'justify' }}>CNA Engineering & Services is a multidisciplinary engineering and construction company established in 2016, delivering comprehensive Engineering, Procurement and Construction (EPC) solutions across a wide range of sectors. The company operates as a trusted contractor and consultancy service provider, offering integrated services in civil works, electromechanical systems, construction management, IT services and preliminary design studies. With a strong focus on quality, safety and technical excellence. CNA supports the development of modern and resilient infrastructure.</p>
          <p style={{ textAlign: 'justify' }}>From its early foundation in structural and architectural design, CNA has steadily expanded its capabilities to provide complete project solutions. The company combines advanced engineering practices, modern construction technologies and disciplined management systems to deliver projects efficiently and in full compliance with regulatory and international standards. CNA's expertise extends to strategic EPCC projects, BIM integration, HVAC systems, vertical transportation, electrification and complete mechanical works, enabling the successful execution of complex and mission-critical projects.</p>
          <p style={{ textAlign: 'justify' }}>Over the years, CNA has strengthened its reputation through consistent performance, professional integrity and client-focused delivery. The company emphasizes innovation, sustainability and operational efficiency to create long term value for its clients and stakeholders. By investing in skilled human resources, digital engineering tools and structured project governance, CNA continues to enhance its execution capability and service quality.</p>
          <p style={{ textAlign: 'justify' }}>Guided by a vision to be a leading EPC contractor with lasting client trust. CNA Engineering & Services remains committed to supporting national infrastructure development and delivering reliable, future ready engineering solutions. Through continuous improvement, strategic partnerships and adherence to the highest professional standards the company continues to grow as a dependable and progressive force in the engineering and construction industry.</p>
        </div>
      </div>
    </AboutUsLayout>
  );
};

export default CorporateProfilePage;
