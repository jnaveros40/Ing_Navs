import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './WhatsAppFloat.css';

const WhatsAppFloat = () => {
  const { t, language } = useLanguage();

  const message = language === 'es'
    ? 'Hola IngNavs, quiero cotizar un proyecto o conocer más sobre sus servicios.'
    : 'Hello IngNavs, I would like to request a project quote or learn more about your services.';

  const url = `https://wa.me/573025091063?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label={t('whatsappFloatLabel')}
      title={t('whatsappFloatLabel')}
    >
      <img src="/WhatsApp.png" alt="WhatsApp" className="whatsapp-float-icon" />
      <span className="whatsapp-float-text">{t('whatsappFloatLabel')}</span>
    </a>
  );
};

export default WhatsAppFloat;
