'use client';

import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const SectionTransition = ({ children }: { children: ReactNode }) => {
    const reduced = useReducedMotion();
    return <motion.div className="studio-section-transition"
        initial={false}
        whileInView={reduced ? undefined : { scale: 1 }}
        animate={reduced ? { scale: 1 } : { scale: .95 }}
        viewport={{ amount: .025, margin: '0px 0px -5% 0px' }}
        transition={{ duration: .9, ease: [.16, 1, .3, 1] }}>
        {children}
    </motion.div>;
};
