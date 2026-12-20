import type { Metadata } from 'next';
import { PAGE_TOP } from '@/app/components/layoutTokens';

import ProjectHeader from '@/app/components/projects/ProjectHeader';
import ProjectSection from '@/app/components/projects/ProjectSection';
import ProjectParagraph from '@/app/components/projects/ProjectParagraph';
import ProjectImage from '@/app/components/projects/ProjectImage';
import ProjectImageRow from '@/app/components/projects/ProjectImageRow';
import ProjectMockupGrid from '@/app/components/projects/ProjectMockupGrid';
import ProjectKeyInsight from '@/app/components/projects/ProjectKeyInsight';
import ProjectColumns from '@/app/components/projects/ProjectColumns';

// Raw screenshots of the current app (demo account). To be replaced with device mockups.
import erImage from '@/public/maj/maj_er.png';
import schemaImage from '@/public/maj/maj_schema.png';
import startImage from '@/public/maj/v2/desktop-01-start.png';
import listImage from '@/public/maj/v2/desktop-02-applications.png';
import dateFilterImage from '@/public/maj/v2/desktop-08-date-filter.png';
import newSavedImage from '@/public/maj/v2/desktop-05-new-saved.png';
import deadlinePassedImage from '@/public/maj/v2/desktop-07-saved-deadline-passed.png';
import detailImage from '@/public/maj/v2/desktop-06-detail-events.png';
import calendarImage from '@/public/maj/v2/desktop-04-calendar.png';
import calendarAddImage from '@/public/maj/v2/desktop-09-calendar-add-event.png';
import overviewImage from '@/public/maj/v2/desktop-03-overview.png';
import mobileListImage from '@/public/maj/v2/mobile-02-applications.png';
import mobileCalendarImage from '@/public/maj/v2/mobile-04-calendar.png';
import mobileDetailImage from '@/public/maj/v2/mobile-06-detail-events.png';

export const metadata: Metadata = {
    title: 'Maj',
    description:
        "A full-stack job application tracker built with Next.js, TypeScript and Supabase, with saved jobs and deadlines, a calendar for interviews and an overview of the user's activity.",
};

export default function MajPage() {
    return (
        <article
            className={`flex flex-col gap-8 md:gap-10 min-h-screen ${PAGE_TOP}`}
        >
            <ProjectHeader
                title="Maj"
                backgroundColor="#0F766E"
                description="My application journal, a full-stack job application tracker built to solve a real problem during my own job search."
                tags={[
                    'Next.js',
                    'TypeScript',
                    'Supabase',
                    'Tailwind CSS',
                    'shadcn/ui',
                    'Recharts',
                ]}
                role="Developer & Designer"
                year="2026"
                links={[
                    {
                        label: 'Live demo',
                        href: 'https://maj.akeflatholm.com',
                    },
                    {
                        label: 'Code on GitHub',
                        href: 'https://github.com/codingquercus/maj',
                    },
                ]}
            />

            <ProjectSection
                title="Problem"
                media={<ProjectImage src={startImage} alt="Maj start page." />}
            >
                <ProjectParagraph
                    paragraphs={[
                        'I was looking for my first job after graduating, and I needed a way to keep track of where I had applied.',
                        'Spreadsheets worked but felt clunky. I decided to build something purpose-built, and use it as an opportunity to learn Next.js App Router and Supabase in a real project with auth, a database, and full CRUD.',
                        'The result is a fully responsive full-stack app, testable via a live demo account.',
                    ]}
                />
            </ProjectSection>

            <ProjectSection
                title="Data model"
                mediaFirst
                media={
                    <ProjectMockupGrid
                        mockups={[
                            {
                                src: erImage,
                                alt: 'Entity relationship diagram: a user has many applications, and an application has many contacts and many events.',
                                caption: 'Entity relationship diagram',
                            },
                            {
                                src: schemaImage,
                                alt: 'Database schema showing all fields of users, job_applications, contacts and events.',
                                caption: 'Database schema',
                            },
                        ]}
                        framed
                    />
                }
            >
                <ProjectParagraph
                    paragraphs={[
                        'The database has four tables, users, job_applications, contacts and events. Each application belongs to a user, and each contact and event belongs to an application.',
                        'Every table has Row Level Security, so a user can only read and change their own data. It is enforced by the database and not the client, so it holds even if someone modifies the frontend code.',
                    ]}
                />
            </ProjectSection>

            <ProjectSection title="Application list">
                <ProjectParagraph
                    paragraphs={[
                        'The list is where I spent most of my time, so the header with search, filters and the New application button stays in place while scrolling. I chose that over pagination, since splitting the list into pages makes it harder to scan.',
                        "The user can filter by one or more statuses and by date applied, and export the result as CSV. The status filter also lets the user hide statuses they don't want to see. For a lot of people, a growing list of rejections might create anxiety. Keeping them out of view is a small thing that might make the process feel more manageable.",
                        'On larger screens the list is a table where the role column stays pinned when scrolling sideways. On phones each application is shown as a card instead.',
                    ]}
                />
                <ProjectImageRow>
                    <ProjectImage
                        src={listImage}
                        alt="Applications list with saved jobs first, then applications by date."
                        caption="Saved jobs at the top, with how many days are left to apply"
                    />
                    <ProjectImage
                        src={dateFilterImage}
                        alt="Date applied filter open, with quick ranges and a two-month calendar."
                        caption="The date applied filter, with quick ranges or a custom start and end date"
                    />
                </ProjectImageRow>
            </ProjectSection>

            <ProjectSection title="Saving jobs before applying">
                <ProjectParagraph
                    paragraphs={[
                        'I often found a job a few days before I actually applied, and I wanted somewhere to put it in the meantime. So when the user adds a new entry, it can be saved for later instead of logged as applied.',
                        'A saved job has no date applied yet, but it has a deadline, the last day to apply. The list, calendar and overview all remind the user as the deadline gets closer. Once the user has applied, one click moves it to applied and sets the date to today.',
                    ]}
                />
                <ProjectImageRow>
                    <ProjectImage
                        src={newSavedImage}
                        alt="New application drawer with Saved for later selected and an Apply by date."
                        caption="Choosing between saved for later and already applied"
                    />
                    <ProjectImage
                        src={deadlinePassedImage}
                        alt="A saved job past its deadline, asking whether the user applied."
                        caption="After the deadline, the app asks whether the user applied"
                    />
                </ProjectImageRow>
            </ProjectSection>

            <ProjectSection title="Adding and editing applications">
                <ProjectParagraph
                    paragraphs={[
                        'Instead of navigating to a separate page, a slide-in drawer keeps the user in context. Opening a new page breaks the scanning flow, so editing happens inline without interrupting the overview.',
                        'The same drawer handles both create and edit.',
                    ]}
                />
            </ProjectSection>

            <ProjectSection
                title="Detail view"
                mediaFirst
                media={
                    <ProjectImage
                        src={detailImage}
                        alt="Application detail page with status, events and contacts."
                        caption="The detail page with status, events, notes and contacts"
                    />
                }
            >
                <ProjectParagraph
                    paragraphs={[
                        'Each application has a detail page with its status, the full job description, events, notes and contacts.',
                        'Status can be changed directly on the detail page, or from the list by clicking the status, which opens the same menu. Either way, no navigation required. Status updates happen often, especially early in a search, and removing that friction keeps the workflow fast.',
                    ]}
                />
            </ProjectSection>

            <ProjectSection title="Calendar">
                <ProjectParagraph
                    paragraphs={[
                        "The calendar collects interviews, tests and other events in one place, together with the deadlines for saved jobs. Next to the month there is a list of what's coming up in the next seven days, and picking a day shows only that day, where a new event can also be added.",
                        'Each type of event uses the same colour as its matching status, so an interview looks the same everywhere in the app. Deadlines are marked with a flag instead of a dot, so they stand out by shape and not only by colour, and a legend explains what the marks mean.',
                    ]}
                />
                <ProjectImageRow>
                    <ProjectImage
                        src={calendarImage}
                        alt="Calendar with the month on one side and the next seven days on the other."
                        caption="The month next to the coming seven days"
                    />
                    <ProjectImage
                        src={calendarAddImage}
                        alt="Add event drawer opened from the calendar, with the picked date filled in."
                        caption="Adding an event to the picked day"
                    />
                </ProjectImageRow>
            </ProjectSection>

            <ProjectSection
                title="Overview"
                media={
                    <ProjectImage
                        src={overviewImage}
                        alt="Overview with counts, applications by status, upcoming events and a monthly chart."
                        caption="The overview with counts, statuses, upcoming events and activity"
                    />
                }
                below={
                    <ProjectKeyInsight
                        introduction="Why I removed the in-process rate"
                        paragraphs={[
                            "The first version showed the in-process rate, the share of applications that had moved past applied. But replies are mostly out of the user's control, a low percentage can feel like a grade, and the rate even drops the more the user applies. So I replaced it with numbers that count what the user actually does.",
                        ]}
                    />
                }
            >
                <ProjectParagraph
                    paragraphs={[
                        'The overview gives a quick picture without having to scan the list. It shows how many applications the user has sent this week and this month, how many are in process, how they are spread across statuses, what is coming up, and their activity over time.',
                        'In the first version the numbers were display only. Now clicking a status opens the list filtered on that status, and clicking a bar in the chart zooms into that period and shows its applications.',
                    ]}
                />
            </ProjectSection>

            <ProjectSection
                title="On phones"
                mediaFirst
                media={
                    <ProjectMockupGrid
                        cols={3}
                        framed
                        mockups={[
                            {
                                src: mobileListImage,
                                alt: 'Applications as cards on a phone.',
                                caption: 'Applications',
                            },
                            {
                                src: mobileCalendarImage,
                                alt: 'Calendar on a phone, with the next seven days below the month.',
                                caption: 'Calendar',
                            },
                            {
                                src: mobileDetailImage,
                                alt: 'Application page on a phone.',
                                caption: 'Application',
                            },
                        ]}
                    />
                }
            >
                <ProjectParagraph
                    paragraphs={[
                        'The whole app is responsive and works just as well on a phone. The list turns into cards, and the calendar shows the coming seven days below the month.',
                    ]}
                />
            </ProjectSection>

            <ProjectSection title="Technical decisions">
                <ProjectColumns>
                    <ProjectKeyInsight
                        introduction="Server components fetch data, client components handle interactivity."
                        paragraphs={[
                            'Page-level data fetching happens in server components, no loading states, and no useEffect for initial data. Supabase Row Level Security ensures users can only access their own data server-side, even if client-side code is modified.',
                        ]}
                    />
                    <ProjectKeyInsight
                        introduction="Optimistic updates with rollback."
                        paragraphs={[
                            "Status changes update the UI immediately before the database confirms. The previous status is saved before the update, if the write fails, it's restored. This keeps the interface feeling fast without sacrificing correctness.",
                        ]}
                    />
                </ProjectColumns>
            </ProjectSection>
        </article>
    );
}
