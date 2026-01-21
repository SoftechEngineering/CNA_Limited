import AboutUsLayout from '../../components/AboutUsLayout/AboutUsLayout';

const HistoryPage = () => {
  return (
    <AboutUsLayout pageTitle="History" activePage="history">
      <h3>History</h3>
      <div className="abt_message_cont clearfix">
        <div className="abt_p3">
          <p style={{ textAlign: 'justify' }}>CNA Engineering & Services was founded in 2016 with a vision to deliver high quality construction and engineering solutions. From the beginning the company set out to integrate advanced construction technologies with efficient management practices, providing clients with innovative, reliable and cost-effective outcomes. CNA initially focused on structural and architectural design, establishing a strong technical foundation that supported its gradual expansion within the construction industry.</p>
          <p style={{ textAlign: 'justify' }}>As the company grew it expanded its capabilities into consultancy and construction management, offering end-to-end services for small and medium scale projects. By introducing modern construction management methodologies, CNA enhanced project scheduling, strengthened task coordination and ensured timely and efficient project delivery. Its expertise now includes design engineering, technical bid evaluations, vendor drawing reviews and comprehensive site supervision, positioning the company as a dependable partner for diverse engineering and construction assignments.</p>
          <p style={{ textAlign: 'justify' }}>Beyond its core services, CNA has developed specialized competencies in strategic EPCC projects, BIM implementation, HVAC systems, elevators, escalators and complete electromechanical works with a strong emphasis on safety compliance, energy efficiency, quality assurance and regulatory adherence, the company continues to deliver sustainable and modern engineering solutions. Committed to precision, innovation and excellence, CNA consistently strengthens its reputation and meets the evolving expectations of clients across the construction sector.</p>
        </div>
      </div>
    </AboutUsLayout>
  );
};

export default HistoryPage;
