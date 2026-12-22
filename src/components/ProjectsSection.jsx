import { useState } from 'react';
import { FiArrowUpRight, FiGitBranch, FiGithub, FiLock, FiRefreshCw, FiStar } from 'react-icons/fi';
import { Section } from './SectionHeader.jsx';
import { SECTION_INDEX } from './Navigation.jsx';
import { useGithubRepos } from '../hooks/useGithubRepos.js';
import { useI18n } from '../i18n/I18nProvider.jsx';

// Subset of GitHub's own language colours: the only place several hues appear,
// and each one means something.
const LANGUAGE_COLORS = {
    Java: '#b07219',
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    Python: '#3572A5',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Shell: '#89e051',
    Solidity: '#AA6746',
    Dart: '#00B4AB',
    Go: '#00ADD8',
    C: '#555555',
    'C++': '#f34b7d',
    PHP: '#4F5D95',
    Kotlin: '#A97BFF',
    Vue: '#41b883',
    'Jupyter Notebook': '#DA5B0B',
};

const INITIAL_COUNT = 6;

const formatDate = (iso, locale) =>
    iso ? new Date(iso).toLocaleDateString(locale, { month: 'short', year: 'numeric' }) : '';

const formatLastSynced = (ts, g) => {
    if (!ts) return g.never;
    const seconds = Math.round((Date.now() - ts) / 1000);
    if (seconds < 60) return g.justNow;
    const minutes = Math.round(seconds / 60);
    if (minutes < 60) return g.minAgo(minutes);
    return g.hAgo(Math.round(minutes / 60));
};

function RepoCard({ repo, index, g }) {
    const code = `AN-${String(index + 1).padStart(2, '0')}`;
    const body = (
        <>
            <div className="repo-top">
                <span>{code}</span>
                {repo.private ? (
                    <span className="repo-lock" title={g.privateTooltip}>
                        <FiLock aria-hidden="true" />
                        {g.private}
                    </span>
                ) : (
                    <FiArrowUpRight aria-hidden="true" />
                )}
            </div>
            <h4>{repo.name}</h4>
            <p className={repo.description ? undefined : 'empty'}>{repo.description || g.noDescription}</p>
            <div className="repo-foot">
                {repo.language && (
                    <span>
                        <i
                            className="lang-dot"
                            style={{ background: LANGUAGE_COLORS[repo.language] || 'var(--ink-3)' }}
                        />
                        {repo.language}
                    </span>
                )}
                {!repo.private && (
                    <>
                        <span>
                            <FiStar aria-hidden="true" />
                            {repo.stargazers_count}
                        </span>
                        <span>
                            <FiGitBranch aria-hidden="true" />
                            {repo.forks_count}
                        </span>
                    </>
                )}
                <span style={{ marginLeft: 'auto' }}>{formatDate(repo.pushed_at, g.dateLocale)}</span>
            </div>
        </>
    );

    return repo.private ? (
        <article className="card repo is-private">{body}</article>
    ) : (
        <a className="card repo" href={repo.html_url} target="_blank" rel="noopener noreferrer">
            {body}
        </a>
    );
}

function RepoGrid() {
    const { t, content } = useI18n();
    const g = t.github;
    const { personal } = content;
    const { repos, loading, error, lastSynced, sync } = useGithubRepos();
    const [expanded, setExpanded] = useState(false);

    const visible = expanded ? repos : repos.slice(0, INITIAL_COUNT);

    return (
        <div>
            <div className="repo-bar">
                <h3>
                    <FiGithub aria-hidden="true" />
                    {g.heading}
                    <span className="mono muted" style={{ fontSize: 12 }}>
                        {repos.length} {repos.length === 1 ? g.repo : g.repos}
                    </span>
                </h3>
                <div className="repo-bar-tools">
                    <span>
                        {g.synced} {formatLastSynced(lastSynced, g)}
                    </span>
                    <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={sync}
                        disabled={loading}
                        aria-label={g.syncAria}
                    >
                        <FiRefreshCw aria-hidden="true" style={loading ? { opacity: 0.4 } : undefined} />
                        {g.sync}
                    </button>
                </div>
            </div>

            {error && (
                <div className="notice" role="status">
                    {g.errorPrefix} {error}.{' '}
                    <a className="link" href={personal.github} target="_blank" rel="noopener noreferrer">
                        {g.errorLink}
                    </a>
                </div>
            )}

            <div className="repo-grid">
                {loading && repos.length === 0
                    ? Array.from({ length: INITIAL_COUNT }, (_, i) => (
                          <div key={i} className="card repo-skeleton" aria-hidden="true" />
                      ))
                    : visible.map((repo, i) => <RepoCard key={repo.id} repo={repo} index={i} g={g} />)}
            </div>

            {repos.length > INITIAL_COUNT && (
                <div className="repo-more">
                    <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => setExpanded((x) => !x)}
                        aria-expanded={expanded}
                    >
                        {expanded ? t.projects.showFewer : t.projects.showAll(repos.length)}
                    </button>
                </div>
            )}
        </div>
    );
}

function ReferenceDesigns() {
    const { t, content } = useI18n();
    const p = t.projects;
    const { thesisProjects } = content;

    return (
        <>
            <div className="subhead">
                <h3>{p.referenceTitle}</h3>
                <p>{p.referenceSub}</p>
            </div>
            <div className="refs">
                {thesisProjects.map((proj, i) => (
                    <article key={proj.title} className="card ref">
                        <div>
                            <div className="ref-kicker">
                                <b>RD-{String(i + 1).padStart(2, '0')}</b>
                                <span>{proj.type}</span>
                                <span>{proj.domain}</span>
                            </div>
                            <h4>{proj.title}</h4>
                            <p>{proj.description}</p>
                            <ul className="tag-list" style={{ marginBottom: 20 }}>
                                {proj.tags.map((tag) => (
                                    <li key={tag} className="tag">
                                        {tag}
                                    </li>
                                ))}
                            </ul>
                            <div className="ref-links">
                                {proj.links.map((l) => (
                                    <a
                                        key={l.url}
                                        className="link"
                                        href={l.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {l.label}
                                        <FiArrowUpRight aria-hidden="true" />
                                    </a>
                                ))}
                            </div>
                        </div>
                        <div>
                            <p className="ref-fn-label">{p.functions}</p>
                            <ol>
                                {proj.functions.map((f) => (
                                    <li key={f}>{f}</li>
                                ))}
                            </ol>
                        </div>
                    </article>
                ))}
            </div>
        </>
    );
}

export default function ProjectsSection() {
    const { t } = useI18n();
    return (
        <Section
            id="projects"
            index={SECTION_INDEX.projects}
            title={t.projects.title}
            subtitle={t.projects.subtitle}
        >
            <RepoGrid />
            <ReferenceDesigns />
        </Section>
    );
}
