import { Section } from './SectionHeader.jsx';
import { SECTION_INDEX } from './Navigation.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

const isOngoing = (period) => /present|heute/i.test(period);

export default function EducationSection() {
    const { t, content } = useI18n();
    const ed = t.education;
    const { education } = content;

    return (
        <Section id="education" index={SECTION_INDEX.education} title={ed.title} subtitle={ed.subtitle}>
            <div className="section-body edu-grid">
                {education.map((item) => (
                    <article key={item.degree} className="card edu">
                        <div className="edu-top">
                            <div>
                                <h3>{item.degree}</h3>
                                <p className="edu-inst">{item.institution}</p>
                            </div>
                            <span className="stamp" aria-hidden="true">
                                {isOngoing(item.period) ? ed.stampOngoing : ed.stampDone}
                            </span>
                        </div>
                        <div className="edu-period">{item.period}</div>
                        <div>
                            <p className="edu-focus-label">{ed.focusAreas}</p>
                            <ul className="tag-list">
                                {item.focus.map((f) => (
                                    <li key={f} className="tag">
                                        {f}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </article>
                ))}
            </div>
        </Section>
    );
}
