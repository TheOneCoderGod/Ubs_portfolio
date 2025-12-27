import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import profileImage from '../assets/profile.jpg';

const Landing = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 20
      }
    }
  };

  const services = [
    {
      num: '01',
      title: 'Technology Consulting',
      desc: 'Guiding organizations through digital transformation with strategic technology solutions.'
    },
    {
      num: '02',
      title: 'Software Development',
      desc: 'Building scalable applications with modern frameworks and clean architecture.'
    },
    {
      num: '03',
      title: 'AI Integration',
      desc: 'Leveraging artificial intelligence to automate workflows and unlock new possibilities.'
    }
  ];

  const featuredProjects = [
    {
      tag: 'AI / Automation',
      title: 'Auto-GPT Workspace',
      desc: 'A customized environment for autonomous AI agents and workflow automation experiments.',
      featured: true
    },
    {
      tag: 'Platform',
      title: 'JobConnect',
      desc: 'Job-matching platform connecting employers and talent.'
    },
    {
      tag: 'Utility',
      title: 'Vid-to-Short',
      desc: 'Automated video conversion for social media formats.'
    }
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0 }}
      className="landing"
    >
      {/* Hero */}
      <section className="hero">
        <div className="hero__content">
          <motion.div className="hero__label" variants={itemVariants}>
            <span className="hero__label-line"></span>
            <span>Tech Consultant</span>
          </motion.div>

          <motion.h1 className="hero__title" variants={itemVariants}>
            Ubaldo<br />Senete
          </motion.h1>

          <motion.p className="hero__desc" variants={itemVariants}>
            I help organizations navigate digital transformation and build
            technology solutions that drive real impact. With a background
            in software engineering and a passion for innovation, I bridge
            the gap between complex technical challenges and strategic
            business outcomes.
          </motion.p>

          <motion.div className="hero__actions" variants={itemVariants}>
            <Link to="/projects" className="btn btn--primary">Explore My Work</Link>
            <Link to="/about" className="btn btn--secondary">View Full CV</Link>
          </motion.div>
        </div>

        <motion.div
          className="hero__image"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="hero__image-frame">
            <img src={profileImage} alt="Ubaldo Senete" />
          </div>
          <div className="hero__image-accent"></div>
        </motion.div>
      </section>

      {/* Services */}
      <motion.section
        className="services"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">What I Do</h2>
        <div className="services__grid">
          {services.map((service, i) => (
            <motion.div
              key={service.num}
              className="service-card card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="service-card__num">{service.num}</span>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Stats */}
      <motion.section
        className="stats"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="stats__item">
          <span className="stats__number">9+</span>
          <span className="stats__label">Projects Delivered</span>
        </div>
        <div className="stats__divider"></div>
        <div className="stats__item">
          <span className="stats__number">5</span>
          <span className="stats__label">Languages Spoken</span>
        </div>
        <div className="stats__divider"></div>
        <div className="stats__item">
          <span className="stats__number">3</span>
          <span className="stats__label">Countries Lived</span>
        </div>
      </motion.section>

      {/* Featured Projects */}
      <motion.section
        className="featured"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="featured__header">
          <h2 className="featured__title">Selected Projects</h2>
          <Link to="/projects" className="link-arrow">
            View All
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 12L12 4M12 4H5M12 4V11" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </Link>
        </div>

        <div className="featured__grid">
          {featuredProjects.map((project, i) => (
            <motion.article
              key={project.title}
              className={`project-card card ${project.featured ? 'project-card--featured' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="tag">{project.tag}</span>
              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__desc">{project.desc}</p>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* About Preview */}
      <motion.section
        className="about-preview"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="about-preview__content">
          <h2 className="about-preview__title">A Global Perspective</h2>
          <p className="about-preview__text">
            My journey spans three continents and three countries, from Mozambique to China, and now
            Portugal. I hold a Bachelor's in Computer Science from Zhejiang University
            of Technology, where I graduated in the top 3% of my class, and I'm
            currently pursuing a Master's in Software Engineering at the University
            of Porto. This multicultural path has shaped how I approach problems:
            with adaptability, curiosity, and a commitment to excellence.
          </p>
          <Link to="/about" className="link-arrow">
            Learn More About Me
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 8H12M12 8L8 4M12 8L8 12" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </Link>
        </div>
      </motion.section>

      <style>{`
        .landing {
          max-width: var(--max-width);
          margin: 0 auto;
          padding: 0 2rem;
        }

        /* === Hero === */
        .hero {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 4rem;
          padding-top: 80px;
        }

        .hero__content {
          max-width: 560px;
        }

        .hero__label {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-family: var(--font-sans);
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }

        .hero__label-line {
          width: 40px;
          height: 1px;
          background: var(--accent);
        }

        .hero__title {
          font-size: clamp(4rem, 10vw, 7rem);
          line-height: 0.95;
          margin-bottom: 2rem;
          letter-spacing: -2px;
        }

        .hero__desc {
          font-size: 1.1rem;
          line-height: 1.85;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
        }

        .hero__actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .hero__image {
          position: relative;
          display: flex;
          justify-content: center;
        }

        .hero__image-frame {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 400px;
          aspect-ratio: 3/4;
          overflow: hidden;
        }

        .hero__image-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: grayscale(15%);
          transition: filter 0.5s ease;
        }

        .hero__image-frame:hover img {
          filter: grayscale(0%);
        }

        .hero__image-accent {
          position: absolute;
          top: 20px;
          right: calc(50% - 220px);
          width: 100%;
          max-width: 400px;
          aspect-ratio: 3/4;
          border: 1px solid var(--accent);
          z-index: 1;
        }

        /* === Services === */
        .services {
          padding: var(--section-gap) 0;
          border-top: 1px solid var(--border-default);
        }

        .services__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .service-card {
          display: flex;
          flex-direction: column;
        }

        .service-card__num {
          font-family: var(--font-serif);
          font-size: 0.9rem;
          color: var(--accent);
          margin-bottom: 1.5rem;
        }

        .service-card__title {
          font-size: 1.35rem;
          margin-bottom: 0.75rem;
        }

        .service-card__desc {
          font-size: 0.95rem;
          line-height: 1.7;
          color: var(--text-secondary);
        }

        /* === Stats === */
        .stats {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 3rem;
          padding: 4rem 0;
          border-top: 1px solid var(--border-default);
          border-bottom: 1px solid var(--border-default);
        }

        .stats__item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .stats__number {
          font-family: var(--font-serif);
          font-size: 2.5rem;
        }

        .stats__label {
          font-family: var(--font-sans);
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-secondary);
        }

        .stats__divider {
          width: 1px;
          height: 50px;
          background: var(--border-default);
        }

        /* === Featured === */
        .featured {
          padding: var(--section-gap) 0;
        }

        .featured__header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2.5rem;
        }

        .featured__title {
          font-size: 1.5rem;
        }

        .featured__grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .project-card {
          display: flex;
          flex-direction: column;
        }

        .project-card--featured {
          grid-row: span 2;
        }

        .project-card .tag {
          margin-bottom: 1.25rem;
        }

        .project-card__title {
          font-size: 1.4rem;
          margin-bottom: 0.75rem;
        }

        .project-card--featured .project-card__title {
          font-size: 1.8rem;
        }

        .project-card__desc {
          font-size: 0.95rem;
          line-height: 1.7;
          color: var(--text-secondary);
          flex: 1;
        }

        /* === About Preview === */
        .about-preview {
          padding: var(--section-gap) 0;
          border-top: 1px solid var(--border-default);
        }

        .about-preview__content {
          max-width: 650px;
        }

        .about-preview__title {
          font-size: clamp(2rem, 5vw, 2.75rem);
          margin-bottom: 1.5rem;
        }

        .about-preview__text {
          font-size: 1.1rem;
          line-height: 1.9;
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }

        /* === Mobile === */
        @media (max-width: 900px) {
          .hero {
            grid-template-columns: 1fr;
            gap: 3rem;
            padding-top: 120px;
            min-height: auto;
            padding-bottom: 4rem;
          }

          .hero__content {
            order: 2;
            text-align: center;
            margin: 0 auto;
          }

          .hero__label {
            justify-content: center;
          }

          .hero__title {
            font-size: clamp(3rem, 12vw, 5rem);
          }

          .hero__desc {
            margin: 0 auto 2rem;
          }

          .hero__actions {
            justify-content: center;
          }

          .hero__image {
            order: 1;
          }

          .hero__image-frame {
            max-width: 260px;
          }

          .hero__image-accent {
            max-width: 260px;
            right: calc(50% - 140px);
            top: 15px;
          }

          .services__grid {
            grid-template-columns: 1fr;
          }

          .service-card {
            text-align: center;
          }

          .stats {
            flex-direction: column;
            gap: 2rem;
          }

          .stats__divider {
            width: 60px;
            height: 1px;
          }

          .featured__grid {
            grid-template-columns: 1fr;
          }

          .project-card--featured {
            grid-row: auto;
          }

          .about-preview__content {
            text-align: center;
          }

          .about-preview .link-arrow {
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .landing {
            padding: 0 1.25rem;
          }

          .hero__actions {
            flex-direction: column;
            width: 100%;
          }

          .hero__actions .btn {
            width: 100%;
          }

          .featured__header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default Landing;
