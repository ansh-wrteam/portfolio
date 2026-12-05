import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router'; // Import useRouter
import { gsap } from '@/libs/gsap';
import { SiGmail } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';
import { HiDocumentText, HiPhone } from 'react-icons/hi2';
import styles from './Nav.module.scss';
import { asset } from '@/utils/asset';

// Define your links and paths
const links: { name: string; path: string; external?: boolean }[] = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
];

export default function Nav() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const navigationMenuRef = useRef<HTMLDivElement>(null);
    const linksRef = useRef<HTMLUListElement>(null);
    const infoRef = useRef<HTMLDivElement>(null);
    const router = useRouter(); // Get the router instance

    // Menu Animation (kept short so the menu feels instant)
    useEffect(() => {
        const items = linksRef.current ? Array.from(linksRef.current.children).map(li => li.firstChild) : [];
        const info = infoRef.current?.children ? Array.from(infoRef.current.children) : [];
        const timeline = gsap.timeline();

        if (menuOpen) {
            timeline
                .to(navigationMenuRef.current, {
                    clipPath: 'inset(0% 0% 0% 0%)',
                    duration: 0.4,
                    ease: 'power3.out',
                    autoAlpha: 1,
                })
                .fromTo(items, { y: '110%' }, { y: '0%', duration: 0.4, stagger: 0.04, ease: 'power3.out' }, '-=0.25')
                .fromTo(info, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.05, ease: 'power2.out' }, '-=0.35');
        } else {
            timeline
                .to(info, { opacity: 0, duration: 0.15 })
                .to(items, { y: '-110%', duration: 0.25, stagger: 0.02, ease: 'power2.in' }, 0)
                .to(navigationMenuRef.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.3, ease: 'power3.inOut' }, '-=0.15');
        }

        return () => {
            timeline.kill();
        };
    }, [menuOpen]);

    // Escape closes the menu
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    // Fill the header once the page scrolls under it
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [router.asPath]);

    // Close menu on route change
    useEffect(() => {
        const handleRouteChange = () => {
            setMenuOpen(false); // Close the menu when navigating to a new page
        };

        // Listen for route changes
        router.events.on('routeChangeStart', handleRouteChange);

        // Cleanup the event listener on unmount
        return () => {
            router.events.off('routeChangeStart', handleRouteChange);
        };
    }, [router.events]);

    return (
        <>
            <nav className={`${styles.nav} ${scrolled && !menuOpen ? styles.scrolled : ''}`}>
                <Link href='/' className={styles.logo}>
                    <span>Ansh Gor</span>
                </Link>
                <div className={styles.menu_Toggle} onClick={() => setMenuOpen(prev => !prev)}>
                    <div className={styles.bar}></div>
                    <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
                </div>
            </nav>
            <div ref={navigationMenuRef} className={styles.navigationMenu} aria-hidden={!menuOpen}>
                <div className={styles.menuInner}>
                    <ul ref={linksRef} className={styles.menuLinks}>
                        {links.map(({ name, path, external }, i) => (
                            <li key={name}>
                                <Link
                                    href={path}
                                    onClick={() => setMenuOpen(false)}
                                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                >
                                    <em>{String(i + 1).padStart(2, '0')}</em>
                                    <span>{name}</span>
                                    <b>{external ? '↗' : '→'}</b>
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div ref={infoRef} className={styles.menuInfo}>
                        <p className={styles.status}><i /> Available for new projects</p>
                        <div>
                            <h4>Get in touch</h4>
                            <a href='mailto:anshgor5@gmail.com' className={styles.contactRow}>
                                <span className={`${styles.icon} ${styles.mail}`}><SiGmail size={15} /></span>
                                anshgor5@gmail.com
                            </a>
                            <a href='tel:+916355168457' className={styles.contactRow}>
                                <span className={`${styles.icon} ${styles.phone}`}><HiPhone size={15} /></span>
                                +91 6355 168 457
                            </a>
                            <a href='https://www.linkedin.com/in/ansh-gor-212195310/' target='_blank' rel='noopener noreferrer' className={styles.contactRow}>
                                <span className={`${styles.icon} ${styles.linkedin}`}><FaLinkedinIn size={15} /></span>
                                LinkedIn <em>↗</em>
                            </a>
                            <a href={asset('/Ansh_Gor_Resume.pdf')} target='_blank' rel='noopener noreferrer' className={styles.contactRow}>
                                <span className={`${styles.icon} ${styles.resume}`}><HiDocumentText size={15} /></span>
                                CV <em>↗</em>
                            </a>
                        </div>
                        <div>
                            <h4>Based in</h4>
                            <p>Bhuj, Gujarat, India</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}