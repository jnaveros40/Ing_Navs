import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './ProcessAndPlans.css';

const ProcessAndPlans = () => {
  const { t, language } = useLanguage();

  const steps = [
    { num: '01', title: t('step1Title'), desc: t('step1Desc') },
    { num: '02', title: t('step2Title'), desc: t('step2Desc') },
    { num: '03', title: t('step3Title'), desc: t('step3Desc') },
    { num: '04', title: t('step4Title'), desc: t('step4Desc') },
  ];

  const plans = [
    {
      id: 'mvp',
      badge: t('planMvpBadge'),
      title: t('planMvpTitle'),
      desc: t('planMvpDesc'),
      bullets: [t('planMvpB1'), t('planMvpB2'), t('planMvpB3')],
      featured: false,
    },
    {
      id: 'erp',
      badge: t('planErpBadge'),
      title: t('planErpTitle'),
      desc: t('planErpDesc'),
      bullets: [t('planErpB1'), t('planErpB2'), t('planErpB3')],
      featured: true,
    },
    {
      id: 'iot',
      badge: t('planIotBadge'),
      title: t('planIotTitle'),
      desc: t('planIotDesc'),
      bullets: [t('planIotB1'), t('planIotB2'), t('planIotB3')],
      featured: false,
    },
  ];

  const outcomes = [
    {
      sector: t('outcome1Sector'),
      quote: t('outcome1Quote'),
      metric: t('outcome1Metric'),
    },
    {
      sector: t('outcome2Sector'),
      quote: t('outcome2Quote'),
      metric: t('outcome2Metric'),
    },
    {
      sector: t('outcome3Sector'),
      quote: t('outcome3Quote'),
      metric: t('outcome3Metric'),
    },
  ];

  const getPlanQuoteUrl = (planTitle) => {
    const msg = language === 'es'
      ? `Hola IngNavs, quiero cotizar la modalidad "${planTitle}" para mi empresa.`
      : `Hello IngNavs, I would like a quote for the "${planTitle}" engagement model.`;
    return `https://wa.me/573025091063?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="process" className="process-plans">
      <div className="container">
        {/* Cómo Trabajamos */}
        <div className="pp-header">
          <h2>{t('processTitle')}</h2>
          <p>{t('processSubtitle')}</p>
        </div>

        <div className="process-grid">
          {steps.map((step) => (
            <div key={step.num} className="process-card">
              <span className="process-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Modalidades de Solución */}
        <div className="pp-header pp-plans-header">
          <h2>{t('plansTitle')}</h2>
          <p>{t('plansSubtitle')}</p>
        </div>

        <div className="plans-grid">
          {plans.map((plan) => (
            <div key={plan.id} className={`plan-card ${plan.featured ? 'plan-featured' : ''}`}>
              <span className="plan-badge">{plan.badge}</span>
              <h3>{plan.title}</h3>
              <p className="plan-desc">{plan.desc}</p>
              <ul className="plan-bullets">
                {plan.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <a
                href={getPlanQuoteUrl(plan.title)}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-sm ${plan.featured ? 'btn-primary' : 'btn-outline-dark'}`}
              >
                {t('planCta')} →
              </a>
            </div>
          ))}
        </div>

        {/* Resultados en Producción */}
        <div className="outcomes-strip">
          {outcomes.map((item, idx) => (
            <div key={idx} className="outcome-card">
              <span className="outcome-metric">{item.metric}</span>
              <p className="outcome-quote">“{item.quote}”</p>
              <span className="outcome-sector">{item.sector}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessAndPlans;
