import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "@/libs/gsap";
import {
    SiAdobephotoshop,
    SiAdobeaftereffects,
    SiAdobeillustrator,
    SiAdobepremierepro,
    SiCanva,
    SiOpenai,
} from "react-icons/si";
import type { IconType } from "react-icons";
import FigmaLogo from "@/components/FigmaLogo";
import ClaudeLogo from "@/components/ClaudeLogo";
import styles from "./HeroSection.module.scss";
import ImageTrailEffect from "@/components/HomePage/ImageTrail";

type Item = { label: string; x: number; y: number; tool?: { Icon: IconType; color: string } };

// x / y = position in % of the hero, above and around the head
const floaters: Item[] = [
    { label: "Figma", x: 23, y: 13, tool: { Icon: FigmaLogo as unknown as IconType, color: "#a259ff" } },
    { label: "Photoshop", x: 78, y: 14, tool: { Icon: SiAdobephotoshop, color: "#31a8ff" } },
    { label: "After Effects", x: 25, y: 35, tool: { Icon: SiAdobeaftereffects, color: "#9999ff" } },
    { label: "Illustrator", x: 74, y: 36, tool: { Icon: SiAdobeillustrator, color: "#ff9a00" } },
    { label: "Premiere Pro", x: 50, y: 14, tool: { Icon: SiAdobepremierepro, color: "#9999ff" } },
    { label: "Canva", x: 89, y: 28, tool: { Icon: SiCanva, color: "#00c4cc" } },
    { label: "ChatGPT", x: 38, y: 27, tool: { Icon: SiOpenai, color: "#10a37f" } },
    { label: "Claude", x: 62, y: 27, tool: { Icon: ClaudeLogo as unknown as IconType, color: "#d97757" } },
];

const lines = [
    [{ w: "Hi,", accent: false }, { w: "I'm", accent: false }, { w: "Ansh", accent: true }, { w: "Gor.", accent: true }],
    [{ w: "I", accent: false }, { w: "design", accent: false }, { w: "interfaces", accent: false }, { w: "&", accent: false }, { w: "brands", accent: false }],
    [{ w: "people", accent: false }, { w: "enjoy", accent: false }, { w: "using.", accent: false }],
];

export default function HeroSection() {
    const rootRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        // staggered entrance for overlay content
        const items = rootRef.current?.querySelectorAll("[data-reveal]");
        if (items?.length) {
            gsap.from(items, { y: 24, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.1, delay: 0.3 });
        }
    }, []);

    return (
        <section className={styles.hero} ref={rootRef}>
            <ImageTrailEffect />
            {/* left: intro */}
            <aside className={`${styles.side} ${styles.left}`}>
                <p className={styles.eyebrow} style={{ ["--i" as string]: 0 }}>
                    <i /> Available for work
                </p>

                <h1 className={styles.statement} aria-label="Hi, I'm Ansh Gor. I design interfaces and brands people enjoy using.">
                    {lines.map((line, li) => (
                        <span className={styles.line} key={li} aria-hidden>
                            {line.map(({ w, accent }, wi) => {
                                const idx = lines.slice(0, li).reduce((n, l) => n + l.length, 0) + wi + 1;
                                return (
                                    <span className={`${styles.mask} ${accent ? styles.maskAccent : ""}`} key={wi}>
                                        <span
                                            className={`${styles.word} ${accent ? styles.accent : ""}`}
                                            style={{ ["--i" as string]: idx }}
                                        >
                                            {w}
                                        </span>
                                    </span>
                                );
                            })}
                        </span>
                    ))}
                </h1>

                <p className={styles.bio} style={{ ["--i" as string]: 12 }}>
                    UI/UX and graphic designer from Bhuj, India. Clean, user-friendly
                    products in Figma, backed by strong visuals and motion.
                </p>

                <div className={styles.cta} style={{ ["--i" as string]: 14 }}>
                    <Link href="/projects" className={styles.primary}>
                        <span>View work</span> <b>↗</b>
                    </Link>
                    <a
                        href="#contact"
                        className={styles.link}
                        onClick={(e) => {
                            // jump to the footer, where all the contact details are
                            e.preventDefault();
                            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "end" });
                        }}
                    >
                        Contact
                    </a>
                </div>
            </aside>

            <div className={styles.scroll} data-reveal>
                <span>Scroll</span>
                <i />
            </div>

            {/* floating tools & skills above the head */}
            <div className={styles.floaters} aria-label="Tools and skills">
                {floaters.map(({ label, x, y, tool }, i) => (
                    <span
                        key={label}
                        className={styles.spot}
                        style={{ left: `${x}%`, top: `${y}%` }}
                        data-reveal
                    >
                        <span
                            className={`${styles.float} ${tool ? styles.tool : styles.pill}`}
                            title={label}
                            style={{
                                ["--d" as string]: `${-(i * 0.9) % 6}s`,
                                ["--t" as string]: `${5 + (i % 4)}s`,
                                ["--a" as string]: `${10 + (i % 3) * 5}px`,
                                ["--c" as string]: tool?.color,
                            }}
                        >
                            {tool ? <tool.Icon size={44} color={tool.color} aria-label={label} /> : label}
                        </span>
                    </span>
                ))}
            </div>

        </section>
    );
}
