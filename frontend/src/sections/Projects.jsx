import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        id: 1,
        title: 'Netflix Cinematic',
        description: 'An ultra-responsive streaming interface with complex state management and fluid motion interactions.',
        image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&q=80&w=2069',
        tags: ['React', 'Framer', 'API Integration'],
        link: '#'
    },
    {
        id: 2,
        title: 'Amazon Prime Deluxe',
        description: 'A premium e-commerce vision featuring sophisticated product displays and seamless user journeys.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=2070',
        tags: ['Next.js', 'Node.js', 'PostgreSQL'],
        link: '#'
    },
    {
        id: 3,
        title: 'Spotify Immersive',
        description: 'Audio-visual digital product focused on delivering high-fidelity user experiences through micro-interactions.',
        image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=2070',
        tags: ['React', 'WebAudio', 'GLSL'],
        link: '#'
    },
    {
        id: 4,
        title: 'YT Music Redesign',
        description: 'A dark-themed music exploration platform focusing on fluid transitions and algorithmic recommendation layouts.',
        image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=2070', // Placeholder
        tags: ['React', 'Framer Motion', 'Redux'],
        link: '#'
    }
];

const Projects = () => {
    return (
        <section id="projects" className="section-padding">
            <div className="container">
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    marginBottom: 'clamp(3rem, 6vw, 6rem)',
                    flexWrap: 'wrap',
                    gap: '2rem'
                }}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="premium-gradient" style={{ marginBottom: '1rem' }}>Selected Works</h2>
                        <p style={{ color: 'var(--text-secondary)', fontWeight: '300' }}>
                            Where engineering meet aesthetics.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        style={{ color: 'var(--accent-gold)', fontSize: '0.75rem', letterSpacing: '0.2em' }}
                    >
                        (001 — 004)
                    </motion.div>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
                    gap: 'clamp(2rem, 4vw, 4rem)'
                }}>
                    {projects.map((project, idx) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: idx * 0.2 }}
                            viewport={{ once: true }}
                            style={{ position: 'relative' }}
                        >
                            <div className="glass-card" style={{ padding: '0', overflow: 'hidden', height: '100%' }}>
                                <div style={{ height: 'clamp(250px, 40vh, 350px)', position: 'relative', overflow: 'hidden' }}>
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            transition: 'transform 1s cubic-bezier(0.16, 1, 0.3, 1)'
                                        }}
                                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1) rotate(1deg)'}
                                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1) rotate(0deg)'}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'linear-gradient(to top, var(--bg-primary), transparent)',
                                        opacity: 0.6
                                    }} />

                                    <div style={{ position: 'absolute', top: '20px', right: '20px', display: 'flex', gap: '10px' }}>
                                        <div style={{ background: 'rgba(0,0,0,0.5)', padding: '10px', borderRadius: '50%', backdropFilter: 'blur(5px)' }}><Github size={18} /></div>
                                        <div style={{ background: 'rgba(0,0,0,0.5)', padding: '10px', borderRadius: '50%', backdropFilter: 'blur(5px)' }}><ExternalLink size={18} /></div>
                                    </div>
                                </div>

                                <div style={{ padding: 'clamp(1.5rem, 3vw, 3rem)' }}>
                                    <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                                        {project.tags.map(tag => (
                                            <span key={tag} style={{ fontSize: '0.6rem', color: 'var(--accent-gold)', border: '1px solid rgba(212, 175, 55, 0.3)', padding: '4px 12px', borderRadius: '100px', letterSpacing: '0.1em' }}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <h3 style={{ marginBottom: '1.5rem' }}>{project.title}</h3>
                                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', lineHeight: '1.8', fontWeight: '300' }}>
                                        {project.description}
                                    </p>
                                    <button className="premium-btn" style={{ fontSize: '0.7rem', padding: '0.8rem 2rem' }}>Experience Case Study</button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};


export default Projects;
