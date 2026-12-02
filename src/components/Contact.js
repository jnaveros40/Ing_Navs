import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './Contact.css';              

const Contact = () => {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'erp',
    timeline: '1-3m',
    message: ''
  });

  const projectTypeLabels = {
    es: {
      erp: 'Sistema Empresarial / ERP',
      webapp: 'App Web / Móvil / PWA',
      iot: 'Automatización / IoT Industrial',
      ai: 'IA / Visión / Simulación 3D',
      other: 'Otro proyecto a la medida'
    },
    en: {
      erp: 'Enterprise System / ERP',
      webapp: 'Web / Mobile App / PWA',
      iot: 'Automation / Industrial IoT',
      ai: 'AI / Computer Vision / 3D',
      other: 'Other custom project'
    }
  };

  const timelineLabels = {
    es: {
      urgent: 'Urgente (menos de 1 mes)',
      '1-3m': '1 a 3 meses',
      exploring: 'Solo explorando opciones'
    },
    en: {
      urgent: 'Urgent (under 1 month)',
      '1-3m': '1 to 3 months',
      exploring: 'Just exploring options'
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const typeLabel = projectTypeLabels[language][formData.projectType] || formData.projectType;
    const timeLabel = timelineLabels[language][formData.timeline] || formData.timeline;
    const messageText = language === 'es'
      ? `Hola IngNavs, quiero cotizar un proyecto.\n\n*Nombre:* ${formData.name}\n*Email:* ${formData.email}\n*Tipo de solución:* ${typeLabel}\n*Plazo estimado:* ${timeLabel}\n*Detalle:* ${formData.message}`
      : `Hello IngNavs, I would like to request a quote.\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Solution type:* ${typeLabel}\n*Estimated timeline:* ${timeLabel}\n*Details:* ${formData.message}`;

    const whatsappUrl = `https://wa.me/573025091063?text=${encodeURIComponent(messageText)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setFormData({ name: '', email: '', projectType: 'erp', timeline: '1-3m', message: '' });
  };

  const diagnosticCallUrl = `https://wa.me/573025091063?text=${encodeURIComponent(
    language === 'es'
      ? 'Hola IngNavs, me gustaría agendar un diagnóstico gratuito de 20 minutos para evaluar un proyecto.'
      : 'Hello IngNavs, I would like to schedule a free 20-minute discovery call for a project.'
  )}`;

  const whatsappMessage = language === 'es'
    ? 'Hola%20IngNavs,%20me%20interesa%20cotizar%20un%20proyecto%20o%20conocer%20más%20sobre%20sus%20servicios'
    : 'Hello%20IngNavs,%20I%20am%20interested%20in%20a%20project%20quote%20or%20learning%20more%20about%20your%20services';

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-header">
          <h2>{t('contactTitle')}</h2>
          <p>{t('contactSubtitle')}</p>
        </div>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="info-card">
              <h3>{t('contactInfo')}</h3>
              <div className="info-item">
                <span className="icon">📧</span>
                <div>
                  <h4>{t('emailLabel')}</h4>
                  <a href="mailto:jnaveros40@gmail.com" className="contact-link">jnaveros40@gmail.com</a>
                </div>
              </div>
              <div className="info-item whatsapp-item">
                <div className="icon whatsapp-icon">
                  <img src="/WhatsApp.png" alt="WhatsApp" />
                </div>
                <div>
                  <h4>{t('whatsappLabel')}</h4>
                  <a href={`https://wa.me/573025091063?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer" className="contact-link whatsapp-link">
                    +57 302 509 1063
                  </a>
                </div>
              </div>

              
              <div className="info-item">
                <span className="icon">📍</span>
                <div>
                  <h4>{t('locationLabel')}</h4>
                  <p>{t('locationText')}</p>
                </div>
              </div>
            </div>
            
            <div className="social-links">
              <h3>{t('followMe')}</h3>
              <div className="social-grid">
                <a href="https://github.com/jnaveros40" target="_blank" rel="noopener noreferrer" className="social-link">
                  <span>GitHub</span>
                </a>
                <a href="https://www.linkedin.com/in/juan-guillermo-naveros-jimenez-38b0ba185/" target="_blank" rel="noopener noreferrer" className="social-link">
                  <span>LinkedIn</span>
                </a>
                
                <a href="https://www.instagram.com/jnaveros40?igsh=MWNhMHpyZjhzanpvMg==" target="_blank" rel="noopener noreferrer" className="social-link">
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">{t('nameLabel')}</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">{t('emailFieldLabel')}</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="projectType">{t('projectTypeLabel')}</label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                  >
                    <option value="erp">{projectTypeLabels[language].erp}</option>
                    <option value="webapp">{projectTypeLabels[language].webapp}</option>
                    <option value="iot">{projectTypeLabels[language].iot}</option>
                    <option value="ai">{projectTypeLabels[language].ai}</option>
                    <option value="other">{projectTypeLabels[language].other}</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="timeline">{t('timelineLabel')}</label>
                  <select
                    id="timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                  >
                    <option value="urgent">{timelineLabels[language].urgent}</option>
                    <option value="1-3m">{timelineLabels[language]['1-3m']}</option>
                    <option value="exploring">{timelineLabels[language].exploring}</option>
                  </select>
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="message">{t('messageLabel')}</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder={t('messagePlaceholder')}
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              
              <div className="contact-form-actions">
                <button type="submit" className="btn btn-primary">
                  {t('sendMessage')}
                </button>
                <a
                  href={diagnosticCallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  {t('scheduleCallBtn')}
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;