import { useState } from 'react';
import AboutUsLayout from '../../components/AboutUsLayout/AboutUsLayout';

const SeniorManagementPage = () => {
  // State to track which members are expanded
  // All members are collapsed by default
  const [expandedMembers, setExpandedMembers] = useState<Set<string>>(
    new Set()
  );

  const toggleMember = (id: string) => {
    setExpandedMembers((prev) => {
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
    <AboutUsLayout pageTitle="Senior Management" activePage="senior-management">
      <h3>Senior Management</h3>
      <div className="abt_message_cont clearfix">
        <div className="directors_list">
          <ul className="directors_ul">
            <li className="director-item">
              <div 
                className="director-header" 
                onClick={() => toggleMember('muhammad-nazim')}
              >
                <div className="director-info">
                  <h4 className="director-name">Engr. Muhammad Nazim</h4>
                  <span className="director-position">Senior Management | EPC Execution & Project Controls</span>
                </div>
                <span className="toggle-icon">
                  {expandedMembers.has('muhammad-nazim') ? '−' : '+'}
                </span>
              </div>
              <div 
                className={`director-content ${expandedMembers.has('muhammad-nazim') ? 'active' : ''}`}
              >
                <p>
                  Engr. Muhammad Nazim is a senior management professional at CNA Engineering & Services with 16 years of diversified experience in EPC execution, oil & gas and infrastructure projects. He leads the execution function overseeing end-to-end project delivery including FEED coordination, detailed engineering integration, construction planning, scheduling, cost control, QA/QC and HSE implementation in accordance with international codes, standards and contractual requirements.
                </p>
              </div>
            </li>
            <li className="director-item">
              <div 
                className="director-header" 
                onClick={() => toggleMember('umair-ahmed-bhatti')}
              >
                <div className="director-info">
                  <h4 className="director-name">Engr. Umair Ahmed Bhatti</h4>
                  <span className="director-position">Civil Engineering | Cost Estimation, Tendering & Design</span>
                </div>
                <span className="toggle-icon">
                  {expandedMembers.has('umair-ahmed-bhatti') ? '−' : '+'}
                </span>
              </div>
              <div 
                className={`director-content ${expandedMembers.has('umair-ahmed-bhatti') ? 'active' : ''}`}
              >
                <p>
                  Engr. Umair Ahmed Bhatti is a civil engineering professional at CNA Engineering & Services with strong expertise in cost estimation, tendering and civil design for EPC and infrastructure projects. He is responsible for preparing detailed cost estimates, BOQs, engineer's estimates and tender documentation in line with project specifications, drawings and applicable standards.
                </p>
              </div>
            </li>
            <li className="director-item">
              <div 
                className="director-header" 
                onClick={() => toggleMember('muhammad-nabeel-nasir')}
              >
                <div className="director-info">
                  <h4 className="director-name">Engr. Muhammad Nabeel Nasir</h4>
                  <span className="director-position">Construction Project Management & Estimation</span>
                </div>
                <span className="toggle-icon">
                  {expandedMembers.has('muhammad-nabeel-nasir') ? '−' : '+'}
                </span>
              </div>
              <div 
                className={`director-content ${expandedMembers.has('muhammad-nabeel-nasir') ? 'active' : ''}`}
              >
                <p>
                  Engr. Muhammad Nabeel Nasir is a construction engineering professional at CNA Engineering & Services with expertise in construction project management and cost estimation. He is involved in planning, execution coordination and monitoring of construction activities to ensure projects are delivered in accordance with approved schedules, budgets and quality standards.
                </p>
              </div>
            </li>
            <li className="director-item">
              <div 
                className="director-header" 
                onClick={() => toggleMember('irfan-wali')}
              >
                <div className="director-info">
                  <h4 className="director-name">Engr. Irfan Wali</h4>
                  <span className="director-position">Civil Engineering | Project Execution & Commissioning</span>
                </div>
                <span className="toggle-icon">
                  {expandedMembers.has('irfan-wali') ? '−' : '+'}
                </span>
              </div>
              <div 
                className={`director-content ${expandedMembers.has('irfan-wali') ? 'active' : ''}`}
              >
                <p>
                  Engr. Irfan Wali is a civil engineering professional at CNA Engineering & Services with hands on expertise in project execution and commissioning of civil and infrastructure works. He is responsible for managing site activities, coordinating construction execution and ensuring works are completed in accordance with approved drawings, specifications, schedules and quality standards.
                </p>
              </div>
            </li>
            <li className="director-item">
              <div 
                className="director-header" 
                onClick={() => toggleMember('ali-sher')}
              >
                <div className="director-info">
                  <h4 className="director-name">Engr. Ali Sher</h4>
                  <span className="director-position">Civil Engineering | Project Management Consultancy (PMC)</span>
                </div>
                <span className="toggle-icon">
                  {expandedMembers.has('ali-sher') ? '−' : '+'}
                </span>
              </div>
              <div 
                className={`director-content ${expandedMembers.has('ali-sher') ? 'active' : ''}`}
              >
                <p>
                  Engr. Ali Sher is a civil engineering professional at CNA Engineering & Services with experience in Project Management Consultancy (PMC) for civil and infrastructure projects. He supports clients through effective planning, coordination and monitoring of project activities to ensure compliance with approved designs, schedules, budgets and quality standards.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </AboutUsLayout>
  );
};

export default SeniorManagementPage;
