import Link from 'next/link';
import Image from 'next/image';
import styles from './ProjectsSection.module.scss';
import { projects, Project, promoVideos } from '@/data/projectsData';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/router';
import { tintFromImage } from '@/utils/artworkTint';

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


// Tint a card from its own artwork (colour logic lives in utils/artworkTint.ts)
function applyTint(img: HTMLImageElement) {
    const card = img.closest('a') as HTMLElement | null;
    if (card) tintFromImage(img, card);
}


// Popup viewer for single-image cards (Graphics Work and Feature Graphics)
function Lightbox({ items, index, onClose, onStep }: { items: WorkItem[]; index: number; onClose: () => void; onStep: (d: number) => void }) {
    const rootRef = useRef<HTMLDivElement | null>(null);
    const item = items[index];

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') onStep(1);
            if (e.key === 'ArrowLeft') onStep(-1);
        };
        window.addEventListener('keydown', onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = prev;
        };
    }, [onClose, onStep]);

    // colour the popup from the artwork on screen
    const tint = (img: HTMLImageElement | null) => {
        if (!img || !img.complete || !rootRef.current) return;
        delete rootRef.current.dataset.tinted;
        tintFromImage(img, rootRef.current);
    };

    return createPortal(
        <div className={styles.lb} ref={rootRef} role="dialog" aria-modal="true" aria-label={item.alt} onClick={onClose} data-lenis-prevent>
            <button type="button" className={styles.lbClose} aria-label="Close" onClick={onClose}>✕</button>

            <button type="button" className={`${styles.lbNav} ${styles.lbPrev}`} aria-label="Previous" onClick={(e) => { e.stopPropagation(); onStep(-1); }}>‹</button>
            <button type="button" className={`${styles.lbNav} ${styles.lbNext}`} aria-label="Next" onClick={(e) => { e.stopPropagation(); onStep(1); }}>›</button>

            <figure className={styles.lbFigure}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img key={item.src} src={item.src} alt={item.alt} ref={tint} onLoad={(e) => tint(e.currentTarget)} onClick={(e) => e.stopPropagation()} />
            </figure>

            <div className={styles.lbBar} onClick={(e) => e.stopPropagation()}>
                <div className={styles.lbInfo}>
                    <div className={styles.lbChips}>
                        {item.project.category.slice(0, 3).map((c) => <span key={c}>{c}</span>)}
                    </div>
                    <h4>{item.group ?? item.project.title}</h4>
                    <p>{item.project.tools ? `${item.project.tools} · ` : ''}{index + 1} / {items.length}</p>
                </div>
                <Link href={`/projects/${item.project.slug}`} className={styles.lbLink} onClick={onClose}>
                    View full project ↗
                </Link>
            </div>
        </div>,
        document.body
    );
}

export default function ProjectsSection() {
    const [active, setActive] = useState<TabKey>('graphics');
    const [lightbox, setLightbox] = useState<number | null>(null);
    const router = useRouter();

    // Open the tab named in ?tab= (used by the breadcrumbs on project pages)
    useEffect(() => {
        const tab = router.query.tab;
        if (router.isReady && typeof tab === 'string' && tabs.some((t) => t.key === tab)) setActive(tab as TabKey);
    }, [router.isReady, router.query.tab]);
    const items = allWork[active];

    // closing/switching tabs must close the popup; stepping wraps around
    useEffect(() => { setLightbox(null); }, [active]);
    const closeLightbox = useCallback(() => setLightbox(null), []);
    const step = useCallback((d: number) => setLightbox((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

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
                                    <Image
                                        src={item.src}
                                        alt={item.alt}
                                        width={1208}
                                        height={840}
                                        unoptimized
                                        ref={(el) => { if (el && el.complete) applyTint(el); }}
                                        onLoad={(e) => applyTint(e.currentTarget)}
                                    />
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
                    {items.map((item, i) => (
                        <Link
                            key={item.src}
                            href={`/projects/${item.project.slug}`}
                            className={`${styles.workCard} ${item.wide ? styles.wide : ''}`}
                            onClick={(e) => {
                                // single images open in a popup; modified clicks (new tab) still follow the link
                                if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                                e.preventDefault();
                                setLightbox(i);
                            }}
                        >
                            <Image
                                src={item.src}
                                alt={item.alt}
                                width={1600}
                                height={1600}
                                unoptimized
                                ref={(el) => { if (el && el.complete) applyTint(el); }}
                                onLoad={(e) => applyTint(e.currentTarget)}
                            />
                            <div className={styles.overlay}>
                                <div className={styles.cats}>
                                    {item.project.category.slice(0, 2).map((c) => <span key={c}>{c}</span>)}
                                </div>
                                <h5>{item.group ?? item.project.title}</h5>
                                <p>{item.project.overview}</p>
                                <div className={styles.foot}>
                                    <span>
                                        {item.group ? item.project.gallery.filter((g) => g.group === item.group).length : item.project.gallery.length} designs
                                        {item.project.tools ? ` · ${item.project.tools}` : ''}
                                    </span>
                                    <b aria-hidden>⤢</b>
                                </div>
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

            {lightbox !== null && items[lightbox] && (
                <Lightbox items={items} index={lightbox} onClose={closeLightbox} onStep={step} />
            )}
        </section>
    );
}
