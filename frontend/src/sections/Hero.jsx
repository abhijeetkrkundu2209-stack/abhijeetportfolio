import React from 'react';
import { motion } from 'framer-motion';
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import meImg from '../assets/me.jpg';

const Hero = () => {
    return (
        <section className="hero-section section-padding" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: 'clamp(3rem, 8vw, 6rem)',
                    alignItems: 'center'
                }}>
                    <motion.div
                        initial={{ opacity: 0, x: -100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.8rem',
                                padding: '0.5rem 1.2rem',
                                background: 'rgba(212, 175, 55, 0.1)',
                                border: '1px solid rgba(212, 175, 55, 0.2)',
                                borderRadius: '100px',
                                marginBottom: '2rem'
                            }}
                        >
                            <span style={{
                                width: '8px',
                                height: '8px',
                                background: '#10b981',
                                borderRadius: '50%',
                                boxShadow: '0 0 10px #10b981'
                            }} />
                            <span style={{ fontSize: '0.65rem', fontWeight: 'bold', letterSpacing: '0.1em', color: 'var(--accent-gold)' }}>AVAILABLE FOR PROJECTS</span>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            style={{
                                color: 'var(--accent-gold)',
                                fontSize: 'var(--fs-small)',
                                letterSpacing: '0.3em',
                                marginBottom: '1.5rem',
                                fontWeight: '600'
                            }}
                        >
                            FULL-STACK ENGINEER & ELECTRICAL DESIGNER
                        </motion.div>
                        <h1 style={{ marginBottom: '2rem' }}>
                            Abhijeet <br />
                            <span className="premium-gradient">Kundu</span>
                        </h1>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '3.5rem', maxWidth: '600px', fontWeight: '300', lineHeight: '1.6' }}>
                            Creating sophisticated digital solutions with the precision of an engineer and the vision of an artist.
                        </p>

                        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
                            <button className="premium-btn">View My Creations</button>
                            <div style={{ display: 'flex', gap: '1.5rem' }}>
                                <motion.a whileHover={{ y: -5, color: 'var(--accent-gold)' }} href="#" style={{ color: 'var(--text-secondary)' }}><Github size={20} /></motion.a>
                                <motion.a whileHover={{ y: -5, color: 'var(--accent-gold)' }} href="https://instagram.com/abhijeetkundu14" style={{ color: 'var(--text-secondary)' }}><Instagram size={20} /></motion.a>
                                <motion.a whileHover={{ y: -5, color: 'var(--accent-gold)' }} href="https://linkedin.com/in/abhijeet-kundu" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }}><Linkedin size={20} /></motion.a>
                                <motion.a whileHover={{ y: -5, color: 'var(--accent-gold)' }} href="#" style={{ color: 'var(--text-secondary)' }}><Mail size={20} /></motion.a>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        style={{ position: 'relative', perspective: '1000px', maxWidth: '500px', margin: '0 auto' }}
                    >
                        <div style={{
                            position: 'relative',
                            width: '100%',
                            aspectRatio: '3.5 / 4.5',
                            borderRadius: '40px',
                            overflow: 'hidden',
                            boxShadow: '0 50px 100px rgba(0,0,0,0.7)',
                            border: '1px solid rgba(212, 175, 55, 0.2)'
                        }}>
                            <img
                                src={meImg}
                                alt="Abhijeet Kumar Kundu"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    filter: 'grayscale(10%) contrast(105%) brightness(100%)'
                                }}
                                onError={(e) => {
                                    e.target.src = 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=1974';
                                }}
                            />
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'linear-gradient(to top, rgba(5,5,5,0.9) 0%, transparent 40%)',
                                zIndex: 1
                            }} />

                            <div style={{
                                position: 'absolute',
                                bottom: '40px',
                                right: '40px',
                                color: 'white',
                                fontFamily: 'Playfair Display',
                                fontSize: '1.2rem',
                                fontStyle: 'italic',
                                opacity: 0.6,
                                zIndex: 2
                            }}>
                                Abhijeet K.
                            </div>
                        </div>

                        {/* Decorative elements */}
                        <div style={{
                            position: 'absolute',
                            top: '-20px',
                            left: '-20px',
                            width: '100px',
                            height: '100px',
                            border: '1px solid var(--accent-gold)',
                            opacity: 0.2,
                            borderRadius: '30px',
                            zIndex: -1
                        }} />

                        <motion.div
                            animate={{
                                scale: [1, 1.1, 1],
                                opacity: [0.3, 0.5, 0.3]
                            }}
                            transition={{ duration: 5, repeat: Infinity }}
                            style={{
                                position: 'absolute',
                                bottom: '-30px',
                                right: '-30px',
                                width: '200px',
                                height: '200px',
                                background: 'radial-gradient(circle, var(--accent-gold) 0%, transparent 70%)',
                                opacity: 0.3,
                                filter: 'blur(50px)',
                                zIndex: -1
                            }}
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};


export default Hero;
