'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

// A soft three-point wake trails the real pointer; touch keeps native behavior.
export const CustomCursor = () => {
    const reduced = useReducedMotion();
    const [enabled, setEnabled] = useState(false);
    const [visible, setVisible] = useState(false);
    const [interactive, setInteractive] = useState(false);
    const x = useMotionValue(-100), y = useMotionValue(-100);
    const leadX = useSpring(x, { stiffness: 320, damping: 29, mass: .35 });
    const leadY = useSpring(y, { stiffness: 320, damping: 29, mass: .35 });
    const tailX = useSpring(x, { stiffness: 130, damping: 24, mass: .55 });
    const tailY = useSpring(y, { stiffness: 130, damping: 24, mass: .55 });
    const endX = useSpring(x, { stiffness: 75, damping: 22, mass: .7 });
    const endY = useSpring(y, { stiffness: 75, damping: 22, mass: .7 });
    useEffect(() => {
        const media = window.matchMedia('(hover: hover) and (pointer: fine)');
        const update = () => setEnabled(media.matches && !reduced);
        update(); media.addEventListener('change', update);
        if (reduced) return () => media.removeEventListener('change', update);
        const move = (event: PointerEvent) => {
            if (event.pointerType === 'touch') return;
            x.set(event.clientX); y.set(event.clientY);
            setVisible(!(event.target as Element).closest?.('input,textarea'));
        };
        const over = (event: PointerEvent) => {
            const target = event.target as Element;
            setInteractive(!!target.closest?.('a,button,summary,[role="button"]'));
            if (target.closest?.('input,textarea')) setVisible(false);
        };
        const leave = () => setVisible(false);
        window.addEventListener('pointermove', move, { passive: true });
        window.addEventListener('pointerover', over, { passive: true });
        document.addEventListener('pointerleave', leave);
        window.addEventListener('blur', leave);
        return () => {
            media.removeEventListener('change', update);
            window.removeEventListener('pointermove', move); window.removeEventListener('pointerover', over);
            document.removeEventListener('pointerleave', leave); window.removeEventListener('blur', leave);
        };
    }, [reduced, x, y]);
    if (!enabled) return null;
    return <div className="studio-pointer-wake" aria-hidden="true">
        <motion.span className="studio-pointer-end" style={{ x: endX, y: endY }} animate={{ opacity: visible ? .16 : 0 }} />
        <motion.span className="studio-pointer-tail" style={{ x: tailX, y: tailY }} animate={{ opacity: visible ? .25 : 0 }} />
        <motion.span className="studio-pointer-lead" style={{ x: leadX, y: leadY }} animate={{ opacity: visible ? .7 : 0, scale: interactive ? 2.4 : 1 }} transition={{ duration: .25 }} />
    </div>;
};
