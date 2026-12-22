import { FiMoon, FiSun } from 'react-icons/fi';
import { useThemeMode } from '../ThemeModeProvider.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

// Icon shows the mode you'll switch *to* (sun while dark, moon while light).
export default function ThemeToggle() {
    const { mode, toggle } = useThemeMode();
    const { t } = useI18n();
    const label = mode === 'dark' ? t.nav.switchToLight : t.nav.switchToDark;

    return (
        <button type="button" className="icon-btn" onClick={toggle} aria-label={label} title={label}>
            {mode === 'dark' ? <FiSun /> : <FiMoon />}
        </button>
    );
}
