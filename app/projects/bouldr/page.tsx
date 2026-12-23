import type { Metadata } from 'next';
import { CASE_STUDY_PAGE } from '@/app/components/layoutTokens';
import { projectColor } from '@/app/components/projectList';

import ProjectHeader from '@/app/components/projects/ProjectHeader';
import ProjectSection from '@/app/components/projects/ProjectSection';
import ProjectParagraph from '@/app/components/projects/ProjectParagraph';
import ProjectPhoneStrip from '@/app/components/projects/ProjectPhoneStrip';
import ProjectKeyInsight from '@/app/components/projects/ProjectKeyInsight';

// v2 screenshots and the send recording, taken in the simulator with example
// routes on 2026-12-23.
import projectsImage from '@/public/bouldr/v2/1-projects.png';
import logImage from '@/public/bouldr/v2/2-log.png';
import routeImage from '@/public/bouldr/v2/3-route.png';
import formImage from '@/public/bouldr/v2/4-form.png';
import settingsImage from '@/public/bouldr/v2/5-settings.png';
import darkImage from '@/public/bouldr/v2/6-dark.png';
import sendMomentImage from '@/public/bouldr/v2/7-send-moment.png';
import sentRouteImage from '@/public/bouldr/v2/8-sent-route.png';
import logSendsImage from '@/public/bouldr/v2/9-log-sends.png';
// v1, the Kotlin version from the course.
import v1HomeImage from '@/public/bouldr/bouldr_home.png';
import v1RouteDetailImage from '@/public/bouldr/bouldr_routedetail.png';

export const metadata: Metadata = {
    title: 'BouldR',
    description:
        'A bouldering log for iOS and Android built with Expo and React Native, for climbers who want to keep track of their projects, attempts and sends.',
};

// The v2 screenshots are raw simulator screens without a device frame.
const v2Phone = { framed: true };

export default function BouldRPage() {
    return (
        <article className={CASE_STUDY_PAGE}>
            <ProjectHeader
                title="BouldR"
                backgroundColor={projectColor('/projects/bouldr')}
                description="A bouldering log for iOS and Android, for climbers who want to keep track of their projects, attempts and sends. A rewrite of the Android app I built during a mobile development course at Umeå University."
                tags={[
                    'React Native',
                    'Expo',
                    'TypeScript',
                    'SQLite',
                    'Reanimated',
                ]}
                role="Developer & Designer"
                year="2026"
                links={[
                    {
                        label: 'Code on GitHub',
                        href: 'https://github.com/codingquercus/bouldr-rn',
                    },
                ]}
            />

            <ProjectSection
                title="Problem"
                media={
                    <ProjectPhoneStrip
                        {...v2Phone}
                        phones={[
                            {
                                src: projectsImage,
                                alt: 'Projects screen with three projects graded 5C, 6B and 7A, a summary card showing 3 projects and the hardest at 7A, and a lime New route button.',
                                caption: 'Projects',
                            },
                        ]}
                    />
                }
            >
                <ProjectParagraph
                    paragraphs={[
                        "The first version of BouldR was a native Android app I built for a mobile development course at Umeå University. The brief was to build an app with a local database and camera integration, and I wanted to make something I'd actually use, so I built a route tracker for climbers.",
                        'It worked, but the UI was put together to get the flow working, and it only ran on Android. For v2 I wanted to rebuild it for both iOS and Android, and this time start with the design.',
                        'I also wanted logging a route at the gym to be quick, so a grade is all a route needs. Name, notes and a photo are optional.',
                    ]}
                />
            </ProjectSection>

            <ProjectSection
                title="Design"
                mediaFirst
                media={
                    <ProjectPhoneStrip
                        {...v2Phone}
                        phones={[
                            {
                                src: formImage,
                                alt: 'Edit route form with a large 5C hold, a row of six grade holds from 3 to 8, letter buttons A, B, C and plus, and optional name, notes and photo fields.',
                                caption: 'Edit route',
                            },
                            {
                                src: darkImage,
                                alt: 'Projects screen in dark mode, with grey cards, the same coloured grade holds and the lime New route button.',
                                caption: 'Projects in dark mode',
                            },
                        ]}
                    />
                }
            >
                <ProjectParagraph
                    paragraphs={[
                        'The visual language comes from the BouldR logo: faceted climbing holds in two tones, a black stick figure and a chalk-grey background.',
                    ]}
                />
                <ProjectKeyInsight
                    introduction="Grades are drawn as holds."
                    paragraphs={[
                        'Each grade from 3 to 8 has its own hold colour and shape, the same way gyms mark grades with coloured tape. The user can switch between Font (6B) and the V-scale (V4). Routes are always stored in Font, so switching only changes how grades are shown.',
                    ]}
                />
            </ProjectSection>

            <ProjectSection
                title="Projects and sends"
                media={
                    <ProjectPhoneStrip
                        {...v2Phone}
                        phones={[
                            {
                                src: routeImage,
                                alt: 'Route screen for The Roof, graded 7A, with 35 attempts over 5 sessions, a counter for today, the sessions shown as bars and a Mark as sent button.',
                                caption: 'Project',
                            },
                            {
                                src: sendMomentImage,
                                video: '/bouldr/v2/send-moment.mp4',
                                alt: 'Marking The Roof as sent: the 7A hold pops up with chalk flying off it, the word Sent! and the line On attempt 36 after 35 days.',
                                caption: 'Send moment',
                            },
                            {
                                src: sentRouteImage,
                                alt: 'The Roof after it was sent, with “Sent Dec 23, added Nov 18” under the name, 36 attempts over 6 sessions and the line “Sent on attempt 36 after 35 days”.',
                                caption: 'Sent route',
                            },
                        ]}
                    />
                }
            >
                <ProjectParagraph
                    paragraphs={[
                        'A route the user is working on is a project. Each project counts attempts, grouped into one session per day and shown as bars in the same style as the holds. Sending counts as an attempt, so a route sent on the first try is logged as a flash.',
                        'When a route is marked as sent, the hold pops up with chalk flying off it, together with a line saying how many attempts and days it took. The line stays on the route afterwards.',
                    ]}
                />
            </ProjectSection>

            <ProjectSection
                title="The log"
                mediaFirst
                media={
                    <ProjectPhoneStrip
                        {...v2Phone}
                        phones={[
                            {
                                src: logImage,
                                alt: 'Log screen showing 7 sends since October, the hardest at 6B+, a grade pyramid of small holds and a sends per month bar chart.',
                                caption: 'Log',
                            },
                            {
                                src: logSendsImage,
                                alt: 'Log list of sends grouped by month, each with its grade hold, name, note, date sent and the attempt it was sent on.',
                                caption: 'Sends by month',
                            },
                        ]}
                    />
                }
            >
                <ProjectParagraph
                    paragraphs={[
                        "Every send is added to the log as a small hold in its grade's row, which builds up a grade pyramid over time. The log can be filtered by month or year and stepped back in time, and a bar chart below shows sends per month.",
                        "I left out comparisons like “fewer sends than last month” on purpose. A quiet month shouldn't feel like a failure.",
                    ]}
                />
            </ProjectSection>

            <ProjectSection
                title="Technical decisions"
                media={
                    <ProjectPhoneStrip
                        {...v2Phone}
                        phones={[
                            {
                                src: settingsImage,
                                alt: 'Settings screen with language, appearance and grade scale choices, and a Your data section showing projects, sends, photos and the date of the last backup.',
                                caption: 'Settings',
                            },
                        ]}
                    />
                }
            >
                <ProjectKeyInsight
                    introduction="All data stays on the device."
                    paragraphs={[
                        "Like in v1, there's no backend and no user accounts. Routes are stored in SQLite, with migrations so existing data carries over when the schema changes.",
                        "Since nothing is synced, the user can export everything, photos included, to a single file from Settings. Importing shows what's in the backup and asks before replacing anything.",
                    ]}
                />
                <ProjectKeyInsight
                    introduction="Photos are stored as files, not in the database."
                    paragraphs={[
                        "Photos are copied into the app's documents folder and only the file name is saved, so the reference stays valid even if the original is moved or deleted.",
                    ]}
                />
                <ProjectKeyInsight
                    introduction="Every string lives in one typed file."
                    paragraphs={[
                        'The app is in English and Swedish. All text is kept in one typed file, so a missing translation fails the type check instead of showing up in the app.',
                    ]}
                />
            </ProjectSection>

            <ProjectSection title="Accessibility">
                <ProjectParagraph
                    paragraphs={[
                        'Summaries, the grade pyramid and the charts are read by VoiceOver as whole sentences, and the layout holds up at the largest text sizes. With Reduce Motion turned on, the send animation is toned down.',
                    ]}
                />
            </ProjectSection>

            <ProjectSection
                title="Version 1"
                mediaFirst
                media={
                    <ProjectPhoneStrip
                        phones={[
                            {
                                src: v1HomeImage,
                                alt: 'BouldR v1 home screen with counts for completed and planned routes, the hardest grade and a recent activity list.',
                                caption: 'Home in v1',
                            },
                            {
                                src: v1RouteDetailImage,
                                alt: 'BouldR v1 route detail screen with a photo of yellow holds, name, grade 5c, notes and a mark as completed checkbox.',
                                caption: 'Route detail in v1',
                            },
                        ]}
                    />
                }
            >
                <ProjectParagraph
                    paragraphs={[
                        'The first version was built in Kotlin with Jetpack Compose, Room and CameraX, following MVVM. Routes were either planned or completed. v2 keeps the same idea, a personal log that stays on the phone, but adds attempts, the log and a design system built from the logo.',
                    ]}
                />
            </ProjectSection>
        </article>
    );
}
