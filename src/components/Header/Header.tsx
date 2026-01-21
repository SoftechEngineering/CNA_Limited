import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { navigationData } from '../../data/navigationData';
import { getRouteFromHref } from '../../data/routes';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeNavIndex, setActiveNavIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const navItemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1000);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Use native DOM events for reliable hover behavior (matching jQuery mouseenter/mouseleave)
  useEffect(() => {
    const headerElement = headerRef.current;
    if (!headerElement) return;

    // Handle header mouseenter - add "over" class
    const handleHeaderEnter = () => {
      headerElement.classList.add('over');
    };

    // Handle header mouseleave - close all dropdowns (matching original jQuery)
    const handleHeaderLeave = (e: MouseEvent) => {
      const relatedTarget = e.relatedTarget as HTMLElement | null;
      
      // If moving to dropdown area, keep open
      if (relatedTarget) {
        if (relatedTarget.closest('.nav-content-warp') ||
            relatedTarget.closest('.nav-cont')) {
          return; // Keep dropdown open
        }
      }
      
      // Mouse left header - close everything (matching original jQuery behavior)
      headerElement.classList.remove('over');
      setActiveNavIndex(null);
    };

    // Handle dropdown area mouseenter - keep dropdown open
    const handleDropdownEnter = () => {
      // Clear any pending close when entering dropdown
      // mousemove handler will keep it open
    };

    // Handle dropdown area mouseleave - close if not moving back to header
    const handleDropdownLeave = (e: MouseEvent) => {
      const relatedTarget = e.relatedTarget as HTMLElement | null;
      
      // If moving back to header, keep open
      if (relatedTarget && relatedTarget.closest('.header')) {
        return; // Keep dropdown open
      }
      
      // Mouse left dropdown and not going back to header - close
      headerElement.classList.remove('over');
      setActiveNavIndex(null);
    };

    // Attach native event listeners to header
    headerElement.addEventListener('mouseenter', handleHeaderEnter);
    headerElement.addEventListener('mouseleave', handleHeaderLeave);

    // Attach event listeners to dropdown area
    const navContentWarp = headerElement.querySelector('.nav-content-warp') as HTMLElement;
    if (navContentWarp) {
      navContentWarp.addEventListener('mouseenter', handleDropdownEnter);
      navContentWarp.addEventListener('mouseleave', handleDropdownLeave);
    }

    // Cleanup
    return () => {
      headerElement.removeEventListener('mouseenter', handleHeaderEnter);
      headerElement.removeEventListener('mouseleave', handleHeaderLeave);
      const navContentWarpCleanup = headerElement.querySelector('.nav-content-warp') as HTMLElement;
      if (navContentWarpCleanup) {
        navContentWarpCleanup.removeEventListener('mouseenter', handleDropdownEnter);
        navContentWarpCleanup.removeEventListener('mouseleave', handleDropdownLeave);
      }
    };
  }, []);

  // Remove mousemove tracking - use simple mouseenter/mouseleave like original jQuery

  // Handle nav item hover with native events (runs after refs are set)
  useEffect(() => {
    const headerElement = headerRef.current;
    if (!headerElement) return;

    const cleanupFunctions: Array<() => void> = [];

    // Wait for next tick to ensure refs are populated
    const timeoutId = setTimeout(() => {
      // Handle nav item mouseenter
      const handleNavItemEnter = (index: number) => {
        const navItem = navItemRefs.current[index];
        if (!navItem) return;

        // Remove "on" from all nav items
        navItemRefs.current.forEach((item) => {
          if (item) {
            item.classList.remove('on');
          }
        });

        // Add "on" to current nav item
        navItem.classList.add('on');

        // Get corresponding dropdown
        const dropdowns = headerElement.querySelectorAll('.nav-cont');
        dropdowns.forEach((dropdown) => {
          dropdown.classList.remove('on');
        });

        // Check if this nav item has subItems
        const navData = navigationData[index];
        if (!navData || !navData.subItems) {
          return; // No dropdown for this item
        }

        // Show corresponding dropdown
        const targetDropdown = dropdowns[index] as HTMLElement;
        if (targetDropdown) {
          targetDropdown.classList.add('on');
        }

      // Don't show #full_bg overlay - user doesn't want the dull overlay
      // Original had: $('#full_bg').addClass('over');
      // We're skipping this to avoid the color change/overlay

      // Update React state
      setActiveNavIndex(index);
      };

      // Attach native event listeners to nav items
      navItemRefs.current.forEach((navItem, index) => {
        if (navItem && navigationData[index]?.subItems) {
          const handler = () => handleNavItemEnter(index);
          navItem.addEventListener('mouseenter', handler);
          cleanupFunctions.push(() => {
            navItem.removeEventListener('mouseenter', handler);
          });
        }
      });
    }, 0);

    // Cleanup
    return () => {
      clearTimeout(timeoutId);
      cleanupFunctions.forEach((cleanup) => cleanup());
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div 
      className="header"
      ref={headerRef}
    >
      <div className="ui-topNav-wap">
        <div className="ui-topNav">
          <div className="top-logo">
            <div className="log-img">
              <a href="/">
                <img src="/images/logo2.png" alt="CNA Limited" loading="eager" />
              </a>
            </div>
          </div>
          <div className="m-nav-topBtn" onClick={toggleMobileMenu}>
            <div className={`m-nav-up ${isMenuOpen ? 'hidden' : ''}`}>
              <img src="/images/m-topNav-up.png" alt="Menu" loading="eager" />
            </div>
            <div className={`m-nav-down ${!isMenuOpen ? 'hidden' : ''}`}>
              <img src="/images/m-topNav-down.png" alt="Menu" loading="eager" />
            </div>
          </div>
          <ul className="ui-navlist">
            {navigationData.map((item, index) => (
              <li
                key={index}
                ref={(el) => {
                  navItemRefs.current[index] = el;
                }}
                className={`ui-nav-btn ${item.subItems ? '' : 'no-expands'} ${activeNavIndex === index ? 'on' : ''}`}
              >
                {item.href.startsWith('http') || item.href.startsWith('#') || item.href.endsWith('.pdf') ? (
                  <a href={item.href} className="bfd" target={item.href.endsWith('.pdf') ? '_blank' : undefined}>
                    <div className="nav-btn-tit">{item.title}</div>
                    <i className="nav-btn-bg"></i>
                  </a>
                ) : (
                  <Link to={getRouteFromHref(item.href)} className="bfd">
                    <div className="nav-btn-tit">{item.title}</div>
                    <i className="nav-btn-bg"></i>
                  </Link>
                )}
              </li>
            ))}
            <li className="ui-nav-btn so">
              <a href="#">
                <div className="nav-btn-tit">
                  <img className="icon-search" src="/images/icon-search.png" alt="Search" />
                  <img className="icon-search-w" src="/images/icon-search-w.png" alt="Search" />
                </div>
                <i className="nav-btn-bg"></i>
              </a>
            </li>
          </ul>
        </div>
        <div className="ui-topNav-bg"></div>
      </div>


      {/* Desktop Navigation Content */}
      {/* Original: No mouseleave on dropdown - it stays open as long as mouse is in header */}
      <div 
        className={`nav-content-warp ${activeNavIndex !== null ? 'over' : ''}`}
      >
        {navigationData.map((item, index) => (
          <div
            key={index}
            className={`nav-cont ui-nav-aboutCont ui-nav-multCont2 ${activeNavIndex === index ? 'on' : ''}`}
          >
            {item.subItems && (
              <>
                <div className={`nav-cont-bgWarp ${item.title === 'Corporate Citizenship' ? 'corporate-citizenship-width' : 'video-width'}`}>
                  <div className="nav-cont-bg">
                    <img 
                      src={
                        item.title === 'Diversified Portfolio' 
                          ? '/menu.svg' 
                          : item.title === 'Corporate Citizenship'
                          ? '/images/20170602014730169.png'
                          : item.title === 'Corporate Culture'
                          ? '/images/img-menu3.jpg'
                          : item.title === 'About Us'
                          ? '/images/about_us_navbar.svg'
                          : '/images/20210426050022929.png'
                      } 
                      alt="" 
                    />
                  </div>
                  {item.title === 'Corporate Citizenship' && (
                    <div className="nav-cont-txt fl">
                      <p className="nav-cont-txtTit">CORPORATE CITIZENSHIP</p>
                      <p>
                        CNA embraces its role as a responsible corporate citizen, committed to creating a positive and lasting impact on society, the environment and the communities we serve. Our approach extends beyond business operations reflecting a deep sense of accountability toward national development and sustainable progress.
                      </p>
                    </div>
                  )}
                </div>
                <div className="nav-cont-list">
                  <p className="nav-cont-ls-tit">
                    {item.href.startsWith('http') || item.href.endsWith('.pdf') ? (
                      <a href={item.href} className="bfd" target={item.href.endsWith('.pdf') ? '_blank' : undefined}>{item.title}</a>
                    ) : (
                      <Link to={getRouteFromHref(item.href)} className="bfd">{item.title}</Link>
                    )}
                  </p>
                  {(() => {
                    // Group sub-items into columns based on the menu type
                    // For "About Us": First 4 items in left column, last item in right column
                    // For others: Split evenly or use default grouping
                    if (item.title === 'About Us' && item.subItems) {
                      const leftColumnItems = item.subItems.slice(0, 4); // First 4 items
                      const rightColumnItems = item.subItems.slice(4); // Remaining items
                      
                      return (
                        <>
                          {/* Left Column */}
                          <div className="nav-cont-ls-block">
                            <div className="nav-cont-items">
                              {leftColumnItems.map((subItem, subIndex) => (
                                <div 
                                  key={subIndex}
                                  className="nav-cont-item"
                                  onMouseEnter={(e) => {
                                    const bgElement = e.currentTarget.parentElement?.querySelector('.nav-cont-item-bg') as HTMLElement;
                                    if (bgElement) {
                                      bgElement.style.top = `${subIndex * 50}px`;
                                    }
                                  }}
                                >
                                  <p>
                                    {subItem.href.startsWith('http') || subItem.href.endsWith('.pdf') ? (
                                      <a href={subItem.href} title="" className="bfd" target={subItem.href.endsWith('.pdf') ? '_blank' : undefined}>
                                        <i></i>
                                        <span>{subItem.title}</span>
                                      </a>
                                    ) : (
                                      <Link to={getRouteFromHref(subItem.href)} title="" className="bfd">
                                        <i></i>
                                        <span>{subItem.title}</span>
                                      </Link>
                                    )}
                                  </p>
                                </div>
                              ))}
                              <div className="nav-cont-item-bg"></div>
                            </div>
                          </div>
                          {/* Right Column */}
                          {rightColumnItems.length > 0 && (
                            <div className="nav-cont-ls-block">
                              <div className="nav-cont-items">
                                {rightColumnItems.map((subItem, subIndex) => (
                                  <div 
                                    key={subIndex + leftColumnItems.length}
                                    className="nav-cont-item"
                                    onMouseEnter={(e) => {
                                      const bgElement = e.currentTarget.parentElement?.querySelector('.nav-cont-item-bg') as HTMLElement;
                                      if (bgElement) {
                                        bgElement.style.top = `${subIndex * 50}px`;
                                      }
                                    }}
                                  >
                                    <p>
                                      {subItem.href.startsWith('http') || subItem.href.endsWith('.pdf') ? (
                                        <a href={subItem.href} title="" className="bfd" target={subItem.href.endsWith('.pdf') ? '_blank' : undefined}>
                                          <i></i>
                                          <span>{subItem.title}</span>
                                        </a>
                                      ) : (
                                        <Link to={getRouteFromHref(subItem.href)} title="" className="bfd">
                                          <i></i>
                                          <span>{subItem.title}</span>
                                        </Link>
                                      )}
                                    </p>
                                  </div>
                                ))}
                                <div className="nav-cont-item-bg"></div>
                              </div>
                            </div>
                          )}
                        </>
                      );
                    } else if (item.subItems) {
                      // For other menus, split items evenly between columns
                      const midPoint = Math.ceil(item.subItems.length / 2);
                      const leftColumnItems = item.subItems.slice(0, midPoint);
                      const rightColumnItems = item.subItems.slice(midPoint);
                      
                      return (
                        <>
                          {/* Left Column */}
                          <div className="nav-cont-ls-block">
                            <div className="nav-cont-items">
                              {leftColumnItems.map((subItem, subIndex) => (
                                <div 
                                  key={subIndex}
                                  className="nav-cont-item"
                                  onMouseEnter={(e) => {
                                    const bgElement = e.currentTarget.parentElement?.querySelector('.nav-cont-item-bg') as HTMLElement;
                                    if (bgElement) {
                                      bgElement.style.top = `${subIndex * 50}px`;
                                    }
                                  }}
                                >
                                  <p>
                                    {subItem.href.startsWith('http') || subItem.href.endsWith('.pdf') ? (
                                      <a href={subItem.href} title="" className="bfd" target={subItem.href.endsWith('.pdf') ? '_blank' : undefined}>
                                        <i></i>
                                        <span>{subItem.title}</span>
                                      </a>
                                    ) : (
                                      <Link to={getRouteFromHref(subItem.href)} title="" className="bfd">
                                        <i></i>
                                        <span>{subItem.title}</span>
                                      </Link>
                                    )}
                                  </p>
                                </div>
                              ))}
                              <div className="nav-cont-item-bg"></div>
                            </div>
                          </div>
                          {/* Right Column */}
                          {rightColumnItems.length > 0 && (
                            <div className="nav-cont-ls-block">
                              <div className="nav-cont-items">
                                {rightColumnItems.map((subItem, subIndex) => (
                                  <div 
                                    key={subIndex + leftColumnItems.length}
                                    className="nav-cont-item"
                                    onMouseEnter={(e) => {
                                      const bgElement = e.currentTarget.parentElement?.querySelector('.nav-cont-item-bg') as HTMLElement;
                                      if (bgElement) {
                                        bgElement.style.top = `${subIndex * 50}px`;
                                      }
                                    }}
                                  >
                                    <p>
                                      {subItem.href.startsWith('http') || subItem.href.endsWith('.pdf') ? (
                                        <a href={subItem.href} title="" className="bfd" target={subItem.href.endsWith('.pdf') ? '_blank' : undefined}>
                                          <i></i>
                                          <span>{subItem.title}</span>
                                        </a>
                                      ) : (
                                        <Link to={getRouteFromHref(subItem.href)} title="" className="bfd">
                                          <i></i>
                                          <span>{subItem.title}</span>
                                        </Link>
                                      )}
                                    </p>
                                  </div>
                                ))}
                                <div className="nav-cont-item-bg"></div>
                              </div>
                            </div>
                          )}
                        </>
                      );
                    }
                    return null;
                  })()}
                </div>
              </>
            )}
          </div>
        ))}

        {/* Search Bar */}
        <div className="nav-cont clearfix user_search">
          <div className="search-bar">
            <form action="https://www.citic.com/en/Search/" method="get">
              <p>
                <input type="search" name="q" placeholder="Search..." className="input-key" />
                <span className="top_menu_submit">
                  <input type="submit" className="se-reBtn" value="" />
                  <img src="/images/icon-search.png" alt="Search" loading="eager" />
                </span>
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobile && (
        <div className={`nav-mobile mobile-content-el ${isMenuOpen ? 'show' : ''}`}>
          <div className="nav-mobile-item search-bars">
            <form action="https://www.citic.com/en/Search/" method="get">
              <p>
                <input type="search" name="q" placeholder="Search..." className="input-key" />
                <span className="top_menu_submit">
                  <input type="submit" className="se-reBtn" value="" />
                  <img src="/images/icon-search.png" alt="Search" />
                </span>
              </p>
            </form>
          </div>
          <div className="nav-mobile-item">
            <p><Link to="/">Home</Link></p>
          </div>
          {navigationData.map((item, index) => (
            <div key={index} className="nav-mobile-menugroup">
              <div className="nav-mobile-item">
                <p>
                  {item.href.startsWith('http') || item.href.endsWith('.pdf') ? (
                    <a href={item.href} className="bfd" target={item.href.endsWith('.pdf') ? '_blank' : undefined}>{item.title}</a>
                  ) : (
                    <Link to={getRouteFromHref(item.href)} className="bfd">{item.title}</Link>
                  )}
                </p>
                {item.subItems && (
                  <div className="m-menu-arrow">
                    <img src="/images/m-menu-arrow-l.png" alt="Arrow" loading="eager" />
                  </div>
                )}
              </div>
              {item.subItems && (
                <div className="nav-mobile-subMenus">
                  {item.subItems.map((subItem, subIndex) => (
                    <div key={subIndex} className="m-sub-menu-item">
                      <p>
                        {subItem.href.startsWith('http') || subItem.href.endsWith('.pdf') ? (
                          <a href={subItem.href} title="" className="bfd" target={subItem.href.endsWith('.pdf') ? '_blank' : undefined}>
                            <i></i>
                            <span>{subItem.title}</span>
                          </a>
                        ) : (
                          <Link to={getRouteFromHref(subItem.href)} title="" className="bfd">
                            <i></i>
                            <span>{subItem.title}</span>
                          </Link>
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div 
        id="full_bg" 
        className={activeNavIndex !== null ? 'over' : ''}
      ></div>
    </div>
  );
};

export default Header;
