import React from 'react';
import { motion } from 'framer-motion';

const projectCategories = [
    {
        title: 'Web & Platform Projects',
        projects: [
            {
                id: 'inmyeyes',
                title: 'InMyEyes Website',
                tech: 'TypeScript',
                description: 'A modern web application for the InMyEyes brand, built with TypeScript and a component-based architecture that is easy to scale, maintain, and integrate into production environments.',
                link: 'https://github.com/TheOneCoderGod/InMyEyes-website'
            },
            {
                id: 'jobconnect',
                title: 'JobConnect Mozambique',
                tech: 'TypeScript',
                description: 'A job-matching platform focused on the Mozambican market, designed to connect employers and candidates through a structured, scalable codebase ready for real-world recruitment solutions.',
                link: 'https://github.com/TheOneCoderGod/jobConnectMozambique'
            },
            {
                id: 'writerhelper',
                title: 'Writer Helper',
                tech: 'JavaScript',
                description: 'A platform that supports writers throughout their journey, offering tools to organize ideas, structure content, and streamline the writing process.',
                link: 'https://github.com/TheOneCoderGod/Writer-helper'
            },
            {
                id: 'robofriends',
                title: 'RoboFriends',
                tech: 'React',
                description: 'A React web application for searching and filtering robot profiles, showcasing core React concepts such as components, props, state management, and API integration.',
                link: 'https://github.com/TheOneCoderGod/robofriends'
            },
            {
                id: 'portfolio',
                title: 'My Portfolio',
                tech: 'TypeScript',
                description: 'Configuration and source files powering my GitHub profile and portfolio, demonstrating professional branding and modern frontend tooling.',
                link: 'https://github.com/TheOneCoderGod/My_Portfolio'
            }
        ]
    },
    {
        title: 'Tools, AI & Utilities',
        projects: [
            {
                id: 'autogpt',
                title: 'Auto-GPT Workspace',
                tech: 'Python / AI',
                description: 'A customized workspace based on the Auto-GPT project, used for experiments with autonomous AI agents, workflow automation, and advanced productivity tooling.',
                link: 'https://github.com/TheOneCoderGod/auto-gpt'
            },
            {
                id: 'vidtoshort',
                title: 'Vid-to-Short',
                tech: 'Python',
                description: 'A utility for converting long-form videos into short-form clips optimized for Shorts, Reels, and TikTok, helping automate video repurposing workflows.',
                link: 'https://github.com/TheOneCoderGod/Vid-to-short'
            }
        ]
    },
    {
        title: 'Graphics & Game Development',
        projects: [
            {
                id: 'tvvs',
                title: 'TVVS Project',
                tech: 'Java',
                description: 'A 2024 project recreating the classic "Bad Ice Cream" game, highlighting object-oriented design, game mechanics implementation, and teamwork in a practical academic setting.',
                link: 'https://github.com/TheOneCoderGod/TVVS-Project'
            },
            {
                id: 'openglcity',
                title: 'OpenGL City',
                tech: 'C / OpenGL',
                description: 'A compact project that renders a 3D city scene, demonstrating understanding of low-level graphics programming and rendering pipelines.',
                link: 'https://github.com/TheOneCoderGod/OpenGL-City'
            }
        ]
    }
];

const Projects = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="projects"
        >
            {/* Header */}
            <header className="projects__header">
                <motion.div
                    className="section-label"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    Selected Works
                </motion.div>

                <motion.h1
                    className="projects__title"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    Projects &<br />Experiments
                </motion.h1>

                <motion.p
                    className="projects__desc"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    A curated collection of work spanning web development, AI tools, and creative coding.
                    Each project represents a unique challenge and learning opportunity.
                </motion.p>
            </header>

            {/* Categories */}
            {projectCategories.map((category, catIndex) => (
                <motion.section
                    key={category.title}
                    className="projects__category"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                >
                    <h2 className="section-title">{category.title}</h2>
                    <div className="projects__grid">
                        {category.projects.map((project, index) => (
                            <motion.article
                                key={project.id}
                                className="project-card card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.08 }}
                            >
                                <div className="project-card__header">
                                    <span className="project-card__num">0{index + 1}</span>
                                    <span className="tag tag--pill">{project.tech}</span>
                                </div>

                                <h3 className="project-card__title">{project.title}</h3>
                                <p className="project-card__desc">{project.description}</p>

                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="link-arrow"
                                >
                                    <span>View on GitHub</span>
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M4 12L12 4M12 4H5M12 4V11" stroke="currentColor" strokeWidth="1.5" />
                                    </svg>
                                </a>
                            </motion.article>
                        ))}
                    </div>
                </motion.section>
            ))}

            <style>{`
        .projects {
          max-width: var(--max-width);
          margin: 0 auto;
          padding: 0 2rem 6rem;
        }

        .projects__header {
          padding: 140px 0 80px;
          max-width: 700px;
        }

        .projects__title {
          font-size: clamp(3rem, 8vw, 5rem);
          line-height: 1;
          margin-bottom: 2rem;
          letter-spacing: -1px;
        }

        .projects__desc {
          font-size: 1.1rem;
          line-height: 1.8;
          color: var(--text-secondary);
          max-width: 550px;
        }

        .projects__category {
          margin-bottom: var(--section-gap);
        }

        .projects__grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 1.5rem;
        }

        .project-card {
          display: flex;
          flex-direction: column;
        }

        .project-card__header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .project-card__num {
          font-family: var(--font-serif);
          font-size: 0.9rem;
          color: var(--accent);
        }

        .project-card__title {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          line-height: 1.3;
        }

        .project-card__desc {
          font-size: 0.95rem;
          line-height: 1.7;
          color: var(--text-secondary);
          flex: 1;
          margin-bottom: 2rem;
        }

        /* Mobile */
        @media (max-width: 768px) {
          .projects {
            padding: 0 1.25rem 4rem;
          }

          .projects__header {
            padding: 120px 0 60px;
          }

          .projects__title {
            font-size: clamp(2.5rem, 10vw, 4rem);
          }

          .projects__grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </motion.div>
    );
};

export default Projects;
