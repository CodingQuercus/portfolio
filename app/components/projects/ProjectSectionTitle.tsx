type SectionTitleProps = {
    title: string;
};

export default function ProjectSectionTitle({ title }: SectionTitleProps) {
    return <h2 className="type-case-title">{title}</h2>;
}
