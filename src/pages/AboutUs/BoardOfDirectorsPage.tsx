import { useState } from 'react';
import AboutUsLayout from '../../components/AboutUsLayout/AboutUsLayout';

const BoardOfDirectorsPage = () => {
  // State to track which directors are expanded
  // All directors are collapsed by default
  const [expandedDirectors, setExpandedDirectors] = useState<Set<string>>(
    new Set()
  );

  const toggleDirector = (id: string) => {
    setExpandedDirectors((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  return (
    <AboutUsLayout pageTitle="Board of Directors" activePage="board-of-directors">
      <h3>Board of Directors</h3>
      <div className="abt_message_cont clearfix">
        <div className="directors_list">
          <span className="directors-section-title">EXECUTIVE DIRECTORS</span>
          <ul className="directors_ul">
            <li className="director-item">
              <div 
                className="director-header" 
                onClick={() => toggleDirector('wahid-ali')}
              >
                <div className="director-info">
                  <h4 className="director-name">Ch. Wahid Ali</h4>
                  <span className="director-position">Chairman</span>
                </div>
                <span className="toggle-icon">
                  {expandedDirectors.has('wahid-ali') ? '−' : '+'}
                </span>
              </div>
              <div 
                className={`director-content ${expandedDirectors.has('wahid-ali') ? 'active' : ''}`}
              >
                <p>
                  Chairman has been serving as a Director of CNA Engineering & Services since 2016 and was appointed Chairman of the Board in 2020. He also chairs the Executive, Strategy & Sustainability and Nomination Committees, providing strategic leadership and governance oversight. With extensive experience in engineering, construction and EPC project delivery, he has held senior leadership roles across multidisciplinary infrastructure organizations. Under his guidance, CNA has strengthened its position as a leading EPC contractor, focusing on quality execution, innovation, sustainability, and client value.
                </p>
              </div>
            </li>
            <li className="director-item">
              <div 
                className="director-header" 
                onClick={() => toggleDirector('niaz-ali-wahid')}
              >
                <div className="director-info">
                  <h4 className="director-name">Ch. Niaz Ali Wahid</h4>
                  <span className="director-position">Vice Chairman and President</span>
                </div>
                <span className="toggle-icon">
                  {expandedDirectors.has('niaz-ali-wahid') ? '−' : '+'}
                </span>
              </div>
              <div 
                className={`director-content ${expandedDirectors.has('niaz-ali-wahid') ? 'active' : ''}`}
              >
                <p>
                  Executive Director, Vice Chairman & President has been serving in this role since 2016 and is a member of the Nomination Committee, Strategy & Sustainability Committee and Vice Chairman of the Executive Committee. He provides strategic and executive leadership across CNA's EPC operations, corporate governance and financial management, with a focus on strengthening operational efficiency, risk control and sustainable growth. With extensive senior management experience and advanced academic qualifications in management, he supports disciplined project delivery, sound financial oversight and value creation for the organization.
                </p>
              </div>
            </li>
          </ul>

          <span className="directors-section-title">NON-EXECUTIVE DIRECTORS</span>
          <ul className="directors_ul">
            <li className="director-item">
              <div 
                className="director-header" 
                onClick={() => toggleDirector('bilal-ali-wahid')}
              >
                <div className="director-info">
                  <h4 className="director-name">Engr. Bilal Ali Wahid</h4>
                </div>
                <span className="toggle-icon">
                  {expandedDirectors.has('bilal-ali-wahid') ? '−' : '+'}
                </span>
              </div>
              <div 
                className={`director-content ${expandedDirectors.has('bilal-ali-wahid') ? 'active' : ''}`}
              >
                <p>
                  Serves as Executive Director of CNA Engineering & Services with a strong background in civil engineering and infrastructure development, he provides independent oversight and strategic guidance to the Board. His expertise supports governance, risk management, and project excellence, ensuring that the company maintains high standards of technical quality, safety, and professionalism in all civil works projects.
                </p>
              </div>
            </li>
            <li className="director-item">
              <div 
                className="director-header" 
                onClick={() => toggleDirector('siraj-ali-wahid')}
              >
                <div className="director-info">
                  <h4 className="director-name">Ch. Siraj Ali Wahid</h4>
                </div>
                <span className="toggle-icon">
                  {expandedDirectors.has('siraj-ali-wahid') ? '−' : '+'}
                </span>
              </div>
              <div 
                className={`director-content ${expandedDirectors.has('siraj-ali-wahid') ? 'active' : ''}`}
              >
                <p>
                  Ch. Siraj Ali Wahid serves as Executive Director of CNA Engineering & Services, providing strategic oversight and governance support to the Board with extensive experience in leadership, business development and organizational management, he contributes to strengthening corporate governance, risk management and strategic planning. His guidance supports sustainable growth, operational discipline and value creation across the company's EPC and construction operations.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </AboutUsLayout>
  );
};

export default BoardOfDirectorsPage;
