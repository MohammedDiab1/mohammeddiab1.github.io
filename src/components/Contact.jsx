import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub, FaYoutube, FaMedium } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {

    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Get In Touch
                </motion.h2>

                <div className="contact-content">
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h3>Let's Connect</h3>
                        <p>
                            I'm always open to discussing new research collaborations, opportunities,
                            or just chatting about robotics and AI. Feel free to reach out through any of the channels below.
                        </p>

                        <div className="contact-details">
                            <div className="contact-item">
                                <FaEnvelope className="contact-icon" />
                                <div className="contact-text">
                                    <h4>Email</h4>
                                    <a href="mailto:m.diab.phd@gmail.com">m.diab.phd@gmail.com</a>
                                    <a href="mailto:mohammed.diab@upc.edu">mohammed.diab@upc.edu</a>
                                </div>
                            </div>
                        </div>

                        <div className="social-links">
                            <a href="https://github.com/MohammedDiab1" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub" title="GitHub"><FaGithub /></a>
                            <a href="https://www.linkedin.com/in/mohammed-diab-5b8312152/" target="_blank" rel="noopener noreferrer" className="social-icon"><FaLinkedin /></a>
                            <a href="https://www.youtube.com/@mohammeddiab4017" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="YouTube" title="YouTube"><FaYoutube /></a>
                            <a href="https://medium.com/@m.diab.phd" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Medium" title="Medium"><FaMedium /></a>
                        </div>
                    </motion.div>

                    <motion.form
                        className="contact-form"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        action="https://formsubmit.co/m.diab.phd@gmail.com"
                        method="POST"
                    >
                        <input type="hidden" name="_subject" value="New submission from your website!" />
                        <input type="hidden" name="_captcha" value="false" />

                        <h3 className="form-title">Send me a message</h3>
                        <p className="form-note">
                            Fill in your own details below. Your message is delivered to my inbox
                            (m.diab.phd@gmail.com) and I will reply to the email address you give.
                        </p>

                        <div className="form-group">
                            <label htmlFor="name">Your name</label>
                            <input type="text" id="name" name="name" placeholder="e.g. Jane Smith" autoComplete="name" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Your email address (so I can reply)</label>
                            <input type="email" id="email" name="email" placeholder="e.g. jane@example.com" autoComplete="email" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Your message</label>
                            <textarea id="message" name="message" rows="5" placeholder="What would you like to talk about?" required></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary submit-btn">Send Message</button>
                    </motion.form>
                </div>
            </div>

            <footer className="footer">
                <p>&copy; {new Date().getFullYear()} Mohammed Diab. All rights reserved.</p>
            </footer>
        </section>
    );
};

export default Contact;
