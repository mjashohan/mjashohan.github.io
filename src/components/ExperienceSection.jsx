import { Section } from './SectionHeader.jsx';
import { SECTION_INDEX } from './Navigation.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

const isOngoing = (period) => /present|heute/i.test(period);

// Jobs as datasheet revisions: newest on top, lettered A (oldest) upwards.
export default function ExperienceSection() {
    const { t, content } = useI18n();
    const e = t.experience;
    const { experience } = content;

    return (
        <Section id="experience" index={SECTION_INDEX.experience} title={e.title} subtitle={e.subtitle}>
            <ol className="revs">
                {experience.map((job, i) => {
                    const rev = String.fromCharCode(65 + experience.length - 1 - i);
                    const current = isOngoing(job.period);
                    return (
                        <li key={job.company} className="rev">
                            <div className="rev-meta">
                                <span className={`rev-id${current ? ' current' : ''}`}>
                                    Rev. {rev}
                                    {current ? ` · ${e.current}` : ''}
                                </span>
                                <br />
                                {job.period}
                                <br />
                                {job.location}
                            </div>
                            <div>
                                <h3>{job.company}</h3>
                                <p className="rev-role">{job.role}</p>
                                <ul className="rev-points">
                                    {job.bullets.map((b) => (
                                        <li key={b}>{b}</li>
                                    ))}
                                </ul>
                                {job.quip && (
                                    <p className="rev-note">
                                        <b>{e.changeNote}</b>
                                        {job.quip}
                                    </p>
                                )}
                                <ul className="tag-list" aria-label="Tech">
                                    {job.tech.map((tech) => (
                                        <li key={tech} className="tag">
                                            {tech}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </li>
                    );
                })}
            </ol>
        </Section>
    );
}
