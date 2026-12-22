import { useEffect } from 'react';
import Navigation from './components/Navigation.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Specs from './components/Specs.jsx';
import ExperienceSection from './components/ExperienceSection.jsx';
import EducationSection from './components/EducationSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import LabSection from './components/LabSection.jsx';
import ActivitiesSection from './components/ActivitiesSection.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { useI18n } from './i18n/I18nProvider.jsx';

// A small hello for the people who open DevTools on portfolios.
let greeted = false;
function useConsoleGreeting(email) {
    useEffect(() => {
        if (greeted) return;
        greeted = true;
        // eslint-disable-next-line no-console
        console.log(
            '%cMJA-01%c  You opened DevTools on a portfolio. We would get along.\nSource: https://github.com/mjashohan · Say hi: ' +
                email,
            'background:#ff5b1f;color:#1a1815;padding:2px 6px;border-radius:3px;font-weight:600',
            'color:inherit',
        );
    }, [email]);
}

export default function App() {
    const { t, content } = useI18n();
    useConsoleGreeting(content.personal.email);

    return (
        <>
            <a className="skip-link" href="#main">
                {t.skip}
            </a>
            <Navigation />
            <main id="main">
                <Hero />
                <About />
                <Specs />
                <ExperienceSection />
                <EducationSection />
                <ProjectsSection />
                <LabSection />
                <ActivitiesSection />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
