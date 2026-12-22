import Image, { StaticImageData } from 'next/image';

type ProjectImageProps = {
    src: StaticImageData;
    alt: string;
    caption?: string;
};

// The width is capped so the image is never taller than 90% of the screen or
// the space under the fixed header, whatever its shape, without cropping it.
export default function ProjectImage({ src, alt, caption }: ProjectImageProps) {
    // Captions are written without a full stop; alt text ends with one.
    const shown = caption ?? alt.replace(/\.$/, '');
    return (
        <figure
            className="flex flex-col gap-1 md:gap-2 w-full"
            style={{
                maxWidth: `calc(min(90dvh, 100dvh - var(--nav-height)) * ${src.width / src.height})`,
            }}
        >
            <div className="rounded-2xl overflow-hidden border border-foreground/10">
                <Image src={src} alt={alt} className="rounded-2xl w-full" />
            </div>
            <figcaption className="type-caption">{shown}</figcaption>
        </figure>
    );
}
