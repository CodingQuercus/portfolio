import ProjectKeyInsight from './ProjectKeyInsight';

type Step = {
    title: string;
    paragraphs: string[];
    /** Screenshots under the text, full width. */
    media: React.ReactNode;
};

type ProjectStepsProps = {
    steps: Step[];
};

// A walkthrough inside a section: each step has a subheading and its text,
// with the screenshots for that step right below.
export default function ProjectSteps({ steps }: ProjectStepsProps) {
    return (
        <div className="flex flex-col gap-6 md:gap-8">
            {steps.map((step) => (
                <div key={step.title} className="flex flex-col gap-4 md:gap-5">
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
