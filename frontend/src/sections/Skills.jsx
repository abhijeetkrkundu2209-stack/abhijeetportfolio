import React from 'react';
import { motion } from 'framer-motion';

const skillGroups = [
    {
        category: 'Development',
        skills: ['React.js', 'Node.js', 'Express', 'JavaScript (ES6+)', 'HTML5/CSS3']
    },
    {
        category: 'Engineering',
        skills: ['Electrical Systems', 'Circuit Design', 'PLC Programming', 'MATLAB']
    },
    {
        category: 'Tools & Styling',
        skills: ['Framer Motion', 'Tailwind CSS', 'Git/GitHub', 'VS Code', 'Adobe XD']
    }
];

const Skills = () => {
    return (
        <section id="skills" className="section-padding">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 5vw, 5rem)' }}
                >
                    <h2 className="premium-gradient">Expertise</h2>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        A fusion of electrical engineering logic and modern software development mastery.
                    </p>
                </motion.div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                    gap: 'clamp(1.5rem, 3vw, 3rem)'
                }}>
                    {skillGroups.map((group, idx) => (
                        <motion.div
                            key={group.category}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="glass-card"
                        >
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '2rem', color: 'var(--accent-gold)', letterSpacing: '0.1em' }}>
                                {group.category}
                            </h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                                {group.skills.map(skill => (
                                    <span key={skill} style={{
                                        padding: '0.5rem 1rem',
                                        background: 'rgba(255,255,255,0.03)',
                                        borderRadius: '8px',
                                        fontSize: '0.85rem',
                                        color: 'var(--text-secondary)',
                                        border: '1px solid rgba(255,255,255,0.05)'
                                    }}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};


export default Skills;
