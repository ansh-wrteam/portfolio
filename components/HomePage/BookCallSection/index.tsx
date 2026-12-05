import { useEffect, useRef } from 'react';
import Tag from '@/components/Tag';
import Button from '@/components/Button';
import { gsap } from '@/libs/gsap';
import styles from './BookCallSection.module.scss';

export default function BookCallSection() {
    const rootRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        const ctx = gsap.context(() => {
            gsap.from(root.querySelectorAll('[data-rise]'), {
                y: 40,
                opacity: 0,
                duration: 0.9,
                ease: 'power3.out',
                stagger: 0.1,
                scrollTrigger: { trigger: root, start: 'top 65%', once: true },
            });
        }, root);
        return () => ctx.revert();
    }, []);

    return (
        <section className={styles.BookCall} ref={rootRef}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div data-rise><Tag text="Let's talk" /></div>

                    <p className={styles.status} data-rise><i /> Available for new projects</p>

                    <h2 className={styles.headline} data-rise>
                        Have an idea?<br />
                        Let&apos;s make it <span>look right.</span>
                    </h2>

                    <p className={styles.lead} data-rise>
                        From brand identity and social media creatives to motion graphics and app
                        interfaces, I turn ideas into designs that stand out. Tell me about yours.
                    </p>

                    <div className={styles.actions} data-rise>
                        <Button text="Get in touch" href="mailto:anshgor5@gmail.com" />
                    </div>
                </div>

            </div>
        </section>
    );
}
