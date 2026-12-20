import ContactLinks from './ContactLinks';

// Plain text links: the pages above already end with buttons, so the footer
// stays quiet.
export default function Footer() {
    return (
        <footer id="contact" className="my-10 md:my-12 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
                <h2 className="type-title">Contact</h2>
                <ContactLinks />
            </div>

            <p className="type-caption">
                © {new Date().getFullYear()} Åke Flatholm
            </p>
        </footer>
    );
}
