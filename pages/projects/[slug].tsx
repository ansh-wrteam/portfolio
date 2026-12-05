import { GetStaticPaths, GetStaticProps } from 'next';
import Image from 'next/image';
import { projects, Project } from '@/data/projectsData';
import styles from './ProjectPage.module.scss';
import Button from '@/components/Button';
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
    // Presentations get a compact header and a centred, width-capped slide column
    const isPres = project.kind === 'presentation';
    const imageRef = useRef<HTMLDivElement | null>(null);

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

    useEffect(() => {
        gsap.from(imageRef.current, {
            duration: 1.5,
            ease: "power3.out",
            scale: '1.4',
        });
    }, []);

    return (
        <>
            <Head>
                <title>{`${project?.title || 'Untitled Project'} | Ansh Gor`}</title>
            </Head>
            {/*========= Header ==========*/}
            <header className={`${styles.ProjectSinglePage} ${isPres ? styles.presentation : ''}`}>
                <div ref={imageRef} className={`${styles.imageWrapper} ${project.imgContain ? styles.contain : ''}`}>
                    <Image
                        src={project.img}
                        alt={project.title}
                        width={800}
                        height={500}
                        unoptimized
                    />
                </div>

                {/* Project Details */}
                <div className={styles.projectDetails}>
                    <div>
                        {/* Breadcrumbs: back to Home, Projects, or this project's tab */}
                        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
                            <Link href="/">Home</Link>
                            <span aria-hidden="true">/</span>
                            <Link href="/projects/">Projects</Link>
                            <span aria-hidden="true">/</span>
                            <Link href={`/projects/?tab=${tab.key}`}>{tab.label}</Link>
                            <span aria-hidden="true">/</span>
                            <span aria-current="page">{project.title.split(' – ')[0]}</span>
                        </nav>
                        <h1>{project.title}</h1>
                    </div>
                    <div className={styles.category}>
                        {project.category.map((cat, idx) => (
                            <h5 key={idx}>{cat}</h5>
                        ))}
                    </div>
                </div>
            </header>

            {/*========= Content ==========*/}
            <section className={`${styles.projectContent} ${isPres ? styles.presContent : ''}`}>
                {/* Sticky project details */}
                <div className={styles.sticky}>
                    <div className={styles.wrapper}>
                        <h2>Project Details</h2>
                        {details.map(([label, value]) => (
                            <div key={label}>
                                <h3>{label}</h3>
                                <h4>{value}</h4>
                            </div>
                        ))}
                    </div>
                    {project.live && <Button text="Launch Project" targetBlank={true} href={project.live} />}
                    {project.figma && <Button text="Open in Figma" targetBlank={true} href={project.figma} />}
                </div>

                {/* Scroll project Content */}
                <div className={styles.scroll}>
                    {sections.map(([heading, text]) => (
                        <div key={heading}>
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

            {/*========= Book Call Section ==========*/}
            <BookCallSection />
        </>
    );
};

export default ProjectPage;
