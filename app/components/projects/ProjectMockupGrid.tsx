import Image, { StaticImageData } from 'next/image';

import { COLUMN_GAP } from '../layoutTokens';
import LoopingVideo from './LoopingVideo';

export type Mockup = {
    src: StaticImageData;
    alt: string;
    caption?: string;
    /** A looping recording to show instead, with src as its still image. */
    video?: string;
};

type MockupFigureProps = {
    mockup: Mockup;
    aspectRatio?: string;
    /** Hairline around the image, for raw screenshots and diagrams. */
    framed?: boolean;
    className?: string;
};

// One screenshot with its caption, shared by the grid below and
// ProjectPhoneStrip.
export function MockupFigure({
    mockup,
    aspectRatio,
    framed = false,
    className = '',
}: MockupFigureProps) {
    return (
        <figure className={`flex flex-col gap-2 items-center ${className}`}>
            <div
                className={`w-full rounded-2xl overflow-hidden ${framed ? 'border border-foreground/10' : ''}`}
                style={{ aspectRatio: aspectRatio ?? 'auto' }}
            >
                {mockup.video ? (
                    <LoopingVideo
                        src={mockup.video}
                        poster={mockup.src.src}
                        label={mockup.alt}
                    />
                ) : (
                    <Image
                        src={mockup.src}
                        alt={mockup.alt}
                        className="w-full h-full object-cover"
                    />
                )}
            </div>
            {mockup.caption && (
                <figcaption className="type-caption text-center">
                    {mockup.caption}
                </figcaption>
            )}
        </figure>
    );
}

type ProjectMockupGridProps = {
    mockups: Mockup[];
    /** Columns from tablet width up. On phones 2 stack into one column and
        3 stay in one row, so the third never sits alone on a row. */
    cols?: 2 | 3;
    /** Hairline around each image, for raw screenshots and diagrams. */
    framed?: boolean;
};

// Screenshots and diagrams in a grid. Phone screenshots use ProjectPhoneStrip.
export default function ProjectMockupGrid({
    mockups,
    cols = 2,
    framed = false,
}: ProjectMockupGridProps) {
    // Two columns share the page's gutter so they line up with sections
    // that have an image beside the text; three sit closer together.
    const gridClass =
        cols === 2
            ? `grid-cols-1 md:grid-cols-2 ${COLUMN_GAP}`
            : 'grid-cols-3 gap-3 md:gap-6';

    return (
        <div className={`grid ${gridClass} w-full`}>
            {mockups.map((mockup) => (
                <MockupFigure
                    key={mockup.src.src}
                    mockup={mockup}
                    framed={framed}
                />
            ))}
        </div>
    );
}
