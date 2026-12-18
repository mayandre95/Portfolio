import React from 'react';
import { motion } from 'framer-motion';

import { AppWrap } from '../../wrapper';
import { images } from '../../constants';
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

const Header = () => (
  <div className="app__header app__flex">
    <motion.div
      whileInView={{ x: [-100, 0], opacity: [0, 1] }}
      transition={{ duration: 0.5 }}
      className="app__header-info"
    >
      <div className="app__header-badge">
        <div className="badge-cmp app__flex">
          <span>👋🏽</span>
          <div style={{ marginLeft: 20 }}>
            <p className="p-text">Hello, and welcome to my portfolio ! I'm</p>
            <h1 className="head-text">André</h1>
            <p className="p-text">I'm a data engineer</p>
          </div>
        </div>

        <div className="tag-cmp app__flex">
          <p className="p-text">Data Engineer</p>
        </div>
      </div>
    </motion.div>

    <motion.div
      whileInView={{ opacity: [0, 1] }}
      transition={{ duration: 0.5, delayChildren: 0.5 }}
      className="app__header-img"
    >
      <img src={images.profile} alt="profile_bg" />
      <motion.img
        whileInView={{ scale: [0, 1] }}
        transition={{ duration: 1, ease: 'easeInOut' }}
        src={images.circle}
        alt="profile_circle"
        className="overlay_circle"
      />
    </motion.div>

    <motion.div
      variants={scaleVariants}
      whileInView={scaleVariants.whileInView}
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

export default AppWrap(Header, 'home');