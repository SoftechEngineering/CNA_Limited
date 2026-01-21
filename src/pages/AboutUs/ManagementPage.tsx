import AboutUsLayout from '../../components/AboutUsLayout/AboutUsLayout';

const ManagementPage = () => {
  return (
    <AboutUsLayout pageTitle="Management" activePage="management">
      <h3>Management</h3>
      <div className="abt_message_cont clearfix">
        <div className="directors_list">
          <ul className="directors_ul">
            <li className="director-item">
              <div className="director-header">
                <div className="director-info">
                  <h4 className="director-name" style={{ fontWeight: 'bold' }}>Engr. Ibad Said</h4>
                </div>
              </div>
            </li>
            <li className="director-item">
              <div className="director-header">
                <div className="director-info">
                  <h4 className="director-name" style={{ fontWeight: 'bold' }}>Engr. Naveed Ahmed Bha</h4>
                </div>
              </div>
            </li>
            <li className="director-item">
              <div className="director-header">
                <div className="director-info">
                  <h4 className="director-name" style={{ fontWeight: 'bold' }}>Engr. Zeeshan Munawar</h4>
                </div>
              </div>
            </li>
            <li className="director-item">
              <div className="director-header">
                <div className="director-info">
                  <h4 className="director-name" style={{ fontWeight: 'bold' }}>Jnr. Engr. Waqas Jameel</h4>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </AboutUsLayout>
  );
};

export default ManagementPage;
