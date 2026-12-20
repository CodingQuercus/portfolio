'use client';
import Image, { StaticImageData } from 'next/image';
import { ExternalLink } from 'lucide-react';
import PillButton from './PillButton';
import { CARD_TEXT } from './cardText';

type ProjectCardProps = {
    title: string;
    backgroundColor: string;
    description: string;
    tags: string[];
    href?: string;
    headingLevel?: 'h1' | 'h2' | 'h3';
    mockupImage?: StaticImageData;
    mockupAlt?: string;
    variant?: 'default' | 'compact';
    /** A title of several words on a project page (the thesis) is set one
        size down, so it doesn't fill a phone screen. */
    longTitle?: boolean;
    /** Shown under the title on project pages. */
    role?: string;
    year?: string;
    /** External links (live demo, code, thesis), shown as text links on project pages. */
    links?: { label: string; href: string }[];
};

// Text link on the card colour: underlined in the card's own text colour.
const CARD_LINK =
    'underline decoration-1 underline-offset-4 decoration-current/40 hover:decoration-current transition-colors duration-300';

export default function ProjectCard({
    title,
    backgroundColor,
    description,
    tags,
    href,
    headingLevel = 'h3',
    mockupImage,
    mockupAlt = '',
    variant = 'default',
    longTitle = false,
    role,
    year,
    links,
}: ProjectCardProps) {
    const Heading = headingLevel;
    const isCompact = variant === 'compact';

    return (
        <div
            className="flex flex-col gap-6 rounded-3xl p-5 md:p-6"
            style={{ backgroundColor, color: CARD_TEXT }}
        >
            {isCompact ? (
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                        <Heading
                            className={`${longTitle ? 'type-title' : 'type-display'} w-full`}
                        >
                            {title}
                        </Heading>
                        {(role || year) && (
                            <p className="type-body">
                                {[role, year].filter(Boolean).join(', ')}
                            </p>
                        )}
                    </div>
                    <p className="type-body w-full lg:w-5/6">{description}</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
                    <div className="flex flex-col gap-2">
                        <Heading className="type-heading w-full">
                            {title}
                        </Heading>
                        <p className="type-body w-full">{description}</p>
                    </div>
                    <div className="rounded-2xl overflow-hidden aspect-video flex items-center justify-center">
                        {mockupImage ? (
                            <Image
                                src={mockupImage}
                                alt={mockupAlt}
                                width={600}
                                height={400}
                                loading="eager"
                                className="w-full h-full object-cover object-top"
                            />
                        ) : (
                            <div className="w-full h-full" />
                        )}
                    </div>
                </div>
            )}

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-current/20 pt-4 mt-auto">
                <ul
                    className="flex flex-row flex-wrap gap-x-4 gap-y-2 md:max-w-[60%]"
                    aria-label="Project tags"
                >
                    {tags.map((tag) => (
                        <li key={tag} className="type-small">
                            {tag}
                        </li>
                    ))}
                </ul>
                {links && links.length > 0 && (
                    <ul className="flex flex-row flex-wrap gap-x-4 gap-y-2 shrink-0">
                        {links.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex flex-row items-center gap-1 type-small"
                                >
                                    <span className={CARD_LINK}>
                                        {link.label}
                                    </span>
                                    <ExternalLink
                                        size={14}
                                        aria-hidden="true"
                                    />
                                    <span className="sr-only">
                                        (opens in new tab)
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
                {href && (
                    <PillButton
                        arrow="right"
                        href={href}
                        variant="inverse"
                        ariaLabel={`Explore project: ${title}`}
                        className="shrink-0 self-end md:self-auto"
                    >
                        Explore project
                    </PillButton>
                )}
            </div>
        </div>
    );
}
