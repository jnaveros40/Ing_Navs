import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './Experience.css';

const Experience = () => {
  const { t, language } = useLanguage();

  const experiences = [
    {
      id: 1,
      position: {
        es: "Software Empresarial & Gestión Operativa",
        en: "Enterprise Software & Operations Management"
      },
      company: {
        es: "Plataformas Corporativas, ERP y Portales Web",
        en: "Corporate Platforms, ERP & Web Portals"
      },
      period: "Web & Cloud",
      location: {
        es: "Colombia & Latam",
        en: "Colombia & Latam"
      },
      description: {
        es: [
          "Diseño e implementación de sistemas administrativos a la medida para gremios, inmobiliarias, entidades y pymes",
          "Arquitecturas escalables en la nube con paneles analíticos, control de roles y reportes en tiempo real",
          "Digitalización de procesos internos, reservas, facturación y gestión documental"
        ],
        en: [
          "Design and implementation of custom administrative systems for associations, real estate, institutions and SMEs",
          "Scalable cloud architectures with analytical dashboards, role-based access and real-time reporting",
          "Digitization of internal processes, bookings, billing and document management"
        ]
      },
      technologies: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Firebase", "Supabase"]
    },
    {
      id: 2,
      position: {
        es: "Aplicaciones Web Progresivas (PWA) & E-Commerce",
        en: "Progressive Web Apps (PWA) & E-Commerce"
      },
      company: {
        es: "Comercio, Salud, Turismo y Bienestar",
        en: "Commerce, Health, Tourism & Wellness"
      },
      period: "Mobile-First",
      location: {
        es: "Multiplataforma",
        en: "Cross-Platform"
      },
      description: {
        es: [
          "Experiencias instalables tipo app con soporte offline, notificaciones y alto rendimiento",
          "Tiendas digitales, catálogos interactivos, agendamiento de citas y pasarelas de pago",
          "Interfaces modernas optimizadas para conversión, SEO y dispositivos móviles"
        ],
        en: [
          "Installable app-like experiences with offline support, notifications and high performance",
          "Digital stores, interactive catalogs, appointment scheduling and payment gateways",
          "Modern interfaces optimized for conversion, SEO and mobile devices"
        ]
      },
      technologies: ["React", "Vite", "PWA", "Tailwind CSS", "Stripe", "Cloudinary", "Flutter"]
    },
    {
      id: 3,
      position: {
        es: "Inteligencia Artificial, Simulación 3D & IoT",
        en: "Artificial Intelligence, 3D Simulation & IoT"
      },
      company: {
        es: "Innovación, Educación y Automatización",
        en: "Innovation, Education & Automation"
      },
      period: "I+D+i",
      location: {
        es: "Soluciones Especializadas",
        en: "Specialized Solutions"
      },
      description: {
        es: [
          "Asistentes conversacionales con IA, visión por computadora y automatización de extracción de datos",
          "Entornos interactivos en WebGL, Unity 3D y Realidad Aumentada para formación y entrenamiento",
          "Integración de software con hardware, microcontroladores y sistemas industriales"
        ],
        en: [
          "AI conversational assistants, computer vision and automated data extraction",
          "Interactive WebGL, Unity 3D and Augmented Reality environments for education and training",
          "Software integration with hardware, microcontrollers and industrial systems"
        ]
      },
      technologies: ["Python", "OpenAI API", "Unity", "WebGL", "C#", "C++", "Arduino"]
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <div className="experience-header">
          <h2>{t('experienceTitle')}</h2>
          <p>{t('experienceSubtitle')}</p>
        </div>
        
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={exp.id} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-content">
                <div className="experience-card">
                  <div className="card-header">
                    <h3>{typeof exp.position === 'object' ? exp.position[language] : exp.position}</h3>
                    <div className="company-info">
                      <h4>{typeof exp.company === 'object' ? exp.company[language] : exp.company}</h4>
                      <span className="period">{exp.period}</span>
                      <span className="location">{typeof exp.location === 'object' ? exp.location[language] : exp.location}</span>
                    </div>
                  </div>
                  
                  <div className="card-body">
                    <ul className="description">
                      {exp.description[language].map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                    
                    <div className="technologies">
                      {exp.technologies.map(tech => (
                        <span key={tech} className="tech-badge">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;