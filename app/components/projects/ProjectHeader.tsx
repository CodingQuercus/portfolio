import ProjectCard from '@/app/components/ProjectCard';
import BackButton from './BackButton';

type ProjectHeaderProps = {
    title: string;
    /** See ProjectCard. */
    longTitle?: boolean;
    backgroundColor: string;
    description: string;
    tags: string[];
    role: string;
    year: string;
    links?: { label: string; href: string }[];
};

export default function ProjectHeader({
    title,
    longTitle,
    backgroundColor,
    description,
    tags,
    role,
    year,
    links,
}: ProjectHeaderProps) {
    return (
        <header className="flex flex-col gap-4 md:gap-5">
            <BackButton label="Back to projects" />
            <ProjectCard
                title={title}
                longTitle={longTitle}
                backgroundColor={backgroundColor}
                description={description}
                tags={tags}
                headingLevel="h1"
                variant="compact"
                role={role}
                year={year}
                links={links}
            />
        </header>
    );
}
