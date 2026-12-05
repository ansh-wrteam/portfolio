import { splitText } from '@/utils/textUtils';
import { useRef, useEffect } from 'react';
import { gsap } from '@/libs/gsap';
import Tag from '@/components/Tag';
import { projects, promoVideos } from '@/data/projectsData';
import styles from './ProjectHeroSection.module.scss';

// real numbers from the project data
const stats = [
    { value: projects.length, label: 'Projects' },
    { value: projects.reduce((n, p) => n + p.gallery.length, 0), label: 'Designs' },
    { value: promoVideos.length, label: 'Promo videos' },
];

export default function ProjectHeroSection() {
    const rootRef = useRef<HTMLElement | null>(null);
    const headingRef = useRef<HTMLHeadingElement | null>(null);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        const tl = gsap.timeline();

        if (headingRef.current) {
            const letters = headingRef.current.querySelectorAll('span span');
            tl.from(letters, { y: '105%', duration: 0.7, stagger: 0.05, ease: 'power3.out' }, 0.1);
        }
        tl.from(root.querySelectorAll('[data-rise]'), { y: 24, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' }, 0.3);

        return () => {
            tl.kill();
        };
    }, []);

    return (
        <section className={styles.projectHero} ref={rootRef}>
            <div className={styles.inner}>
                <div data-rise><Tag text="Portfolio" /></div>

                <h1 ref={headingRef}>{splitText('Projects')}</h1>

                <div className={styles.bottom}>
                    <p className={styles.intro} data-rise>
                        A selection of my graphic design, UI/UX kits, product presentations and promo
                        videos. Pick a category to explore the work.
                    </p>

                    <ul className={styles.stats} data-rise>
                        {stats.map(({ value, label }) => (
                            <li key={label}>
                                <b>{value}</b>
                                <span>{label}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
