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
        <section id="contact" style={{ padding: '10rem 0' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="premium-gradient" style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>Let's Connect</h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '3rem', maxWidth: '500px' }}>
                            Have a project in mind or just want to discuss the future of technology? My door is always open.
                        </p>

                        <div style={{ display: 'grid', gap: '2rem' }}>
                            <div>
                                <h4 style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Direct Line</h4>
                                <p style={{ fontSize: '1.2rem' }}>+91 9110114343</p>
                            </div>
                            <div>
                                <h4 style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Digital Presence</h4>
                                <p style={{ fontSize: '1.2rem' }}>LinkedIn: <a href="https://linkedin.com/in/abhijeet-kundu" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-gold)', textDecoration: 'none', borderBottom: '1px solid var(--accent-gold)' }}>abhijeet kundu</a></p>
                                <p style={{ fontSize: '1.2rem' }}>Instagram: @abhijeetkundu14</p>
                            </div>
                            <div>
                                <h4 style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Campus</h4>
                                <p style={{ fontSize: '1.2rem' }}>Haldia Institute of Technology</p>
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
                                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>FULL NAME</label>
                                <input type="text" required style={{
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    padding: '1rem',
                                    color: 'white',
                                    borderRadius: '10px'
                                }} />
                            </div>
                            <div style={{ display: 'grid', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>EMAIL ADDRESS</label>
                                <input type="email" required style={{
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    padding: '1rem',
                                    color: 'white',
                                    borderRadius: '10px'
                                }} />
                            </div>
                            <div style={{ display: 'grid', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>YOUR MESSAGE</label>
                                <textarea rows="4" required style={{
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    padding: '1rem',
                                    color: 'white',
                                    borderRadius: '10px'
                                }}></textarea>
                            </div>
                            <button type="submit" className="premium-btn" style={{ width: '100%' }}>Send Message</button>
                            {status && <p style={{ textAlign: 'center', color: 'var(--accent-gold)', fontSize: '0.9rem' }}>{status}</p>}
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
