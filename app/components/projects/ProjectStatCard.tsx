type StatCardProps = {
    value: string;
    label: string;
    subtitle?: string;
};

// A figure with what it measures, as plain text.
export default function ProjectStatCard({
    value,
    label,
    subtitle,
}: StatCardProps) {
    return (
        <div className="flex flex-col gap-1">
            <p className="type-display">{value}</p>
            <p className="type-body">{label}</p>
            {subtitle && <p className="type-caption">{subtitle}</p>}
        </div>
    );
}
