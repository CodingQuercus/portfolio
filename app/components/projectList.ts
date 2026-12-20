import { StaticImageData } from 'next/image';

import majMockup from '@/public/maj/maj_mockup.png';
import thesisMockup from '@/public/thesis/thesis_mockup.png';
import awareMockup from '@/public/aware/aware_mockup.png';
import sngMockup from '@/public/sng/sng_mockup.png';

type ProjectSummary = {
    title: string;
    backgroundColor: string;
    description: string;
    href: string;
    /** Full tag list, shown on the large home-page cards. */
    tags: string[];
    /** Shorter list for the smaller cards on the projects page. */
    shortTags: string[];
    /** Set for projects featured on the home page. */
    mockupImage?: StaticImageData;
    mockupAlt?: string;
};

// One source for the project cards on the home page and the projects page.
export const projectList: ProjectSummary[] = [
    {
        title: 'Maj',
        backgroundColor: '#0F766E',
        description:
            'My application journal, a full-stack job application tracker built to solve a real problem during my own job search.',
        href: '/projects/maj',
        tags: ['Next.js', 'Supabase', 'Tailwind CSS', 'Recharts'],
        shortTags: ['Next.js', 'Supabase', 'Tailwind CSS', 'Recharts'],
        mockupImage: majMockup,
        mockupAlt:
            'Maj on a laptop and a phone, showing the list of job applications.',
    },
    {
        title: 'Designing Trustworthy CUIs for Information Retrieval',
        backgroundColor: '#0B6FC2',
        description:
            'A design thinking study exploring how conversational interfaces can be designed to support reliable information retrieval in quality management systems, with a focus on transparency and user trust.',
        href: '/projects/thesis',
        tags: [
            'M.Sc. Thesis',
            'Design Thinking',
            'User Research',
            'Usability Testing',
            'Prototyping',
            'Figma',
        ],
        shortTags: [
            'Design Thinking',
            'User Research',
            'Usability Testing',
            'Figma',
        ],
        mockupImage: thesisMockup,
        mockupAlt:
            'The conversational search prototype from the thesis, shown on a laptop.',
    },
    {
        title: 'aWAre',
        backgroundColor: '#106681',
        description:
            'A safety app developed in collaboration with marketing students at Edith Cowan University in Perth, providing users with hazard alerts and local community posts across Western Australia.',
        href: '/projects/aware',
        tags: [
            'International Collaboration',
            'Design Thinking',
            'React Native',
            'Firebase',
            'Figma',
        ],
        shortTags: [
            'International Collaboration',
            'React Native',
            'Firebase',
            'Figma',
        ],
        mockupImage: awareMockup,
        mockupAlt: 'aWAre shown on three phones, including the hazard map.',
    },
    {
        title: 'BouldR',
        backgroundColor: '#258047',
        description:
            'A bouldering log for iOS and Android, for climbers who want to keep track of their projects, attempts and sends.',
        href: '/projects/bouldr',
        tags: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
        shortTags: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
    },
    {
        title: "Sketch'N'Guess",
        backgroundColor: '#D11F70',
        description:
            'A GPS-based multiplayer drawing and guessing game for mobile, developed during a design sprint using React Native, Node.js, and Socket.io for real-time communication.',
        href: '/projects/sketchnguess',
        tags: [
            'React Native',
            'Node.js',
            'Socket.io',
            'Design Sprint',
            'Figma',
        ],
        shortTags: ['React Native', 'Node.js', 'Socket.io', 'Figma'],
        mockupImage: sngMockup,
        mockupAlt: "Sketch'N'Guess on three phones during a game.",
    },
    {
        title: 'FikaSpelet',
        backgroundColor: '#0050A1',
        description:
            'A web-based mobile game developed in collaboration with a company using the Design-Build-Test method, combining gamification with brand marketing and resulting in 2,500 play sessions over two days.',
        href: '/projects/fikaspelet',
        tags: ['React', 'ASP.NET Core', 'Phaser'],
        shortTags: ['React', 'ASP.NET Core', 'Phaser'],
    },
];

// A case study's header uses the same colour as its card.
export function projectColor(href: string): string {
    const project = projectList.find((p) => p.href === href);
    if (!project) throw new Error(`No project in projectList for ${href}`);
    return project.backgroundColor;
}
