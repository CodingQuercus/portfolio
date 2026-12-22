import ProjectKeyInsight from './ProjectKeyInsight';
import { COLUMN_GAP } from '../layoutTokens';

type Step = {
    title: string;
    paragraphs: string[];
    /** Screenshots under the text. */
    media: React.ReactNode;
    /** Takes the whole row, for steps with more than two screenshots. */
    wide?: boolean;
};

type ProjectStepsProps = {
    steps: Step[];
};

// A walkthrough inside a section: each step has a subheading and its text,
// with the screenshots for that step right below. From laptop width up two
// steps share a row, on the same gutter as the rest of the page.
export default function ProjectSteps({ steps }: ProjectStepsProps) {
    return (
        <div className={`grid grid-cols-1 lg:grid-cols-2 ${COLUMN_GAP}`}>
            {steps.map((step) => (
                <div
                    key={step.title}
                    className={`flex flex-col gap-4 md:gap-5 min-w-0 ${step.wide ? 'lg:col-span-2' : ''}`}
                >
                    <ProjectKeyInsight
                        introduction={step.title}
                        paragraphs={step.paragraphs}
                    />
                    {step.media}
                </div>
            ))}
        </div>
    );
}
