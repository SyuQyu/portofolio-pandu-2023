'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export const TypingTitle = ({ lines }: { lines: string[] }) => {
    const total = lines.join('').length;
    const [count, setCount] = useState(total);
    const reduced = useReducedMotion();
    useEffect(() => {
        if (reduced) { setCount(total); return; }
        setCount(0);
        let timer: ReturnType<typeof setInterval> | undefined;
        const start = () => {
            if (timer) return;
            let typed = 0;
            timer = setInterval(() => {
                typed += 1; setCount(typed);
                if (typed >= total) clearInterval(timer);
            }, 28);
        };
        if (document.documentElement.dataset.introComplete === 'true') start();
        window.addEventListener('portfolio:intro-complete', start);
        return () => { clearInterval(timer); window.removeEventListener('portfolio:intro-complete', start); };
    }, [reduced, total]);
    let offset = 0;
    return <h1 aria-label={lines.join(' ')} data-typing={count < total}>
        {lines.map((line, index) => {
            const local = Math.max(0, Math.min(line.length, count - offset));
            const cursor = count < total && count >= offset && (count < offset + line.length || index === lines.length - 1);
            offset += line.length;
            return <span className="studio-typed-line" key={line} aria-hidden="true">
                <span className="studio-type-measure">{line}</span>
                <span className="studio-type-ink">{line.slice(0, local)}{cursor && <span className="studio-type-caret" />}</span>
            </span>;
        })}
    </h1>;
};
