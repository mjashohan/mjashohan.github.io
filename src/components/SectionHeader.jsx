// Section heading in datasheet style: a part-number/§ code on the left,
// title and a short (usually sarcastic) subtitle on the right.
export default function SectionHeader({ id, index, title, subtitle }) {
    return (
        <header className="section-head">
            <div className="section-code" aria-hidden="true">
                MJA-01 / <b>§{index}</b>
            </div>
            <div>
                <h2 id={`${id}-title`}>{title}</h2>
                {subtitle && <p>{subtitle}</p>}
            </div>
        </header>
    );
}

// Shared wrapper so every section gets the same id, spacing and labelling.
export function Section({ id, index, title, subtitle, children }) {
    return (
        <section id={id} className="section" aria-labelledby={`${id}-title`}>
            <div className="page">
                <SectionHeader id={id} index={index} title={title} subtitle={subtitle} />
                {children}
            </div>
        </section>
    );
}
