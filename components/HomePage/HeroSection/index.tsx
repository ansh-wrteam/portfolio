import { CSSProperties, useEffect, useRef } from "react";
import Link from "next/link";
import { SiAdobeaftereffects, SiAdobephotoshop, SiFigma } from "react-icons/si";
import { gsap } from "@/libs/gsap";
import styles from './HeroSection.module.scss';
import ImageTrailEffect from "@/components/HomePage/ImageTrail";

// Floating skill bubbles around the portrait. `pos` places each one relative to the photo;
// `faded` ones sit further back (lower opacity, slight blur) for depth; `hideMobile` drops
// the outer ones on small screens so nothing runs off the edge.
type Bubble = {
    label: string;
    icon?: JSX.Element;
    pos: string;
    faded?: boolean;
    hideMobile?: boolean;
};

const bubbles: Bubble[] = [
    { label: 'Photoshop', icon: <SiAdobephotoshop color="#31A8FF" />, pos: 'ps' },
    { label: 'Figma', icon: <SiFigma color="#F24E1E" />, pos: 'figma' },
    { label: 'After Effects', icon: <SiAdobeaftereffects color="#9999FF" />, pos: 'ae' },
    { label: 'Social Media Posts', pos: 'social' },
    { label: 'UI Kits', pos: 'uikits' },
    { label: 'Feature Graphics', pos: 'feature', hideMobile: true },
    { label: 'Presentations', pos: 'presentations', faded: true },
    { label: 'Promo Videos', pos: 'videos', faded: true, hideMobile: true },
];

export default function HeroSection() {
    const marqueeRef = useRef<HTMLDivElement | null>(null);
    const marqueeTextRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        // Marquee animation
        const marqueeElement = marqueeRef.current;
        const marqueeTextElement = marqueeTextRef.current;

        if (marqueeElement && marqueeTextElement) {
            // Duplicate the content to ensure smooth looping
            marqueeTextElement.innerHTML += marqueeTextElement.innerHTML;

            // Create the infinite marquee animation
            gsap.to(marqueeTextElement, {
                xPercent: -100, // Move by 100% of the element's width
                ease: "none",
                duration: 450, // Adjust the speed of the marquee
                repeat: -1, // Infinite loop
                modifiers: {
                    xPercent: gsap.utils.wrap(-100, 0), // Wrap the xPercent value to create a continuous effect
                },
            });
        }

    }, []);

    return (
        <section className={styles.hero}>
            <div className={styles.marquee} ref={marqueeRef}>
                <div className={styles.content} ref={marqueeTextRef}>
                    &nbsp;Ansh Gor - Ansh Gor - Ansh Gor - Ansh Gor -
                    Ansh Gor - Ansh Gor - Ansh Gor - Ansh Gor -
                    Ansh Gor - Ansh Gor - Ansh Gor - Ansh Gor -
                    Ansh Gor - Ansh Gor - Ansh Gor - Ansh Gor -
                    Ansh Gor - Ansh Gor - Ansh Gor - Ansh Gor -
                </div>
            </div>

            {/* Portrait with floating skill bubbles */}
            <div className={styles.stage}>
                <div className={styles.glow} aria-hidden="true" />
                <ImageTrailEffect />
                <ul className={styles.bubbles} aria-label="Skills">
                    {bubbles.map((b, i) => (
                        <li
                            key={b.label}
                            className={`${styles.bubble} ${styles[b.pos]} ${b.icon ? styles.iconBubble : ''} ${b.faded ? styles.faded : ''} ${b.hideMobile ? styles.hideMobile : ''}`}
                            style={{ '--i': i } as CSSProperties}
                        >
                            {b.icon ? (
                                <>
                                    {b.icon}
                                    <span className={styles.srOnly}>{b.label}</span>
                                </>
                            ) : (
                                <>
                                    <i aria-hidden="true" />
                                    {b.label}
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Intro bar */}
            <div className={styles.intro}>
                <div className={styles.role}>
                    <span className={styles.eyebrow}>
                        <i aria-hidden="true" /> Graphic &amp; UI/UX Designer
                    </span>
                    <p>at WRTeam.in · Bhuj, Gujarat, India</p>
                </div>

                <div className={styles.center}>
                    <h5 className={styles.tagline}>
                        I design scroll-stopping graphics and clean, user-friendly interfaces.
                    </h5>
                    <div className={styles.ctas}>
                        <Link href="/projects" className={styles.primary}>View My Work</Link>
                        <Link href="/Ansh_Gor_Resume.pdf" target="_blank" rel="noopener noreferrer" className={styles.secondary}>
                            Resume ↗
                        </Link>
                    </div>
                </div>

                {/* keeps the centre column centred */}
                <div aria-hidden="true" />
            </div>
        </section>
    );
}
