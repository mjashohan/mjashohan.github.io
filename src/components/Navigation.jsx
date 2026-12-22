import { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import Logo from './Logo.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

// Section ids that appear in the nav. Labels come from t.nav.sections[id].
// Sections not listed here (education, activities) are reached by scrolling.
export const NAV_SECTIONS = ['about', 'specs', 'experience', 'projects', 'lab', 'contact'];

// "§n" numbers printed next to every section heading, in page order.
export const SECTION_INDEX = {
    about: 1,
    specs: 2,
    experience: 3,
    education: 4,
    projects: 5,
    lab: 6,
    activities: 7,
    contact: 8,
};

function useActiveSection(ids) {
    const [active, setActive] = useState(null);

    useEffect(() => {
        const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
        if (!els.length || !('IntersectionObserver' in window)) return undefined;

        // A section is "active" while it crosses a thin band a third of the way
        // down the viewport, which matches where people actually read.
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActive(e.target.id);
                });
            },
            { rootMargin: '-33% 0px -60% 0px' },
        );
        els.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [ids]);

    return active;
}

export default function Navigation() {
    const { t } = useI18n();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const active = useActiveSection(NAV_SECTIONS);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Close the mobile menu with Escape, and when the viewport grows past it.
    useEffect(() => {
        if (!open) return undefined;
        const onKey = (e) => e.key === 'Escape' && setOpen(false);
        const mql = window.matchMedia('(min-width: 960px)');
        const onWide = () => mql.matches && setOpen(false);
        window.addEventListener('keydown', onKey);
        mql.addEventListener('change', onWide);
        return () => {
            window.removeEventListener('keydown', onKey);
            mql.removeEventListener('change', onWide);
        };
    }, [open]);

    return (
        <>
            <header className={`nav${scrolled || open ? ' is-scrolled' : ''}`}>
                <nav className="page nav-inner" aria-label="Main">
                    <Logo label={t.nav.home} />

                    <ul className="nav-links">
                        {NAV_SECTIONS.map((id) => (
                            <li key={id}>
                                <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
                                    {t.nav.sections[id]}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="nav-tools">
                        <ThemeToggle />
                        <LanguageSwitcher />
                        <button
                            type="button"
                            className="icon-btn menu-btn"
                            onClick={() => setOpen((o) => !o)}
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
                        >
                            {open ? <FiX /> : <FiMenu />}
                        </button>
                    </div>
                </nav>
            </header>

            {open && (
                <div id="mobile-menu" className="mobile-menu">
                    <ul>
                        {NAV_SECTIONS.map((id) => (
                            <li key={id}>
                                <a href={`#${id}`} onClick={() => setOpen(false)}>
                                    {t.nav.sections[id]}
                                    <span>§{SECTION_INDEX[id]}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </>
    );
}
