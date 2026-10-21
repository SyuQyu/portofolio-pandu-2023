'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'framer-motion';

// Milestones represent the document, typography and the first rendered 3D frame.
export const IntroLoader = () => {
    const [active, setActive] = useState(true);
    const [count, setCount] = useState(0);
    const progress = useMotionValue(0);
    const fill = useTransform(progress, [0, 100], [0, 1]);

    useEffect(() => progress.on('change', value => setCount(Math.round(value))), [progress]);
    useEffect(() => {
        if (!active) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setActive(false); return; }
        const content = document.getElementById('portfolio-content');
        const previousOverflow = document.body.style.overflow;
        if (content) content.inert = true;
        document.body.style.overflow = 'hidden';
        (window as any).lenis?.stop();
        const started = performance.now();
        let fontsReady = false, sceneReady = false, disposed = false, finishing = false;
        let reveal: ReturnType<typeof setTimeout> | undefined;
        let completion: ReturnType<typeof setTimeout> | undefined;
        let tween = animate(progress, 12, { duration: .35 });
        const update = () => {
            if (disposed || finishing) return;
            if (fontsReady && sceneReady) {
                finishing = true;
                reveal = setTimeout(() => {
                    tween.stop();
                    tween = animate(progress, 100, { duration: .45, ease: [.16, 1, .3, 1] });
                    completion = setTimeout(() => setActive(false), 550);
                }, Math.max(0, 900 - (performance.now() - started)));
            } else {
                tween.stop();
                tween = animate(progress, 12 + (fontsReady ? 23 : 0) + (sceneReady ? 65 : 0), { duration: .45 });
            }
        };
        document.fonts.ready.then(() => { fontsReady = true; update(); });
        const checkScene = () => {
            if (document.querySelector('[data-scene-ready="true"]')) { sceneReady = true; update(); }
        };
        const observer = new MutationObserver(checkScene);
        observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['data-scene-ready'] });
        checkScene();
        const fallback = setTimeout(() => setActive(false), 5000);
        const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') setActive(false); };
        window.addEventListener('keydown', escape);
        return () => {
            disposed = true; tween.stop(); observer.disconnect();
            clearTimeout(fallback); clearTimeout(reveal); clearTimeout(completion);
            window.removeEventListener('keydown', escape);
            if (content) content.inert = false;
            document.body.style.overflow = previousOverflow;
            (window as any).lenis?.start();
        };
    }, [active, progress]);

    return <>
        <noscript><style>{'.portfolio-loader{display:none!important}'}</style></noscript>
        <AnimatePresence onExitComplete={() => {
            document.documentElement.dataset.introComplete = 'true';
            window.dispatchEvent(new Event('portfolio:intro-complete'));
        }}>{active && <motion.div className="portfolio-loader"
            exit={{ clipPath: 'inset(0 0 100% 0 round 0 0 28px 28px)' }}
            transition={{ duration: .8, ease: [.76, 0, .24, 1] }}>
            <div className="portfolio-loader-top"><span>Pandu Utomo</span><button type="button" onClick={() => setActive(false)}>Skip intro <span aria-hidden="true">↗</span></button></div>
            <div className="portfolio-loader-center" aria-hidden="true">
                <span className="portfolio-loader-mark">p<span>u</span><i>•</i></span>
                <div className="portfolio-loader-track"><motion.span style={{ scaleX: fill }} /></div>
                <span className="portfolio-loader-caption">Code. Worlds. Play.</span>
            </div>
            <div className="portfolio-loader-bottom"><span className="portfolio-loader-count" aria-hidden="true">{String(count).padStart(3, '0')}<small>%</small></span><span role="status">Preparing your experience</span></div>
        </motion.div>}</AnimatePresence>
    </>;
};
