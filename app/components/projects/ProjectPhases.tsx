import { type LucideIcon } from 'lucide-react';
import { CARD_TEXT } from '@/app/components/cardText';
import { READING_WIDTH } from './readingWidth';

type Phase = {
    name: string;
    /** Background of the phase tile; keep at least 4.5:1 against CARD_TEXT. */
    color: string;
    Icon: LucideIcon;
    title: string;
    information: string;
};

type ProjectPhasesProps = {
    label: string;
    phases: Phase[];
    /** The last two phases were repeated, drawn with an arrowhead at both ends. */
    loopLast?: boolean;
};

// Arrowhead drawn to meet the end of a connector line.
function ArrowHead({ up = false }: { up?: boolean }) {
    return (
        <svg
            width="12"
            height="7"
            viewBox="0 0 12 7"
            aria-hidden="true"
            className={up ? 'rotate-180' : undefined}
        >
            <path
                d="M1 1 L6 6 L11 1"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

// A process read row by row: each phase tile on the left with what happened
// in that phase beside it. A line runs from each tile down to the next, so it
// stretches with however much text the step has. Line and arrowhead overlap
// where they meet, so they use a solid colour; a see-through one would come
// out darker at the overlap.
export default function ProjectPhases({
    label,
    phases,
    loopLast = false,
}: ProjectPhasesProps) {
    return (
        <ol aria-label={label} className="flex flex-col list-none">
            {phases.map((phase, i) => {
                const isLast = i === phases.length - 1;
                const loops = loopLast && i === phases.length - 2;
                return (
                    <li
                        key={phase.name}
                        className="grid grid-cols-[5.5rem_1fr] md:grid-cols-[8rem_1fr] gap-x-4 md:gap-x-8"
                    >
                        <div className="flex flex-col items-center">
                            <div
                                className="flex flex-col items-center justify-center gap-1.5 w-full h-16 md:h-20 rounded-xl"
                                style={{
                                    backgroundColor: phase.color,
                                    color: CARD_TEXT,
                                }}
                            >
                                <phase.Icon size={20} aria-hidden="true" />
                                <span className="text-xs md:text-sm font-semibold">
                                    {phase.name}
                                </span>
                            </div>
                            {!isLast && (
                                <div
                                    aria-hidden="true"
                                    className="flex flex-1 flex-col items-center min-h-10 py-1.5 text-[color-mix(in_srgb,var(--foreground)_40%,var(--background))]"
                                >
                                    {loops && <ArrowHead up />}
                                    <div
                                        className={`w-[1.5px] flex-1 bg-current ${loops ? '-mt-[6px]' : ''} -mb-[6px]`}
                                    />
                                    <ArrowHead />
                                </div>
                            )}
                        </div>
                        <div
                            className={`flex flex-col gap-1 ${READING_WIDTH} ${isLast ? '' : 'pb-6'}`}
                        >
                            <h3 className="type-case-subtitle">
                                {phase.title}
                            </h3>
                            <p className="type-reading">{phase.information}</p>
                            {loopLast && isLast && (
                                <p className="sr-only">
                                    Prototype and test were repeated in rounds.
                                </p>
                            )}
                        </div>
                    </li>
                );
            })}
        </ol>
    );
}
