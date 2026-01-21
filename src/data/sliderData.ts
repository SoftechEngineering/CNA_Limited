/**
 * Slider Data Configuration
 * Centralized data for all sliders
 */

export interface PortfolioItem {
  id: string;
  image: string;
  imageAlt: string;
  slideText: string;
  title: string;
  description: string;
}

export interface MobilePortfolioItem {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
}

export interface BannerSlide {
  desktopImage: string;
  mobileImage: string;
  imageAlt: string;
  link?: string;
}

export const portfolioData: PortfolioItem[] = [
  {
    id: 'j1',
    image: '/images/AboutCNA.avif',
    imageAlt: 'CITIC Group Image',
    slideText: 'Design Activities',
    title: 'Comprehensive Design Service',
    description: 'We provide complete basic studies and engineering services, covering all aspects of project planning, conceptualization and technical evaluation. Our approach ensures that every project begins with a robust and strongly planned technical foundation, incorporating innovative design solutions, feasibility assessments and industry best practices. By carefully analyzing client requirements, site conditions and regulatory standards, we deliver designs that are not only practical and efficient but also sustainable and cost-effective.'
  },
  {
    id: 'j2',
    image: '/images/about2.jpg',
    imageAlt: 'CITIC Group Image',
    slideText: 'Supervision',
    title: 'Advanced Supervision Service',
    description: 'Our Engineering team provides comprehensive construction supervision services designed to ensure that every project is executed safely, efficiently and in strict accordance with design specifications and client requirements. Our supervision covers all aspects of project execution and commissioning including quality control, schedule monitoring, resource management and compliance with regulatory and safety standards. By employing experienced engineers, modern monitoring tools and proven project management methodologies.'
  },
  {
    id: 'j3',
    image: '/images/about3.jpg',
    imageAlt: 'CITIC Group Image',
    slideText: 'Advanced works',
    title: 'Advanced HVAC Service',
    description: 'We provide specialized HVAC services, ensuring that every system is meticulously designed, installed and operated to meet the highest technical and efficiency standards. Our team focuses on optimizing system performance and reliability, while adhering to safety regulations and industry best practices. From initial design and load calculations to installation, testing and commissioning, we deliver solutions that are sustainable, cost-effective and tailored to the specific needs of each project.'
  },
  {
    id: 'j4',
    image: '/images/about4.jpg',
    imageAlt: 'CITIC Group Image',
    slideText: 'Elevators',
    title: 'Vertical Transportation Service',
    description: 'CNA offers advanced vertical transportation services covering the design, installation, modernization and maintenance of elevators and escalators for residential, commercial and industrial facilities. Our team ensures that every system is engineered for maximum safety, efficiency and long term reliability, following international standards and best practices. From load assessment and equipment selection to commissioning and performance testing, we provide end-to-end solutions tailored to each project\'s operational requirements.'
  },
  {
    id: 'j5',
    image: '/images/about5.jpg',
    imageAlt: 'CITIC Group Image',
    slideText: 'Engineering Contracting',
    title: 'Electrical Service',
    description: 'CNA delivers advanced electrical services tailored for high priority and strategic projects, ensuring robust and reliable power systems that meet the highest technical and safety standards. Our expertise spans complete electrical design, power distribution, control systems, grounding and lightning protection and specialized installations for mission critical facilities. We focus on precision engineering, redundancy planning and regulatory compliance to guarantee uninterrupted operations in sensitive environments.'
  },
  {
    id: 'j6',
    image: '/images/mechanical-overview.jpg',
    imageAlt: 'CITIC Group Image',
    slideText: 'Mechanical Contracting',
    title: 'Mechanical Services',
    description: 'CNA provides comprehensive mechanical services designed to support a wide range of industrial, commercial and infrastructure projects. Our capabilities include mechanical system design, fabrication, installation, testing and commissioning, ensuring that every solution meets the highest standards of safety, performance and reliability. We specialize in piping systems, pumping stations, firefighting networks, mechanical equipment installation, maintenance solutions and integrated MEP coordination.'
  }
];

export const mobilePortfolioData: MobilePortfolioItem[] = [
  {
    image: '/images/AboutCNA.avif',
    imageAlt: 'CITIC Group Image',
    title: 'Comprehensive Design Service',
    description: 'We provide complete basic studies and engineering services, covering all aspects of project planning, conceptualization and technical evaluation.'
  },
  {
    image: '/images/about2.jpg',
    imageAlt: 'CITIC Group Image',
    title: 'Advanced Supervision Service',
    description: 'Our Engineering team provides comprehensive construction supervision services designed to ensure that every project is executed safely, efficiently and in strict accordance with design specifications and client requirements.'
  },
  {
    image: '/images/about3.jpg',
    imageAlt: 'CITIC Group Image',
    title: 'Advanced HVAC Services',
    description: 'We provide specialized HVAC services, ensuring that every system is meticulously designed, installed and operated to meet the highest technical and efficiency standards.'
  },
  {
    image: '/images/about4.jpg',
    imageAlt: 'CITIC Group Image',
    title: 'Vertical Transportation Services',
    description: 'CNA offers advanced vertical transportation services covering the design, installation, modernization and maintenance of elevators and escalators for residential, commercial and industrial facilities.'
  },
  {
    image: '/images/about5.jpg',
    imageAlt: 'CITIC Group Image',
    title: 'Electrical Services for Strategic Projects',
    description: 'CNA delivers advanced electrical services tailored for high priority and strategic projects, ensuring robust and reliable power systems that meet the highest technical and safety standards.'
  },
  {
    image: '/images/Hangers.avif',
    imageAlt: 'CITIC Group Image',
    title: 'Mechanical Services',
    description: 'CNA provides comprehensive mechanical services designed to support a wide range of industrial, commercial and infrastructure projects.'
  }
];

export const bannerSlides: BannerSlide[] = [
  {
    desktopImage: '/images/3.avif',
    mobileImage: '/images/4.avif',
    imageAlt: 'CITIC Group Image'
  },
  {
    desktopImage: '/images/5.avif',
    mobileImage: '/images/1.avif',
    imageAlt: 'CITIC Group Image'
  },
  {
    desktopImage: '/images/7.avif',
    mobileImage: '/images/ESG Sustainability Visual 2.jpeg',
    imageAlt: 'CITIC Group Image'
  },
  {
    desktopImage: '/images/Construction & Engineering rojects 2.avif',
    mobileImage: '/images/6.avif',
    imageAlt: 'CITIC Group Image'
  },
  {
    desktopImage: '/images/Safety Complience.jpeg',
    mobileImage: '/images/Construction&Enieeringprojects1.avif',
    imageAlt: 'CITIC Group Image'
  }
];

export const newsItems = [
  {
    date: '2025-11-04',
    content: 'CNA celebrated the successful completion of a Strategic Surveillance EPCC mega project with the User and German OEM HELZEL, marking a key milestone in global technical collaboration.'
  },
  {
    date: '2025-11-03',
    content: 'PMT secured a new EPCC contract for a multi disciplinary infrastructure project, strengthening its footprint in large scale civil and electromechanical works.'
  },
  {
    date: '2025-10-29',
    content: 'CNA implemented BIM (Building Information Modelling) workflows across multiple ongoing projects, enhancing project accuracy, coordination and efficiency.'
  },
  {
    date: '2025-10-27',
    content: 'CEO expanded its consultancy portfolio with name of Arcadian Consultancy & Services providing design engineering, technical bid evaluations, and drawing review services to various public and private sector clients.'
  },
  {
    date: '2025-10-22',
    content: 'HSE Team launched an internal safety excellence program, reinforcing its commitment to workplace safety, compliance, and zero-incident culture.'
  },
  {
    date: '2025-10-21',
    content: 'CNA initiated a collaboration with international engineering partners to introduce advanced construction technologies and management tools in Pakistan.'
  }
];
