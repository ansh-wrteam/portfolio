import { useEffect, useRef } from 'react';
import styles from './AboutDetailsSection.module.scss';
import { splitText } from '@/utils/textUtils';
import { gsap, ScrollTrigger } from '@/libs/gsap';
import Tag from '@/components/Tag';

// Setup Animation for all text
const animateText = (ref: React.RefObject<HTMLElement>, startOffset: string = '70%', yValue: string = '115%', stagger: number = 0.003) => {
    const elements = ref.current?.querySelectorAll('span span');
    if (!elements) return;

    gsap.from(elements, {
        scrollTrigger: {
            trigger: ref.current,
            start: `top ${startOffset}`,
            once: true, // Ensures ScrollTrigger is killed once the animation has occurred.
        },
        y: yValue,
        stagger: stagger,
    });
};

// Prepare data for rendering
const tools = ['photoshop', 'figma', 'after effects'];
// Journey, oldest first so it reads like a path to today
const journey = [
    {
        type: "Education",
        title: "Diploma, Computer Engineering",
        place: "Gujarat Technological University (GTU)",
        period: "Jun 2019 – Apr 2022",
    },
    {
        type: "Education",
        title: "BE, Computer Engineering",
        place: "Gujarat Technological University (GTU)",
        period: "Sep 2022 – Jan 2025",
    },
    {
        type: "Experience",
        title: "Graphic & UI/UX Designer",
        place: "WRTeam.in · Full-time · Bhuj, Gujarat",
        period: "Feb 2025 – Present",
        current: true,
    },
];

export default function AboutDetailsSection() {
    const headingRef = useRef<HTMLDivElement | null>(null);
    const toolRef = useRef<HTMLDivElement | null>(null);
    const taglineRef = useRef<HTMLDivElement | null>(null);
    const experienceRef = useRef<HTMLDivElement | null>(null);
    const experienceTaglineRef = useRef<HTMLDivElement | null>(null); // Reference for experience tagline

    useEffect(() => {
        // Animate heading text
        if (headingRef.current) animateText(headingRef);

        // Animate tagline text for Tools
        const tagline = taglineRef.current;
        if (tagline) {
            gsap.from(tagline, {
                scrollTrigger: {
                    trigger: tagline,
                    start: 'top 80%',
                    once: true, // Ensures this animation triggers only once
                },
                opacity: 0,
                y: 50,
            });
        }

        // Animate all tool text
        if (toolRef.current) animateText(toolRef, '80%');

        // Animate experience tagline
        const experienceTagline = experienceTaglineRef.current;
        if (experienceTagline) {
            gsap.from(experienceTagline, {
                scrollTrigger: {
                    trigger: experienceTagline,
                    start: 'top 80%',
                    once: true, // Ensures this animation triggers only once
                },
                opacity: 0,
                y: 50,
            });
        }

        // Animate experience section with splitText
        if (experienceRef.current) animateText(experienceRef, '80%');

        // Cleanup ScrollTriggers when component unmounts
        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill()); // Kill all scroll triggers
        };
    }, []);

    return (
        <section className={styles.aboutDetails}>
            <h2 ref={headingRef}>
                {splitText("Most of my work is graphic design: brand identities, social media creatives, and motion graphics that grab attention and tell a story. Alongside it, I design user-centered interfaces, combining creativity with functionality to improve the user experience.")}
            </h2>

            {/* Toolbox */}
            <div className={styles.Toolbox}>
                <div className={styles.tagline} ref={taglineRef}>
                    <Tag text="Tools" />
                </div>
                <div className={styles.wrapper} ref={toolRef}>
                    {tools.map((tool, idx) => (
                        <h3 key={idx}>{splitText(tool)}</h3>
                    ))}
                </div>
            </div>

            {/* Experience */}
            <div className={styles.Experience} ref={experienceRef}>
                <div className={styles.tagline} ref={experienceTaglineRef}>
                    <Tag text="My Journey" />
                </div>
                <ol className={styles.journey}>
                    {journey.map((step, idx) => (
                        <li key={step.title} className={`${styles.step} ${step.current ? styles.current : ''}`}>
                            <div className={styles.rail} aria-hidden="true">
                                <span className={styles.dot} />
                                {idx < journey.length - 1 && <span className={styles.line} />}
                            </div>
                            <div className={styles.card}>
                                <div className={styles.meta}>
                                    <span className={styles.badge}>{step.current ? 'Now' : step.type}</span>
                                    <span className={styles.period}>{step.period}</span>
                                </div>
                                <h3>{splitText(step.title)}</h3>
                                <h4>{splitText(step.place)}</h4>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
