import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    const education = [
        { institution: 'University of Porto', degree: "Master's in Software Engineering", period: 'Sep 2024 — Present', score: '15 / 20', location: 'Porto, Portugal' },
        { institution: 'Zhejiang University of Technology', degree: 'Bachelor in Computer Science', period: 'Sep 2020 — Jun 2024', score: '3.86 / 5.0 GPA', location: 'Hangzhou, China' }
    ];

    const experience = [
        { company: 'Deloitte', role: 'Tech Analyst', period: 'Sep 2025 — Present', location: 'Porto, Portugal', description: 'Delivering technology consulting solutions and driving digital transformation initiatives for enterprise clients.' },
        { company: 'LeapChem', role: 'Sales Manager', period: 'Nov 2023 — Apr 2024', location: 'Hangzhou, China', description: 'Managed client relationships and drove B2B sales strategies in the chemical industry marketplace.' },
        { company: 'Alibaba', role: 'Promotions Assistant', period: 'May 2021 — Jul 2023', location: 'Hangzhou, China', description: 'Coordinated promotional campaigns and supported marketing initiatives for one of the world\'s largest e-commerce platforms.' }
    ];

    const awards = [
        { title: '7.1 Tech Hub Hackathon', issuer: 'ProSiebenSat.1', date: 'April 2025', description: 'First place winner with a team project demonstrating innovative problem-solving.' },
        { title: 'Golden ZJUter Award', issuer: 'Zhejiang University of Technology', date: 'June 2024', description: 'Ranked second in major, top 3% in the school.' }
    ];

    const technicalSkills = [
        { category: 'Languages', items: ['C++', 'JavaScript', 'Rust', 'Java', 'Python', 'TypeScript'] },
        { category: 'Frameworks', items: ['React', 'Next.js', 'Node.js'] },
        { category: 'Tools', items: ['Git', 'Docker', 'Postman', 'VS Code', 'Supabase'] }
    ];

    const languages = [
        { name: 'English', level: 'C2 Proficient' },
        { name: 'Portuguese', level: 'Native' },
        { name: 'Changana', level: 'Mother Tongue' },
        { name: 'Spanish', level: 'Elementary' },
        { name: 'Chinese', level: 'Elementary' }
    ];

    const softSkills = ['Strategic Leadership', 'Public Speaking', 'Cross-cultural Communication', 'Team Collaboration', 'Problem Solving', 'Stakeholder Management'];

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="about">
            <header className="about__header">
                <motion.div className="section-label" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>Curriculum Vitae</motion.div>
                <motion.h1 className="about__title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>Background &<br />Experience</motion.h1>
                <motion.p className="about__desc" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>A journey through technology and innovation, from the classrooms of China to the tech hubs of Portugal.</motion.p>
            </header>

            <motion.section className="about__section" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                <h2 className="section-title">Professional Experience</h2>
                <div className="experience-list">
                    {experience.map((exp, i) => (
                        <motion.article key={exp.company} className="experience-item" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                            <div className="experience-item__timeline"><span className="timeline-dot"></span>{i < experience.length - 1 && <span className="timeline-line"></span>}</div>
                            <div className="experience-item__content">
                                <div className="experience-item__header">
                                    <div><h3 className="experience-item__role">{exp.role}</h3><p className="experience-item__company">{exp.company}</p></div>
                                    <div className="experience-item__meta"><span>{exp.period}</span><span>{exp.location}</span></div>
                                </div>
                                <p className="experience-item__desc">{exp.description}</p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </motion.section>

            <motion.section className="about__section" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                <h2 className="section-title">Education</h2>
                <div className="grid-2">
                    {education.map((edu, i) => (
                        <motion.article key={edu.institution} className="edu-card card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                            <span className="tag">{edu.period}</span>
                            <h3 className="edu-card__degree">{edu.degree}</h3>
                            <p className="edu-card__institution">{edu.institution}</p>
                            <div className="edu-card__footer"><span className="edu-card__score">{edu.score}</span><span className="edu-card__location">{edu.location}</span></div>
                        </motion.article>
                    ))}
                </div>
            </motion.section>

            <motion.section className="about__section" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                <h2 className="section-title">Awards & Recognition</h2>
                <div className="grid-2">
                    {awards.map((award, i) => (
                        <motion.article key={award.title} className="award-card card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                            <div className="award-card__icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2L14.09 8.26L21 9.27L16 14.14L17.18 21L12 17.77L6.82 21L8 14.14L3 9.27L9.91 8.26L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg></div>
                            <div className="award-card__content"><span className="tag">{award.date}</span><h3 className="award-card__title">{award.title}</h3><p className="award-card__issuer">{award.issuer}</p><p className="award-card__desc">{award.description}</p></div>
                        </motion.article>
                    ))}
                </div>
            </motion.section>

            <motion.section className="about__section" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                <h2 className="section-title">Technical Expertise</h2>
                <div className="skills-grid">
                    {technicalSkills.map((group, i) => (
                        <motion.div key={group.category} className="skill-group" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                            <h3 className="skill-group__title">{group.category}</h3>
                            <div className="skill-group__tags">{group.items.map(skill => <span key={skill} className="skill-tag">{skill}</span>)}</div>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            <div className="about__two-col">
                <motion.section className="about__section" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                    <h2 className="section-title">Languages</h2>
                    <div className="languages-list">{languages.map((lang, i) => <motion.div key={lang.name} className="language-item" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}><span className="language-item__name">{lang.name}</span><span className="language-item__level">{lang.level}</span></motion.div>)}</div>
                </motion.section>
                <motion.section className="about__section" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                    <h2 className="section-title">Core Competencies</h2>
                    <div className="soft-skills">{softSkills.map((skill, i) => <motion.span key={skill} className="soft-skill-tag" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>{skill}</motion.span>)}</div>
                </motion.section>
            </div>

            <style>{`
        .about { max-width: 1200px; margin: 0 auto; padding: 0 2rem 6rem; }
        .about__header { padding: 140px 0 80px; max-width: 700px; }
        .about__title { font-size: clamp(3rem, 8vw, 5rem); line-height: 1; margin-bottom: 2rem; letter-spacing: -1px; }
        .about__desc { font-size: 1.1rem; line-height: 1.8; color: var(--text-secondary); }
        .about__section { margin-bottom: var(--section-gap); }
        .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
        .skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.5rem; }
        .about__two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; }
        .experience-list { display: flex; flex-direction: column; }
        .experience-item { display: flex; gap: 2rem; padding-bottom: 2.5rem; }
        .experience-item__timeline { display: flex; flex-direction: column; align-items: center; padding-top: 0.5rem; }
        .timeline-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--accent); flex-shrink: 0; }
        .timeline-line { width: 1px; flex: 1; background: var(--border-default); margin-top: 0.5rem; }
        .experience-item__content { flex: 1; }
        .experience-item__header { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .experience-item__role { font-size: 1.5rem; margin-bottom: 0.25rem; }
        .experience-item__company { font-family: var(--font-sans); font-size: 0.9rem; color: var(--accent); }
        .experience-item__meta { display: flex; flex-direction: column; align-items: flex-end; gap: 0.25rem; font-family: var(--font-sans); font-size: 0.85rem; color: var(--text-secondary); }
        .experience-item__desc { font-size: 1rem; line-height: 1.7; color: var(--text-secondary); }
        .edu-card .tag { margin-bottom: 1rem; display: block; }
        .edu-card__degree { font-size: 1.3rem; margin-bottom: 0.5rem; }
        .edu-card__institution { color: var(--text-secondary); margin-bottom: 1.5rem; }
        .edu-card__footer { display: flex; justify-content: space-between; font-family: var(--font-sans); font-size: 0.85rem; padding-top: 1rem; border-top: 1px solid var(--border-subtle); }
        .edu-card__score { color: var(--accent); }
        .edu-card__location { color: var(--text-secondary); }
        .award-card { display: flex; gap: 1.5rem; }
        .award-card__icon { color: var(--accent); flex-shrink: 0; }
        .award-card__content .tag { margin-bottom: 0.5rem; display: block; }
        .award-card__title { font-size: 1.2rem; margin-bottom: 0.25rem; }
        .award-card__issuer { font-size: 0.9rem; color: var(--accent); margin-bottom: 1rem; }
        .award-card__desc { font-size: 0.95rem; line-height: 1.6; color: var(--text-secondary); }
        .skill-group__title { font-size: 1.1rem; margin-bottom: 1rem; }
        .skill-group__tags { display: flex; flex-wrap: wrap; gap: 0.75rem; }
        .skill-tag { padding: 0.5rem 1rem; background: var(--surface-elevated); border: 1px solid var(--border-subtle); font-family: var(--font-sans); font-size: 0.85rem; transition: all var(--transition-base); }
        .skill-tag:hover { background: var(--text-primary); color: var(--bg-color); border-color: var(--text-primary); }
        .languages-list { display: flex; flex-direction: column; }
        .language-item { display: flex; justify-content: space-between; padding: 1rem 0; border-bottom: 1px solid var(--border-subtle); }
        .language-item__name { font-family: var(--font-serif); font-size: 1.1rem; }
        .language-item__level { font-family: var(--font-sans); font-size: 0.85rem; color: var(--text-secondary); }
        .soft-skills { display: flex; flex-wrap: wrap; gap: 0.75rem; }
        .soft-skill-tag { padding: 0.6rem 1.2rem; border: 1px solid var(--border-default); font-family: var(--font-sans); font-size: 0.85rem; }
        @media (max-width: 768px) {
          .about { padding: 0 1.25rem 4rem; }
          .about__header { padding: 120px 0 60px; }
          .grid-2, .skills-grid, .about__two-col { grid-template-columns: 1fr; }
          .about__two-col { gap: 3rem; }
          .skills-grid { gap: 2rem; }
          .experience-item { flex-direction: column; gap: 1rem; }
          .experience-item__timeline { display: none; }
          .experience-item__header { flex-direction: column; gap: 0.5rem; }
          .experience-item__meta { align-items: flex-start; }
          .award-card { flex-direction: column; gap: 1rem; }
        }
      `}</style>
        </motion.div>
    );
};

export default About;
