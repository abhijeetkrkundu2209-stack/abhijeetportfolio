import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import TechMarquee from './sections/TechMarquee'
import './index.css'

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.pageYOffset / totalScroll) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="app-container">
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      {/* Custom Cursor */}
      <div
        className="custom-cursor"
        style={{
          transform: `translate(${mousePos.x - 10}px, ${mousePos.y - 10}px)`
        }}
      />

      <nav style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 1000,
        padding: '2.5rem 0',
        background: 'rgba(5, 5, 5, 0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(212, 175, 55, 0.05)'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: '700', fontFamily: 'var(--font-header)', letterSpacing: '0.05em' }}>
            A<span className="premium-gradient">K</span>K
          </div>
          <ul style={{ display: 'flex', gap: '4rem', fontSize: '0.8rem', fontWeight: '600', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <main>
        <div id="home" className="dual-tone-dark">
          <Hero />
        </div>

        <TechMarquee />

        <div id="about" className="dual-tone-muted">
          <section style={{ padding: '15rem 0' }}>
            <div className="container">
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '8rem', alignItems: 'center' }}>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <h2 className="premium-gradient" style={{ fontSize: '4rem', marginBottom: '3rem', lineHeight: '1.2' }}>Architecting the <br />Future of Systems</h2>
                  <p style={{ fontSize: '1.3rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.8', fontWeight: '300' }}>
                    Pursuing Electrical Engineering at <strong>Haldia Institute of Technology</strong>, I found my true passion at the intersection of power and logic.
                    Since my first year, I've been refining the craft of development to build experiences that don't just work, but inspire.
                  </p>
                  <div style={{ width: '100px', height: '2px', background: 'var(--accent-gold)', marginBottom: '2rem' }}></div>
                  <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                    "Engineering is not just about solving problems; it's about creating harmony in complex systems."
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="glass-card"
                  style={{ position: 'relative', overflow: 'hidden' }}
                >
                  <div style={{ fontSize: '1.5rem', marginBottom: '2rem', color: 'var(--accent-gold)', fontWeight: '600' }}>Quick Facts</div>
                  <ul style={{ display: 'grid', gap: '2rem' }}>
                    <li>
                      <div style={{ fontSize: '0.7rem', color: 'var(--accent-gold)', letterSpacing: '0.1em', marginBottom: '0.3rem' }}>LOCATION</div>
                      <div style={{ fontSize: '1.1rem' }}>Haldia / Jamshedpur</div>
                    </li>
                    <li>
                      <div style={{ fontSize: '0.7rem', color: 'var(--accent-gold)', letterSpacing: '0.1em', marginBottom: '0.3rem' }}>EDUCATION</div>
                      <div style={{ fontSize: '1.1rem' }}>B.Tech Electrical Eng.</div>
                    </li>
                    <li>
                      <div style={{ fontSize: '0.7rem', color: 'var(--accent-gold)', letterSpacing: '0.1em', marginBottom: '0.3rem' }}>EXPERIENCE</div>
                      <div style={{ fontSize: '1.1rem' }}>3+ Years Coding</div>
                    </li>
                  </ul>
                </motion.div>
              </div>
            </div>
          </section>
        </div>

        <div id="skills" className="dual-tone-dark">
          <Skills />
        </div>

        <div id="experience" className="dual-tone-muted">
          <Experience />
        </div>

        <div id="projects" className="dual-tone-dark">
          <Projects />
        </div>

        <div id="contact" className="dual-tone-accent">
          <Contact />
        </div>
      </main>

      <footer style={{ padding: '8rem 0', textAlign: 'center', borderTop: '1px solid rgba(255, 255, 255, 0.03)' }}>
        <div className="container">
          <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2rem' }}>A<span className="premium-gradient">K</span>K</div>
          <p style={{ color: 'var(--text-secondary)', letterSpacing: '0.3em', fontSize: '0.7rem', textTransform: 'uppercase' }}>
            © 2024 Crafted with Precision by Abhijeet Kumar Kundu
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
