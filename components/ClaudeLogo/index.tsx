import type { SVGProps } from "react";

// Claude's coral "spark" mark (react-icons has no Claude icon): twelve rounded rays of uneven length.
const rays = [11.2, 8.4, 10.6, 7.8, 11.4, 8.2, 10.8, 8.0, 11.2, 8.6, 10.4, 7.8];

type Props = SVGProps<SVGSVGElement> & { size?: number | string; color?: string };

export default function ClaudeLogo({ size, color = "#d97757", ...props }: Props) {
    const dim = size !== undefined ? { width: size, height: size } : {};
    return (
        <svg {...dim} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Claude" {...props}>
            <g stroke={color} strokeWidth="3" strokeLinecap="round" fill="none">
                {rays.map((len, i) => {
                    const a = (i * 30 * Math.PI) / 180;
                    const x1 = 12 + Math.cos(a) * 2.6, y1 = 12 + Math.sin(a) * 2.6;
                    const x2 = 12 + Math.cos(a) * len, y2 = 12 + Math.sin(a) * len;
                    return <line key={i} x1={x1.toFixed(2)} y1={y1.toFixed(2)} x2={x2.toFixed(2)} y2={y2.toFixed(2)} />;
                })}
            </g>
        </svg>
    );
}
