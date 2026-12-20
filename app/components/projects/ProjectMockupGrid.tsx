import Image, { StaticImageData } from 'next/image';

import { COLUMN_GAP } from '../layoutTokens';

type Mockup = {
    src: StaticImageData;
    alt: string;
    caption?: string;
};

type ProjectMockupGridProps = {
    mockups: Mockup[];
    cols?: 1 | 2 | 3 | 4 | 5 | 6;
    aspectRatio?: string;
    /** Hairline around each image, for raw screenshots and diagrams. */
    framed?: boolean;
};

export default function ProjectMockupGrid({
    mockups,
    cols = 1,
    aspectRatio,
    framed = false,
}: ProjectMockupGridProps) {
    const colClass = {
        1: 'grid-cols-1 md:grid-cols-2',
        2: 'grid-cols-1 md:grid-cols-2',
        3: 'grid-cols-2 md:grid-cols-3',
        4: 'grid-cols-2 md:grid-cols-4',
        5: 'grid-cols-2 md:grid-cols-5',
        6: 'grid-cols-2 md:grid-cols-6',
    }[cols];

    // Two columns share the page's gutter so they line up with sections
    // that have an image beside the text; phone strips sit closer together.
    const gapClass = cols <= 2 ? COLUMN_GAP : 'gap-4 md:gap-6';

    return (
        <div className={`grid ${colClass} ${gapClass} w-full`}>
            {mockups.map((mockup) => (
                <figure
                    key={mockup.src.src}
                    className="flex flex-col gap-2 items-center"
                >
                    <div
                        className={`rounded-2xl overflow-hidden ${framed ? 'border border-foreground/10' : ''}`}
                        style={{ aspectRatio: aspectRatio ?? 'auto' }}
                    >
                        <Image
                            src={mockup.src}
                            alt={mockup.alt}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    {mockup.caption && (
                        <figcaption className="type-caption text-center">
                            {mockup.caption}
                        </figcaption>
                    )}
                </figure>
            ))}
        </div>
    );
}
