import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AiFillEye, AiFillGithub, AiOutlineClose } from 'react-icons/ai';
import { motion, AnimatePresence } from 'framer-motion';

import { AppWrap, MotionWrap } from '../../wrapper';
import data from '../../data/data.json';
import { useLanguage } from '../../i18n';
import './Work.scss';

// A details entry is either a plain paragraph (string)
// or a section: { heading, text } or { heading, items }.
const DetailBlock = ({ block }) => {
  if (typeof block === 'string') {
    return <p className="p-text">{block}</p>;
  }

  return (
    <div className="app__work-modal-section">
      {block.heading && <h4 className="bold-text">{block.heading}</h4>}
      {block.text && <p className="p-text">{block.text}</p>}
      {block.items && (
        <ul>
          {block.items.map((item) => (
            <li key={item} className="p-text">{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

const WorkModal = ({ work, onClose }) => {
  const closeRef = useRef(null);
  const { t, tr } = useLanguage();
  const title = tr(work.title);
  const details = tr(work.details);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;

    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      className="app__work-modal-backdrop"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="app__work-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="work-modal-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        <button
          type="button"
          ref={closeRef}
          className="app__work-modal-close app__flex"
          onClick={onClose}
          aria-label={t.work.close}
        >
          <AiOutlineClose />
        </button>

        <h2 id="work-modal-title" className="head-text">{title}</h2>

        {work.imgUrl && (
          <img className="app__work-modal-img" src={work.imgUrl} alt={title} />
        )}

        <div className="app__work-modal-body">
          {details
            ? details.map((block, index) => <DetailBlock key={index} block={block} />)
            : <p className="p-text">{tr(work.description)}</p>}
        </div>

        {work.stack && (
          <div className="app__work-modal-stack">
            {work.stack.map((tech) => (
              <span key={tech} className="p-text">{tech}</span>
            ))}
          </div>
        )}

        {(work.projectLink || work.codeLink) && (
          <div className="app__work-modal-links">
            {work.projectLink && (
              <a href={work.projectLink} target="_blank" rel="noreferrer" className="p-text">
                <AiFillEye /> {t.work.liveDemo}
              </a>
            )}
            {work.codeLink && (
              <a href={work.codeLink} target="_blank" rel="noreferrer" className="p-text">
                <AiFillGithub /> GitHub
              </a>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

const Work = () => {
  const { works } = data;
  const [filterWork, setFilterWork] = useState(works);
  const [activeFilter, setActiveFilter] = useState('All');
  const [animateCard, setAnimateCard] = useState({ y: 0, opacity: 1 });
  const [selectedWork, setSelectedWork] = useState(null);
  const { t, tr } = useLanguage();

  const handleWorkFilter = (item) => {
    setActiveFilter(item);
    setAnimateCard([{ y: 100, opacity: 0 }]);

    setTimeout(() => {
      setAnimateCard([{ y: 0, opacity: 1 }]);

      if (item === 'All') {
        setFilterWork(works);
      } else {
        setFilterWork(works.filter((work) => work.tags.includes(item)));
      }
    }, 500);
  };

  const handleCardKey = (e, work) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedWork(work);
    }
  };

  const closeModal = React.useCallback(() => setSelectedWork(null), []);

  return (
    <>
      <h2 className="head-text">{t.work.title}</h2>

      <div className="app__work-filter">
        {['Data Engineering', 'Fullstack', 'All'].map((item, index) => (
          <div
            key={index}
            onClick={() => handleWorkFilter(item)}
            className={`app__work-filter-item app__flex p-text ${activeFilter === item ? 'item-active' : ''}`}
          >
            {t.work.filters[item] || item}
          </div>
        ))}
      </div>

      <motion.div
        animate={animateCard}
        transition={{ duration: 0.5, delayChildren: 0.5 }}
        className="app__work-portfolio"
      >
        {filterWork.map((work, index) => (
          <div
            className="app__work-item app__flex"
            key={index}
            role="button"
            tabIndex={0}
            aria-label={`${tr(work.title)}: ${t.work.showDetails}`}
            onClick={() => setSelectedWork(work)}
            onKeyDown={(e) => handleCardKey(e, work)}
          >
            <div
              className="app__work-img app__flex"
            >
              <img src={work.imgUrl} alt={tr(work.title)} />

              {(work.projectLink || work.codeLink) && (
                <motion.div
                  whileHover={{ opacity: [0, 1] }}
                  transition={{ duration: 0.25, ease: 'easeInOut', staggerChildren: 0.5 }}
                  className="app__work-hover app__flex"
                >
                  {work.projectLink && (
                    <a
                      href={work.projectLink}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${tr(work.title)}: ${t.work.liveDemo}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <motion.div
                        whileInView={{ scale: [0, 1] }}
                        viewport={{ once: true }}
                        whileHover={{ scale: [1, 0.90] }}
                        transition={{ duration: 0.25 }}
                        className="app__flex"
                      >
                        <AiFillEye />
                      </motion.div>
                    </a>
                  )}
                  {work.codeLink && (
                    <a
                      href={work.codeLink}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${tr(work.title)}: GitHub`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <motion.div
                        whileInView={{ scale: [0, 1] }}
                        viewport={{ once: true }}
                        whileHover={{ scale: [1, 0.90] }}
                        transition={{ duration: 0.25 }}
                        className="app__flex"
                      >
                        <AiFillGithub />
                      </motion.div>
                    </a>
                  )}
                </motion.div>
              )}
            </div>

            <div className="app__work-content app__flex">
              <h4 className="bold-text">{tr(work.title)}</h4>
              <p className="p-text" style={{ marginTop: 10 }}>{tr(work.description)}</p>

              <div className="app__work-tag app__flex">
                <p className="p-text">{t.work.filters[work.tags[0]] || work.tags[0]}</p>
              </div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Portal: the section is animated with a transform, which would trap a fixed overlay */}
      {createPortal(
        <AnimatePresence>
          {selectedWork && (
            <WorkModal key={selectedWork.imgUrl} work={selectedWork} onClose={closeModal} />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
};

export default AppWrap(
  MotionWrap(Work, 'app__works'),
  'work',
  'app__primarybg', //couleur
);
