import { LANGUAGES, useI18n } from '../i18n/I18nProvider.jsx';

// Two-way segmented switch. The active language is reflected in the URL
// (`/` for English, `/de` for German) by the I18nProvider.
export default function LanguageSwitcher() {
    const { lang, setLang, t } = useI18n();

    return (
        <div className="lang-switch" role="group" aria-label={t.nav.language}>
            {LANGUAGES.map((l) => (
                <button
                    key={l.code}
                    type="button"
                    lang={l.code}
                    aria-pressed={l.code === lang}
                    aria-label={l.label}
                    title={l.label}
                    onClick={() => setLang(l.code)}
                >
                    {l.short}
                </button>
            ))}
        </div>
    );
}
