import { useI18n } from '../i18n/I18nProvider.jsx';

// The hero visual: Shohan, specified like an integrated circuit.
// Pins 1–8 run down the left side, 16–9 down the right (standard DIP numbering).
const LEFT = ['JAVA', 'LIFERAY', 'SPRING', 'REACT', 'SQL', 'GIT', 'OSGI', 'GND'];
const RIGHT = ['VCC', 'DOCKER', 'LINUX', 'ARDUINO', 'RPI', 'REST', 'SCRUM', 'NC'];

const BODY = { x: 210, y: 16, w: 140, h: 268 };
const pinY = (i) => 46 + i * 30;

function Pinout({ notes }) {
    return (
        <svg viewBox="80 0 400 300" role="img" aria-labelledby="pinout-title">
            <title id="pinout-title">
                {`MJA-01 pinout: ${[...LEFT, ...RIGHT].join(', ')}`}
            </title>

            {LEFT.map((name, i) => {
                const y = pinY(i);
                return (
                    <g key={name}>
                        <rect className="chip-pin" x={BODY.x - 22} y={y - 4} width="24" height="8" rx="1.5" />
                        <text className="chip-pin-name" x={BODY.x - 32} y={y + 4} textAnchor="end">
                            {name}
                        </text>
                        {notes[name] && (
                            <text className="chip-pin-note" x={BODY.x - 32} y={y + 16} textAnchor="end">
                                {notes[name]}
                            </text>
                        )}
                    </g>
                );
            })}

            {RIGHT.map((name, i) => {
                const y = pinY(i);
                return (
                    <g key={name}>
                        <rect className="chip-pin" x={BODY.x + BODY.w - 2} y={y - 4} width="24" height="8" rx="1.5" />
                        <text className="chip-pin-name" x={BODY.x + BODY.w + 32} y={y + 4}>
                            {name}
                        </text>
                        {notes[name] && (
                            <text className="chip-pin-note" x={BODY.x + BODY.w + 32} y={y + 16}>
                                {notes[name]}
                            </text>
                        )}
                    </g>
                );
            })}

            <rect className="chip-body" x={BODY.x} y={BODY.y} width={BODY.w} height={BODY.h} rx="8" />
            <path
                className="chip-notch"
                d={`M${BODY.x + BODY.w / 2 - 14} ${BODY.y} a14 14 0 0 0 28 0z`}
            />

            {/* Pin numbers, printed on the package edge */}
            {LEFT.map((_, i) => (
                <text key={`l${i}`} className="chip-label" x={BODY.x + 12} y={pinY(i) + 3} fontSize="9" opacity="0.6">
                    {i + 1}
                </text>
            ))}
            {RIGHT.map((_, i) => (
                <text
                    key={`r${i}`}
                    className="chip-label"
                    x={BODY.x + BODY.w - 12}
                    y={pinY(i) + 3}
                    fontSize="9"
                    textAnchor="end"
                    opacity="0.6"
                >
                    {16 - i}
                </text>
            ))}

            <g transform={`translate(${BODY.x + BODY.w / 2} ${BODY.y + BODY.h / 2}) rotate(-90)`}>
                <text className="chip-label" textAnchor="middle" y="-2" fontSize="26" fontWeight="600">
                    MJA-01
                </text>
                <text className="chip-label" textAnchor="middle" y="20" fontSize="10" opacity="0.65">
                    ESSEN · DE · 2026
                </text>
            </g>
        </svg>
    );
}

export default function Datasheet() {
    const { t, content } = useI18n();
    const ds = t.datasheet;
    const { personal, languages } = content;

    const io = languages.map((l) => `${l.name} ${l.level}`).join(' · ');

    return (
        <figure className="ds" style={{ margin: 0 }}>
            <div className="ds-head">
                <div className="ds-title">
                    MJA-01
                    <small>
                        {ds.partDesc}
                        <sup>1</sup>
                    </small>
                </div>
                <div className="ds-meta">
                    {ds.label}
                    <br />
                    {ds.rev} {personal.lastUpdated.date}
                </div>
            </div>

            <div className="ds-figure">
                <Pinout notes={ds.notes} />
            </div>
            <figcaption className="ds-caption">{ds.caption}</figcaption>

            <table className="ds-table">
                <tbody>
                    <tr>
                        <th scope="row">{ds.package}</th>
                        <td>{ds.packageValue}</td>
                    </tr>
                    {ds.rows.map(([k, v]) => (
                        <tr key={k}>
                            <th scope="row">{k}</th>
                            <td>{v}</td>
                        </tr>
                    ))}
                    <tr>
                        <th scope="row">{ds.ioLabel}</th>
                        <td>{io}</td>
                    </tr>
                </tbody>
            </table>
            <div className="ds-foot">
                <sup>1</sup> {ds.footnote}
            </div>
        </figure>
    );
}
