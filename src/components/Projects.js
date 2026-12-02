import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './Projects.css';

const Projects = () => {
  const { t, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('enterprise');

  const categories = [
    { id: 'all', labelKey: 'allCategories' },
    { id: 'enterprise', labelKey: 'catEnterprise' },
    { id: 'healthSports', labelKey: 'catHealthSports' },
    { id: 'commerceTourism', labelKey: 'catCommerceTourism' },
    { id: 'edTechAI', labelKey: 'catEdTechAI' },
    { id: 'fintechMobility', labelKey: 'catFintechMobility' },
    { id: 'toolsIoT', labelKey: 'catToolsIoT' }
  ];

  const projects = [
    // 1. Software Empresarial y Gestión
    {
      id: 1,
      title: "InmoSofts",
      featured: true,
      impact: {
        es: [
          "Administración centralizada de propiedades, clientes y contratos",
          "Dashboard analítico en tiempo real con control de roles"
        ],
        en: [
          "Centralized management of properties, clients and contracts",
          "Real-time analytical dashboard with role-based access"
        ]
      },
      description: {
        es: "Sistema de gestión inmobiliaria moderno desarrollado con React y Vite. Incluye administración de propiedades, dashboard analítico, gestión de usuarios y diseño responsive con Material-UI.",
        en: "Modern real estate management system developed with React and Vite. Includes property administration, analytical dashboard, user management, and responsive Material-UI design."
      },
      image: "/Projects/InmoSoftn.jpg",
      hoverImage: "/Projects/InmoSoftM.jpg",
      technologies: ["React", "TypeScript", "Vite", "Material-UI", "Node.js", "PostgreSQL"],
      liveUrl: "https://inmosofts.vercel.app/",
      status: "ready",
      mainCategory: "enterprise",
      category: "webApplication"
    },
    {
      id: 2,
      title: "Grupo Ceiba Colombia",
      description: {
        es: "Plataforma web institucional y e-commerce para Grupo Ceiba Colombia, organización BIC de agricultura sostenible. Incluye tienda online con carrito persistente, panel administrativo, chatbot inteligente y SEO avanzado.",
        en: "Institutional web platform and e-commerce for Grupo Ceiba Colombia, a BIC sustainable agriculture organization. Includes online store with persistent cart, admin panel, smart chatbot, and advanced SEO."
      },
      image: "/Projects/Grupo_Ceiban.jpg",
      hoverImage: "/Projects/Grupo_Ceibam.jpg",
      technologies: ["React", "TypeScript", "Material-UI", "Node.js", "PostgreSQL"],
      liveUrl: "https://grupoceibacolombia.com.co/",
      status: "ready",
      mainCategory: "enterprise",
      category: "corporateWebsite"
    },
    {
      id: 4,
      title: "Usocoello",
      description: {
        es: "Plataforma integral para la gestión administrativa, control de predios y facturación de agua del distrito de adecuación de tierras Usocoello.",
        en: "Comprehensive platform for administrative management, land parcel control, and water billing for the Usocoello land improvement district."
      },
      image: "/Projects/Usocoello.jpg",
      hoverImage: "/Projects/Usocoellom.jpg",
      technologies: ["React", "TypeScript", "Vite", "Supabase", "React Query", "XLSX"],
      liveUrl: "https://usocoello.vercel.app",
      status: "ready",
      mainCategory: "enterprise",
      category: "waterDistrict"
    },
    {
      id: 5,
      title: "RedTecnoparque",
      description: {
        es: "Sistema de dashboards, analítica y gestión de roles para Tecnoparque Tolima, con exportación de reportes PDF/Excel y visualización interactiva.",
        en: "Role-based management and analytics dashboard system for Tecnoparque Tolima, featuring PDF/Excel report exports and interactive charts."
      },
      image: "/Projects/RedTecnoparque.jpg",
      hoverImage: "/Projects/RedTecnoparquem.jpg",
      technologies: ["React", "TypeScript", "Supabase", "Firebase", "Chart.js", "Tailwind CSS"],
      liveUrl: "https://redtecnoparque.vercel.app",
      status: "ready",
      mainCategory: "enterprise",
      category: "innovationPlatform"
    },
    {
      id: 6,
      title: "Previnnova",
      description: {
        es: "Plataforma web para la gestión integral de Seguridad y Salud en el Trabajo (SST), seguimiento normativo, reportes y comunicación automatizada.",
        en: "Web platform for comprehensive Occupational Health and Safety (OHS) management, compliance tracking, reporting, and automated communication."
      },
      image: "/Projects/Previnnova.jpg",
      hoverImage: "/Projects/Previnnovam.jpg",
      technologies: ["React", "TypeScript", "Vite", "Supabase", "Firebase", "Tailwind CSS"],
      liveUrl: "https://previnnova.vercel.app",
      status: "ready",
      mainCategory: "enterprise",
      category: "sstPlatform"
    },
    {
      id: 9,
      title: "Komerizo",
      featured: true,
      impact: {
        es: [
          "Punto de venta (POS), control de inventario y clientes",
          "Facturación automática en PDF y analítica comercial"
        ],
        en: [
          "Point of Sale (POS), inventory control and customer CRM",
          "Automated PDF invoicing and real-time sales analytics"
        ]
      },
      description: {
        es: "Sistema de gestión comercial y punto de venta (POS) para administración de ventas, inventario, clientes, facturación PDF y analítica en tiempo real.",
        en: "Commercial management and Point of Sale (POS) system for sales, inventory, customer management, PDF invoicing, and real-time analytics."
      },
      image: "/Projects/Komerizo.jpg",
      hoverImage: "/Projects/Komerizom.jpg",
      technologies: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "jsPDF"],
      liveUrl: "https://komerizo.vercel.app",
      status: "ready",
      mainCategory: "enterprise",
      category: "posCommerce"
    },
    {
      id: 30,
      title: "Tinticos Consultores",
      featured: true,
      impact: {
        es: [
          "Flujo seguro Admin, Abogado y Cliente con JWT",
          "Carga, auditoría y aprobación de documentos PDF por caso"
        ],
        en: [
          "Secure Admin, Lawyer and Client workflow with JWT",
          "Per-case PDF document upload, audit and approval"
        ]
      },
      description: {
        es: "Plataforma LegalTech para firmas de abogados: gestión de casos con roles de administrador, abogado y cliente, asignación de abogados, carga y aprobación de documentos PDF y autenticación segura con JWT.",
        en: "LegalTech platform for law firms: case management with admin, lawyer and client roles, lawyer assignment, PDF document upload and approval, and secure JWT authentication."
      },
      image: "/Projects/Tinticos_Consultores.jpg",
      hoverImage: "/Projects/Tinticos_Consultoresm.jpg",
      technologies: ["Vue 3", "Vuetify", "TypeScript", "Spring Boot", "Java 21", "PostgreSQL", "JWT"],
      liveUrl: "https://github.com/Jaime9745/Tinticos_Consultores",
      isRepoLink: true,
      collaborators: ["Jaime Rodríguez"],
      status: "ready",
      mainCategory: "enterprise",
      category: "legalTech"
    },

    // 2. Salud, Bienestar y Deporte
    {
      id: 10,
      title: "Esencia Viva",
      description: {
        es: "PWA moderna para la gestión integral de un spa: reserva de citas con calendario interactivo, planes de servicios, panel administrativo y notificaciones automáticas.",
        en: "Modern PWA for comprehensive spa management: interactive appointment booking, service plans, admin dashboard, and automated notifications."
      },
      image: "/Projects/Esencia_Vivan.jpg",
      hoverImage: "/Projects/Esencia_Vivam.jpg",
      technologies: ["React", "Vite", "Firebase", "Stripe", "FullCalendar", "PWA"],
      liveUrl: "https://esencia-viva.vercel.app/",
      status: "ready",
      mainCategory: "healthSports",
      category: "spaManagement"
    },
    {
      id: 11,
      title: "Scouting Goal",
      description: {
        es: "Plataforma de scouting deportivo para análisis y seguimiento de jugadores de fútbol con estadísticas avanzadas y visualización de rendimiento.",
        en: "Sports scouting platform for tracking and analyzing soccer players with advanced statistics and performance visualization."
      },
      image: "/Projects/Scouting_Goaln.jpg",
      hoverImage: "/Projects/Scouting_Goalm.jpg",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Chart.js", "Node.js"],
      liveUrl: "https://scoutingoal.vercel.app/",
      status: "ready",
      mainCategory: "healthSports",
      category: "sportsAnalytics"
    },
    {
      id: 12,
      title: "MediHogar",
      description: {
        es: "Aplicación web progresiva orientada a servicios de salud y atención domiciliaria, con panel administrativo, control de usuarios y arquitectura escalable.",
        en: "Progressive web application for home healthcare services, featuring an administrative dashboard, user management, and scalable architecture."
      },
      image: "/Projects/MediHogar.jpg",
      hoverImage: "/Projects/MediHogarm.jpg",
      technologies: ["React", "TypeScript", "Vite", "Supabase", "Firebase", "Tailwind CSS"],
      liveUrl: "https://medihogar-sable.vercel.app",
      status: "ready",
      mainCategory: "healthSports",
      category: "homeHealth"
    },
    {
      id: 31,
      title: "QMHealthy",
      featured: true,
      impact: {
        es: [
          "Autoevaluación normativa Res. 3100/2019 por servicio y estándar",
          "Seguimiento de no conformidades y exportación a Excel"
        ],
        en: [
          "Resolution 3100/2019 accreditation audit by service and standard",
          "Non-conformity tracking and Excel reporting"
        ]
      },
      description: {
        es: "Sistema de autoevaluación de habilitación para IPS según la Resolución 3100 de 2019: evaluación de criterios por servicio y estándar, seguimiento de no conformidades, planes de mejora y exportación a Excel.",
        en: "Healthcare accreditation self-assessment system for providers under Colombian Resolution 3100/2019: criteria evaluation by service and standard, non-conformity tracking, improvement plans, and Excel export."
      },
      image: "/Projects/QMHealthy.jpg",
      hoverImage: "/Projects/QMHealthym.jpg",
      technologies: ["Python", "Django", "SQLite", "Bootstrap 5", "DataTables", "SheetJS (XLSX)"],
      liveUrl: "https://github.com/Jaime9745/QMHealthy",
      isRepoLink: true,
      collaborators: ["Jaime Rodríguez"],
      status: "ready",
      mainCategory: "healthSports",
      category: "healthQuality"
    },

    // 3. Comercio, Turismo y Marcas
    {
      id: 3,
      title: "Lujo Real",
      description: {
        es: "Plataforma comercial de bienes raíces de lujo con búsqueda avanzada, catálogo de propiedades premium, autenticación segura y optimización de medios en la nube.",
        en: "Luxury real estate commerce platform featuring advanced search, premium property catalog, secure authentication, and cloud media optimization."
      },
      image: "/Projects/LujoRealn.jpg",
      hoverImage: "/Projects/LujoRealm.jpg",
      technologies: ["React", "TypeScript", "Firebase", "Firestore", "Cloudinary", "PWA"],
      liveUrl: "https://lujo-real-green.vercel.app",
      status: "inDevelopment",
      mainCategory: "commerceTourism",
      category: "realEstate"
    },
    {
      id: 7,
      title: "Asoempubli",
      description: {
        es: "Plataforma web para la Asociación de Empleados Públicos del Municipio de Ibagué, orientada a la gestión comercial de servicios, convenios y beneficios de sus asociados.",
        en: "Web platform for the Public Employees Association of Ibagué, designed to manage member services, partner agreements, and benefits."
      },
      image: "/Projects/Asoempubli.jpg",
      hoverImage: "/Projects/Asoempublim.jpg",
      technologies: ["React", "TypeScript", "Vite", "Firebase", "Firestore", "React Router"],
      liveUrl: "https://asoempubli.vercel.app",
      status: "ready",
      mainCategory: "commerceTourism",
      category: "associationPlatform"
    },
    {
      id: 13,
      title: "Keki",
      description: {
        es: "Aplicación progresiva de turismo moderna para viajeros y exploradores: búsqueda de destinos, planificación de viajes, reservas y acceso offline.",
        en: "Modern progressive tourism application for travelers and explorers: destination search, trip planning, bookings, and offline access."
      },
      image: "/Projects/kekin.jpg",
      hoverImage: "/Projects/kekim.jpg",
      technologies: ["TypeScript", "Vite", "PWA", "Supabase", "Cloudinary"],
      liveUrl: "https://keki-app.vercel.app",
      status: "inDevelopment",
      mainCategory: "commerceTourism",
      category: "tourismApp"
    },
    {
      id: 14,
      title: "Turismo Cajamarca",
      description: {
        es: "PWA y marketplace turístico multirol para descubrir experiencias en Cajamarca, conectando turistas, prestadores de servicios y administración.",
        en: "Multi-role tourism PWA and marketplace to discover experiences in Cajamarca, connecting travelers, service providers, and platform admins."
      },
      image: "/Projects/Turismo_Cajamarca.jpg",
      hoverImage: "/Projects/Turismo_Cajamarcam.jpg",
      technologies: ["React", "TypeScript", "Vite", "Supabase", "Zustand", "Zod"],
      liveUrl: "https://turismo-cajamarca.vercel.app",
      status: "ready",
      mainCategory: "commerceTourism",
      category: "tourismApp"
    },
    {
      id: 15,
      title: "Arakaffeto",
      description: {
        es: "PWA interactiva de cultura cafetera que integra catálogo de productos artesanales, e-commerce, sistema de fidelización gamificado y minijuego.",
        en: "Interactive coffee culture PWA combining an artisanal product catalog, e-commerce, gamified loyalty system, and mini-game."
      },
      image: "/Projects/Arakaffeto.jpg",
      hoverImage: "/Projects/Arakaffetom.jpg",
      technologies: ["React", "TypeScript", "Vite", "Supabase", "Tailwind CSS", "PWA"],
      liveUrl: "https://arakaffeto.vercel.app",
      status: "ready",
      mainCategory: "commerceTourism",
      category: "gamifiedCoffee"
    },
    {
      id: 16,
      title: "Mis Colecciones App",
      description: {
        es: "PWA optimizada para la gestión, organización y control de inventario de figuras coleccionables y de acción con compresión de imágenes en cliente.",
        en: "Optimized PWA for managing, organizing, and tracking inventories of collectible and action figures with client-side image compression."
      },
      image: "/Projects/Mis_Colecciones.jpg",
      hoverImage: "/Projects/Mis_Coleccionesm.jpg",
      technologies: ["React", "TypeScript", "Vite", "Supabase", "PWA"],
      liveUrl: "https://miscoleccionesapp.vercel.app",
      status: "ready",
      mainCategory: "commerceTourism",
      category: "collectiblesApp"
    },
    {
      id: 34,
      title: "NovaRealm",
      description: {
        es: "E-commerce tecnológico con catálogo administrable, configurador de compatibilidad de hardware, motor de recomendaciones fitScore y asistente conversacional IA (Nova).",
        en: "Tech e-commerce platform with manageable catalog, hardware compatibility configurator, fitScore recommendation engine, and AI conversational assistant (Nova)."
      },
      image: "/Projects/NovaRealn.jpg",
      hoverImage: "/Projects/NovaRealmo.jpg",
      technologies: ["Next.js", "React", "TypeScript", "NestJS", "libSQL / Turso", "IA"],
      liveUrl: "https://nova-realm-roan.vercel.app",
      status: "ready",
      mainCategory: "commerceTourism",
      category: "aiCommerce"
    },

    // 4. Educación, IA y Simulación 3D
    {
      id: 17,
      title: "Atomic Ed Vision",
      description: {
        es: "Ecosistema educativo que combina una plataforma web PWA de aprendizaje adaptativo con un módulo de Realidad Aumentada en Unity 3D para explorar modelos atómicos y estructuras químicas.",
        en: "Educational ecosystem combining an adaptive learning web PWA with a Unity 3D Augmented Reality module to explore atomic models and chemical structures."
      },
      image: "/Projects/Atomic_Ed_Visionn.jpg",
      hoverImage: "/Projects/Atomic_Ed_Visionm.jpg",
      technologies: ["React", "TypeScript", "Firebase", "PWA", "Unity", "C#", "Augmented Reality"],
      liveUrl: "https://atomic-ed-vision.vercel.app/",
      status: "ready",
      mainCategory: "edTechAI",
      category: "edTechPlatform"
    },
    {
      id: 18,
      title: "Learn AI",
      description: {
        es: "Plataforma de aprendizaje de inteligencia artificial con cursos interactivos, laboratorios prácticos y experimentación guiada.",
        en: "Artificial intelligence learning platform with interactive courses, practical labs, and guided experimentation."
      },
      image: "/Projects/Learn_AIn.jpg",
      hoverImage: "/Projects/Learn_AIm.jpg",
      technologies: ["Next.js", "TypeScript", "Python", "TensorFlow", "OpenAI API"],
      liveUrl: "https://learn-ai-nu-seven.vercel.app/",
      status: "inDevelopment",
      mainCategory: "edTechAI",
      category: "aiEducation"
    },
    {
      id: 19,
      title: "Paz y Región Unibagué",
      description: {
        es: "Plataforma institucional para la gestión del programa Paz y Región de la Universidad de Ibagué, con accesos diferenciados y control de procesos.",
        en: "Institutional management platform for the Paz y Región program at Universidad de Ibagué, with role-separated access and workflow tracking."
      },
      image: "/Projects/Paz_y_Region.jpg",
      hoverImage: "/Projects/Paz_y_Regionm.jpg",
      technologies: ["React", "TypeScript", "Vite", "Supabase", "Playwright", "Vitest"],
      liveUrl: "https://pazregionunibague-sepia.vercel.app",
      status: "ready",
      mainCategory: "edTechAI",
      category: "academicPortal"
    },
    {
      id: 20,
      title: "Chatbot Mia",
      description: {
        es: "Plataforma web con asistente conversacional impulsado por Gemini AI para acompañamiento emocional 24/7, autocuidado y comunidad segura.",
        en: "Web platform powered by a Gemini AI conversational assistant for 24/7 emotional support, self-care resources, and safe community spaces."
      },
      image: "/Projects/Chatbot_Mia.jpg",
      hoverImage: "/Projects/Chatbot_Miam.jpg",
      technologies: ["Next.js", "React", "TypeScript", "Google Gemini API", "Tailwind CSS"],
      liveUrl: "https://chatbotmia-rho.vercel.app",
      status: "ready",
      mainCategory: "edTechAI",
      category: "aiWellness"
    },
    {
      id: 21,
      title: "FAC WebGL",
      description: {
        es: "Experiencia interactiva 3D ejecutada directamente en navegador mediante WebGL y Vite para visualización y entrenamiento técnico.",
        en: "Interactive 3D experience running directly in the browser via WebGL and Vite for technical visualization and training."
      },
      image: "/Projects/FAC_WebGL.jpg",
      hoverImage: "/Projects/FAC_WebGLm.jpg",
      technologies: ["WebGL", "Vite", "JavaScript", "HTML5", "Unity WebGL"],
      liveUrl: "https://fac-webgl.vercel.app",
      status: "ready",
      mainCategory: "edTechAI",
      category: "webglSimulation"
    },
    {
      id: 25,
      title: "LakIA",
      description: {
        es: "Software de reconocimiento y clasificación de imágenes desarrollado en Python con interfaz web y persistencia de predicciones.",
        en: "Image recognition and classification software built in Python with web interface and prediction persistence."
      },
      image: "/Projects/LakIA.jpg",
      hoverImage: "/Projects/LakIAm.jpg",
      technologies: ["Python", "Computer Vision", "SQL", "HTML/CSS"],
      liveUrl: "#",
      status: "ready",
      mainCategory: "edTechAI",
      category: "imageRecognition"
    },
    {
      id: 32,
      title: "AgroKaizen",
      description: {
        es: "Plataforma educativa y de gestión agropecuaria sostenible con catálogo de cursos, talleres, artículos técnicos, panel administrativo y autenticación segura con JWT.",
        en: "Sustainable agribusiness EdTech platform featuring courses, workshops, technical articles, admin dashboard, and secure JWT authentication."
      },
      image: "/Projects/AgroKaizen.jpg",
      hoverImage: "/Projects/AgroKaizenm.jpg",
      technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "JWT"],
      liveUrl: "https://github.com/Jaime9745/Agrokaizen",
      isRepoLink: true,
      status: "ready",
      mainCategory: "edTechAI",
      category: "edTechPlatform"
    },
    {
      id: 33,
      title: "FotoSearch",
      description: {
        es: "Aplicación móvil con Machine Learning local para clasificar y buscar fotos personales en lenguaje natural mediante MobileCLIP, ONNX Runtime e índice SQLite en el dispositivo.",
        en: "Mobile app using on-device Machine Learning to classify and search personal photos in natural language via MobileCLIP, ONNX Runtime, and local SQLite indexing."
      },
      image: "/Projects/FotoSearch.jpg",
      hoverImage: "/Projects/FotoSearchm.jpg",
      technologies: ["Flutter", "Dart", "MobileCLIP", "ONNX Runtime", "SQLite", "FastAPI", "Python"],
      liveUrl: "https://fotosearch-theta.vercel.app",
      status: "ready",
      mainCategory: "edTechAI",
      category: "imageRecognition"
    },
    {
      id: 35,
      title: "Ensamble Anvis VR",
      description: {
        es: "Simulador inmersivo en Realidad Virtual desarrollado en Unity 3D para entrenamiento en procedimientos de ensamble industrial paso a paso con interacción física en entorno seguro.",
        en: "Immersive Virtual Reality simulator built in Unity 3D for step-by-step industrial assembly training with physical interaction in a safe environment."
      },
      image: "/Projects/Ensamble_Anvis_VR.jpg",
      hoverImage: "/Projects/Ensamble_Anvis_VRm.jpg",
      technologies: ["Unity 3D", "C#", "VR / XR", "Simulación 3D"],
      liveUrl: "#",
      status: "ready",
      mainCategory: "edTechAI",
      category: "vrSimulation"
    },
    {
      id: 36,
      title: "Caja 90 VR",
      description: {
        es: "Experiencia interactiva en Realidad Virtual creada en Unity 3D para entrenamiento técnico operativo, manipulación de componentes y evaluación de procesos en entorno inmersivo.",
        en: "Interactive Virtual Reality experience created in Unity 3D for technical operations training, component manipulation, and process evaluation."
      },
      image: "/Projects/Caja_90_VR.jpg",
      hoverImage: "/Projects/Caja_90_VRm.jpg",
      technologies: ["Unity 3D", "C#", "VR / XR", "Interacción 3D"],
      liveUrl: "#",
      status: "ready",
      mainCategory: "edTechAI",
      category: "vrSimulation"
    },

    // 5. FinTech y Movilidad
    {
      id: 26,
      title: "JN Finanza Web",
      description: {
        es: "Aplicación web de gestión financiera personal con análisis de gastos, presupuestos, gráficos dinámicos y planificación financiera.",
        en: "Personal financial management web application featuring expense analysis, budgets, dynamic charts, and financial planning."
      },
      image: "/Projects/my_Finanzas_Appn.jpg",
      hoverImage: "/Projects/my_Finanzas_Appm.jpg",
      technologies: ["React", "Node.js", "MongoDB", "Chart.js", "Firebase Auth"],
      liveUrl: "https://jn-finanza-web.vercel.app/",
      status: "ready",
      mainCategory: "fintechMobility",
      category: "finTech"
    },
    {
      id: 27,
      title: "SENA Bus",
      description: {
        es: "Sistema de transporte inteligente para el SENA con seguimiento en tiempo real, rutas optimizadas y gestión de usuarios.",
        en: "Intelligent transportation system for SENA with real-time tracking, optimized routes, and user management."
      },
      image: "/Projects/sena_busn.jpg",
      hoverImage: "/Projects/sena_busm.jpg",
      technologies: ["React", "Firebase", "Google Maps API", "PWA", "Vite"],
      liveUrl: "https://bus-sena.vercel.app/",
      status: "ready",
      mainCategory: "fintechMobility",
      category: "transportSystem"
    },

    // 6. Herramientas, Automatización e IoT
    {
      id: 8,
      title: "Confirmar",
      description: {
        es: "Herramienta PWA para gestión y confirmación de tareas y recordatorios con soporte offline completo y sincronización en la nube.",
        en: "PWA utility for task and reminder management and confirmation with full offline support and cloud synchronization."
      },
      image: "/Projects/Confirmar.jpg",
      hoverImage: "/Projects/Confirmarm.jpg",
      technologies: ["Next.js", "React", "TypeScript", "Firebase", "Serwist PWA", "Tailwind CSS"],
      liveUrl: "https://appconfirmacion.vercel.app",
      status: "ready",
      mainCategory: "toolsIoT",
      category: "taskManagement"
    },
    {
      id: 28,
      title: "Generador QR",
      description: {
        es: "Herramienta web rápida y minimalista para generación y descarga instantánea de códigos QR personalizados.",
        en: "Fast, minimalist web utility for instant generation and download of customized QR codes."
      },
      image: "/Projects/Generador_QR.jpg",
      hoverImage: "/Projects/Generador_QRm.jpg",
      technologies: ["React", "Vite", "QRCode", "CSS3"],
      liveUrl: "https://generador-qr-plum.vercel.app",
      status: "ready",
      mainCategory: "toolsIoT",
      category: "qrUtility"
    },
    {
      id: 29,
      title: "Control Gafas EIHFA",
      description: {
        es: "Aplicación multiplataforma en Flutter que controla mediante Bluetooth Low Energy (BLE) gafas de entrenamiento para pilotos con hardware ESP32.",
        en: "Cross-platform Flutter app controlling pilot training glasses over Bluetooth Low Energy (BLE) with custom ESP32 firmware."
      },
      image: "/Projects/Control_Gafas_EIHFA.jpg",
      hoverImage: "/Projects/Control_Gafas_EIHFAm.jpg",
      technologies: ["Flutter", "Dart", "BLE", "ESP32", "C++ / Arduino"],
      liveUrl: "https://github.com/jnaveros40/control_gafas_eihfa",
      isRepoLink: true,
      status: "ready",
      mainCategory: "toolsIoT",
      category: "iotHardware"
    }
  ];

  const getQuoteUrl = (projectTitle) => {
    const text = language === 'es'
      ? `Hola IngNavs, me interesa cotizar una solución similar a "${projectTitle}".`
      : `Hello IngNavs, I am interested in a quote for a solution similar to "${projectTitle}".`;
    return `https://wa.me/573025091063?text=${encodeURIComponent(text)}`;
  };

  const featuredProjects = projects.filter(p => p.featured);

  const getCategoryCount = (categoryId) => {
    if (categoryId === 'all') return projects.length;
    return projects.filter(p => p.mainCategory === categoryId).length;
  };

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(project => project.mainCategory === activeCategory);

  const getDefaultHoverImage = (imagePath) => {
    if (!imagePath) return null;
    const dotIndex = imagePath.lastIndexOf('.');
    if (dotIndex === -1) return null;
    return `${imagePath.slice(0, dotIndex)}m${imagePath.slice(dotIndex)}`;
  };

  const renderProjectCard = (project, isFeatured = false) => {
    const hoverSrc = project.hoverImage || getDefaultHoverImage(project.image);

    return (
      <div key={`${isFeatured ? 'feat-' : ''}${project.id}`} className={`project-card ${isFeatured ? 'featured-card' : ''}`}>
        <div className="project-image">
          {isFeatured && <span className="featured-badge">★ {t('featuredBadge')}</span>}
          <img src={project.image} alt={project.title} className="project-img-primary" />
          {hoverSrc && (
            <img
              src={hoverSrc}
              alt={`${project.title} mockup`}
              className="project-img-hover"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          )}
          <div className="project-overlay">
            <div className="project-links">
              {project.liveUrl && project.liveUrl !== '#' ? (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                  {project.isRepoLink ? t('viewRepo') : t('viewApp')}
                </a>
              ) : (
                <span className="project-no-demo">{t('noLiveDemo')}</span>
              )}
            </div>
          </div>
        </div>

        <div className="project-content">
          <div className="project-header">
            <div className="project-title-section">
              <h3>{project.title}</h3>
              <span className="project-category">{t(project.category)}</span>
            </div>
            <span className={`status ${project.status.toLowerCase().replace(' ', '-')}`}>
              {t(project.status)}
            </span>
          </div>
          <p>{project.description[language]}</p>
          {isFeatured && project.impact && project.impact[language] && (
            <ul className="featured-impact-list">
              {project.impact[language].map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}
          {project.collaborators && project.collaborators.length > 0 && (
            <span className="project-team">
              {t('teamCredit')}: {project.collaborators.join(', ')}
            </span>
          )}
          {!isFeatured && (
            <div className="project-tech">
              {project.technologies.map(tech => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>
          )}
          <div className={`project-card-actions ${isFeatured ? 'featured-actions' : ''}`}>
            {isFeatured && project.liveUrl && project.liveUrl !== '#' && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-outline-gold"
              >
                {project.isRepoLink ? t('viewRepo') : t('viewApp')}
              </a>
            )}
            <a
              href={getQuoteUrl(project.title)}
              target="_blank"
              rel="noopener noreferrer"
              className={isFeatured ? 'btn btn-sm btn-primary' : 'quote-link'}
            >
              {t('quoteSimilar')} →
            </a>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="featured-section">
          <div className="projects-header featured-header">
            <h2>{t('featuredTitle')}</h2>
            <p>{t('featuredSubtitle')}</p>
          </div>
          <div className="featured-grid">
            {featuredProjects.map(project => renderProjectCard(project, true))}
          </div>
          <div className="featured-mid-cta">
            <div className="featured-mid-cta-text">
              <h3>{t('midCtaTitle')}</h3>
              <p>{t('midCtaSubtitle')}</p>
            </div>
            <a
              href={getQuoteUrl(t('midCtaSubject'))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              {t('midCtaBtn')} →
            </a>
          </div>
        </div>

        <div className="projects-header">
          <h2>{t('projectsTitle')}</h2>
          <p>{t('projectsSubtitle')}</p>
        </div>

        <div className="projects-filters" role="tablist" aria-label={t('projectsTitle')}>
          {categories.map(cat => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span>{t(cat.labelKey)}</span>
              <span className="filter-count">{getCategoryCount(cat.id)}</span>
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map(project => renderProjectCard(project, false))}
        </div>

        <div className="projects-footer">
          <a href="https://github.com/jnaveros40" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            {t('moreProjects')}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
