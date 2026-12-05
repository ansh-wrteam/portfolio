import styles from './ImageTrail.module.scss';
import { asset } from '@/utils/asset';

// Hero portrait: static photo with the designer-tool decoration (no cursor-following trail any more).
export default function ImageTrail() {
    return (
        <>
            <div className={styles.content}>
                <img src={asset("/images/ansh-hero-blue.jpg")} alt="Ansh Gor, UI/UX and graphic designer" className={styles.photo} />
                <div className={styles.overlay} aria-hidden>
                    {/* cursor */}
                    <div className={styles.cursor}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M5 3l14 7.5-6 1.8-2.2 6.2L5 3z" fill="#fff" stroke="#06070b" strokeWidth="1.4" strokeLinejoin="round" />
                        </svg>
                        <b>UI/UX Designer</b>
                    </div>

                    {/* chips */}
                    <span className={`${styles.chip} ${styles.chipLeft}`}>📍 Bhuj, India</span>
                    <span className={`${styles.chip} ${styles.chipRight}`}><b>~2</b> yrs experience</span>
                </div>
            </div>
        </>
    );
}