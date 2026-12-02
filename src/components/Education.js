import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './Education.css';

const Education = () => {
  const { t, language } = useLanguage();

  const education = [
    {
      id: 1,
      degree: {
        es: "Ingeniería de Sistemas & Software Empresarial",
        en: "Systems Engineering & Enterprise Software"
      },
      institution: {
        es: "Arquitectura Cloud, Web, Móvil e IA",
        en: "Cloud, Web, Mobile & AI Architecture"
      },
      period: "Software",
      location: {
        es: "Desarrollo a la Medida",
        en: "Custom Engineering"
      },
      description: {
        es: "Especialistas en plataformas corporativas, ERPs, sistemas multirol con seguridad JWT, analítica de datos e inteligencia artificial aplicada.",
        en: "Specialists in corporate platforms, ERPs, role-based systems with JWT security, data analytics, and applied artificial intelligence."
      },
      achievements: {
        es: [
          "Más de 30 sistemas web, móviles y empresariales en producción",
          "Arquitecturas escalables orientadas a control operativo y ventas"
        ],
        en: [
          "30+ web, mobile, and enterprise systems in production",
          "Scalable architectures focused on operational control and sales"
        ]
      }
    },
    {
      id: 2,
      degree: {
        es: "Ingeniería Electromecánica, Automatización & IoT",
        en: "Electromechanical Engineering, Automation & IoT"
      },
      institution: {
        es: "Hardware, Telemetría & Procesos de Planta",
        en: "Hardware, Telemetry & Plant Processes"
      },
      period: "Industria & IoT",
      location: {
        es: "Integración en Campo",
        en: "Field Integration"
      },
      description: {
        es: "Conocimiento directo de maquinaria, sensores, microcontroladores (ESP32 / BLE) y adquisición de datos en tiempo real para digitalizar operaciones reales.",
        en: "Hands-on expertise with machinery, sensors, microcontrollers (ESP32 / BLE), and real-time data acquisition to digitize physical operations."
      },
      achievements: {
        es: [
          "Integración de software empresarial con dispositivos IoT y planta",
          "Digitalización de flujos industriales y control de procesos"
        ],
        en: [
          "Integration of enterprise software with IoT devices and plant floors",
          "Digitization of industrial workflows and process control"
        ]
      }
    }
  ];

  const certifications = [
    {
      id: 1,
      title: {
        es: "Industria de Alimentos y Bebidas",
        en: "Food & Beverage Industry"
      },
      issuer: {
        es: "Embotelladoras de bebidas y plantas procesadoras de aves",
        en: "Beverage bottling plants & poultry processing facilities"
      },
      date: { es: "Proceso Industrial", en: "Industrial Process" }
    },
    {
      id: 2,
      title: {
        es: "Manejo de Gas, Energía & Recursos Hídricos",
        en: "Gas Handling, Energy & Water Resources"
      },
      issuer: {
        es: "Operación de gas, telemetría y distritos de adecuación de tierras",
        en: "Gas operations, telemetry, and land & water districts"
      },
      date: { es: "Infraestructura", en: "Infrastructure" }
    },
    {
      id: 3,
      title: {
        es: "Salud, IPS & Seguridad Laboral (SST)",
        en: "Healthcare, Clinics & Workplace Safety (OHS)"
      },
      issuer: {
        es: "Habilitación Res. 3100, salud domiciliaria y cumplimiento normativo",
        en: "Res. 3100 accreditation, home healthcare & compliance"
      },
      date: { es: "Sector Salud", en: "Healthcare" }
    },
    {
      id: 4,
      title: {
        es: "Inmobiliario, LegalTech & Comercio POS",
        en: "Real Estate, LegalTech & Retail POS"
      },
      issuer: {
        es: "ERPs inmobiliarios, gestión jurídica y puntos de venta con analítica",
        en: "Real estate ERPs, legal case management & POS analytics"
      },
      date: { es: "Corporativo", en: "Enterprise" }
    }
  ];

  return (
    <section id="education" className="education">
      <div className="container">
        <div className="education-header">
          <h2>{t('educationTitle')}</h2>
          <p>{t('educationSubtitle')}</p>
        </div>
        
        <div className="education-content">
          {/* Educación Formal */}
          <div className="education-section">
            <h3>{t('formalEducation')}</h3>
            <div className="education-list">
              {education.map(edu => (
                <div key={edu.id} className="education-card">
                  <div className="card-header">
                    <h4>{typeof edu.degree === 'object' ? edu.degree[language] : edu.degree}</h4>
                    <span className="period">{edu.period}</span>
                  </div>
                  <div className="card-body">
                    <h5>{typeof edu.institution === 'object' ? edu.institution[language] : edu.institution}</h5>
                    <p className="location">{typeof edu.location === 'object' ? edu.location[language] : edu.location}</p>
                    <p className="description">
                      {typeof edu.description === 'object' ? edu.description[language] : edu.description}
                    </p>
                    <ul className="achievements">
                      {(typeof edu.achievements === 'object' ? edu.achievements[language] : edu.achievements).map((achievement, idx) => (
                        <li key={idx}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certificaciones */}
          <div className="certifications-section">
            <h3>{t('certifications')}</h3>
            <div className="certifications-grid">
              {certifications.map(cert => (
                <div key={cert.id} className="certification-card">
                  <div className="cert-header">
                    <h4>{typeof cert.title === 'object' ? cert.title[language] : cert.title}</h4>
                    <span className="cert-date">{typeof cert.date === 'object' ? cert.date[language] : cert.date}</span>
                  </div>
                  <div className="cert-body">
                    <p className="issuer">{typeof cert.issuer === 'object' ? cert.issuer[language] : cert.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;