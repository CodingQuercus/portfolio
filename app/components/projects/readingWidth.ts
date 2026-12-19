// Project pages share one column system. Text keeps a reading width (about
// 65 characters per line). Media spans the full content width: one image sits
// beside its text in a ProjectSection, and two images share a row, so every
// screenshot on a page is the same size and lines up with the halves above
// and below it. COLUMN_GAP is the gutter between those halves.
export const READING_WIDTH = 'w-full max-w-[65ch]';
export const COLUMN_GAP = 'gap-4 md:gap-6 lg:gap-12';
export const MEDIA_WIDTH = 'w-full lg:w-4/5';
