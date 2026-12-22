import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
// The earlier hero visual, the MJA-01 chip datasheet, still lives in
// Datasheet.jsx: import it and swap <Terminal /> for <Datasheet /> to bring it back.
import Terminal from './Terminal.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function Hero() {
    const { t, content } = useI18n();
    const { personal } = content;

    return (
        <section id="top" className="page hero" aria-labelledby="hero-name">
            <div className="hero-text">
                <p className="kicker">
                    <span className="status-dot" aria-hidden="true" />
                    {personal.title} · {personal.location}
                </p>
                <h1 id="hero-name">
                    {personal.shortName}
                    <span className="accent-dot">.</span>
                </h1>
                <p className="hero-lede">{t.hero.lede}</p>
                <p className="hero-sub">{t.hero.sub}</p>
                <div className="hero-actions">
                    <a className="btn btn-primary" href="#projects">
                        {t.hero.seeWork}
                        <FiArrowDown aria-hidden="true" />
                    </a>
                    <a className="btn btn-ghost" href={`mailto:${personal.email}`}>
                        {t.hero.getInTouch}
                        <FiArrowUpRight aria-hidden="true" />
                    </a>
                </div>
                <p className="hero-note">{t.hero.note}</p>
            </div>

            <div className="hero-visual">
                <Terminal />
            </div>
        </section>
    );
}
