'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export const ScrollOrbit = () => {
    const { scrollYProgress } = useScroll();
    const length = useTransform(scrollYProgress, [0, .08, .65, 1], [0, .08, .85, 1]);
    const rotation = useTransform(scrollYProgress, [0, 1], [-28, 55]);
    const sweepOpacity = useTransform(scrollYProgress, [0, .08, .25, .48, .68, 1], [0, 0, .23, .12, .23, .1]);
    const sweepTurn = useTransform(scrollYProgress, [0, 1], [18, -42]);
    const sweepY = useTransform(scrollYProgress, [0, 1], [75, -90]);
    const sweepLength = useTransform(scrollYProgress, [.06, .6], [0, 1]);
    const loopLength = useTransform(scrollYProgress, [.18, .85], [0, 1]);
    const loopTurn = useTransform(scrollYProgress, [0, 1], [-12, 28]);
    const ribbonLength = useTransform(scrollYProgress, [.3, .9], [0, 1]);
    const reduced = useReducedMotion();
    if (reduced) return null;
    return <div className="studio-atmosphere" aria-hidden="true"><div className="studio-scroll-orbit">
        <motion.svg viewBox="0 0 600 720" fill="none" style={{ rotate: rotation }}>
            <motion.path d="M -80 670 C 40 600 430 590 480 350 C 520 150 345 45 190 115 C 25 190 70 420 235 445 C 395 470 470 275 350 200 C 260 142 155 218 185 315 C 202 366 265 388 308 348"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" style={{ pathLength: length }} />
        </motion.svg>
    </div>
        <motion.svg className="studio-corner-sweep" viewBox="0 0 500 540" fill="none" style={{ opacity: sweepOpacity, rotate: sweepTurn, y: sweepY }}>
            <motion.path d="M 490 -65 C 210 -20 40 110 55 285 C 70 470 330 520 415 355 C 480 220 340 105 225 175 C 140 225 165 345 255 365"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" style={{ pathLength: sweepLength }} />
        </motion.svg>
        <motion.svg className="studio-right-loop" viewBox="0 0 520 620" fill="none" style={{ rotate: loopTurn }}>
            <motion.path d="M 575 625 C 275 650 40 500 90 305 C 130 135 390 90 435 245 C 475 385 235 500 170 370 C 105 240 280 40 565 -55"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" style={{ pathLength: loopLength }} />
        </motion.svg>
        <svg className="studio-scroll-ribbon" viewBox="0 0 360 900" fill="none">
            <motion.path d="M 350 -60 C 50 40 60 200 235 295 C 440 410 250 520 115 540 C -60 570 35 785 305 945" stroke="currentColor" strokeWidth="1.5" style={{ pathLength: ribbonLength }} />
        </svg>
    </div>;
};
