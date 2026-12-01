'use client';
import { lazy, ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navigation } from '@/components/sections/Navigation';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { SmoothScroll } from '@/components/SmoothScroll';
import { IntroLoader } from '@/components/loader/IntroLoader';
import { ScrollOrbit } from '@/components/ui/ScrollOrbit';
import { CustomCursor } from '@/components/ui/CustomCursor';

const Footer = lazy(() => import('./layouts/footer/footer'));

export default function DefaultLayout({ children }: { children: ReactNode }) {
    return (
        <MotionConfig reducedMotion="user">
            <SmoothScroll>
                <IntroLoader />
                <CustomCursor />
                <div id="portfolio-content">
                <ScrollOrbit />
                <ScrollProgress />
                <Navigation />
                <main className="main">{children}</main>
                <Footer />
                </div>
            </SmoothScroll>
        </MotionConfig>
    );
}
