import { Children } from 'react';
import { COLUMN_GAP } from '../layoutTokens';

type ProjectColumnsProps = {
    children: React.ReactNode;
};

// Puts two or three blocks (such as ProjectKeyInsights) side by side from
// laptop width up, on the same gutter as the rest of the page. The extra top
// margin keeps their subheadings from crowding a section title above.
export default function ProjectColumns({ children }: ProjectColumnsProps) {
    const cols =
        Children.count(children) >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2';
    return (
        <div
            className={`grid grid-cols-1 ${cols} items-start mt-2 ${COLUMN_GAP}`}
        >
            {children}
        </div>
    );
}
