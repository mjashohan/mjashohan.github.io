import { FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import { Section } from './SectionHeader.jsx';
import { SECTION_INDEX } from './Navigation.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function About() {
    const { t, content } = useI18n();
    const { personal } = content;
    const a = t.about;

    const facts = [
        { icon: FiMail, label: a.email, value: personal.email, href: `mailto:${personal.email}` },
        { icon: FiMapPin, label: a.location, value: personal.location },
        { icon: FiGithub, label: 'GitHub', value: `github.com/${personal.githubUser}`, href: personal.github },
        {
            icon: FiLinkedin,
            label: 'LinkedIn',
            value: 'linkedin.com/in/mjashohan1',
            href: personal.linkedin,
        },
    ];

    return (
        <Section id="about" index={SECTION_INDEX.about} title={a.title} subtitle={a.subtitle}>
            <div className="about">
                <div className="about-photo">
                    <figure>
                        <img src={personal.avatar} alt={personal.name} width="240" height="240" loading="lazy" />
                        <figcaption>
                            <span>{a.photoCaption}</span>
                        </figcaption>
                    </figure>
                </div>

                <div className="about-text">
                    <p>{personal.about}</p>
                    <div className="tldr">
                        <b>{a.tldrLabel}</b>
                        <span>{a.tldr}</span>
                    </div>

                    <dl className="facts">
                        {facts.map(({ icon: Icon, label, value, href }) => (
                            <div key={label}>
                                <dt title={label}>
                                    <Icon aria-hidden="true" />
                                    <span className="sr-only">{label}</span>
                                </dt>
                                <dd>
                                    {href ? (
                                        <a
                                            href={href}
                                            {...(href.startsWith('http')
                                                ? { target: '_blank', rel: 'noopener noreferrer' }
                                                : {})}
                                        >
                                            {value}
                                        </a>
                                    ) : (
                                        value
                                    )}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </Section>
    );
}
