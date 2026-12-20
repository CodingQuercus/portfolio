import ProjectStatCard from './ProjectStatCard';
import { COLUMN_GAP } from '../layoutTokens';

type StatItem = {
    value: string;
    label: string;
    subtitle?: string;
};

type ProjectStatRowProps = {
    stats: StatItem[];
};

export default function ProjectStatRow({ stats }: ProjectStatRowProps) {
    const cols = stats.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2';
    return (
        <div className={`grid grid-cols-1 ${cols} ${COLUMN_GAP} w-full`}>
            {stats.map((stat) => (
                <ProjectStatCard key={stat.label} {...stat} />
            ))}
        </div>
    );
}
