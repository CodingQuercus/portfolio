import ProjectSectionTitle from './ProjectSectionTitle';
import { COLUMN_GAP } from '../layoutTokens';

type SectionProps = {
    title: string;
    children: React.ReactNode;
    /** Shown beside the text from laptop width up, below it on smaller screens. */
    media?: React.ReactNode;
    /** Puts the media on the left on wide screens; the text still comes first on phones. */
    mediaFirst?: boolean;
    /** Full width under the text and media, so the two columns stay close in height. */
    below?: React.ReactNode;
};

// The title sits closer to its text than the blocks inside a section sit to
// each other, so it reads as the heading of what follows. Beside media the
// text is centred, since it is usually the shorter of the two columns.
export default function ProjectSection({
    title,
    children,
    media,
    mediaFirst = false,
    below,
}: SectionProps) {
    const text = (
        <div className="flex flex-col gap-2">
            <ProjectSectionTitle title={title} />
            <div className="flex flex-col gap-4 md:gap-5">{children}</div>
        </div>
    );

    if (!media) return text;

    const split = (
        <div
            className={`grid grid-cols-1 lg:grid-cols-2 items-start lg:items-center ${COLUMN_GAP}`}
        >
            {text}
            {/* Phone strips are centred in this column, not left-aligned. */}
            <div
                className={`lg:[&>.phone-strip]:justify-center ${mediaFirst ? 'lg:order-first' : ''}`}
            >
                {media}
            </div>
        </div>
    );

    if (!below) return split;

    return (
        <div className="flex flex-col gap-6 md:gap-8">
            {split}
            {below}
        </div>
    );
}
