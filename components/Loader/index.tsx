import { useEffect, useState } from "react";
import styles from "./Loader.module.scss";

const MIN_MS = 1300; // long enough for the name reveal and 0 → 100, short enough to never feel slow

// Letter-by-letter name reveal with a glowing progress bar and a 0 → 100% counter.
export default function Loader() {
    const [leaving, setLeaving] = useState(false);
    const [gone, setGone] = useState(false);

    useEffect(() => {
        const timers: number[] = [];

        // Don't wait for the window "load" event: it also waits for every project image far down the
        // page. Once React is running the hero is ready, so only the animation length matters.
        timers.push(window.setTimeout(() => setLeaving(true), MIN_MS));
        timers.push(window.setTimeout(() => setGone(true), MIN_MS + 450));

        return () => {
            timers.forEach(window.clearTimeout);
        };
    }, []);

    if (gone) return null;

    return (
        <div className={`${styles.loader} ${leaving ? styles.leave : ""}`} role="status" aria-label="Loading">
            <div className={styles.content}>
                <div className={styles.word} aria-hidden>
                    {"ANSH GOR".split("").map((ch, i) => (
                        <span key={i} className={styles.mask}>
                            <span style={{ animationDelay: `${0.1 + i * 0.05}s` }}>{ch === " " ? " " : ch}</span>
                        </span>
                    ))}
                </div>
                <p className={styles.sub}>UI/UX &amp; Graphic Designer</p>

                <div className={styles.progress}>
                    <i className={styles.bar} />
                    <div className={styles.row}>
                        <span>Loading</span>
                        <span className={styles.pct} />
                    </div>
                </div>
            </div>
        </div>
    );
}
