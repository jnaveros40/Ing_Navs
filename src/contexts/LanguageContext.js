import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  es: {
    // Header
    about: "Nosotros",
    skills: "Tecnologías",
    projects: "Proyectos",
    experience: "Soluciones",
    contact: "Contacto",
    
    // Hero section
    heroTitle: "IngNavs — Ingeniería de Software",
    heroSubtitle: "Sistemas Empresariales, ERP, PWA e IA a la Medida",
    heroDescription: "Diseñamos y construimos plataformas digitales modernas, escalables y a la medida para empresas, instituciones y emprendimientos.",
    heroProof: "30+ Sistemas en Producción  ·  4+ Años de Ingeniería  ·  Colombia & Latam",
    viewProjects: "Ver Proyectos",
    contactMe: "Cotizar Proyecto",
    
    // About section
    aboutTitle: "Sobre IngNavs",
    aboutLead: "Somos un estudio de desarrollo de software enfocado en transformar ideas y procesos en productos digitales de alto impacto.",
    aboutParagraph1: "Con más de 4 años de experiencia en ingeniería y desarrollo Full Stack, creamos sistemas empresariales, aplicaciones web progresivas (PWA), plataformas de comercio electrónico, soluciones con inteligencia artificial y simuladores 3D.",
    aboutParagraph2: "Cada proyecto combina arquitectura escalable, diseño centrado en el usuario y tecnologías modernas como React, Next.js, TypeScript, Node.js, Python y servicios cloud para garantizar resultados reales.",
    yearsExperience: "Años de experiencia",
    projectsCompleted: "Proyectos entregados",
    technologiesMastered: "Tecnologías en producción",
    teamSectionTitle: "Equipo de Ingeniería Multidisciplinario",
    teamSectionSubtitle: "Capacidades combinadas para cubrir todo el ciclo de producto digital",
    pillarFullStackTitle: "Full Stack, Web & PWA",
    pillarFullStackDesc: "React, Next.js, Vue 3, TypeScript, Flutter y arquitecturas cloud escalables.",
    pillarBackendTitle: "Backend Empresarial & Datos",
    pillarBackendDesc: "Node.js, NestJS, Spring Boot (Java 21), Django/Python, PostgreSQL y MongoDB.",
    pillarAITitle: "Machine Learning & IA Aplicada",
    pillarAIDesc: "Asistentes IA, visión por computadora e inferencia local on-device (ONNX / MobileCLIP).",
    pillarVRTitle: "Simulación 3D & Realidad Virtual",
    pillarVRDesc: "Entornos inmersivos de entrenamiento industrial en Unity 3D, C# y WebGL.",
    
    // Skills section
    skillsTitle: "Stack Tecnológico",
    skillsSubtitle: "Tecnologías y herramientas con las que construimos",
    frontend: "Frontend",
    backend: "Backend",
    databases: "Bases de Datos",
    toolsDevops: "Tools & DevOps",
    auth: "Auth",
    experienceCard: "Trayectoria",
    experienceText: "4+ años creando software a la medida",
    technologiesCard: "Stack Moderno",
    technologiesText: "20+ tecnologías en producción",
    specializationCard: "Especialización",
    specializationText: "Full Stack, PWA, IA & Sistemas Cloud",
    
    // Contact section
    contactTitle: "Contáctanos",
    contactSubtitle: "¿Tienes un proyecto en mente? ¡Construyámoslo juntos!",
    contactInfo: "Información de Contacto",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    locationLabel: "Ubicación",
    locationText: "Colombia",
    followMe: "Síguenos en",
    nameLabel: "Nombre",
    emailFieldLabel: "Email",
    subjectLabel: "Asunto",
    messageLabel: "Mensaje",
    sendMessage: "Enviar por WhatsApp",
    messageSent: "Abriendo WhatsApp con tu mensaje...",
    
    // Experience section (Soluciones & Sectores)
    experienceTitle: "Nuestras Soluciones",
    experienceSubtitle: "Áreas de especialidad y arquitectura de software en IngNavs",
    
    // Education section (Respaldo Técnico & Experiencia Sectorial)
    educationTitle: "Respaldo Técnico & Experiencia Sectorial",
    educationSubtitle: "Equipo multidisciplinario que une software empresarial, automatización e ingeniería de procesos reales",
    formalEducation: "Equipo Multidisciplinario",
    certifications: "Sectores y Procesos Implementados",
    
    // PWA Install Prompt
    installPortfolio: "Instalar IngNavs",
    installDescription: "Instala la app de IngNavs para acceso rápido y uso offline",
    install: "Instalar",
    
    // Projects section
    projectsTitle: "Portafolio de Soluciones",
    projectsSubtitle: "Plataformas reales desarrolladas por IngNavs con tecnologías modernas y mejores prácticas",
    featuredTitle: "Casos de Éxito Empresarial",
    featuredSubtitle: "Sistemas B2B y plataformas corporativas en producción que optimizan operación y ventas",
    featuredBadge: "Caso de Éxito",
    quoteSimilar: "Cotizar similar",
    whatsappFloatLabel: "Cotizar por WhatsApp",
    viewApp: "Ver aplicativo",
    viewRepo: "Ver repositorio",
    noLiveDemo: "Software / Hardware Especializado",
    moreProjects: "Explora más proyectos y código en nuestro GitHub",
    
    // Status
    ready: "Listo",
    inDevelopment: "En desarrollo",

    // Filter Categories
    allCategories: "Todos",
    catEnterprise: "Software Empresarial",
    catHealthSports: "Salud y Deporte",
    catCommerceTourism: "Comercio y Turismo",
    catEdTechAI: "Educación, IA y 3D",
    catFintechMobility: "FinTech y Movilidad",
    catToolsIoT: "Herramientas e IoT",
    
    // Project Subcategories
    webApplication: "Aplicación Web",
    corporateWebsite: "Sitio Web Corporativo",
    sportsAnalytics: "Análisis Deportivo",
    edTechPlatform: "Plataforma Educativa",
    aiEducation: "Educación en IA",
    finTech: "FinTech",
    spaManagement: "Gestión de Spa",
    realEstate: "Bienes Raíces",
    transportSystem: "Sistema de Transporte",
    tourismApp: "App de Turismo",
    waterDistrict: "Gestión & Facturación",
    innovationPlatform: "Analítica & Roles",
    sstPlatform: "Gestión SST",
    associationPlatform: "Portal Gremial",
    taskManagement: "PWA Productividad",
    posCommerce: "POS & Gestión Comercial",
    homeHealth: "Salud & Gestión",
    gamifiedCoffee: "E-Commerce & Gamificación",
    collectiblesApp: "PWA Coleccionables",
    academicPortal: "Portal Institucional",
    aiWellness: "Chatbot IA",
    vrSimulation: "Realidad Virtual / 3D",
    webglSimulation: "Simulación WebGL",
    imageRecognition: "Visión por Computadora",
    qrUtility: "Utilidad Web",
    iotHardware: "Flutter + BLE / IoT",
    dataAutomation: "Automatización & Datos",
    healthQuality: "Calidad & Habilitación en Salud",
    legalTech: "LegalTech & Gestión de Casos",
    aiCommerce: "E-Commerce & IA",
    teamCredit: "Desarrollado con"
  },
  en: {
    // Header
    about: "About Us",
    skills: "Tech Stack",
    projects: "Projects",
    experience: "Solutions",
    contact: "Contact",
    
    // Hero section
    heroTitle: "IngNavs — Software Engineering",
    heroSubtitle: "Custom Enterprise Systems, ERP, PWA & AI",
    heroDescription: "We design and build modern, scalable, custom digital platforms for businesses, institutions, and startups.",
    heroProof: "30+ Systems in Production  ·  4+ Years of Engineering  ·  Colombia & Latam",
    viewProjects: "View Projects",
    contactMe: "Request a Quote",
    
    // About section
    aboutTitle: "About IngNavs",
    aboutLead: "We are a software development studio focused on transforming ideas and workflows into high-impact digital products.",
    aboutParagraph1: "With over 4 years of experience in engineering and Full Stack development, we build enterprise systems, Progressive Web Apps (PWA), e-commerce platforms, AI-powered solutions, and 3D simulators.",
    aboutParagraph2: "Every project combines scalable architecture, user-centered design, and modern technologies such as React, Next.js, TypeScript, Node.js, Python, and cloud services to deliver measurable results.",
    yearsExperience: "Years of experience",
    projectsCompleted: "Delivered projects",
    technologiesMastered: "Technologies in production",
    teamSectionTitle: "Multidisciplinary Engineering Team",
    teamSectionSubtitle: "Combined capabilities covering the full digital product lifecycle",
    pillarFullStackTitle: "Full Stack, Web & PWA",
    pillarFullStackDesc: "React, Next.js, Vue 3, TypeScript, Flutter, and scalable cloud architectures.",
    pillarBackendTitle: "Enterprise Backend & Data",
    pillarBackendDesc: "Node.js, NestJS, Spring Boot (Java 21), Django/Python, PostgreSQL, and MongoDB.",
    pillarAITitle: "Machine Learning & Applied AI",
    pillarAIDesc: "AI assistants, computer vision, and on-device local inference (ONNX / MobileCLIP).",
    pillarVRTitle: "3D Simulation & Virtual Reality",
    pillarVRDesc: "Immersive industrial training environments built in Unity 3D, C#, and WebGL.",
    
    // Skills section
    skillsTitle: "Tech Stack",
    skillsSubtitle: "Technologies and tools we build with",
    frontend: "Frontend",
    backend: "Backend",
    databases: "Databases",
    toolsDevops: "Tools & DevOps",
    auth: "Auth",
    experienceCard: "Track Record",
    experienceText: "4+ years building custom software",
    technologiesCard: "Modern Stack",
    technologiesText: "20+ technologies in production",
    specializationCard: "Specialization",
    specializationText: "Full Stack, PWA, AI & Cloud Systems",
    
    // Contact section
    contactTitle: "Contact Us",
    contactSubtitle: "Have a project in mind? Let's build it together!",
    contactInfo: "Contact Information",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    locationLabel: "Location",
    locationText: "Colombia",
    followMe: "Follow us on",
    nameLabel: "Name",
    emailFieldLabel: "Email",
    subjectLabel: "Subject",
    messageLabel: "Message",
    sendMessage: "Send via WhatsApp",
    messageSent: "Opening WhatsApp with your message...",
    
    // Experience section
    experienceTitle: "Our Solutions",
    experienceSubtitle: "Core areas of expertise and software architecture at IngNavs",
    
    // Education section
    educationTitle: "Technical Backing & Industry Experience",
    educationSubtitle: "Multidisciplinary team uniting enterprise software, automation, and real-world process engineering",
    formalEducation: "Multidisciplinary Team",
    certifications: "Industries & Processes Delivered",
    
    // PWA Install Prompt
    installPortfolio: "Install IngNavs",
    installDescription: "Install the IngNavs app for quick access and offline use",
    install: "Install",
    
    // Projects section
    projectsTitle: "Solutions Portfolio",
    projectsSubtitle: "Real-world platforms built by IngNavs with modern technologies and best practices",
    featuredTitle: "Enterprise Case Studies",
    featuredSubtitle: "Production B2B systems and corporate platforms driving real operations and growth",
    featuredBadge: "Case Study",
    quoteSimilar: "Request Similar",
    whatsappFloatLabel: "Chat on WhatsApp",
    viewApp: "View App",
    viewRepo: "View Repo",
    noLiveDemo: "Specialized Software / Hardware",
    moreProjects: "Explore more projects and code on our GitHub",
    
    // Status
    ready: "Ready",
    inDevelopment: "In Development",

    // Filter Categories
    allCategories: "All",
    catEnterprise: "Enterprise Software",
    catHealthSports: "Health & Sports",
    catCommerceTourism: "Commerce & Tourism",
    catEdTechAI: "EdTech, AI & 3D",
    catFintechMobility: "FinTech & Mobility",
    catToolsIoT: "Tools & IoT",
    
    // Project Subcategories
    webApplication: "Web Application",
    corporateWebsite: "Corporate Website",
    sportsAnalytics: "Sports Analytics",
    edTechPlatform: "EdTech Platform",
    aiEducation: "AI Education",
    finTech: "FinTech",
    spaManagement: "Spa Management",
    realEstate: "Real Estate",
    transportSystem: "Transport System",
    tourismApp: "Tourism App",
    waterDistrict: "Management & Billing",
    innovationPlatform: "Analytics & Roles",
    sstPlatform: "OHS Management",
    associationPlatform: "Association Portal",
    taskManagement: "Productivity PWA",
    posCommerce: "POS & Retail Management",
    homeHealth: "Health & Management",
    gamifiedCoffee: "E-Commerce & Gamification",
    collectiblesApp: "Collectibles PWA",
    academicPortal: "Institutional Portal",
    aiWellness: "AI Chatbot",
    vrSimulation: "Virtual Reality / 3D",
    webglSimulation: "WebGL Simulation",
    imageRecognition: "Computer Vision",
    qrUtility: "Web Utility",
    iotHardware: "Flutter + BLE / IoT",
    dataAutomation: "Automation & Data",
    healthQuality: "Healthcare Quality & Accreditation",
    legalTech: "LegalTech & Case Management",
    aiCommerce: "AI E-Commerce",
    teamCredit: "Built with"
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('language');
    return savedLanguage || 'es';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'es' ? 'en' : 'es');
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  const value = {
    language,
    setLanguage,
    toggleLanguage,
    t
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};