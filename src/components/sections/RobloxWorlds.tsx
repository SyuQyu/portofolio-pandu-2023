'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { robloxWorlds, type RobloxWorld } from '@/contants/robloxWorlds';

/* Lusion-inspired work staging: large image plates, spare captions and native
 * Play links. The seven confirmed games and builder/scripter roles stay intact.
 * Public covers remain labelled; screenshots can be browsed when supplied.
 */
function WorldPlate({ world, visits, loading }: { world: RobloxWorld; visits?: number; loading: boolean }) {
    const ref = useRef<HTMLElement>(null);
    const reduced = useReducedMotion();
    const [imageIndex, setImageIndex] = useState(0);
    const [failed, setFailed] = useState<string | null>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const drift = useTransform(scrollYProgress, [0, 1], [18, -18]);
    const image = world.images[imageIndex];
    return (
        <motion.article ref={ref} className="roblox-work-plate" style={reduced ? undefined : { y: drift }}>
            <div className="roblox-work-image">
                <a href={world.href} target="_blank" rel="noopener noreferrer" aria-label={`Play ${world.name} on Roblox (opens in a new tab)`}>
                    {failed === image.src ? <span className="roblox-cover-fallback">{world.name}</span> : (
                        <motion.div key={image.src} className="roblox-image-layer" initial={{ opacity: .65 }} animate={{ opacity: 1 }} transition={{ duration: reduced ? 0 : .4 }}>
                            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 100vw, 45vw" className="object-contain" onError={() => setFailed(image.src)} />
                        </motion.div>
                    )}
                    <span className="roblox-play-cursor" aria-hidden="true">Play<br />on Roblox ↗︎</span>
                </a>
                {world.images.length > 1 && <div className="roblox-photo-controls">
                    <button type="button" aria-label={`Previous image for ${world.name}`} onClick={() => setImageIndex(index => (index - 1 + world.images.length) % world.images.length)}>←</button>
                    <span>{imageIndex + 1} / {world.images.length}</span>
                    <button type="button" aria-label={`Next image for ${world.name}`} onClick={() => setImageIndex(index => (index + 1) % world.images.length)}>→</button>
                </div>}
            </div>
            <div className="roblox-work-caption">
                <p>{world.genre}<span>{image.kind === 'cover' ? 'Roblox cover' : 'Gameplay screenshot'}</span></p>
                <div><h3>{world.name}</h3><a href={world.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${world.name} on Roblox`}><span aria-hidden="true">↗︎</span></a></div>
                <p className="roblox-role">{world.roles.join(' · ')}</p>
                <p className="roblox-visits" title="Total Roblox visits, including repeat visits. Roblox data is cached for 10 minutes.">
                    {visits !== undefined ? <><strong>{visits.toLocaleString('en-US')}</strong> total visits</> : loading ? 'Loading visits…' : 'Visit count unavailable'}
                </p>
                <details className="roblox-work-details"><summary>About this world</summary>
                    <p>{world.description}</p><p>Published by {world.publisher}.</p>
                </details>
            </div>
        </motion.article>
    );
}

export const RobloxWorlds = () => {
    const [expanded, setExpanded] = useState(false);
    const [visits, setVisits] = useState<Record<string, number>>({});
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const controller = new AbortController();
        fetch('/api/roblox-stats', { signal: controller.signal })
            .then(response => { if (!response.ok) throw new Error('Stats unavailable'); return response.json(); })
            .then(data => { if (data.visits) setVisits(data.visits); })
            .catch(() => { /* Keep the portfolio usable when Roblox is unavailable. */ })
            .finally(() => { if (!controller.signal.aborted) setLoading(false); });
        return () => controller.abort();
    }, []);
    const reduced = useReducedMotion();
    return (
        <section id="robloxSection" className="roblox-worlds" aria-labelledby="roblox-heading">
            <div className="studio-section-intro">
                <h2 id="roblox-heading">Roblox worlds<span className="text-[var(--signal)]">.</span></h2>
                <p>Seven places to step into.<br />World building and gameplay scripting.</p>
            </div>
            <div className="roblox-work-grid">{robloxWorlds.slice(0, 4).map(world => <WorldPlate key={world.id} world={world} visits={visits[world.id]} loading={loading} />)}</div>
            <AnimatePresence initial={false}>{expanded && <motion.div id="roblox-more-worlds" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduced ? 0 : .55, ease: [.16, 1, .3, 1] }} className="roblox-more-worlds">
                <div className="roblox-work-grid">{robloxWorlds.slice(4).map(world => <WorldPlate key={world.id} world={world} visits={visits[world.id]} loading={loading} />)}</div>
            </motion.div>}</AnimatePresence>
            <button type="button" className="roblox-all-worlds" aria-expanded={expanded} aria-controls="roblox-more-worlds" onClick={() => setExpanded(value => !value)}>
                {expanded ? 'Show fewer worlds' : 'Explore all 7 worlds'} <span aria-hidden="true">{expanded ? '−' : '+'}</span>
            </button>
        </section>
    );
};
