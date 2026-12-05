import Link from 'next/link';
import Image from 'next/image';
import styles from './ProjectsSection.module.scss';
import { projects, Project, promoVideos } from '@/data/projectsData';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

type TabKey = 'graphics' | 'feature' | 'uiux' | 'presentation' | 'video';

const tabs: { key: TabKey; label: string }[] = [
    { key: 'graphics', label: 'Graphics Work' },
    { key: 'feature', label: 'Feature Graphics' },
    { key: 'uiux', label: 'UI|UX Work' },
    { key: 'presentation', label: 'Presentation Work' },
    { key: 'video', label: 'Promo Videos' },
];

// Tabs whose cards open the project's Figma file
const figmaTabs: TabKey[] = ['uiux', 'presentation'];

type WorkItem = Project['gallery'][number] & { project: Project };

// Figma presentations go to "Presentation Work"; Figma UI kits go to "UI|UX Work";
// banners, store screenshots and feature graphics go to "Feature Graphics";
// every social media / product post goes to "Graphics Work".
const tabOf = (project: Project, item: Project['gallery'][number]): TabKey =>
    project.kind === 'presentation'
        ? 'presentation'
        : project.figma
            ? 'uiux'
            : project.slug === 'app-store-screenshots' || item.wide || item.src.includes('banner')
                ? 'feature'
                : 'graphics';

const allWork: Record<TabKey, WorkItem[]> = { graphics: [], feature: [], uiux: [], presentation: [], video: [] };
projects.forEach((project) =>
    project.kind === 'presentation'
        ? // One card per presentation (its thumbnail); the slides live on its details page
          allWork.presentation.push({ src: project.img, alt: project.title, project })
        : project.gallery.forEach((item) => allWork[tabOf(project, item)].push({ ...item, project }))
);

export default function ProjectsSection() {
    const [active, setActive] = useState<TabKey>('graphics');
    const router = useRouter();

    // Open the tab named in ?tab= (used by the breadcrumbs on project pages)
    useEffect(() => {
        const tab = router.query.tab;
        if (router.isReady && typeof tab === 'string' && tabs.some((t) => t.key === tab)) setActive(tab as TabKey);
    }, [router.isReady, router.query.tab]);
    const items = allWork[active];

    return (
        <section className={styles.ProjectsSection}>
            {/* Tabs */}
            <div className={styles.tabs} role="tablist">
                {tabs.map((tab) => (
                    <button
                        key={tab.key}
                        role="tab"
                        aria-selected={active === tab.key}
                        className={active === tab.key ? styles.active : ''}
                        onClick={() => setActive(tab.key)}
                    >
                        {tab.label}
                        <span>{(tab.key === 'video' ? promoVideos.length : allWork[tab.key].length) || 'Soon'}</span>
                    </button>
                ))}
            </div>

            {/* Work grid */}
            {active === 'video' ? (
                <div key={active} className={styles.videoGrid}>
                    {promoVideos.map((video) => (
                        <div key={video.src} className={styles.videoCard}>
                            <div className={styles.player}>
                                {/* Poster image shows until play; preload="none" loads nothing until clicked.
                                    View only: no download, speed, picture-in-picture, casting or right-click menu. */}
                                <video
                                    src={video.src}
                                    poster={video.poster}
                                    controls
                                    preload="none"
                                    playsInline
                                    controlsList="nodownload noplaybackrate noremoteplayback"
                                    disablePictureInPicture
                                    {...{ disableremoteplayback: '' }}
                                    onContextMenu={(e) => e.preventDefault()}
                                    draggable={false}
                                />
                            </div>
                            <div className={styles.uiuxInfo}>
                                <div className={styles.uiuxText}>
                                    <h3>{video.title}</h3>
                                    <h4>{video.tagline}</h4>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : items.length > 0 ? (
                figmaTabs.includes(active) ? (
                    <div key={active} className={styles.uiuxGrid}>
                        {items.map((item) => {
                            // Presentations open their details page inside the portfolio; UI kits open Figma
                            const isPres = item.project.kind === 'presentation';
                            const cardProps = isPres
                                ? { href: `/projects/${item.project.slug}` }
                                : { href: item.project.figma ?? '#', target: '_blank', rel: 'noopener noreferrer' };
                            return (
                            <Link key={item.src} {...cardProps} className={styles.uiuxCard}>
                                <div className={styles.thumb}>
                                    <Image src={item.src} alt={item.alt} width={1208} height={840} unoptimized />
                                </div>
                                <div className={styles.uiuxInfo}>
                                    {(() => {
                                        // "Name – Tagline" → short name on top, tagline below
                                        const [name, ...rest] = item.project.title.split(' – ');
                                        return (
                                            <div className={styles.uiuxText}>
                                                <h3>{name}</h3>
                                                {rest.length > 0 && <h4>{rest.join(' – ')}</h4>}
                                                <p>{item.project.format}</p>
                                            </div>
                                        );
                                    })()}
                                    <span>{isPres ? 'View Presentation →' : 'Open in Figma ↗'}</span>
                                </div>
                            </Link>
                            );
                        })}
                    </div>
                ) : (
                <div key={active} className={`${styles.grid} ${active === 'feature' ? styles.featureGrid : ''}`}>
                    {items.map((item) => (
                        <Link
                            key={item.src}
                            href={`/projects/${item.project.slug}`}
                            className={`${styles.workCard} ${item.wide ? styles.wide : ''}`}
                        >
                            <Image src={item.src} alt={item.alt} width={1600} height={1600} unoptimized />
                            <div className={styles.overlay}>
                                <h5>{item.group ?? item.project.title}</h5>
                            </div>
                        </Link>
                    ))}
                </div>
                )
            ) : (
                <div key={active} className={styles.empty}>
                    <h3>UI/UX case studies coming soon</h3>
                    <p>App and website design projects will be added here shortly.</p>
                </div>
            )}
        </section>
    );
}
