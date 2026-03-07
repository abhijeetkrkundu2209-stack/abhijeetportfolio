import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
    {
        year: '2023 - Present',
        role: 'B.Tech Electrical Engineering',
        company: 'Haldia Institute of Technology',
        description: 'Focusing on Power Systems and Control Theory while bridging the gap with modern software solutions.',
        icon: '⚡'
    },
    {
        year: '2022 - 2023',
        role: 'Full Stack Development (Self-Taught)',
        company: 'Digital Realm',
        description: 'Mastered React, Node.js, and modern UI/UX principles. Built over 10+ professional-grade clones and tools.',
        icon: '💻'
    },
    {
        year: '2021 - 2022',
        role: 'Foundations of Engineering',
        company: 'HIT Academy',
        description: 'Deep dive into circuit analysis, logic design, and the mathematical foundations of engineering.',
        icon: '🛠️'
    }
];

const Experience = () => {
    return (
        <section id="experience" className="section-padding">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: 'clamp(4rem, 8vw, 8rem)' }}>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="premium-gradient"
                        style={{ marginBottom: '1.5rem' }}
                    >
                        Professional Journey
                    </motion.h2>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        The evolution of a technical mind—from high-voltage circuits to high-performance code.
                    </p>
                </div>

                <div className="experience-timeline" style={{ position: 'relative', maxWidth: '900px', margin: '0 auto' }}>
                    {/* Visual Line */}
                    <div className="timeline-line" style={{
                        position: 'absolute',
                        left: '50%',
                        top: 0,
                        bottom: 0,
                        width: '1px',
                        background: 'linear-gradient(to bottom, transparent, var(--accent-gold), transparent)',
                        opacity: 0.3
                    }} />

                    {experiences.map((exp, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: idx * 0.2 }}
                            style={{
                                display: 'flex',
                                justifyContent: idx % 2 === 0 ? 'flex-end' : 'flex-start',
                                marginBottom: 'clamp(3rem, 6vw, 6rem)',
                                position: 'relative',
                                width: '100%'
                            }}
                            className="experience-item"
                        >
                            <div style={{
                                width: '45%',
                                padding: 'clamp(1.5rem, 3vw, 3rem)',
                                textAlign: idx % 2 === 0 ? 'right' : 'left'
                            }} className="glass-card experience-card">
                                <div style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', marginBottom: '1rem' }}>{exp.icon}</div>
                                <div style={{ color: 'var(--accent-gold)', fontSize: '0.65rem', letterSpacing: '0.2em', marginBottom: '0.5rem' }}>{exp.year}</div>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{exp.role}</h3>
                                <div style={{ opacity: 0.6, fontSize: '0.8rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>{exp.company}</div>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: 'var(--fs-small)' }}>{exp.description}</p>
                            </div>

                            {/* Connector dot */}
                            <div className="timeline-dot" style={{
                                position: 'absolute',
                                left: '50%',
                                top: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: '12px',
                                height: '12px',
                                background: 'black',
                                border: '2px solid var(--accent-gold)',
                                borderRadius: '50%',
                                zIndex: 10
                            }} />
                        </motion.div>
                    ))}
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @media (max-width: 768px) {
                    .timeline-line { left: 20px !important; }
                    .timeline-dot { left: 20px !important; }
                    .experience-item { 
                        justify-content: flex-start !important; 
                        padding-left: 50px;
                        box-sizing: border-box;
                    }
                    .experience-card { 
                        width: 100% !important; 
                        text-align: left !important;
                    }
                }
            ` }} />
        </section>
    );
};


export default Experience;
