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
    projectTypeLabel: "Tipo de solución",
    timelineLabel: "Plazo estimado",
    messageLabel: "Cuéntanos brevemente tu proceso",
    messagePlaceholder: "Ej. Necesitamos controlar inventario, facturación o citas de clientes...",
    sendMessage: "Cotizar por WhatsApp",
    scheduleCallBtn: "Agendar diagnóstico (20 min)",
    messageSent: "Abriendo WhatsApp con tu mensaje...",

    // Mid CTA & Process/Plans
    midCtaTitle: "¿Tu empresa tiene un proceso manual que quieres sistematizar?",
    midCtaSubtitle: "Hablemos 15 minutos sin compromiso y te mostramos cómo automatizarlo.",
    midCtaSubject: "Diagnóstico de proceso empresarial",
    midCtaBtn: "Hablar por WhatsApp",

    processTitle: "¿Cómo Trabajamos?",
    processSubtitle: "Un proceso claro de principio a fin, con avances visibles cada semana",
    step1Title: "Diagnóstico sin costo",
    step1Desc: "Entendemos tu operación, cuellos de botella y objetivos del negocio.",
    step2Title: "Propuesta y prototipo",
    step2Desc: "Definimos alcance, tiempos de entrega y presupuesto sin sorpresas.",
    step3Title: "Entregas semanales",
    step3Desc: "Desarrollamos por módulos para que pruebes el sistema desde la semana 2.",
    step4Title: "Despliegue y soporte",
    step4Desc: "Capacitamos a tu equipo y acompañamos la operación en producción.",

    plansTitle: "Modalidades de Solución",
    plansSubtitle: "Elige el enfoque que mejor se adapta a la etapa actual de tu empresa",
    planMvpBadge: "Lanzamiento Rápido",
    planMvpTitle: "App Web / PWA Comercial",
    planMvpDesc: "Ideal para digitalizar reservas, catálogos, ventas o lanzar un MVP en semanas.",
    planMvpB1: "Diseño moderno adaptable a celular y escritorio",
    planMvpB2: "Panel administrativo y notificaciones por WhatsApp",
    planMvpB3: "Instalable tipo app (PWA) y optimizada para Google",
    planErpBadge: "Más Solicitado",
    planErpTitle: "Sistema Empresarial / ERP",
    planErpDesc: "Software completo a la medida para controlar operación, roles, facturación y reportes.",
    planErpB1: "Usuarios con permisos por rol y trazabilidad total",
    planErpB2: "Reportes PDF/Excel y tableros gerenciales en tiempo real",
    planErpB3: "Integración con pasarelas, APIs y nube escalable",
    planIotBadge: "Industria & IA",
    planIotTitle: "Automatización, IA & IoT",
    planIotDesc: "Integración de software con sensores de planta, asistentes IA y análisis de datos.",
    planIotB1: "Telemetría en tiempo real con ESP32 / hardware industrial",
    planIotB2: "Asistentes IA y clasificación inteligente de información",
    planIotB3: "Acompañamiento de ingeniería electromecánica y sistemas",
    planCta: "Cotizar esta modalidad",

    outcome1Metric: "Control 100% digital",
    outcome1Quote: "Centralizamos propiedades, contratos y seguimiento comercial en un solo panel accesible desde cualquier dispositivo.",
    outcome1Sector: "Sector Inmobiliario · InmoSofts",
    outcome2Metric: "Agendamiento automático",
    outcome2Quote: "Redujimos el tiempo de confirmación de citas y organizamos los planes de servicio con cobros integrados.",
    outcome2Sector: "Salud & Bienestar · Esencia Viva",
    outcome3Metric: "Trazabilidad y cumplimiento",
    outcome3Quote: "Pasamos de hojas de cálculo dispersas a evaluaciones auditables con exportación directa a Excel y reportes.",
    outcome3Sector: "Salud & Calidad · QMHealthy",
    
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
    projectTypeLabel: "Solution type",
    timelineLabel: "Estimated timeline",
    messageLabel: "Briefly describe your workflow",
    messagePlaceholder: "E.g. We need to manage inventory, invoicing, or client bookings...",
    sendMessage: "Quote on WhatsApp",
    scheduleCallBtn: "Book 20-min discovery call",
    messageSent: "Opening WhatsApp with your message...",

    // Mid CTA & Process/Plans
    midCtaTitle: "Still running a core business workflow manually?",
    midCtaSubtitle: "Let's talk for 15 minutes with zero obligation and map out how to automate it.",
    midCtaSubject: "Business workflow assessment",
    midCtaBtn: "Chat on WhatsApp",

    processTitle: "How We Work",
    processSubtitle: "A transparent end-to-end process with visible weekly progress",
    step1Title: "Free discovery",
    step1Desc: "We understand your operation, bottlenecks, and business goals.",
    step2Title: "Scope & prototype",
    step2Desc: "Clear deliverables, timeline, and budget with no surprises.",
    step3Title: "Weekly releases",
    step3Desc: "Modular builds so your team can test progress from week 2.",
    step4Title: "Launch & support",
    step4Desc: "Team onboarding, cloud deployment, and ongoing maintenance.",

    plansTitle: "Engagement Models",
    plansSubtitle: "Choose the approach that best fits your company's current stage",
    planMvpBadge: "Fast Launch",
    planMvpTitle: "Commercial Web App / PWA",
    planMvpDesc: "Ideal to digitize bookings, catalogs, sales, or launch an MVP in weeks.",
    planMvpB1: "Modern responsive UI for mobile and desktop",
    planMvpB2: "Admin dashboard and WhatsApp notifications",
    planMvpB3: "Installable PWA and SEO-ready architecture",
    planErpBadge: "Most Popular",
    planErpTitle: "Enterprise System / ERP",
    planErpDesc: "Full custom software to manage operations, roles, billing, and analytics.",
    planErpB1: "Role-based permissions and full audit trails",
    planErpB2: "PDF/Excel reports and real-time executive dashboards",
    planErpB3: "Payment gateways, APIs, and scalable cloud hosting",
    planIotBadge: "Industry & AI",
    planIotTitle: "Automation, AI & IoT",
    planIotDesc: "Software integrated with plant sensors, AI assistants, and data pipelines.",
    planIotB1: "Real-time telemetry with ESP32 / industrial hardware",
    planIotB2: "AI assistants and intelligent document/image workflows",
    planIotB3: "Combined electromechanical and systems engineering",
    planCta: "Quote this model",

    outcome1Metric: "100% digital control",
    outcome1Quote: "We centralized properties, contracts, and commercial tracking in a single dashboard accessible anywhere.",
    outcome1Sector: "Real Estate · InmoSofts",
    outcome2Metric: "Automated booking",
    outcome2Quote: "We cut appointment confirmation time and organized service plans with integrated payments.",
    outcome2Sector: "Health & Wellness · Esencia Viva",
    outcome3Metric: "Audit-ready compliance",
    outcome3Quote: "We moved from scattered spreadsheets to auditable evaluations with one-click Excel reporting.",
    outcome3Sector: "Healthcare Quality · QMHealthy",
    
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