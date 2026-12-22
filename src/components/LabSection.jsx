import { FiArrowUpRight } from 'react-icons/fi';
import { Section } from './SectionHeader.jsx';
import { SECTION_INDEX } from './Navigation.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

// Static pages served straight out of public/. Copy lives in t.lab.kits[id].
const GROUPS = [
    {
        id: 'tech',
        kits: [
            { id: 'shell', sku: 'EVK-SH', href: '/technicalTutorials/TARDIS_Shell_Academy.html' },
            { id: 'git', sku: 'EVK-GIT', href: '/technicalTutorials/TARDIS_Git_Academy.html' },
            { id: 'docker', sku: 'EVK-DKR', href: '/technicalTutorials/TARDIS_Docker_Academy.html' },
        ],
    },
    {
        id: 'german',
        kits: [
            { id: 'artikel', sku: 'EVK-DE1', href: '/germanLessons/artikel/' },
            { id: 'cases', sku: 'EVK-DE2', href: '/germanLessons/akkusativ-dativ/' },
            { id: 'tests', sku: 'EVK-DE3', href: '/germanLessons/test/' },
        ],
    },
];

export default function LabSection() {
    const { t } = useI18n();
    const l = t.lab;

    return (
        <Section id="lab" index={SECTION_INDEX.lab} title={l.title} subtitle={l.subtitle}>
            {GROUPS.map((group) => (
                <div key={group.id} className="kit-group">
                    <p className="kit-group-label">{group.id === 'tech' ? l.techGroup : l.germanGroup}</p>
                    <div className="kits">
                        {group.kits.map((kit) => (
                            <a key={kit.id} className="card kit" href={kit.href} target="_blank" rel="noopener">
                                <span className="kit-sku">{kit.sku}</span>
                                <h4>{l.kits[kit.id].title}</h4>
                                <p>{l.kits[kit.id].desc}</p>
                                <span className="kit-open">
                                    {l.open}
                                    <FiArrowUpRight aria-hidden="true" />
                                </span>
                            </a>
                        ))}
                    </div>
                </div>
            ))}
        </Section>
    );
}
