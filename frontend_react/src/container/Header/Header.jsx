import React, { useState } from 'react';
import { motion } from 'framer-motion';

import { AppWrap } from '../../wrapper';
import { images, cv } from '../../constants';
import { useLanguage } from '../../i18n';
import './Header.scss';

const scaleVariants = {
  whileInView: {
    scale: [0, 1],
    opacity: [0, 1],
    transition: {
      duration: 1,
      ease: 'easeInOut',
    },
  },
};

const Header = () => {
  const { lang, t } = useLanguage();
  // If a browser accepts WebP but fails to decode the file, fall back to the PNG
  const [webpFailed, setWebpFailed] = useState(false);

  return (
  <div className="app__header app__flex">
    <motion.div
      whileInView={{ x: [-100, 0], opacity: [0, 1] }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="app__header-info"
    >
      <div className="app__header-badge">
        <div className="badge-cmp app__flex">
          <span>👋🏽</span>
          <div style={{ marginLeft: 20 }}>
            <p className="p-text">{t.header.greeting}</p>
            <h1 className="head-text app__header-name">André Mayala</h1>
            <p className="p-text app__header-role">{t.header.role}</p>
            <p className="p-text app__header-status">{t.header.status}</p>
          </div>
        </div>

        <div className="app__header-actions">
          <a href="#work" className="app__header-btn p-text">{t.header.projects}</a>
          <a href={cv[lang]} download className="app__header-btn is-secondary p-text">{t.header.cv}</a>
        </div>
      </div>
    </motion.div>

    <motion.div
      whileInView={{ opacity: [0, 1] }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delayChildren: 0.5 }}
      className="app__header-img"
    >
      {/* WebP (about 70 KB) for current browsers, PNG fallback for older ones */}
      <picture className="app__header-picture">
        {!webpFailed && <source srcSet={images.profileWebp} type="image/webp" />}
        <img src={images.profile} alt="André Mayala" onError={() => setWebpFailed(true)} />
      </picture>
      <motion.img
        whileInView={{ scale: [0, 1] }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: 'easeInOut' }}
        src={images.circle}
        alt="profile_circle"
        className="overlay_circle"
      />
    </motion.div>

    <motion.div
      variants={scaleVariants}
      whileInView={scaleVariants.whileInView}
      viewport={{ once: true }}
      className="app__header-circles"
    >
      {[
        { src: '/icons/dbt.png', alt: 'dbt' },
        { src: '/icons/python.svg', alt: 'Python' },
        { src: '/icons/apacheairflow.svg', alt: 'Apache Airflow' },
      ].map((circle) => (
        <div className="circle-cmp app__flex" key={circle.alt}>
          <img src={circle.src} alt={circle.alt} />
        </div>
      ))}
    </motion.div>
  </div>
  );
};

export default AppWrap(Header, 'home');