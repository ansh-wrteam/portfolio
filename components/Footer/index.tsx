import Link from 'next/link';
import { useEffect, useRef } from 'react';
import styles from './Footer.module.scss';

// address
const contactInfo = (
    <p>
        Bhuj, Gujarat, <br />
        India
    </p>
);

// Navigation links
const navigationLinks = [
    { text: 'Home', href: '/' },
    { text: 'About', href: '/about' },
    { text: 'Projects', href: '/projects' },
    { text: 'Contact', href: '/contact' },
].map(({ text, href }) => (
    <Link key={text} href={href}>{text}</Link>
));

// Social links
const socialLinks = [
    { text: 'Linkedin', href: 'https://www.linkedin.com/in/ansh-gor-212195310/' },
    { text: 'Resume', href: '/Ansh_Gor_Resume.pdf' },
].map(({ text, href }) => (
    <Link key={text} href={href} target="_blank" rel="noopener noreferrer">{text}</Link>
));

const Footer: React.FC = () => {
    const bigTextRef = useRef<HTMLHeadingElement | null>(null);

    // Scale the big name so it fills the full footer width on every screen size
    useEffect(() => {
        const el = bigTextRef.current;
        if (!el) return;

        const fit = () => {
            const available = el.parentElement?.clientWidth ?? window.innerWidth;
            el.style.fontSize = '100px';
            const textWidth = el.scrollWidth;
            if (textWidth > 0) el.style.fontSize = `${(100 * available) / textWidth}px`;
        };

        fit();
        document.fonts?.ready.then(fit);
        window.addEventListener('resize', fit);
        return () => window.removeEventListener('resize', fit);
    }, []);

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.wrapper}>
                    <div className={styles.col}>
                        {contactInfo}
                        <Link href='https://www.linkedin.com/in/ansh-gor-212195310/' target='_blank' rel='noopener noreferrer'>Connect on LinkedIn</Link>
                    </div>
                    <div className={styles.linksCol}>
                        {navigationLinks}
                    </div>
                </div>
                <div className={styles.border} />
                <div className={styles.copyrights}>
                    <div className={styles.col}>
                        <p>© All rights reserved / 2026</p>
                    </div>
                    <div className={styles.linksCol}>
                        {socialLinks}
                    </div>
                </div>
            </div>
            <h2 className={styles.bigText} ref={bigTextRef}>Ansh Gor</h2>
        </footer>
    );
};

export default Footer;