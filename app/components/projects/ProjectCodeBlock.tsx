type ProjectCodeBlockProps = {
    code: string;
    description?: string;
};

// Shown in full from laptop width up, where it sits beside screenshots. On
// smaller screens it scrolls inside its own box so a long sample doesn't
// take over the page.
export default function ProjectCodeBlock({
    code,
    description,
}: ProjectCodeBlockProps) {
    return (
        <figure className="flex flex-col gap-2 w-full min-w-0">
            {/* Focusable so keyboard users can scroll the code. */}
            <pre
                tabIndex={0}
                aria-label={description ?? 'Code example'}
                className="rounded-2xl bg-surface p-4 md:p-6 lg:px-5 overflow-auto max-h-[28rem] lg:max-h-none text-sm lg:text-[13px] leading-relaxed"
            >
                <code>{code}</code>
            </pre>
            {description && (
                <figcaption className="type-caption">{description}</figcaption>
            )}
        </figure>
    );
}
