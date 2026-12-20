import type { Metadata } from 'next';
import Image from 'next/image';
import {
    COLUMN_GAP,
    PAGE_TOP,
    READING_WIDTH,
} from '@/app/components/layoutTokens';

import aboutImage from '@/public/about_img.png';

export const metadata: Metadata = {
    title: 'About',
    description:
        'About Åke Flatholm, UX Designer and Frontend Developer based in Sweden.',
};

type Hobby = {
    title: string;
    description: string;
};

const hobbies: Hobby[] = [
    {
        title: 'Training',
        description:
            'My biggest passion. Gym, running, and pretty much anything else. I find it energising rather than draining.',
    },
    {
        title: 'Music',
        description:
            'I listen daily and play most days too. Fun fact, I play three instruments, guitar, bass, and piano.',
    },
    {
        title: 'Food',
        description:
            "I love eating good food. I like to cook, and lately I've gotten into baking bread.",
    },
];

export default function About() {
    return (
        <section
            aria-label="About"
            className={`flex flex-col ${PAGE_TOP} gap-8 md:gap-10`}
        >
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 md:gap-12 items-center w-full">
                <div className="flex flex-col gap-2 order-2 md:order-1">
                    <h1 className="type-display">Åke Flatholm</h1>
                    <div
                        className={`flex flex-col gap-2 type-body ${READING_WIDTH}`}
                    >
                        <p>
                            I&apos;m a UX designer and developer based in
                            Sweden. I enjoy working across the full process of a
                            project, from understanding user needs through
                            research to designing and building solutions, and
                            iterating on them.
                        </p>
                        <p>
                            What drew me to this line of work is understanding
                            how complex systems can be and how simple they can
                            feel to use. Closing this gap requires taking both
                            sides of the equation into consideration: the users
                            and the implementation.
                        </p>
                        <p>
                            I have a Master of Science in Engineering with a
                            specialization in Interaction Technology and Design
                            from Umeå University. A programme that treats the
                            human side and the technical side as the same
                            problem.
                        </p>
                    </div>
                </div>
                <Image
                    src={aboutImage}
                    alt="Portrait of Åke Flatholm smiling"
                    width={384}
                    height={520}
                    loading="eager"
                    style={{ height: 'auto' }}
                    className="rounded-2xl order-1 md:order-2 w-64 md:w-72 lg:w-96 justify-self-center md:justify-self-end"
                />
            </div>

            <div className="flex flex-col gap-2 w-full">
                <h2 className="type-heading">Get to know me</h2>
                <div
                    className={`grid grid-cols-1 md:grid-cols-3 ${COLUMN_GAP}`}
                >
                    {hobbies.map((hobby) => (
                        <div key={hobby.title} className="flex flex-col gap-2">
                            <h3 className="type-subheading">{hobby.title}</h3>
                            <p className="type-body">{hobby.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-2 w-full">
                <h2 className="type-heading">Education</h2>
                <div className="flex flex-col gap-2">
                    <h3 className="type-subheading">
                        Master of Science in Engineering with a specialization
                        in Interaction Technology and Design
                    </h3>
                    <p className="type-body">Umeå University, 2021 to 2026</p>
                </div>
            </div>
        </section>
    );
}
