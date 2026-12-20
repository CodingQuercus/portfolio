import { COLUMN_GAP } from '../layoutTokens';

type ProjectImageRowProps = {
    children: React.ReactNode;
};

// Two ProjectImages side by side from laptop width up, on the same columns as
// a section with an image beside its text.
export default function ProjectImageRow({ children }: ProjectImageRowProps) {
    return (
        <div className={`grid grid-cols-1 lg:grid-cols-2 ${COLUMN_GAP}`}>
            {children}
        </div>
    );
}
