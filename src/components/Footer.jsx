import { useI18n } from '../i18n/I18nProvider.jsx';

export default function Footer() {
    const { t, content } = useI18n();
    const { personal } = content;

    return (
        <footer className="footer">
            <div className="page footer-inner">
                <div>
                    <p style={{ marginBottom: 12 }}>{t.footer.disclaimer}</p>
                    <p className="mono">
                        {t.footer.builtBy} {personal.shortName} · © {new Date().getFullYear()}
                        {personal.lastUpdated && (
                            <>
                                {' '}
                                · {t.footer.revised} {personal.lastUpdated.date}, {personal.lastUpdated.place}
                            </>
                        )}
                    </p>
                </div>
                <a className="mono" href="#top">
                    ↑ {t.footer.top}
                </a>
            </div>
        </footer>
    );
}
