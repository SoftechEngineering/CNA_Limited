import { Link } from 'react-router-dom';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import '../../styles/aboutus.css';

interface AboutUsLayoutProps {
  children: React.ReactNode;
  pageTitle: string;
  activePage: string;
}

const AboutUsLayout = ({ children, pageTitle, activePage }: AboutUsLayoutProps) => {
  
  const menuItems = [
    { path: '/about-us/chairmans-message', title: "Chairman's Message", key: 'chairmans-message' },
    { path: '/about-us/corporate-profile', title: 'Corporate Profile', key: 'corporate-profile' },
    { path: '/about-us/history', title: 'History', key: 'history' },
    { path: '/about-us/board-of-directors', title: 'Board of Directors', key: 'board-of-directors' },
    { path: '/about-us/senior-management', title: 'Senior Management', key: 'senior-management' },
    { path: '/about-us/management', title: 'Management', key: 'management' },
  ];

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
          <p className="breadcrumb">
            <Link to="/" title="">Home</Link>
            <span>/</span>
            <Link to="/about-us" title="">About Us</Link>
            <span>/</span>
            <a href="#" title="">{pageTitle}</a>
          </p>
          <div className="abt_inform about-container">
            <aside className="abt_inform_nav sidebar">
              <h2 className="sidebar-title">About Us</h2>
              <nav className="sidebar-nav">
                <ul>
                  {menuItems.map((item) => (
                    <li key={item.key} className={activePage === item.key ? 'active' : ''}>
                      <Link to={item.path} title={item.title}>
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
            <main className="abt_inform_cont content-area">
              <h1 className="content-title">{pageTitle}</h1>
              {children}
            </main>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AboutUsLayout;
