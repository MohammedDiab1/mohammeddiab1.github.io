import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaCalendarAlt, FaExternalLinkAlt } from 'react-icons/fa';
import { talks } from '../data/talks';
import './Talks.css';

const Talks = () => (
    <section id="talks" className="talks-section">
        <div className="container">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                Talks &amp; Presentations
            </motion.h2>

            <div className="talks-list">
                {talks.map((talk, index) => (
                    <motion.article
                        key={talk.title}
                        className="talk-card"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <div className="talk-venue">
                            <span className="talk-venue-name">{talk.venue}</span>
                            <span className="talk-meta"><FaMapMarkerAlt /> {talk.location}</span>
                            <span className="talk-meta"><FaCalendarAlt /> {talk.date}</span>
                        </div>
                        <div className="talk-body">
                            <span className="talk-type">{talk.type}</span>
                            <h3 className="talk-title">{talk.title}</h3>
                            <p className="talk-event">{talk.event}</p>
                            <p className="talk-summary">{talk.summary}</p>
                            {talk.links?.length > 0 && (
                                <div className="talk-links">
                                    {talk.links.map((link) => (
                                        <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                                            {link.label} <FaExternalLinkAlt />
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.article>
                ))}
            </div>
        </div>
    </section>
);

export default Talks;
