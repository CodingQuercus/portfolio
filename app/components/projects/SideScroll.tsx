'use client';

import { useEffect, useRef, useState } from 'react';

type SideScrollProps = {
    /** Read out when the row gets keyboard focus. */
    label: string;
    className?: string;
    children: React.ReactNode;
};

// A row that scrolls sideways when it is wider than the screen. Only then can
// it take keyboard focus, so arrow keys scroll it; when everything fits there
// is no empty tab stop.
export default function SideScroll({
    label,
    className = '',
    children,
}: SideScrollProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [scrolls, setScrolls] = useState(false);

    useEffect(() => {
        const row = ref.current;
        if (!row) return;
        const check = () => setScrolls(row.scrollWidth > row.clientWidth + 1);
        check();
        const observer = new ResizeObserver(check);
        observer.observe(row);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={className}
            tabIndex={scrolls ? 0 : undefined}
            role={scrolls ? 'group' : undefined}
            aria-label={scrolls ? label : undefined}
        >
            {children}
        </div>
    );
}
