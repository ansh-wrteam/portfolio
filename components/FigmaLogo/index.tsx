import type { SVGProps } from "react";

// Figma's official five-colour mark (react-icons only ships a one-colour version).
type Props = SVGProps<SVGSVGElement> & { size?: number | string; color?: string };

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- `color` is pulled out so it is not passed to the <svg>
export default function FigmaLogo({ size, color: _color, ...props }: Props) {
    // `size` / `color` are accepted so it can stand in for react-icons; the logo keeps its own colours
    const dim = size !== undefined ? { height: size, width: typeof size === "number" ? (size * 38) / 57 : size } : {};
    return (
        <svg {...dim} viewBox="0 0 38 57" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figma" {...props}>
            <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1abcfe" />
            <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0acf83" />
            <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#ff7262" />
            <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#f24e1e" />
            <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#a259ff" />
        </svg>
    );
}
