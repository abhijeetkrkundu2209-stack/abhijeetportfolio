import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    const [status, setStatus] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Sending...');
        // Real-world integration would go here
        setTimeout(() => setStatus('Message Sent! I will get back to you soon.'), 1500);
    };

    return (
        <section id="contact" className="section-padding">
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
                    gap: 'clamp(3rem, 6vw, 6rem)'
                }}>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="premium-gradient" style={{ marginBottom: '1.5rem' }}>Let's Connect</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '500px' }}>
                            Have a project in mind or just want to discuss the future of technology? My door is always open.
                        </p>

                        <div style={{ display: 'grid', gap: '2rem' }}>
                            <div>
                                <h4 style={{ color: 'var(--accent-gold)', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Direct Line</h4>
                                <p style={{ fontSize: 'var(--fs-body)' }}>+91 9110114343</p>
                            </div>
                            <div>
                                <h4 style={{ color: 'var(--accent-gold)', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Digital Presence</h4>
                                <p style={{ fontSize: 'var(--fs-body)' }}>LinkedIn: <a href="https://linkedin.com/in/abhijeet-kundu" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-gold)', textDecoration: 'none', borderBottom: '1px solid var(--accent-gold)' }}>abhijeet kundu</a></p>
                                <p style={{ fontSize: 'var(--fs-body)' }}>Instagram: @abhijeetkundu14</p>
                            </div>
                            <div>
                                <h4 style={{ color: 'var(--accent-gold)', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Campus</h4>
                                <p style={{ fontSize: 'var(--fs-body)' }}>Haldia Institute of Technology</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-card"
                    >
                        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem' }}>
                            <div style={{ display: 'grid', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>FULL NAME</label>
                                <input type="text" required style={{
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    padding: '1rem',
                                    color: 'white',
                                    borderRadius: '10px',
                                    outline: 'none',
                                    fontSize: '0.9rem'
                                }} />
                            </div>
                            <div style={{ display: 'grid', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>EMAIL ADDRESS</label>
                                <input type="email" required style={{
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    padding: '1rem',
                                    color: 'white',
                                    borderRadius: '10px',
                                    outline: 'none',
                                    fontSize: '0.9rem'
                                }} />
                            </div>
                            <div style={{ display: 'grid', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>YOUR MESSAGE</label>
                                <textarea rows="4" required style={{
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    padding: '1rem',
                                    color: 'white',
                                    borderRadius: '10px',
                                    outline: 'none',
                                    fontSize: '0.9rem',
                                    resize: 'none'
                                }}></textarea>
                            </div>
                            <button type="submit" className="premium-btn" style={{ width: '100%' }}>Send Message</button>
                            {status && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', color: 'var(--accent-gold)', fontSize: '0.8rem' }}>{status}</motion.p>}
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
