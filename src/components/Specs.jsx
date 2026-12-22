import { Fragment } from 'react';
import { Section } from './SectionHeader.jsx';
import { SECTION_INDEX } from './Navigation.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

function Meter({ level, label }) {
    return (
        <span className="meter" role="img" aria-label={`${level}/5 – ${label}`}>
            {[1, 2, 3, 4, 5].map((n) => (
                <i key={n} className={n <= level ? 'on' : undefined} />
            ))}
        </span>
    );
}

export default function Specs() {
    const { t, content } = useI18n();
    const s = t.specs;
    const { skillCategories, languages } = content;

    return (
        <Section id="specs" index={SECTION_INDEX.specs} title={s.title} subtitle={s.subtitle}>
            <div className="spec-grid">
                <table className="spec-table">
                    <caption>{s.caption}</caption>
                    <thead>
                        <tr>
                            <th scope="col">{s.colParameter}</th>
                            <th scope="col">{s.colRating}</th>
                            <th scope="col">{s.colNotes}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {skillCategories.map((cat) => (
                            <Fragment key={cat.title}>
                                <tr>
                                    <th colSpan={3} scope="rowgroup">
                                        {cat.title}
                                    </th>
                                </tr>
                                {cat.skills.map((skill) => (
                                    <tr key={skill.name} className="spec-row">
                                        <th scope="row" className="spec-name">
                                            {skill.name}
                                        </th>
                                        <td>
                                            <Meter level={skill.level} label={s.levels[skill.level]} />
                                        </td>
                                        <td className="spec-note">{s.levels[skill.level]}</td>
                                    </tr>
                                ))}
                            </Fragment>
                        ))}
                    </tbody>
                </table>

                <div>
                    <div className="card lang-card">
                        <h3>{s.languagesTitle}</h3>
                        <p className="mono">{s.languagesSub}</p>
                        {languages.map((l) => (
                            <div key={l.name} className="lang-row">
                                <div className="lang-row-top">
                                    <span>{l.name}</span>
                                    <span>{l.level}</span>
                                </div>
                                <div className="bar" aria-hidden="true">
                                    <span style={{ width: `${l.percent}%` }} />
                                </div>
                                {s.languageNotes[l.name] && <small>{s.languageNotes[l.name]}</small>}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
}
