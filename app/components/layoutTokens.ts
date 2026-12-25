// Spacing shared across pages.
//
// Project pages share one column system. Text keeps a reading width (about
// 65 characters per line). Media spans the full content width: one image sits
// beside its text in a ProjectSection, and two images share a row, so they
// line up with the halves above and below. The most important screenshot on a
// page can take the full width on its own. COLUMN_GAP is the gutter between
// the halves.
export const READING_WIDTH = 'w-full max-w-[65ch]';
export const COLUMN_GAP = 'gap-4 md:gap-6 lg:gap-12';

// The header is fixed over the page, so each page starts its height plus the
// gap you see below it: 24px on phones, 32px from tablet width up.
export const PAGE_TOP =
    'pt-[calc(var(--nav-height)+1.5rem)] md:pt-[calc(var(--nav-height)+2rem)]';

// The outer column of every case study: header, then sections.
export const CASE_STUDY_PAGE = `flex flex-col gap-8 md:gap-10 min-h-screen ${PAGE_TOP}`;
