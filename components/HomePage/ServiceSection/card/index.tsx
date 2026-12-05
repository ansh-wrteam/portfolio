import React, { forwardRef } from 'react';
import type { IconType } from 'react-icons';
import styles from './card.module.scss';

interface ServiceCardProps {
    title: string;
    numbering: string;
    listItems: string[]; // New prop for dynamic list items
    tool: { name: string; Icon: IconType; light: string };
}

const ServiceCard = forwardRef<HTMLDivElement, ServiceCardProps>(
    ({ title, numbering, listItems, tool }, ref) => {
        return (
            <div className={styles.card} ref={ref}>
                <div className={styles.cardWrapper}>
                    <div className={styles.flipCardInner}>
                        <div
                            className={`${styles.flipCardFront} flipCardFrontA`}
                            data-tool={tool.name}
                            style={{ ['--light' as string]: tool.light }}
                        >
                            <span className={styles.corner}>{numbering}</span>
                            <tool.Icon className={styles.logo} aria-label={tool.name} />
                            <span className={styles.toolName}>{tool.name}</span>
                        </div>
                        {/* Card details */}
                        <div className={`${styles.flipCardBack} flipCardBackB`}>
                            <h3 className={styles.title}>{title}</h3>
                            <ul>
                                {listItems.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                            <h2 className={styles.numbering}>{numbering}</h2>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
);

ServiceCard.displayName = 'ServiceCard';
export default ServiceCard;