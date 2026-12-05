import Link from 'next/link';
import { SiGmail } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';
import { HiDocumentText, HiPhone } from 'react-icons/hi2';
import styles from './Footer.module.scss';

const navigation = [
    { text: 'Home', href: '/' },
    { text: 'Projects', href: '/projects' },
];

const connect = [
    { text: 'anshgor5@gmail.com', href: 'mailto:anshgor5@gmail.com', external: false, Icon: SiGmail, tone: 'mail' },
    { text: '+91 6355 168 457', href: 'tel:+916355168457', external: false, Icon: HiPhone, tone: 'phone' },
    { text: 'LinkedIn', href: 'https://www.linkedin.com/in/ansh-gor-212195310/', external: true, Icon: FaLinkedinIn, tone: 'linkedin' },
    { text: 'CV', href: '/Ansh_Gor_Resume.pdf', external: true, Icon: HiDocumentText, tone: 'resume' },
];

const Footer: React.FC = () => {
    const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <footer className={styles.footer} id="contact">
            <div className={styles.container}>
                <div className={styles.top}>
                    {/* who */}
                    <div className={styles.about}>
                        <p className={styles.name}>Ansh Gor</p>
                        <h3>UI/UX &amp; Graphic Designer</h3>
                        <p className={styles.where}>Based in Bhuj, Gujarat, India</p>
                    </div>

                    {/* navigate */}
                    <nav className={styles.column} aria-label="Footer">
                        <h4>Navigate</h4>
                        {navigation.map(({ text, href }) => (
                            <Link key={text} href={href}><span>{text}</span><b>→</b></Link>
                        ))}
                    </nav>

                    {/* connect */}
                    <div className={styles.column}>
                        <h4>Connect</h4>
                        {connect.map(({ text, href, external, Icon, tone }) => (
                            <Link
                                key={text}
                                href={href}
                                target={external ? '_blank' : undefined}
                                rel={external ? 'noopener noreferrer' : undefined}
                            >
                                <span className={styles.item}>
                                    <span className={`${styles.icon} ${styles[tone]}`}><Icon size={15} /></span>
                                    {text}
                                </span>
                                <b>↗</b>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>© 2026 Ansh Gor. All rights reserved.</p>
                    <button type="button" onClick={toTop} className={styles.toTop}>
                        Back to top <b>↑</b>
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
