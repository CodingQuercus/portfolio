import { MockupFigure, type Mockup } from './ProjectMockupGrid';
import SideScroll from './SideScroll';

type ProjectPhoneStripProps = {
    phones: Mockup[];
    /** Width to height of each screenshot. Defaults to the first screenshot's
        own shape, so a set taken on one device is never cropped. Set it when
        a row mixes devices, so every phone still has the same size. */
    aspectRatio?: string;
    /** Hairline around each phone, for raw screenshots without a device frame. */
    framed?: boolean;
};

// Phone screenshots in a row. Every phone has the same largest size, so a row
// never grows taller than about half a laptop screen however few phones it
// has, and the gap between phones is the same in every row. A row starts at
// the left edge, in line with the text above; beside text in a
// ProjectSection it is centred in its column instead (the phone-strip class
// is how ProjectSection finds it). Below laptop width the row scrolls
// sideways, with the next phone showing at the edge, instead of stacking two
// to a row down the page.
export default function ProjectPhoneStrip({
    phones,
    aspectRatio,
    framed = false,
}: ProjectPhoneStripProps) {
    const [first] = phones;
    const ratio = aspectRatio ?? `${first.src.width}/${first.src.height}`;
    return (
        <SideScroll
            label="Screenshots"
            className="phone-strip flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory lg:overflow-visible"
        >
            {phones.map((phone) => (
                <MockupFigure
                    key={phone.src.src}
                    mockup={phone}
                    aspectRatio={ratio}
                    framed={framed}
                    className="shrink-0 snap-start w-[40%] md:w-44 lg:w-auto lg:flex-1 lg:min-w-0 lg:max-w-52"
                />
            ))}
        </SideScroll>
    );
}
