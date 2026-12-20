import { Metadata } from 'next';
import { CASE_STUDY_PAGE } from '@/app/components/layoutTokens';
import { projectColor } from '@/app/components/projectList';

import ProjectHeader from '@/app/components/projects/ProjectHeader';
import ProjectSection from '@/app/components/projects/ProjectSection';
import ProjectParagraph from '@/app/components/projects/ProjectParagraph';
import ProjectPhoneStrip from '@/app/components/projects/ProjectPhoneStrip';
import ProjectStatRow from '@/app/components/projects/ProjectStatRow';
import ProjectKeyInsight from '@/app/components/projects/ProjectKeyInsight';

import mockup1 from '@/public/fs/fika_start.png';
import mockup2 from '@/public/fs/fika_game.png';
import mockup3 from '@/public/fs/fika_gameover.png';
import mockup4 from '@/public/fs/fika_discount.png';

export const metadata: Metadata = {
    title: 'FikaSpelet',
    description:
        'A web-based mobile game developed in collaboration with Svensk Husman using the Design-Build-Test method, combining gamification with brand marketing and resulting in 2,500 play sessions over two days.',
};

export default function FikaSpeletPage() {
    return (
        <article className={CASE_STUDY_PAGE}>
            <ProjectHeader
                title="FikaSpelet"
                backgroundColor={projectColor('/projects/fikaspelet')}
                description="A web-based marketing game developed in collaboration with Svensk Husman, combining gamification with brand marketing. 2,500 play sessions over two days."
                tags={[
                    'Design-Build-Test',
                    'Gamification',
                    'Prototyping',
                    'Figma',
                    'Web/Mobile Development',
                    'React',
                    'Phaser',
                    'ASP.NET Core',
                ]}
                role="Developer & Designer"
                year="2024"
            />

            <ProjectSection title="Problem">
                <ProjectParagraph
                    paragraphs={[
                        'Svensk Husman wanted a marketing campaign to drive traffic and sales. We built a browser-based game where players guide a skiing lussebulle down a snowy slope, collecting lussebullar for points and chasing a hidden golden lussebulle that unlocks a discount code and redirects them to the Svensk Husman website.',
                    ]}
                />
            </ProjectSection>

            <ProjectSection title="What we built">
                <ProjectParagraph
                    paragraphs={[
                        'A full-stack web application: a React frontend with a Phaser game embedded, backed by an ASP.NET Core API and a MySQL database, deployed on a live domain. Players register with their email, play the game, and compete on a leaderboard for a gift card. The client received a password-protected admin panel to manage campaigns, where they could update the discount code, prize, point threshold and end date, without having to touch code.',
                        'The screenshots below are from the Figma prototype. The live version shipped as an MVP with the same core flow but a simpler visual design.',
                    ]}
                />
                <ProjectPhoneStrip
                    phones={[
                        {
                            src: mockup1,
                            alt: 'Start screen showing the FikaSpelet logo, a skiing lussebulle, email input and a Starta button.',
                            caption: 'Start',
                        },
                        {
                            src: mockup2,
                            alt: 'Game screen showing the skiing character dodging obstacles and collecting lussebullar.',
                            caption: 'Game',
                        },
                        {
                            src: mockup3,
                            alt: "Game over screen showing the player's score and a leaderboard preview.",
                            caption: 'Game over',
                        },
                        {
                            src: mockup4,
                            alt: 'Discount code modal with a golden lussebulle and a button to copy the code and visit Svensk Husman.',
                            caption: 'Golden lussebulle (discount code)',
                        },
                    ]}
                />
            </ProjectSection>

            <ProjectSection title="Individual contribution">
                <ProjectKeyInsight
                    introduction="I pair-programmed the game together with a teammate."
                    paragraphs={[
                        'We built the Phaser game together: the skiing lussebulle, obstacle generation, collectible mechanics, the golden lussebulle trigger and the score system. Beyond the game I contributed across the stack where needed, including parts of the React frontend and the integration between the game and the backend API.',
                    ]}
                />
            </ProjectSection>

            <ProjectSection title="Result">
                <ProjectStatRow
                    stats={[
                        {
                            value: '2,500',
                            label: 'Play sessions',
                            subtitle: 'Over a two-day test period',
                        },
                        {
                            value: '40x',
                            label: 'Plays per person',
                            subtitle: 'Average across all users',
                        },
                        {
                            value: '126',
                            label: 'Redirects to svenskhusman.se',
                            subtitle: 'Via discount code and game over CTA',
                        },
                    ]}
                />
            </ProjectSection>
        </article>
    );
}
