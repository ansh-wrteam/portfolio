import { useEffect, useRef } from "react";
import { gsap } from "@/libs/gsap";
import styles from "./AboutSection.module.scss";
import Tag from "@/components/Tag";

const stats = [
    { value: 2, prefix: "~", label: "Years of experience" },
];

const timeline = [
    { when: "Feb 2025 – Now", title: "UI/UX & Graphic Designer", where: "WRTeam.in" },
    { when: "2022 – 2025", title: "B.E. Computer Engineering", where: "GTU" },
    { when: "2019 – 2022", title: "Diploma, Computer Engineering", where: "GTU" },
];

export default function AboutSection() {
    const rootRef = useRef<HTMLElement | null>(null);
    const textRef = useRef<HTMLParagraphElement | null>(null);

    useEffect(() => {
        const root = rootRef.current;
        const text = textRef.current;
        if (!root) return;

        // paragraph: words brighten as you scroll through it
        if (text && !text.querySelector(".word")) {
            const content = text.textContent?.trim() || "";
            text.innerHTML = content
                .split(" ")
                .map(w => `<span class="word" style="display:inline-block;opacity:0.28;margin-right:0.26em">${w}</span>`)
                .join("");
            gsap.to(text.querySelectorAll(".word"), {
                opacity: 1,
                ease: "none",
                stagger: 0.06,
                scrollTrigger: { trigger: text, start: "top 85%", end: "bottom 55%", scrub: 1 },
            });
        }

        // headline + blocks rise in
        gsap.from(root.querySelectorAll("[data-rise]"), {
            y: 40, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.12,
            scrollTrigger: { trigger: root, start: "top 65%", once: true },
        });

        // count-up numbers
        root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
            const target = Number(el.dataset.count);
            const prefix = el.dataset.prefix || "";
            const obj = { v: 0 };
            gsap.to(obj, {
                v: target, duration: 1.6, ease: "power2.out",
                onUpdate: () => { el.textContent = prefix + Math.round(obj.v); },
                scrollTrigger: { trigger: el, start: "top 90%", once: true },
            });
        });
    }, []);

    return (
        <section className={styles.about} ref={rootRef}>
            <div className={styles.container}>
                <div className={styles.left}>
                    <div data-rise><Tag text="About" /></div>
                    <h2 className={styles.headline} data-rise>
                        Designer with an <span>engineer&apos;s</span> mindset.
                    </h2>
                    <div className={styles.stats} data-rise>
                        {stats.map(({ value, prefix, label }) => (
                            <div className={styles.stat} key={label}>
                                <b data-count={value} data-prefix={prefix}>{prefix}0</b>
                                <span>{label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.right}>
                    <p className={styles.lead} ref={textRef}>
                        I&apos;m Ansh, a UI/UX and graphic designer from Bhuj, Gujarat. Most of my day goes into social posts, banners, app store screenshots and promo videos, alongside mobile app UI kits, user flows and prototypes in Figma. Having studied Computer Engineering, I design with an eye on how products actually get built.
                    </p>


                    <ul className={styles.timeline} data-rise>
                        {timeline.map(({ when, title, where }) => (
                            <li key={title}>
                                <span className={styles.when}>{when}</span>
                                <span className={styles.what}>{title}</span>
                                <span className={styles.where}>{where}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
