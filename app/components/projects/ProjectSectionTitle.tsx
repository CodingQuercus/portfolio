type SectionTitleProps = {
    title: string;
};

export default function ProjectSectionTitle({ title }: SectionTitleProps) {
    return <h2 className="type-heading">{title}</h2>;
}
