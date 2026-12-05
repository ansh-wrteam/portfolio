import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/libs/gsap';
import { splitText } from '@/utils/textUtils';
import styles from './ProjectSection.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import Tag from '@/components/Tag';
import { projects } from '@/data/projectsData';
import { coverRatio } from '@/data/projectRatios';

export default function ProjectSection() {
    const cardRefs = useRef<HTMLAnchorElement[]>([]);
    const headingRef = useRef<HTMLDivElement | null>(null);
    const taglineRef = useRef<HTMLDivElement | null>(null);
    const btnWrapperRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        // Create a timeline for the heading wrapper animations
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: `.${styles.projects} .${styles.heading}`,
                start: 'top 70%',
                onEnter: () => tl.play(),
            },
        });

        // Animation sequence
        if (taglineRef.current) {
            tl.from(taglineRef.current, { y: 50, opacity: 0, duration: .8 }, 0);
        }

        if (headingRef.current) {
            const headingSpans = headingRef.current.querySelectorAll('span span');
            tl.from(headingSpans, { y: "110%", duration: .6, stagger: 0.01 }, 0.4);
        }

        if (btnWrapperRef.current) {
            tl.from(btnWrapperRef.current, { y: 50, opacity: 0, duration: 0.8 }, 0.8);
        }

        // Project Card Animation
        cardRefs.current.forEach((card, i) => {
            if (i < cardRefs.current.length - 1) {
                gsap.to(card, {
                    scale: 0.8,
                    opacity: 0,
                    scrollTrigger: {
                        trigger: cardRefs.current[i + 1],
                        start: 'top center',
                        end: 'top top',
                        scrub: 1,
                    },
                });
            }
        });

        // Cleanup on unmount
        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    const addToRefs = (el: HTMLAnchorElement | null) => {
        if (el && !cardRefs.current.includes(el)) {
            cardRefs.current.push(el);
        }
    };

    return (
        <section className={styles.projects}>
            {/* heading: slim bridge between About and the projects */}
            <div className={styles.heading}>
                <div className={styles.headingWrapper}>
                    <div className={styles.titleBlock}>
                        <div ref={taglineRef}>
                            <Tag text='Creations' />
                        </div>
                        <h2 ref={headingRef}>
                            {splitText("Selected projects")}
                        </h2>
                    </div>
                    <div ref={btnWrapperRef}>
                        <Link href="/projects" className={styles.allLink}>
                            All projects <b>↗</b>
                        </Link>
                    </div>
                </div>
            </div>

            {/* projects wrapper */}
            <div className={styles.wrapper}>
                {projects.map((project, i) => {
                    const ratio = coverRatio[project.slug] ?? 1;
                    return (
                    <Link
                        key={project.slug}
                        href={`/projects/${project.slug}`}
                        ref={addToRefs}
                        className={styles.projectCard}
                        style={{ ['--ratio' as string]: ratio }}
                    >
                        {/* info panel */}
                        <div className={styles.info}>
                            <div className={styles.top}>
                                <span className={styles.index}>
                                    {String(i + 1).padStart(2, '0')}<em> / {String(projects.length).padStart(2, '0')}</em>
                                </span>
                                <span className={styles.open}>View project <b>↗</b></span>
                            </div>

                            <div className={styles.body}>
                                <h3>{project.title}</h3>
                                <div className={styles.category}>
                                    {project.category.map((cat, j) => <h5 key={j}>{cat}</h5>)}
                                </div>
                            </div>

                            <p className={styles.overview}>{project.overview}</p>

                            <dl className={styles.meta}>
                                {project.client && (<div><dt>Client</dt><dd>{project.client}</dd></div>)}
                                {project.services && (<div><dt>What I did</dt><dd>{project.services}</dd></div>)}
                                {project.tools && (<div><dt>Tools</dt><dd>{project.tools}</dd></div>)}
                            </dl>
                        </div>

                        {/* artwork panel: ambient blurred copy + the artwork shown whole */}
                        <div className={styles.media}>
                            <Image src={project.img} width={700} height={700} alt="" aria-hidden className={styles.bg} unoptimized />
                            <Image src={project.img} width={1600} height={1600} alt={project.title} className={styles.art} unoptimized />
                        </div>
                    </Link>
                    );
                })}
            </div>
        </section>
    );
}