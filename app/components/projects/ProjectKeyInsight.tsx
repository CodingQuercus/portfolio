import { READING_WIDTH } from './readingWidth';
type ProjectKeyInsightProps = {
    introduction: string;
    paragraphs: string[];
};

// A point worth its own heading inside a section: a subheading and its text,
// with no box around it.
export default function ProjectKeyInsight({
    introduction,
    paragraphs,
}: ProjectKeyInsightProps) {
    return (
        <div className={`flex flex-col gap-2 ${READING_WIDTH}`}>
            <h3 className="type-case-subtitle">{introduction}</h3>
            <div className="flex flex-col gap-3">
                {paragraphs.map((paragraph, i) => (
                    <p key={i} className="type-reading">
                        {paragraph}
                    </p>
                ))}
            </div>
        </div>
    );
}
