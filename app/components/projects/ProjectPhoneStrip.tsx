import { MockupFigure, type Mockup } from './ProjectMockupGrid';

type ProjectPhoneStripProps = {
    phones: Mockup[];
    /** Width to height of each screenshot. */
    aspectRatio?: string;
    /** Hairline around each phone, for raw screenshots without a device frame. */
    framed?: boolean;
};

// Phone screenshots in a row. Every phone has the same largest size, so a row
// never grows taller than about half a laptop screen however few phones it
// has. Four or more spread across the full width, edge to edge with the text
// above. Three or fewer are meant to sit beside text in a ProjectSection, so
// they are centred in that column. Below laptop width the row scrolls
// sideways, with the next phone showing at the edge, instead of stacking two
// to a row down the page.
export default function ProjectPhoneStrip({
    phones,
    aspectRatio = '9/19',
    framed = false,
}: ProjectPhoneStripProps) {
    const spread =
        phones.length >= 4 ? 'lg:justify-between' : 'lg:justify-center';
    return (
        <div
            className={`flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory lg:overflow-visible ${spread}`}
        >
            {phones.map((phone) => (
                <MockupFigure
                    key={phone.src.src}
                    mockup={phone}
                    aspectRatio={aspectRatio}
                    framed={framed}
                    className="shrink-0 snap-start w-[40%] md:w-44 lg:w-auto lg:flex-1 lg:min-w-0 lg:max-w-52"
                />
            ))}
        </div>
    );
}
