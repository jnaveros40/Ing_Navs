import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './About.css';

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2>{t('aboutTitle')}</h2>
            <p className="lead">
              {t('aboutLead')}
            </p>
            <p>
              {t('aboutParagraph1')}
            </p>
            <p>
              {t('aboutParagraph2')}
            </p>
            
            <div className="about-stats">
              <div className="stat">
                <h3>4+</h3>
                <span>{t('yearsExperience')}</span>
              </div>
              <div className="stat">
                <h3>30+</h3>
                <span>{t('projectsCompleted')}</span>
              </div>
              <div className="stat">
                <h3>20+</h3>
                <span>{t('technologiesMastered')}</span>
              </div>
            </div>

            <div className="team-pillars">
              <h3>{t('teamSectionTitle')}</h3>
              <p className="team-pillars-sub">{t('teamSectionSubtitle')}</p>
              <div className="team-pillars-grid">
                <div className="team-pillar-card">
                  <h4>{t('pillarFullStackTitle')}</h4>
                  <p>{t('pillarFullStackDesc')}</p>
                </div>
                <div className="team-pillar-card">
                  <h4>{t('pillarBackendTitle')}</h4>
                  <p>{t('pillarBackendDesc')}</p>
                </div>
                <div className="team-pillar-card">
                  <h4>{t('pillarAITitle')}</h4>
                  <p>{t('pillarAIDesc')}</p>
                </div>
                <div className="team-pillar-card">
                  <h4>{t('pillarVRTitle')}</h4>
                  <p>{t('pillarVRDesc')}</p>
                </div>
              </div>
            </div>
          </div>
          {/*
          <div className="about-image">
            <div className="image-placeholder">
              <span>Tu foto profesional aquí</span>
            </div>
          </div>
          */}
          
        </div>
      </div>
    </section>
  );
};

export default About;