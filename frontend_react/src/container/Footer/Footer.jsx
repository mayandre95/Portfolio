import React, { useState } from 'react';

import { images, cv } from '../../constants';
import { AppWrap, MotionWrap } from '../../wrapper';
import { useLanguage } from '../../i18n';
import './Footer.scss';

const Footer = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' ,});
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { lang, t } = useLanguage();

  const { name, email, message } = formData;
  // Honeypot: hidden from people, but spam bots fill every field.
  // Netlify drops any submission where it is filled (netlify-honeypot in index.html).
  const [botField, setBotField] = useState('');

  const handleChangeInput = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError('');
  };

  const handleSubmit = () => {
    if (loading) return;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(t.footer.errorEmpty);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.footer.errorEmail);
      return;
    }

    setError('');
    if (botField) {
      setIsFormSubmitted(true);
      return;
    }
    setLoading(true);

    // Netlify Forms: the form is declared statically in index.html
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ 'form-name': 'contact', 'bot-field': botField, ...formData }).toString(),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Form submission failed: ${res.status}`);
        setLoading(false);
        setIsFormSubmitted(true);
      })
      .catch((err) => {
        setLoading(false);
        setError(t.footer.errorSend);
        console.error(err);
      });
  };

  return (
    <>
      <h2 className="head-text">{t.footer.title}</h2>

      <div className="app__footer-cards">
        <div className="app__footer-card ">
          <img src={images.email} alt="email" />
          <a href="mailto:andre.mayala@outlook.fr" className="p-text">andre.mayala@outlook.fr</a>
        </div>
        <div className="app__footer-card">
          <img src={images.mobile} alt="phone" />
          <a href="tel:+33658330579" className="p-text">+33 658330579</a>
        </div>
      </div>
      <p className="p-text app__footer-cv">
        {t.footer.downloadCv}{' '}
        {(lang === 'fr' ? ['fr', 'en'] : ['en', 'fr']).map((code, index) => (
          <React.Fragment key={code}>
            {index > 0 && ' · '}
            <a href={cv[code]} download>CV ({code.toUpperCase()})</a>
          </React.Fragment>
        ))}
      </p>
      {!isFormSubmitted ? (
        <div className="app__footer-form app__flex">
          <label className="app__footer-hp" aria-hidden="true">
            Leave this field empty
            <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" value={botField} onChange={(e) => setBotField(e.target.value)} />
          </label>
          <div className="app__flex">
            <input className="p-text" type="text" placeholder={t.footer.name} name="name" value={name} onChange={handleChangeInput} />
          </div>
          <div className="app__flex">
            <input className="p-text" type="email" placeholder={t.footer.email} name="email" value={email} onChange={handleChangeInput} />
          </div>
          <div>
            <textarea
              className="p-text"
              placeholder={t.footer.message}
              value={message}
              name="message"
              onChange={handleChangeInput}
            />
          </div>
          <button type="button" className="p-text" onClick={handleSubmit} disabled={loading}>{!loading ? t.footer.send : t.footer.sending}</button>
          {error && (
            <p className="p-text app__footer-error" role="alert">{error}</p>
          )}
        </div>
      ) : (
        <div>
          <h3 className="head-text">
            {t.footer.thanks}
          </h3>
        </div>
      )}
    </>
  );
};

export default AppWrap(
  MotionWrap(Footer, 'app__footer'),
  'contact',
  'app__whitebg', //darkblue
);