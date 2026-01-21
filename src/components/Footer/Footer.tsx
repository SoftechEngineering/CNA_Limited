import { Link } from 'react-router-dom';
import { navigationData } from '../../data/navigationData';
import { getRouteFromHref } from '../../data/routes';
import './Footer.css';

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-content clearfix">
        <div className="ft-vertical-block">
          <div className="ft-nav-list">
            <div className="ft-nav-tit">
              <Link className="bfd" to={getRouteFromHref(navigationData[0].href)}>About Us</Link>
            </div>
            <div className="ft-nav-item">
              <ul>
                {navigationData[0].subItems?.map((item, index) => (
                  <li key={index}>
                    {item.href.startsWith('http') || item.href.endsWith('.pdf') ? (
                      <a className="bfd" href={item.href} target={item.href.endsWith('.pdf') ? '_blank' : undefined}>{item.title}</a>
                    ) : (
                      <Link className="bfd" to={getRouteFromHref(item.href)}>{item.title}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="ft-nav-list">
            <div className="ft-nav-tit">CNA News</div>
            <div className="ft-nav-item">
              <ul>
                <li><a className="bfd" href="../NEWS/citic-news_1/index.html">CNA News</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="ft-vertical-block">
          <div className="ft-nav-list">
            <div className="ft-nav-tit">
              {navigationData[2].href.startsWith('http') || navigationData[2].href === '#' ? (
                <a className="bfd" href={navigationData[2].href}>Diversified Portfolio</a>
              ) : (
                <Link className="bfd" to={getRouteFromHref(navigationData[2].href)}>Diversified Portfolio</Link>
              )}
            </div>
            <div className="ft-nav-item">
              <ul>
                {navigationData[2].subItems?.map((item, index) => (
                  <li key={index}>
                    {item.href.startsWith('http') || item.href.endsWith('.pdf') ? (
                      <a className="bfd" href={item.href} target={item.href.endsWith('.pdf') ? '_blank' : undefined}>{item.title}</a>
                    ) : (
                      <Link className="bfd" to={getRouteFromHref(item.href)}>{item.title}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="ft-vertical-block">
          <div className="ft-nav-list">
            <div className="ft-nav-tit">Corporate Culture</div>
            <div className="ft-nav-item">
              <ul>
                {navigationData[3].subItems?.map((item, index) => (
                  <li key={index}>
                    {item.href.startsWith('http') || item.href.endsWith('.pdf') ? (
                      <a className="bfd" href={item.href} target={item.href.endsWith('.pdf') ? '_blank' : undefined}>{item.title}</a>
                    ) : (
                      <Link className="bfd" to={getRouteFromHref(item.href)}>{item.title}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="ft-vertical-block">
          <div className="ft-nav-list">
            <div className="ft-nav-tit">Corporate Citizenship</div>
            <div className="ft-nav-item">
              <ul>
                {navigationData[4].subItems?.map((item, index) => (
                  <li key={index}>
                    <a className="bfd" href={item.href} target="_blank" download>{item.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="ft-vertical-block">
          <div className="ft-nav-list">
            <div className="contact-us">
              <div className="ft-nav-tit">CONTACT US</div>
              <p><strong>Mobile #:</strong> +92 333 5386 185</p>
              <p><strong>Fax:</strong> +92 51 5244057</p>
              <p><strong>Company Email:</strong> info@cnalimited.com</p>
              <p><strong>CNA Email:</strong> ch.niaz@cnalimited.com</p>
              <p><strong>Address:</strong> Office# 201, Block 04, Second Floor, Time Square, Bahria Town Phase – 7 Islamabad Pakistan<br /></p>
            </div>
          </div>
        </div>
      </div>
      <div className="foot-btm">
        <ul>
          <li>
            <a href="https://www.citic.com/en">CNA Limited</a> <i></i>
          </li>
          <li>
            <a href="https://www.group.citic/iwcm/UserFiles/File/2012contact_en.pdf" target="_blank">CONTACT US</a>
          </li>
        </ul>
        <p>COPYRIGHT ©2015-2025 CNA. <a href="" target="_blank" style={{ color: '#b3b3b3' }}></a></p>
        <p>This website is available over IPv6</p>
      </div>
    </div>
  );
};

export default Footer;
