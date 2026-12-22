import { useEffect, useState } from 'react';
import { FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi';
import { Section } from './SectionHeader.jsx';
import { SECTION_INDEX } from './Navigation.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function Contact() {
    const { t, content } = useI18n();
    const c = t.contact;
    const { personal } = content;
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!copied) return undefined;
        const id = setTimeout(() => setCopied(false), 1800);
        return () => clearTimeout(id);
    }, [copied]);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(personal.email);
            setCopied(true);
        } catch {
            window.location.href = `mailto:${personal.email}`;
        }
    };

    return (
        <Section id="contact" index={SECTION_INDEX.contact} title={c.title} subtitle={c.subtitle}>
            <div className="card order">
                <div>
                    <p className="order-label">{c.label}</p>
                    <a className="order-email" href={`mailto:${personal.email}`}>
                        {personal.email}
                    </a>
                    <div className="order-actions">
                        <a className="btn btn-primary" href={`mailto:${personal.email}`}>
                            {c.send}
                            <FiArrowUpRight aria-hidden="true" />
                        </a>
                        <button type="button" className="btn btn-ghost" onClick={copy} aria-live="polite">
                            {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                            {copied ? c.copied : c.copy}
                        </button>
                    </div>
                </div>

                <div className="order-side">
                    <p className="order-label">{c.also}</p>
                    <dl>
                        <div>
                            <dt>LinkedIn</dt>
                            <dd>
                                <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">
                                    /in/mjashohan1
                                </a>
                            </dd>
                        </div>
                        <div>
                            <dt>GitHub</dt>
                            <dd>
                                <a href={personal.github} target="_blank" rel="noopener noreferrer">
                                    @{personal.githubUser}
                                </a>
                            </dd>
                        </div>
                        <div>
                            <dt>{c.based}</dt>
                            <dd>{personal.location}</dd>
                        </div>
                    </dl>
                </div>
            </div>
        </Section>
    );
}
