import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Tooltip } from 'react-tooltip';


import { AppWrap, MotionWrap } from '../../wrapper';
import data from '../../data/data.json';
import { useLanguage } from '../../i18n';
import './Skills.scss';

const SKILL_BG = '#edf2f8';
const VISIBLE_EXPERIENCES = 4;

// Most recent first, by the first year of the period ("2024 – 2026" -> 2024).
// Array.prototype.sort is stable, so equal years keep their data.json order.
const startYear = (period) => Number((period.match(/\d{4}/) || [0])[0]);
const experiences = [...data.experiences].sort((a, b) => startYear(b.period) - startYear(a.period));
const { groups, familiarWith } = data.skills;

const SkillItem = ({ skill, more }) => (
  <motion.div
    whileInView={{ opacity: [0, 1] }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className={`app__skills-item app__flex${more ? ' app__skills-more' : ''}`}
  >
    <div className="app__flex" style={{ backgroundColor: SKILL_BG }}>
      {skill.icon
        ? <img src={skill.icon} alt={skill.name} />
        : <span className="app__skills-badge" aria-hidden="true">{skill.short}</span>}
    </div>
    <p className="p-text">{skill.name}</p>
  </motion.div>
);

const ToggleButton = ({ expanded, onClick, controls }) => {
  const { t } = useLanguage();

  return (
  <button
    type="button"
    className="app__skills-toggle p-text"
    aria-expanded={expanded}
    aria-controls={controls}
    onClick={onClick}
  >
    {expanded ? t.skills.seeLess : t.skills.seeMore}
  </button>
  );
};

const Skills = () => {
  const [showAllSkills, setShowAllSkills] = useState(false);
  const [showAllExperiences, setShowAllExperiences] = useState(false);
  const { t, tr } = useLanguage();
//on peut ajouter des ? derrier les variable lorsqu'elles peuvent être vide ; exemple apres skills?.map((skill)=>...)
  return (
    <>
      <h2 className="head-text">{t.skills.title}</h2>

      <div className="app__skills-container">
        <div className="app__skills-groups">
          {/* Hidden items stay in the DOM (CSS display: none) so they remain indexable */}
          <div id="skills-groups" className={showAllSkills ? '' : 'is-collapsed'}>
            {groups.map((group) => (
              <div
                className={`app__skills-group${group.items.length ? '' : ' app__skills-more'}`}
                key={group.category}
              >
                <h3 className="bold-text app__skills-group-title">{group.category}</h3>
                <div className="app__skills-list">
                  {group.items.map((skill) => <SkillItem skill={skill} key={skill.name} />)}
                  {group.more.map((skill) => <SkillItem skill={skill} more key={skill.name} />)}
                </div>
              </div>
            ))}
            <div className="app__skills-group app__skills-more">
              <h3 className="p-text app__skills-group-title app__skills-familiar-title">{t.skills.familiarWith}</h3>
              <div className="app__skills-list">
                {familiarWith.map((skill) => <SkillItem skill={skill} key={skill.name} />)}
              </div>
            </div>
          </div>
          <ToggleButton
            expanded={showAllSkills}
            controls="skills-groups"
            onClick={() => setShowAllSkills(!showAllSkills)}
          />
        </div>
        <div className="app__skills-exp">
          <div id="experiences-list" className={`app__skills-exp-list${showAllExperiences ? '' : ' is-collapsed'}`}>
            {experiences.map((experience, index) => (
              <motion.div
                className={`app__skills-exp-item${index >= VISIBLE_EXPERIENCES ? ' app__skills-more' : ''}`}
                key={experience.period + experience.works[0].company}
              >
                <div className="app__skills-exp-year">
                  <p className="bold-text">{experience.period}</p>
                </div>
                <motion.div className="app__skills-exp-works">
                  {experience.works.map((work, workIndex) => (
                    <React.Fragment key={work.company}>
                      <motion.div
                        whileInView={{ opacity: [0, 1] }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="app__skills-exp-work"
                        data-tooltip-id={`exp-tooltip-${index}-${workIndex}`}
                      >
                        <h4 className="bold-text">{tr(work.name)}</h4>
                        <p className="p-text">{work.company}</p>
                      </motion.div>
                      <Tooltip
                        id={`exp-tooltip-${index}-${workIndex}`}
                        effect="solid"
                        arrowColor="#fff"
                        className="skills-tooltip"
                        opacity={1}
                      >
                        {tr(work.desc)}
                      </Tooltip>
                    </React.Fragment>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </div>
          {experiences.length > VISIBLE_EXPERIENCES && (
            <ToggleButton
              expanded={showAllExperiences}
              controls="experiences-list"
              onClick={() => setShowAllExperiences(!showAllExperiences)}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default AppWrap(
  MotionWrap(Skills, 'app__skills'),
  'skills',
  'app__whitebg',
);
