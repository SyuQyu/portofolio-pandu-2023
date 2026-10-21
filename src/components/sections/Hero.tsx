'use client';

/* THESIS: One screen is one composition: identity, short statement, immersive art.
 * WORLD: Lavender paper, graphite, cobalt; lacquered volumetric connectors.
 * STORY: A creative developer whose medium is web, 3D and playable worlds.
 * FIRST VIEWPORT: At 1440px, the 36px statement begins at x403/y50; the stage
 * begins at y200, spans 90vw, and ends 50px above the fold. No demo-control row.
 * FORM: Owner-requested closer Lusion staging, independently authored geometry,
 * explicit pointer input, spatial spring response and a large scroll sequence.
 */
import { useCallback, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion, useInView, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { scrollToSection } from '@/components/SmoothScroll';
import type { SculptureInput } from './HeroScene';
import { TypingTitle } from '@/components/ui/TypingTitle';

const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false });
const TITLE = ['I build web experiences,', '3D worlds and games', 'that bring ideas to life.'];

export const Hero = () => {
    const [sceneReady, setSceneReady] = useState(false);
    const [sceneFailed, setSceneFailed] = useState(false);
    const [impulse, setImpulse] = useState(0);
    const root = useRef<HTMLElement>(null);
    const stage = useRef<HTMLDivElement>(null);
    const scroll = useRef(0);
    const input = useRef<SculptureInput>({ x: 0, y: 0, active: false, pressed: false, dragX: 0, dragY: 0 });
    const { scrollYProgress } = useScroll({ target: root, offset: ['start start', 'end start'] });
    useMotionValueEvent(scrollYProgress, 'change', value => { scroll.current = value; });
    const stageScale = useTransform(scrollYProgress, [0, .6], [1, 1.035]);
    const titleY = useTransform(scrollYProgress, [0, .5], [0, -32]);
    const visible = useInView(stage, { margin: '100px' });
    const reduce = useReducedMotion();
    const ready = useCallback(() => setSceneReady(true), []);
    const failed = useCallback(() => { setSceneReady(false); setSceneFailed(true); }, []);
    const updatePointer = (event: React.PointerEvent<HTMLDivElement>) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
        const y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
        if (input.current.pressed) {
            input.current.dragX += (x - input.current.x) * .75;
            input.current.dragY -= (y - input.current.y) * .5;
        }
        input.current.x = x; input.current.y = y; input.current.active = true;
    };
    const discover = (event: React.MouseEvent<HTMLAnchorElement>) => { event.preventDefault(); scrollToSection('#portofolioSection'); };

    return (
        <section ref={root} id="homeSection" className="studio-opening" aria-label="Pandu Utomo portfolio">
            <motion.div className="studio-intro" style={reduce ? undefined : { y: titleY }}>
                <TypingTitle lines={TITLE} />
            </motion.div>

            <motion.div ref={stage} data-scene-ready={sceneReady || sceneFailed} style={reduce ? undefined : { scale: stageScale }} className="studio-stage"
                onPointerMove={updatePointer}
                onPointerDown={event => { updatePointer(event); input.current.pressed = true; }}
                onPointerUp={() => { input.current.pressed = false; }}
                onPointerCancel={() => { input.current.pressed = false; input.current.active = false; }}
                onPointerLeave={() => { input.current.active = false; input.current.pressed = false; }}>
                {!sceneReady && <Image src="/image/featured/corridor.webp" alt="Architectural corridor, modelled and rendered by Pandu Utomo."
                    fill priority sizes="90vw" className="object-cover" />}
                {!sceneFailed && <HeroScene active={visible} reducedMotion={!!reduce} onReady={ready} onFailure={failed} impulse={impulse} scroll={scroll} input={input} />}
            </motion.div>

            <div className="studio-stage-footer">
                <button type="button" className="studio-registration" aria-label={sceneFailed ? 'Retry interactive sculpture' : 'Rearrange sculpture'} title="Rearrange sculpture"
                    onClick={() => { if (sceneFailed) { setSceneFailed(false); setSceneReady(false); } else setImpulse(value => value + 1); }}>+</button>
                <span className="studio-registration" aria-hidden="true">+</span>
                <a href="#portofolioSection" onClick={discover}>Scroll to explore</a>
                <span className="studio-registration" aria-hidden="true">+</span>
                <span className="studio-registration" aria-hidden="true">+</span>
            </div>

            <div className="studio-manifesto">
                <h2 aria-label="Ideas made tangible. Worlds brought to life.">
                    {['Ideas made tangible.', 'Worlds brought to life.'].map((line, index) => <span className="studio-title-mask" key={line} aria-hidden="true">
                        <motion.span initial={{ y: reduce ? 0 : '85%', opacity: .5 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: .2 }}
                            transition={{ duration: 1.1, delay: index * .13, ease: [.16, 1, .3, 1] }}>{line}</motion.span>
                    </span>)}
                </h2>
                <div className="studio-manifesto-bottom"><p>From a working product to a world you can step into.<br />Code, 3D and play — made to work together.</p>
                    <a href="#portofolioSection" onClick={discover}>Explore selected work <span aria-hidden="true">↗︎</span></a>
                </div>
            </div>
        </section>
    );
};
