import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    const contactLinks = [
        { label: 'Email', value: 'ubasenete7@gmail.com', href: 'mailto:ubasenete7@gmail.com', description: 'For inquiries and opportunities' },
        { label: 'LinkedIn', value: 'linkedin.com/in/ubaldosenete', href: 'https://www.linkedin.com/in/ubaldosenete/', description: 'Professional network' },
        { label: 'GitHub', value: 'github.com/TheOneCoderGod', href: 'https://github.com/TheOneCoderGod', description: 'Open source & projects' }
    ];

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="contact">
            <div className="contact__layout">
                <div className="contact__main">
                    <motion.div className="section-label" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>Get in Touch</motion.div>
                    <motion.h1 className="contact__title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>Let's Build<br />Something<br />Together</motion.h1>
                    <motion.p className="contact__desc" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>I'm always interested in hearing about new projects, creative ideas, or opportunities to be part of your vision.</motion.p>
                    <motion.div className="contact__location" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" /><path d="M8 14C8 14 13 9.5 13 6C13 3.23858 10.7614 1 8 1C5.23858 1 3 3.23858 3 6C3 9.5 8 14 8 14Z" stroke="currentColor" strokeWidth="1.5" /></svg>
                        <span>Currently based in Porto, Portugal</span>
                    </motion.div>
                </div>
                <div className="contact__links">
                    {contactLinks.map((link, i) => (
                        <motion.a key={link.label} href={link.href} target={link.label !== 'Email' ? '_blank' : '_self'} rel="noopener noreferrer" className="contact-card card" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + (i * 0.1) }}>
                            <div className="contact-card__content">
                                <span className="tag">{link.label}</span>
                                <span className="contact-card__value">{link.value}</span>
                                <span className="contact-card__desc">{link.description}</span>
                            </div>
                            <div className="contact-card__arrow"><svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 15L15 5M15 5H7M15 5V13" stroke="currentColor" strokeWidth="1.5" /></svg></div>
                        </motion.a>
                    ))}
                </div>
            </div>
            <style>{`
        .contact { max-width: var(--max-width); margin: 0 auto; padding: 0 2rem; min-height: 100vh; display: flex; align-items: center; }
        .contact__layout { display: grid; grid-template-columns: 1fr 1fr; gap: 6rem; width: 100%; padding: 120px 0; }
        .contact__main { max-width: 500px; }
        .contact__title { font-size: clamp(3rem, 7vw, 4.5rem); line-height: 1.05; margin-bottom: 2rem; letter-spacing: -1px; }
        .contact__desc { font-size: 1.1rem; line-height: 1.8; color: var(--text-secondary); margin-bottom: 2.5rem; }
        .contact__location { display: inline-flex; align-items: center; gap: 0.75rem; padding: 0.8rem 1.2rem; background: var(--surface-elevated); border: 1px solid var(--border-subtle); font-family: var(--font-sans); font-size: 0.85rem; color: var(--text-secondary); }
        .contact__links { display: flex; flex-direction: column; gap: 1.5rem; justify-content: center; }
        .contact-card { display: flex; justify-content: space-between; align-items: center; text-decoration: none; }
        .contact-card__content { display: flex; flex-direction: column; gap: 0.25rem; }
        .contact-card__content .tag { margin-bottom: 0.25rem; }
        .contact-card__value { font-family: var(--font-serif); font-size: 1.2rem; }
        .contact-card__desc { font-family: var(--font-sans); font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.25rem; }
        .contact-card__arrow { opacity: 0.3; transition: opacity var(--transition-fast); }
        .contact-card:hover .contact-card__arrow { opacity: 1; }
        @media (max-width: 900px) {
          .contact { padding: 0 1.25rem; align-items: flex-start; }
          .contact__layout { grid-template-columns: 1fr; gap: 4rem; padding: 120px 0 80px; }
          .contact__value { font-size: 1rem; word-break: break-all; }
        }
      `}</style>
        </motion.div>
    );
};

export default Contact;
