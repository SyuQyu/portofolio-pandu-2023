'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { scrollToSection } from '@/components/SmoothScroll';

const ITEMS = [
    { name: 'Selected work', href: '#portofolioSection' },
    { name: 'Roblox worlds', href: '#robloxSection' },
    { name: '3D & rendering', href: '#playgroundSection' },
    { name: 'About me', href: '#aboutMeSection' },
    { name: 'Experience', href: '#experienceSection' },
    { name: 'Contact', href: '#contactSection' },
];

export const Navigation = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const header = useRef<HTMLElement>(null);
    const toggle = useRef<HTMLButtonElement>(null);
    const reduce = useReducedMotion();
    useEffect(() => {
        const update = () => setScrolled(window.scrollY > (window.innerWidth <= 760 ? 24 : 160));
        update(); window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
    }, []);
    useEffect(() => {
        if (!open) return;
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const lenis = (window as any).lenis;
        lenis?.stop();
        const keydown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
            if (event.key !== 'Tab') return;
            const controls = Array.from(header.current?.querySelectorAll<HTMLElement>('a,button') || []).filter(el => el.getClientRects().length > 0);
            const first = controls[0], last = controls[controls.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
        };
        window.addEventListener('keydown', keydown);
        return () => { document.body.style.overflow = overflow; lenis?.start(); window.removeEventListener('keydown', keydown); };
    }, [open]);
    const go = (event: React.MouseEvent<HTMLAnchorElement>, target: string) => {
        event.preventDefault(); setOpen(false);
        if (open) toggle.current?.focus({ preventScroll: true });
        (window as any).lenis?.start();
        requestAnimationFrame(() => scrollToSection(target));
    };
    return (
        <header ref={header} className="studio-header" data-scrolled={scrolled} data-open={open} role={open ? 'dialog' : undefined} aria-modal={open ? true : undefined} aria-label={open ? 'Portfolio menu' : undefined}>
            <nav className="studio-nav" aria-label="Main navigation">
                <a className="studio-wordmark" href="#homeSection" onClick={e => go(e, '#homeSection')}>Pandu Utomo</a>
                <div className="studio-nav-actions">
                    <ThemeToggle />
                    <a className="studio-contact-pill" href="#contactSection" onClick={e => go(e, '#contactSection')}>Let&apos;s talk <span aria-hidden="true">•</span></a>
                    <button ref={toggle} type="button" className="studio-menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="studio-mobile-menu" onClick={() => setOpen(!open)}>
                        {open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '−' : '••'}</span>
                    </button>
                </div>
            </nav>
            <AnimatePresence>{open && <motion.div id="studio-mobile-menu" className="studio-mobile-menu" data-lenis-prevent
                initial={reduce ? { opacity: 0 } : { clipPath: 'circle(0% at 94% 6%)' }}
                animate={reduce ? { opacity: 1 } : { clipPath: 'circle(150% at 94% 6%)' }}
                exit={reduce ? { opacity: 0 } : { clipPath: 'circle(0% at 94% 6%)' }} transition={{ duration: reduce ? .1 : .75, ease: [.76, 0, .24, 1] }}>
                <nav className="studio-menu-links" aria-label="Portfolio sections">{ITEMS.map((item, index) => <motion.a key={item.href} href={item.href} onClick={e => go(e, item.href)}
                    initial={{ opacity: 0, y: reduce ? 0 : 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduce ? 0 : .15 + index * .05, duration: .55 }}>
                    {item.name}<span aria-hidden="true">↗︎</span>
                </motion.a>)}</nav>
                <div className="studio-menu-note"><p>Have something in mind?</p><a href="mailto:pandu.utomo.2002@gmail.com">Let&apos;s make it happen ↗︎</a></div>
            </motion.div>}</AnimatePresence>
        </header>
    );
};
