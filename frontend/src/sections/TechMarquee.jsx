import React from 'react';
import { motion } from 'framer-motion';

const tech = [
    'React', 'Node.js', 'Express', 'JavaScript', 'TypeScript',
    'Framer Motion', 'Tailwind CSS', 'MATLAB', 'Circuit Design',
    'PLC Programming', 'Git', 'PostgreSQL', 'Adobe XD', 'Engineering'
];

const TechMarquee = () => {
    return (
        <div style={{
            padding: '4rem 0',
            background: 'rgba(212, 175, 55, 0.02)',
            borderTop: '1px solid rgba(212, 175, 55, 0.1)',
            borderBottom: '1px solid rgba(212, 175, 55, 0.1)',
            overflow: 'hidden',
            display: 'flex',
            whiteSpace: 'nowrap'
        }}>
            <motion.div
                animate={{ x: [0, -1000] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                style={{ display: 'flex', gap: '5rem' }}
            >
                {[...tech, ...tech].map((t, i) => (
                    <span key={i} style={{
                        fontSize: '1rem',
                        fontWeight: '700',
                        letterSpacing: '0.3em',
                        textTransform: 'uppercase',
                        color: 'rgba(255, 255, 255, 0.2)'
                    }}>
                        {t}
                    </span>
                ))}
            </motion.div>
        </div>
    );
};

export default TechMarquee;
