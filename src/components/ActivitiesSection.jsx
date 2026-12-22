import { Section } from './SectionHeader.jsx';
import { SECTION_INDEX } from './Navigation.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function ActivitiesSection() {
    const { t, content } = useI18n();
    const { activities } = content;

    return (
        <Section
            id="activities"
            index={SECTION_INDEX.activities}
            title={t.activities.title}
            subtitle={t.activities.subtitle}
        >
            <div className="section-body field-grid">
                {activities.map((group) => (
                    <div key={group.id} className="field">
                        <h3>{group.category}</h3>
                        <ul>
                            {group.items.map((item) => (
                                <li key={item.name}>
                                    <b>{item.name}</b>
                                    <span>{item.detail}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </Section>
    );
}
