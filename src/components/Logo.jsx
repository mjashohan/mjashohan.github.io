// Alternative mark: a three-unit server stack. The top unit shows a terminal
// prompt with a block cursor (>█) and an orange "online" light; the units below
// have vents and idle lights. Not used at the moment: see Logo below.
export function ServerMark({ size = 28 }) {
    const units = [3, 12.5, 22]; // y of each 7px-tall unit
    return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
            {units.map((y) => (
                <rect key={y} x="3" y={y} width="26" height="7" rx="2" fill="var(--ink)" />
            ))}

            {/* Top unit: prompt chevron and a block cursor (blinks a few times on load) */}
            <path
                d="M7 4.9 9.6 6.5 7 8.1"
                fill="none"
                stroke="var(--bg)"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <rect x="11.2" y="4.5" width="3.4" height="4" rx="0.6" fill="var(--bg)" />
            {/* Lower units: vents */}
            {units.slice(1).map((y) => (
                <path
                    key={y}
                    d={`M7 ${y + 3.5}h7`}
                    stroke="var(--bg)"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    opacity="0.45"
                />
            ))}
            {/* Status lights: top one is "online" */}
            <circle cx="24.5" cy={units[0] + 3.5} r="1.6" fill="var(--accent)" />
            {units.slice(1).map((y) => (
                <circle key={y} cx="24.5" cy={y + 3.5} r="1.3" fill="var(--bg)" opacity="0.45" />
            ))}
        </svg>
    );
}

// Alternative mark: a DIP chip with an orange notch (the very first logo).
export function ChipMark({ size = 28 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
            <g fill="var(--ink-3)">
                {[8, 14, 20].map((y) => (
                    <g key={y}>
                        <rect x="2" y={y} width="5" height="3" rx="1" />
                        <rect x="25" y={y} width="5" height="3" rx="1" />
                    </g>
                ))}
            </g>
            <rect x="6" y="4" width="20" height="24" rx="3" fill="var(--ink)" />
            <path d="M12.5 4a3.5 3.5 0 0 0 7 0z" fill="var(--accent)" />
            <text
                x="16"
                y="21.5"
                textAnchor="middle"
                fontFamily="var(--font-display)"
                fontWeight="700"
                fontSize="12"
                fill="var(--bg)"
            >
                S
            </text>
        </svg>
    );
}

// The logo: a shebang (#!) followed by the name, like the first line of a
// script: the line that tells the system how to run it. Code that runs on
// servers, which is the job. public/favicon.svg is the #! on its own.
// To use one of the marks above instead, put <ServerMark /> or <ChipMark />
// in place of the #! span.
export default function Logo({ href = '#top', label }) {
    return (
        <a className="logo" href={href} aria-label={label}>
            <span className="logo-word">
                <span className="logo-bang" aria-hidden="true">
                    #!
                </span>
                shohan
            </span>
        </a>
    );
}
