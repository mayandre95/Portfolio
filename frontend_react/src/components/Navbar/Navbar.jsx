import React, { useState } from 'react';
import { HiMenuAlt4, HiX } from 'react-icons/hi';
import { motion } from 'framer-motion';

import { images } from '../../constants';
import { useLanguage } from '../../i18n';
import './Navbar.scss';

const SECTIONS = ['home', 'about', 'work', 'skills', 'contact'];

const LanguageSwitch = () => {
  const { lang, setLang, t } = useLanguage();
  const next = lang === 'en' ? 'fr' : 'en';

  return (
    <button
      type="button"
      className="app__navbar-lang p-text"
      onClick={() => setLang(next)}
      aria-label={t.switchLanguage}
      title={t.switchLanguage}
    >
      <span className={lang === 'en' ? 'is-active' : ''}>EN</span>
      <span aria-hidden="true">/</span>
      <span className={lang === 'fr' ? 'is-active' : ''}>FR</span>
    </button>
  );
};

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const { t } = useLanguage();

  return (
    <nav className="app__navbar">
      <a href="#home" className="app__navbar-logo">
        <img src={images.logo} alt="" />
        <span>André Mayala</span>
      </a>
      <ul className="app__navbar-links">
        {SECTIONS.map((item) => (
          <li className="app__flex p-text" key={`link-${item}`}>
            <div />
            <a href={`#${item}`}>{t.nav[item]}</a>
          </li>
        ))}
      </ul>

      <LanguageSwitch />

      <div className="app__navbar-menu">
        <HiMenuAlt4 onClick={() => setToggle(true)} />

        {toggle && (
          <motion.div
            whileInView={{ x: [300, 0] }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
          >
            <HiX onClick={() => setToggle(false)} />
            <ul>
              {SECTIONS.map((item) => (
                <li key={item}>
                  <a href={`#${item}`} onClick={() => setToggle(false)}>
                    {t.nav[item]}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
