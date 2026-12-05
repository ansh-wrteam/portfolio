import { GetStaticPaths, GetStaticProps } from 'next';
import Image from 'next/image';
import { projects, Project } from '@/data/projectsData';
import styles from './ProjectPage.module.scss';
import Tag from '@/components/Tag';
import { tintFromImage } from '@/utils/artworkTint';
import BookCallSection from '@/components/HomePage/BookCallSection';
import Head from 'next/head';
import Link from 'next/link';
import { gsap } from '@/libs/gsap';
import { CSSProperties, Fragment, useEffect, useRef } from 'react';

// Fetch the list of possible slugs for static generation
export const getStaticPaths: GetStaticPaths = async () => {
    const paths = projects.map((project) => ({
        params: { slug: project.slug },
    }));

    return {
        paths,
        fallback: false, // Use 'blocking' if you want to handle undefined slugs dynamically
    };
};

// Fetch the project data based on the slug
export const getStaticProps: GetStaticProps = async ({ params }) => {
    const { slug } = params!;
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        return { notFound: true }; // Return 404 if project not found
    }

    return {
        props: { project },
    };
};

type ProjectPageProps = {
    project: Project;
};

// Which Projects tab a project lives in (matches the tabs on /projects)
const tabFor = (project: Project): { key: string; label: string } =>
    project.kind === 'presentation'
        ? { key: 'presentation', label: 'Presentation Work' }
        : project.figma
            ? { key: 'uiux', label: 'UI|UX Work' }
            : project.slug === 'app-store-screenshots'
                ? { key: 'feature', label: 'Feature Graphics' }
                : { key: 'graphics', label: 'Graphics Work' };

const ProjectPage = ({ project }: ProjectPageProps) => {
    const tab = tabFor(project);
    const isPres = project.kind === 'presentation';
    const pageRef = useRef<HTMLDivElement | null>(null);

    const details = ([
        ['Client', project.client],
        ['Services', project.services],
        ['Tools', project.tools],
        ['Format', project.format],
    ] as [string, string | undefined][]).filter((d): d is [string, string] => Boolean(d[1]));

    const sections = ([
        ['Overview', project.overview],
        ['Objective', project.objective],
        ['Process', project.process],
        ['Impact', project.impact],
    ] as [string, string | undefined][]).filter((d): d is [string, string] => Boolean(d[1]));

    // quick facts shown in the header
    const facts = ([
        [String(project.gallery.length), 'Designs'],
        [project.tools, 'Tools'],
        [project.client, 'Client'],
    ] as [string | undefined, string][]).filter((f): f is [string, string] => Boolean(f[0]));

    useEffect(() => {
        const root = pageRef.current;
        if (!root) return;
        const tl = gsap.from(root.querySelectorAll('[data-rise]'), {
            y: 28, opacity: 0, duration: 0.8, stagger: 0.09, ease: 'power3.out',
        });
        return () => { tl.kill(); };
    }, []);

    // colour the whole page from the project's own cover
    const tint = (img: HTMLImageElement | null) => {
        if (img && img.complete && pageRef.current) tintFromImage(img, pageRef.current);
    };

    return (
        <>
            <Head>
                <title>{`${project?.title || 'Untitled Project'} | Ansh Gor`}</title>
            </Head>

            <div className={styles.page} ref={pageRef}>
                {/*========= Header ==========*/}
                <header className={styles.hero}>
                    <div className={styles.heroInner}>
                        <div className={styles.heroText}>
                            <nav className={styles.breadcrumbs} aria-label="Breadcrumb" data-rise>
                                <Link href="/">Home</Link>
                                <span aria-hidden="true">/</span>
                                <Link href="/projects/">Projects</Link>
                                <span aria-hidden="true">/</span>
                                <Link href={`/projects/?tab=${tab.key}`}>{tab.label}</Link>
                            </nav>

                            <div data-rise><Tag text={tab.label} /></div>
                            <h1 data-rise>{project.title}</h1>

                            <div className={styles.chips} data-rise>
                                {project.category.map((cat) => <span key={cat}>{cat}</span>)}
                            </div>

                            <ul className={styles.facts} data-rise>
                                {facts.map(([value, label]) => (
                                    <li key={label}><b>{value}</b><span>{label}</span></li>
                                ))}
                            </ul>
                        </div>

                        <div className={styles.cover} data-rise>
                            <Image
                                src={project.img}
                                alt={project.title}
                                width={1208}
                                height={840}
                                unoptimized
                                priority
                                ref={tint}
                                onLoad={(e) => tint(e.currentTarget)}
                            />
                        </div>
                    </div>
                </header>

                {/*========= Content ==========*/}
                <section className={`${styles.projectContent} ${isPres ? styles.presContent : ''}`}>
                    {/* Sticky project details */}
                    <div className={styles.sticky}>
                        <div className={styles.wrapper}>
                            <h2>Project details</h2>
                            {details.map(([label, value]) => (
                                <div key={label}>
                                    <h3>{label}</h3>
                                    <h4>{value}</h4>
                                </div>
                            ))}
                        </div>
                        {(project.live || project.figma) && (
                            <div className={styles.actions}>
                                {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Launch project ↗</a>}
                                {project.figma && <a href={project.figma} target="_blank" rel="noopener noreferrer">Open in Figma ↗</a>}
                            </div>
                        )}
                    </div>

                    {/* Scroll project content */}
                    <div className={styles.scroll}>
                        {sections.map(([heading, text], i) => (
                            <div key={heading}>
                                <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                                <h2>{heading}</h2>
                                <p>{text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/*========= Figma embed (UI/UX projects) ==========*/}
                {project.figma ? (
                <section className={styles.figmaEmbed}>
                    <div className={styles.embedHead}>
                        <h2>Explore the Figma file</h2>
                        <a href={project.figma} target="_blank" rel="noopener noreferrer">Open in Figma ↗</a>
                    </div>
                    <div className={styles.frame}>
                        <iframe
                            src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(project.figma)}`}
                            title={`${project.title} Figma file`}
                            loading="lazy"
                            allowFullScreen
                        />
                    </div>
                </section>
                ) : (
                /*========= Gallery ==========*/
                <section className={`${styles.gallery} ${isPres ? styles.slides : ''}`}>
                    {project.gallery.map((item, idx) => (
                        <Fragment key={item.src}>
                            {item.group && item.group !== project.gallery[idx - 1]?.group && (
                                <h2 className={styles.groupTitle}>{item.group}</h2>
                            )}
                            <div
                                className={item.wide ? styles.wide : ''}
                                style={{ '--span': 60 / (project.groupCols?.[item.group ?? ''] ?? 3) } as CSSProperties}
                            >
                                <Image src={item.src} alt={item.alt} width={1920} height={1080} unoptimized />
                            </div>
                        </Fragment>
                    ))}
                </section>
                )}
            </div>

            {/*========= Book Call Section ==========*/}
            <BookCallSection />
        </>
    );
};

export default ProjectPage;
