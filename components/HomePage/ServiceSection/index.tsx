import { useEffect, useRef } from 'react';
import ServiceCard from './card';
import styles from './ServiceSection.module.scss';
import { gsap, ScrollTrigger } from '@/libs/gsap';
import Tag from '@/components/Tag';
import Button from '@/components/Button';
import { splitText } from '@/utils/textUtils';
import type { IconType } from 'react-icons';
import { SiAdobephotoshop, SiAdobeaftereffects } from 'react-icons/si';
import FigmaLogo from '@/components/FigmaLogo';

// Define the Service interface
interface Service {
    title: string;
    numbering: string;
    listItems: string[];
    // the tool behind this service: its logo and brand colours decorate the card front
    tool: { name: string; Icon: IconType; light: string };
}

// Define the services data
const services: Service[] = [
    {
        title: "Graphic Design",
        numbering: "01",
        listItems: ["Social Media Creatives", "Posters & Flyers", "Brochures", "Banners & Ads", "Photo Editing"],
        tool: { name: "Photoshop", Icon: SiAdobephotoshop, light: "#31a8ff" },
    },
    {
        title: "Motion Graphics",
        numbering: "02",
        listItems: ["Animated Posts", "Logo Animation", "Reels & Promos", "Kinetic Typography", "Video Graphics"],
        tool: { name: "After Effects", Icon: SiAdobeaftereffects, light: "#9999ff" },
    },
    {
        title: "UI/UX Design",
        numbering: "03",
        listItems: ["User Research", "Wireframing", "Prototyping", "Web & App UI", "Design Systems"],
        tool: { name: "Figma", Icon: FigmaLogo as unknown as IconType, light: "#a259ff" },
    },
];

// Define the ServiceSection component
export default function ServiceSection() {

    const container = useRef<HTMLElement>(null);
    const cardRefs = useRef<HTMLDivElement[]>([]);
    const headingRef = useRef<HTMLDivElement | null>(null);
    const taglineRef = useRef<HTMLDivElement | null>(null);
    const btnWrapperRef = useRef<HTMLDivElement | null>(null);
    const headingBlockRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        // Heading animation timeline
        const headingTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: headingBlockRef.current,
                start: 'top 70%',
            },
        });

        // Tagline animation
        if (taglineRef.current) {
            headingTimeline.from(taglineRef.current, { y: 50, opacity: 0, duration: 0.8 }, 0);
        }

        // Heading text animation
        if (headingRef.current) {
            const headingSpans = headingRef.current.querySelectorAll('span span');
            headingTimeline.from(headingSpans, { y: '110%', duration: 0.6, stagger: 0.01 }, 0.4);
        }

        // Button wrapper animation
        if (btnWrapperRef.current) {
            headingTimeline.from(btnWrapperRef.current, { y: 50, opacity: 0, duration: 0.8 }, 0.8);
        }

        // Cards animations
        // 3 cards, each 31% wide (card.module.scss), centred so they span the full width
        const positions = [15.5, 50, 84.5];
        const rotations = [-10, 0, 10];
        // shorter pin: spread in the first third, then flip, so less scrolling unfolds everything
        const totalScrollHeight = window.innerHeight * 1.5;

        const cardTriggers = cardRefs.current.map((card, index) => {
            if (card) {
                // Spread and rotate cards
                gsap.to(card, {
                    left: `${positions[index]}%`,
                    top: '50%',
                    yPercent: -50,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: container.current,
                        start: 'top top',
                        end: () => `+=${window.innerHeight * 0.5}`,
                        scrub: 0.3,
                    },
                });

                // Flip card animation
                const frontEl = card.querySelector('.flipCardFrontA');
                const backEl = card.querySelector('.flipCardBackB');
                if (frontEl && backEl) {
                    const staggerOffset = index * 0.05;
                    const startOffset = 1 / 3 + staggerOffset;

                    return ScrollTrigger.create({
                        trigger: container.current,
                        start: 'top top',
                        end: () => `+=${totalScrollHeight}`,
                        scrub: 0.3,
                        onUpdate: (self) => {
                            const progress = self.progress;
                            // 0 before the flip window, 1 after it, so the card can never get stuck mid-turn
                            const t = Math.min(1, Math.max(0, (progress - startOffset) / (1 / 3)));

                            gsap.to(frontEl, { rotateY: -180 * t, duration: 0.25, ease: 'power1.out', overwrite: 'auto' });
                            gsap.to(backEl, { rotateY: 180 - 180 * t, duration: 0.25, ease: 'power1.out', overwrite: 'auto' });

                            // one owner for the tilt: fan out during the spread, straighten during the flip
                            const spread = Math.min(1, Math.max(0, progress / (1 / 3)));
                            gsap.to(card, { rotation: rotations[index] * spread * (1 - t), duration: 0.25, ease: 'none', overwrite: 'auto' });
                        },
                    });
                }
            }
        });

        // Pin section during scroll
        ScrollTrigger.create({
            trigger: container.current,
            start: 'top top',
            end: () => `+=${totalScrollHeight}`,
            pin: true,
            pinSpacing: true,
        });

        // Cleanup on unmount
        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
            cardTriggers.forEach(trigger => trigger?.kill()); // Clean up only specific triggers
        };
    }, []);

    return (
        <section className={styles.services}>
            {/* heading */}
            <div className={styles.heading} ref={headingBlockRef}>
                <div ref={taglineRef}>
                    <Tag text='capabilities' />
                </div>
                <div className={styles.headingWrapper}>
                    <h1 ref={headingRef}>
                        {splitText("Tailored Solutions for Your Unique Vision")}
                    </h1>
                    <div ref={btnWrapperRef}>
                        <Button text="Get in touch" href="mailto:anshgor5@gmail.com" />
                    </div>
                </div>
            </div>

            {/* Services cards */}
            <section className={styles.wrapper} ref={container}>
                {services.map((service, index) => (
                    <ServiceCard
                        key={index}
                        ref={(el) => {
                            if (el) cardRefs.current[index] = el; // Ensure ref is set correctly
                        }}
                        title={service.title}
                        numbering={service.numbering}
                        listItems={service.listItems}
                        tool={service.tool}
                    />
                ))}
            </section>

            {/* Services cards for small devices */}
            <div className={styles.mobileWrapper}>
                {services.map((service) => (
                    <div className={styles.card} key={service.numbering}>
                        <h3 className={styles.title}>{service.title}</h3>
                        <ul>
                            {service.listItems.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                        <h2 className={styles.numbering}>{service.numbering}</h2>
                    </div>
                ))}
            </div>
        </section>
    );
}
