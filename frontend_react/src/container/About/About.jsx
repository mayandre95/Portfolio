import React from 'react';
import { motion } from 'framer-motion';

import { AppWrap, MotionWrap} from '../../wrapper';
import './About.scss';
import data from '../../data/data.json';

//const abouts=[{title 'web development', description: 'I am a good developper.', imgUrl: ''},
//{title 'web development', description: 'I am a good developper.', imgUrl: ''},
//{title 'web development', description: 'I am a good developper.', imgUrl: ''},]   

const About = () => {
  const { abouts, aboutMe } = data;

  return (
    <>
      <h2 className="head-text">I'm a former <span>Chemist</span>, currently <span>Data Engineer</span> <br />with an MSc <span>Software Architect &amp; Application Developer</span> from Epitech</h2>

      <div className="app__profiles">
        {abouts.map((about, index) => (
          <motion.div
            whileInView={{ opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5, type: 'tween' }}
            className="app__profile-item"
            key={about.title + index}
          >
            <img src={about.imgUrl} alt={about.title} />
            <h2 className="bold-text" style={{ marginTop: 20 }}>{about.title}</h2>
            <p className="p-text" style={{ marginTop: 10 }}>{about.description}</p>
          </motion.div>
        ))}
      </div>

      <h2 className="head-text" style={{ marginTop: 40 }}>About <span>Me</span></h2>
      <div style={{ maxWidth: 800, marginTop: 20 }}>
        {aboutMe.map((paragraph) => (
          <p className="p-text" style={{ marginTop: 15, textAlign: 'center' }} key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </>
  );
};

export default AppWrap(
  MotionWrap(About,'app__about'),'about', "app__whitebg"); //permet un fond blanc pour cette section