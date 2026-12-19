import React from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaYoutube, FaArrowRight } from 'react-icons/fa';
import { videos, youtubeChannel } from '../data/videos';
import './Videos.css';

const Videos = () => (
    <section id="videos" className="videos-section">
        <div className="container">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                Teaching Videos
            </motion.h2>
            <p className="videos-intro">
                Short explainers on robot learning and embodied AI from my YouTube channel.
            </p>

            <div className="videos-grid">
                {videos.map((video, index) => (
                    <motion.a
                        key={video.id}
                        href={`https://www.youtube.com/watch?v=${video.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="video-card"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <div className="video-thumb">
                            <img
                                src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                                alt={video.title}
                                loading="lazy"
                            />
                            <span className="video-play"><FaPlay /></span>
                            <span className="video-duration">{video.duration}</span>
                        </div>
                        <div className="video-content">
                            <span className="video-topic">{video.topic}</span>
                            <h3 className="video-title">{video.title}</h3>
                            {video.summary && <p className="video-summary">{video.summary}</p>}
                            <span className="video-date">{video.date}</span>
                        </div>
                    </motion.a>
                ))}
            </div>

            <a className="videos-more" href={youtubeChannel} target="_blank" rel="noopener noreferrer">
                <FaYoutube /> More on YouTube <FaArrowRight />
            </a>
        </div>
    </section>
);

export default Videos;
