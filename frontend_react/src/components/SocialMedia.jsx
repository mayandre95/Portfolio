import React from 'react';
import { BsGithub, BsLinkedin, BsMailbox, BsFile } from 'react-icons/bs';
import { cv } from '../constants';
import { useLanguage } from '../i18n';
/*import { FaFacebookF } from 'react-icons/fa';*/

const SocialMedia = () => {
  const { lang, t } = useLanguage();
  const label = `${t.cv} (${lang.toUpperCase()})`;

  return (
  <div className="app__social">
    <div>
    <a href="https://github.com/mayandre95" target="_blank" rel="noopener noreferrer"><BsGithub /></a>
    </div>
    <div>
    <a href="mailto:andre.mayala@outlook.fr" ><BsMailbox /></a>
    </div>
    <div>
    <a href="https://www.linkedin.com/in/andr%C3%A9-mayala/" target="_blank" rel="noopener noreferrer"><BsLinkedin /></a>
    </div>
    <div>
    <a href={cv[lang]} download title={label} aria-label={label}><BsFile /></a>
</div>
  </div>
  );
};

export default SocialMedia;