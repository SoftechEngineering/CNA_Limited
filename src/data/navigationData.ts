/**
 * Navigation Data Configuration
 */

export interface NavItem {
  title: string;
  href: string;
  subItems?: NavSubItem[];
}

export interface NavSubItem {
  title: string;
  href: string;
}

export const navigationData: NavItem[] = [
  {
    title: 'About Us',
    href: '/about-us',
    subItems: [
      { title: "Chairman's Message", href: "/about-us/chairmans-message" },
      { title: 'Corporate Profile', href: "/about-us/corporate-profile" },
      { title: 'History', href: "/about-us/history" },
      { title: 'Board of Directors', href: "/about-us/board-of-directors" },
      { title: 'Senior Management', href: "/about-us/senior-management" },
      { title: 'Management', href: "/about-us/management" }
    ]
  },
  {
    title: 'CNA News',
    href: '#'
  },
  {
    title: 'Diversified Portfolio',
    href: '/diversified-portfolio/comprehensive-design-service',
    subItems: [
      { title: 'Comprehensive Design Service', href: "/diversified-portfolio/comprehensive-design-service" },
      { title: 'Advanced Supervision Service', href: "/diversified-portfolio/advanced-supervision-service" },
      { title: 'Advanced HVAC Service', href: "/diversified-portfolio/advanced-hvac-service" },
      { title: 'CNA Vertical Transportation Service', href: "/diversified-portfolio/vertical-transportation-service" },
      { title: 'Electrical Service', href: "/diversified-portfolio/electrical-service" },
      { title: 'Infrastructure Works', href: "/diversified-portfolio/infrastructure-works" }
    ]
  },
  {
    title: 'Corporate Culture',
    href: '/corporate-culture',
    subItems: [
      { title: 'Corporate Culture Cornerstone', href: "/corporate-culture" }
    ]
  },
  {
    title: 'Corporate Citizenship',
    href: '/pdf/cna_profile.pdf',
    subItems: [
      { title: 'ESG REPORT', href: '/pdf/cna_profile.pdf' }
    ]
  }
];
