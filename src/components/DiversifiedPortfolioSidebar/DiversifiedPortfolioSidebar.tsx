import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../../styles/diversified-portfolio.css';

interface SidebarItem {
  id: string;
  title: string;
  href: string;
  subItems: {
    title: string;
    href: string;
    isActive?: boolean;
  }[];
}

const DiversifiedPortfolioSidebar = () => {
  const location = useLocation();
  const [openSections, setOpenSections] = useState<string[]>([]);

  const sidebarItems: SidebarItem[] = [
    {
      id: 'comprehensive-design',
      title: 'Comprehensive Design Service',
      href: '/diversified-portfolio/comprehensive-design-service',
      subItems: [
        {
          title: 'CNA Design engineering activities',
          href: '/diversified-portfolio/comprehensive-design-service',
        },
      ],
    },
    {
      id: 'advanced-supervision',
      title: 'Advanced Supervision Service',
      href: '/diversified-portfolio/advanced-supervision-service',
      subItems: [
        {
          title: 'CNA Construction supervision activities',
          href: '/diversified-portfolio/advanced-supervision-service',
        },
      ],
    },
    {
      id: 'advanced-hvac',
      title: 'Advanced HVAC Service',
      href: '/diversified-portfolio/advanced-hvac-service',
      subItems: [
        {
          title: 'CNA Heating, Ventilation, & Air Conditioning',
          href: '/diversified-portfolio/advanced-hvac-service',
        },
      ],
    },
    {
      id: 'vertical-transportation',
      title: 'Vertical Transportation Service',
      href: '/diversified-portfolio/vertical-transportation-service',
      subItems: [
        {
          title: 'CNA Elevators / Escalators',
          href: '/diversified-portfolio/vertical-transportation-service',
        },
      ],
    },
    {
      id: 'electrical',
      title: 'Electrical Service',
      href: '/diversified-portfolio/electrical-service',
      subItems: [
        {
          title: 'CNA Electrification',
          href: '/diversified-portfolio/electrical-service',
        },
      ],
    },
    {
      id: 'infrastructure',
      title: 'Infrastructure Works',
      href: '/diversified-portfolio/infrastructure-works',
      subItems: [
        {
          title: 'CNA Projects',
          href: '/diversified-portfolio/infrastructure-works',
        },
      ],
    },
  ];

  // Determine which section should be open based on current route
  useEffect(() => {
    const currentPath = location.pathname;
    const activeSection = sidebarItems.find((item) => 
      item.href === currentPath || item.subItems.some(sub => sub.href === currentPath)
    );
    
    if (activeSection && !openSections.includes(activeSection.id)) {
      setOpenSections([activeSection.id]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const toggleSection = (sectionId: string) => {
    setOpenSections((prev) =>
      prev.includes(sectionId)
        ? [] // Close if already open
        : [sectionId] // Open only this one, close all others
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent, sectionId: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleSection(sectionId);
    }
  };

  const isSectionOpen = (sectionId: string) => openSections.includes(sectionId);
  const isSubItemActive = (href: string) => location.pathname === href;

  return (
    <div className="multivar-l fl professional-accordion-container" style={{ width: '27%', marginRight: '3%' }}>
      <h4 className="mul-l-tit" style={{ marginTop: '20px', paddingTop: '0' }}>
        Diversified Portfolio
      </h4>
      <div className="professional-accordion">
        {sidebarItems.map((item, index) => (
          <div 
            key={item.id} 
            className={`accordion-item ${index === sidebarItems.length - 1 ? 'last-item' : ''}`}
          >
            <div
              id={`accordion-header-${item.id}`}
              className={`accordion-header ${isSectionOpen(item.id) ? 'active' : ''}`}
              onClick={() => toggleSection(item.id)}
              onKeyDown={(e) => handleKeyDown(e, item.id)}
              tabIndex={0}
              role="button"
              aria-expanded={isSectionOpen(item.id)}
              aria-controls={`accordion-content-${item.id}`}
            >
              <span className="accordion-title">{item.title}</span>
              <span className={`accordion-arrow ${isSectionOpen(item.id) ? 'open' : ''}`}>
                ▼
              </span>
            </div>
            <div
              id={`accordion-content-${item.id}`}
              className={`accordion-content ${isSectionOpen(item.id) ? 'open' : ''}`}
              role="region"
              aria-labelledby={`accordion-header-${item.id}`}
            >
              {item.subItems.map((subItem, subIndex) => (
                <div
                  key={subIndex}
                  className={`accordion-sub-item ${isSubItemActive(subItem.href) ? 'active' : ''}`}
                >
                  <Link to={subItem.href} className="accordion-link">
                    {subItem.title}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiversifiedPortfolioSidebar;
