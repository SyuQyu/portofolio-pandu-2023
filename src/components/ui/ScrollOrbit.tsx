'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export const ScrollOrbit = () => {
    const { scrollYProgress } = useScroll();
    const length = useTransform(scrollYProgress, [0, .08, .65, 1], [0, .08, .85, 1]);
    const rotation = useTransform(scrollYProgress, [0, 1], [-28, 55]);
    const reduced = useReducedMotion();
    if (reduced) return null;
    return <div className="studio-scroll-orbit" aria-hidden="true">
        <motion.svg viewBox="0 0 600 720" fill="none" style={{ rotate: rotation }}>
            <motion.path d="M -80 670 C 40 600 430 590 480 350 C 520 150 345 45 190 115 C 25 190 70 420 235 445 C 395 470 470 275 350 200 C 260 142 155 218 185 315 C 202 366 265 388 308 348"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" style={{ pathLength: length }} />
        </motion.svg>
    </div>;
};
