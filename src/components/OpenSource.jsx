import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaRobot, FaArrowRight, FaLock } from 'react-icons/fa';
import { repos, categories, githubProfile } from '../data/openSource';
import './OpenSource.css';

const OpenSource = () => (
    <section id="code" className="opensource-section">
        <div className="container">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                Open-Source Robotics Code
            </motion.h2>
            <p className="opensource-intro">
                The code behind the research, recently refreshed on GitHub. Each repository now
                ships a simulation example in MuJoCo that runs from a fresh clone, with no ROS
                or robot hardware needed, and checks its own result. Each card shows a recording
                and the problem the project was written to solve. Work that is still private is
                marked as such.
            </p>
            <nav className="repo-category-nav" aria-label="Themes">
                {categories.map((category) => (
                    <a key={category.id} href={`#code-${category.id}`}>{category.title}</a>
                ))}
            </nav>

            {categories.map((category) => (
                <div key={category.id} className="repo-category" id={`code-${category.id}`}>
                    <h3 className="repo-category-title">{category.title}</h3>
                    <p className="repo-category-summary">{category.summary}</p>
                    <div className="repo-grid">
                        {repos.filter((repo) => repo.category === category.id).map((repo, index) => (
                            <motion.article
                                key={repo.name}
                                className={`repo-card ${repo.featured ? 'repo-card-featured' : ''}`}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                            >
                                {repo.video && (
                                    <div className="repo-media">
                                    <video
                                        className="repo-video"
                                        src={`${repo.video}#t=0.1`}
                                        controls
                                        muted
                                        loop
                                        playsInline
                                        preload="metadata"
                                        aria-label={`Demo of ${repo.name}`}
                                    />
                                    {repo.videoLabel && <p className="repo-video-label">{repo.videoLabel}</p>}
                                    </div>
                                )}
                                <div className="repo-body">
                                    <div className="repo-header">
                                        <FaGithub className="repo-icon" />
                                        <span className="repo-name">{repo.name}</span>
                                        <span className="repo-updated">Updated {repo.updated}</span>
                                    </div>
                                    <h3 className="repo-tagline">{repo.tagline}</h3>
                                    <p className="repo-problem">
                                        <span className="repo-label">Problem</span> {repo.problem}
                                    </p>
                                    <p className="repo-desc">
                                        <span className="repo-label">What it does</span> {repo.description}
                                    </p>
                                    <p className="repo-robot"><FaRobot /> Simulated on {repo.robot}</p>
                                    <div className="repo-tags">
                                        {repo.tags.map((tag) => (
                                            <span key={tag} className="repo-tag">{tag}</span>
                                        ))}
                                    </div>
                                    {repo.url ? (
                                        <a className="repo-link" href={repo.url} target="_blank" rel="noopener noreferrer">
                                            <FaGithub /> View on GitHub <FaArrowRight />
                                        </a>
                                    ) : (
                                        <span className="repo-private"><FaLock /> Private repository</span>
                                    )}
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            ))}

            <a className="opensource-more" href={githubProfile} target="_blank" rel="noopener noreferrer">
                All repositories on GitHub <FaArrowRight />
            </a>
        </div>
    </section>
);

export default OpenSource;
