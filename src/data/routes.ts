/**
 * Route mappings for navigation
 */

export const routes = {
  home: '/',
  aboutUs: '/about-us',
  chairmansMessage: '/about-us/chairmans-message',
  corporateProfile: '/about-us/corporate-profile',
  history: '/about-us/history',
  boardOfDirectors: '/about-us/board-of-directors',
  seniorManagement: '/about-us/senior-management',
  management: '/about-us/management',
  comprehensiveDesignService: '/diversified-portfolio/comprehensive-design-service',
  advancedSupervisionService: '/diversified-portfolio/advanced-supervision-service',
  advancedHvacService: '/diversified-portfolio/advanced-hvac-service',
  verticalTransportationService: '/diversified-portfolio/vertical-transportation-service',
  electricalService: '/diversified-portfolio/electrical-service',
  infrastructureWorks: '/diversified-portfolio/infrastructure-works',
  corporateCulture: '/corporate-culture'
};

export const getRouteFromHref = (href: string): string => {
  // If already a React Router path, return as is
  if (href.startsWith('/')) {
    return href;
  }
  
  // Convert old HTML paths to React Router paths
  if (href.includes('aboutus/index.html') || href.includes('aboutus') || href === '/about-us') {
    return routes.aboutUs;
  }
  if (href.includes('chairmans%20message') || href.includes('chairmans message') || href === '/about-us/chairmans-message') {
    return routes.chairmansMessage;
  }
  if (href.includes('corporate%20profile') || href.includes('corporate profile') || href === '/about-us/corporate-profile') {
    return routes.corporateProfile;
  }
  if (href.includes('history') && !href.includes('chairmans')) {
    return routes.history;
  }
  if (href.includes('board%20of%20directors') || href.includes('board of directors') || href === '/about-us/board-of-directors') {
    return routes.boardOfDirectors;
  }
  if (href.includes('senior%20management') || href.includes('senior management') || href === '/about-us/senior-management') {
    return routes.seniorManagement;
  }
  if ((href.includes('management') && !href.includes('senior')) || href === '/about-us/management') {
    return routes.management;
  }
  if (href.includes('MAIN PAGE/index.html') || href === '../../MAIN PAGE/index.html' || href === '../MAIN PAGE/index.html' || href === 'index.html') {
    return routes.home;
  }
  if (href.includes('DIVERSIFIED_PORTFOLIO-finance') || href.includes('comprehensive-design-service') || href === '/diversified-portfolio/comprehensive-design-service') {
    return routes.comprehensiveDesignService;
  }
  if (href.includes('DIVERSIFIED_PORTFOLIO-HEAVY_INDUSTRY') || href.includes('advanced-supervision-service') || href === '/diversified-portfolio/advanced-supervision-service') {
    return routes.advancedSupervisionService;
  }
  if (href.includes('DIVERSIFIED_PORTFOLIO-Advanced_Material') || href.includes('advanced-hvac-service') || href === '/diversified-portfolio/advanced-hvac-service') {
    return routes.advancedHvacService;
  }
  if (href.includes('DIVERSIFIED_PORTFOLIO-New_Consumption') || href.includes('vertical-transportation-service') || href === '/diversified-portfolio/vertical-transportation-service') {
    return routes.verticalTransportationService;
  }
  if (href.includes('Diversified_Portfolio-New_Urbanization') || href.includes('electrical-service') || href === '/diversified-portfolio/electrical-service') {
    return routes.electricalService;
  }
  if (href.includes('Diversified_Portfolio-Pacific') || href.includes('infrastructure-works') || href === '/diversified-portfolio/infrastructure-works') {
    return routes.infrastructureWorks;
  }
  if (href.includes('corporate_culture-corporate') || href.includes('corporate-culture') || href === '/corporate-culture') {
    return routes.corporateCulture;
  }
  // Return original href for external links or PDFs
  return href;
};
