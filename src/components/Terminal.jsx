import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/I18nProvider.jsx';
import { useThemeMode } from '../ThemeModeProvider.jsx';
import { banner, files } from '../data/terminalFiles.js';
import { highlight } from '../lib/highlight.js';

// Hero visual: a small, genuinely working terminal.
// On load it "boots" Shohan.java like a Spring Boot app; afterwards visitors
// type their own commands (or tap the shortcuts). Output streams line by line,
// Ctrl+C interrupts, and commands shown in the output are clickable.

const PROMPT = 'shohan@essen:~$';
const INTRO = 'java Shohan.java';
const SECTIONS = ['about', 'specs', 'experience', 'education', 'projects', 'lab', 'activities', 'contact'];
const QUICK = ['help', 'cat Shohan.java', 'neofetch', 'skills', 'git log'];
const FILE_NAMES = Object.keys(files);
// Offered by Tab completion. Hidden easter eggs are deliberately left out.
const COMPLETIONS = [
    'help', 'whoami', 'neofetch', 'ls', 'skills', 'git log', 'projects', 'lab', 'contact',
    'open ', 'theme', 'lang ', 'clear', 'history', 'java Shohan.java', 'javac Shohan.java',
    ...FILE_NAMES.map((f) => `cat ${f}`),
];
const LAB_LINKS = [
    ['shell', '/technicalTutorials/TARDIS_Shell_Academy.html'],
    ['git', '/technicalTutorials/TARDIS_Git_Academy.html'],
    ['docker', '/technicalTutorials/TARDIS_Docker_Academy.html'],
    ['artikel', '/germanLessons/artikel/'],
    ['cases', '/germanLessons/akkusativ-dativ/'],
    ['tests', '/germanLessons/test/'],
];
// neofetch logo: the brand's shebang, drawn large (with #, naturally).
const LOGO = [
    '   ##  ##    ##',
    ' ##########  ##',
    '   ##  ##    ##',
    ' ##########  ##',
    '   ##  ##',
    '   ##  ##    ##',
];

// Stable fake commit hash from a string, so `git log` looks the part.
const shortHash = (s) => {
    let h = 2166136261;
    for (const ch of s) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
    return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7);
};

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Output model. A line is { segs, pre? }; a segment is { t, c?, href?, run? }.
// `pre` keeps a line unwrapped (code, ASCII art); `run` makes it clickable.
const L = (t, c) => ({ segs: [{ t, c }] });
const S = (...segs) => ({ segs });
const BLANK = { segs: [] };

export default function Terminal() {
    const { t, content, lang, setLang } = useI18n();
    const { mode, toggle } = useThemeMode();
    const term = t.term;

    const [lines, setLines] = useState([]);
    const [input, setInput] = useState('');
    const [typing, setTyping] = useState('');
    const [introDone, setIntroDone] = useState(false);
    const [busy, setBusy] = useState(false);
    const [history, setHistory] = useState([]);
    const [histIdx, setHistIdx] = useState(-1);

    const bodyRef = useRef(null);
    const inputRef = useRef(null);
    const queue = useRef([]); // pending { line, delay } items
    const timer = useRef(null);

    // ── Output queue ────────────────────────────────────────────────────
    const pump = useCallback(() => {
        if (!queue.current.length) {
            timer.current = null;
            setBusy(false);
            return;
        }
        const { delay } = queue.current[0];
        timer.current = setTimeout(() => {
            // Release this item plus any zero-delay items right behind it.
            const batch = [queue.current.shift().line];
            while (queue.current.length && queue.current[0].delay === 0) batch.push(queue.current.shift().line);
            setLines((prev) => [...prev, ...batch]);
            pump();
        }, delay);
    }, []);

    const enqueue = useCallback(
        (items) => {
            if (reducedMotion()) {
                setLines((prev) => [...prev, ...items.map((i) => i.line)]);
                return;
            }
            queue.current.push(...items);
            if (!timer.current) {
                setBusy(true);
                pump();
            }
        },
        [pump],
    );

    // Show everything still queued immediately (used before running a new command).
    const flush = () => {
        clearTimeout(timer.current);
        timer.current = null;
        const rest = queue.current.splice(0).map((i) => i.line);
        if (rest.length) setLines((prev) => [...prev, ...rest]);
        setBusy(false);
    };

    const interrupt = () => {
        clearTimeout(timer.current);
        timer.current = null;
        queue.current = [];
        setBusy(false);
        setLines((prev) => [...prev, L('^C', 'dim')]);
    };

    useEffect(() => () => clearTimeout(timer.current), []);

    const instant = (ls) => ls.map((line) => ({ line, delay: 0 }));
    const stream = (ls, delay) => ls.map((line) => ({ line, delay }));

    // ── Command output builders ─────────────────────────────────────────
    const bootSequence = () => {
        const start = Date.now();
        // Real current time in Essen, so the log feels live.
        const stamp = (offset) =>
            new Date(start + offset).toLocaleTimeString('en-GB', { timeZone: 'Europe/Berlin', hour12: false });
        const log = (offset, level, msg) =>
            S(
                { t: `${stamp(offset)}  `, c: 'stamp' },
                { t: level.padEnd(5), c: level === 'WARN' ? 'warn' : 'ok' },
                { t: ` ${msg}` },
            );
        return [
            ...stream(banner.map((b) => ({ segs: [{ t: b, c: 'accent' }], pre: true })), 45),
            { line: { segs: [{ t: ' :: Shohan ::   (v2026.12, Java 21)', c: 'dim' }], pre: true }, delay: 45 },
            { line: BLANK, delay: 0 },
            ...stream(
                [
                    log(0, 'INFO', 'Starting Shohan on Essen (Java 21)'),
                    log(214, 'INFO', 'Active profile: production'),
                    log(538, 'INFO', 'Beans loaded: java, liferay, react'),
                    log(902, 'INFO', 'Coffee pool ready (max-cups=3)'),
                    log(1187, 'WARN', 'German module: B1 compat mode'),
                    log(1563, 'INFO', 'Tomcat started on port 443'),
                    log(1871, 'INFO', 'Started Shohan in 1.87 seconds'),
                ],
                170,
            ),
        ];
    };

    const catFile = (name) => {
        const f = files[name];
        return stream(
            f.lines.map((l, i) => ({
                segs: [{ t: `${String(i + 1).padStart(3)}  `, c: 'faint' }, ...highlight[f.lang](l)],
                pre: true,
            })),
            12,
        );
    };

    const neofetch = () => {
        const n = term.neofetch;
        const info = [
            S({ t: 'shohan', c: 'accent' }, { t: '@' }, { t: 'essen', c: 'accent' }),
            L('------------', 'dim'),
            ['OS', n.os],
            ['Host', n.host],
            ['Kernel', n.kernel],
            ['Uptime', n.uptime],
            ['Packages', 'java liferay spring react'],
            ['Shell', n.shell],
            ['Langs', n.langs],
            ['Theme', n.theme(mode)],
            BLANK,
            S(...['blk1', 'blk2', 'blk3', 'blk4', 'blk5', 'blk6'].map((c) => ({ t: '   ', c }))),
        ].map((row) => (Array.isArray(row) ? S({ t: `${row[0]}: `, c: 'key' }, { t: row[1] }) : row));

        const rows = Math.max(LOGO.length, info.length);
        return stream(
            Array.from({ length: rows }, (_, i) => ({
                segs: [{ t: (LOGO[i] ?? '').padEnd(17), c: 'accent' }, ...(info[i]?.segs ?? [])],
                pre: true,
            })),
            30,
        );
    };

    const commands = {
        help: () =>
            instant([
                L(term.helpTitle, 'dim'),
                ...term.help.map(([cmd, desc]) =>
                    S(
                        cmd.includes('<') ? { t: cmd, c: 'accent' } : { t: cmd, c: 'accent', run: cmd },
                        { t: ' '.repeat(Math.max(1, 19 - cmd.length)) },
                        { t: desc },
                    ),
                ),
                BLANK,
                L(term.helpFoot, 'dim'),
            ]),
        whoami: () => {
            const p = content.personal;
            return instant([L(p.name, 'strong'), L(`${p.title} · ${p.location}`)]);
        },
        about: () => instant([L(t.about.tldr), S({ t: term.aboutMore, c: 'dim', run: 'open about' })]),
        neofetch,
        ls: () =>
            instant([
                S(
                    ...FILE_NAMES.flatMap((f) => [{ t: f, run: `cat ${f}` }, { t: '  ' }]),
                    { t: 'projects/', c: 'accent', run: 'projects' },
                    { t: '  ' },
                    { t: 'lab/', c: 'accent', run: 'lab' },
                ),
            ]),
        skills: () =>
            stream(
                [
                    ...content.skillCategories.flatMap((cat) => [
                        L(cat.title, 'dim'),
                        ...cat.skills.map((s) =>
                            S(
                                { t: `  ${s.name.padEnd(20)}` },
                                { t: '■'.repeat(s.level), c: 'accent' },
                                { t: '■'.repeat(5 - s.level), c: 'faint' },
                                { t: `  ${t.specs.levels[s.level]}`, c: 'dim' },
                            ),
                        ),
                    ]),
                    BLANK,
                    S({ t: term.skillsFoot, c: 'dim', run: 'open specs' }),
                ],
                15,
            ),
        'git log': () =>
            stream(
                content.experience.flatMap((job, i) => [
                    S(
                        { t: `* ${shortHash(job.company)} `, c: 'accent' },
                        ...(i === 0 ? [{ t: '(HEAD -> main) ', c: 'ok' }] : []),
                        { t: `${job.role} @ ${job.company}`, c: 'strong' },
                    ),
                    L(`  ${job.period} · ${job.location}`, 'dim'),
                ]),
                60,
            ),
        projects: () =>
            instant([
                ...content.thesisProjects.map((p) => S({ t: '- ', c: 'dim' }, { t: p.title })),
                BLANK,
                S({ t: term.projectsMore, c: 'dim', run: 'open projects' }),
            ]),
        lab: () =>
            instant([
                L(term.labTitle, 'dim'),
                ...LAB_LINKS.map(([id, href]) => S({ t: '- ', c: 'dim' }, { t: t.lab.kits[id].title, href })),
            ]),
        contact: () => {
            const p = content.personal;
            return instant([
                S({ t: 'email     ', c: 'dim' }, { t: p.email, href: `mailto:${p.email}` }),
                S({ t: 'linkedin  ', c: 'dim' }, { t: '/in/mjashohan1', href: p.linkedin }),
                S({ t: 'github    ', c: 'dim' }, { t: `@${p.githubUser}`, href: p.github }),
            ]);
        },
        history: () =>
            instant(
                history.length
                    ? history.map((h, i) => S({ t: `${String(i + 1).padStart(4)}  `, c: 'dim' }, { t: h, run: h }))
                    : [],
            ),
        'java shohan.java': bootSequence,
        'javac shohan.java': () => [{ line: L(term.javac, 'ok'), delay: 450 }],
        coffee: () => [{ line: L(term.coffee), delay: 600 }],
        uptime: () => instant([L(term.uptime)]),
        ping: () => instant([L(term.ping)]),
        exit: () => instant([L(term.exit)]),
        vim: () => instant([L(term.vim)]),
        ':q': () => instant([L(term.vimQuit, 'ok')]),
        date: () => {
            const now = new Date().toLocaleString(t.github.dateLocale, {
                timeZone: 'Europe/Berlin',
                weekday: 'short',
                day: 'numeric',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
            });
            return instant([L(`${now} (Essen)`), L(term.dateNote, 'dim')]);
        },
    };
    const aliases = {
        'java shohan': 'java shohan.java',
        './gradlew bootrun': 'java shohan.java',
        'mvn spring-boot:run': 'java shohan.java',
        'cat about.txt': 'about',
        experience: 'git log',
        'ls projects': 'projects',
        'ls lab': 'lab',
        'ls -la': 'ls',
        'ls -l': 'ls',
        ll: 'ls',
        dir: 'ls',
        hilfe: 'help',
        kontakt: 'contact',
        '?': 'help',
        man: 'help',
        ':wq': ':q',
        nvim: 'vim',
        vi: 'vim',
    };

    // Runs one command line and queues its output.
    const run = (raw) => {
        flush();
        const cmdLine = raw.trim();
        const echo = S({ t: `${PROMPT} `, c: 'prompt' }, { t: cmdLine });
        if (!cmdLine) return enqueue(instant([echo]));

        const lower = cmdLine.toLowerCase().replace(/\s+/g, ' ');
        const key = aliases[lower] ?? lower;
        const [head, ...args] = key.split(' ');
        const rawArgs = cmdLine.split(/\s+/).slice(1);

        if (key === 'clear') {
            queue.current = [];
            return setLines([]);
        }

        let out;
        if (commands[key]) out = commands[key]();
        else if (head === 'cat' || head === 'less' || head === 'more' || head === 'bat') {
            const name = FILE_NAMES.find((f) => f.toLowerCase() === (rawArgs[0] ?? '').toLowerCase());
            if (name) out = catFile(name);
            else if (!rawArgs[0]) out = instant([L(term.catUsage, 'warn')]);
            else out = instant([L(term.noFile(rawArgs[0]), 'err')]);
        } else if (head === 'sudo') out = instant([L(term.sudo, 'warn')]);
        else if (head === 'rm') out = instant([L(term.rm, 'warn')]);
        else if (head === 'open' || head === 'cd') {
            const target = (args[0] ?? '').replace(/[/.~]/g, '');
            if (SECTIONS.includes(target)) {
                out = instant([L(term.openOk(target), 'dim')]);
                setTimeout(() => document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' }), 250);
            } else out = instant([L(term.openUsage, 'warn')]);
        } else if (head === 'theme') {
            toggle();
            out = instant([L(term.themeOk(mode === 'dark' ? 'light' : 'dark'), 'dim')]);
        } else if (head === 'lang') {
            const next = args[0];
            if (next === 'en' || next === 'de') {
                out = next === lang ? [] : instant([L(term.langOk, 'dim')]);
                setLang(next);
            } else out = instant([L(term.langUsage, 'warn')]);
        } else out = instant([L(term.notFound(cmdLine.split(/\s+/)[0]), 'err')]);

        enqueue([{ line: echo, delay: 0 }, ...out]);
    };

    // Keep a ref so timers and click handlers always call the latest `run`.
    const runRef = useRef(run);
    runRef.current = run;

    // ── Intro: type `java Shohan.java`, boot, then show the hint ─────────
    useEffect(() => {
        const finish = () => {
            setTyping('');
            setIntroDone(true);
            runRef.current(INTRO);
            enqueue([
                { line: BLANK, delay: 250 },
                { line: L(t.term.hint, 'dim'), delay: 0 },
            ]);
        };
        if (reducedMotion()) {
            finish();
            return undefined;
        }
        let i = 0;
        let id = setTimeout(function step() {
            i += 1;
            setTyping(INTRO.slice(0, i));
            id = setTimeout(i < INTRO.length ? step : finish, i < INTRO.length ? 55 : 300);
        }, 500);
        return () => clearTimeout(id);
        // Runs once on mount by design.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Keep the newest output in view (scrolls the terminal, never the page).
    useLayoutEffect(() => {
        const el = bodyRef.current;
        if (el) el.scrollTop = el.scrollHeight;
    }, [lines, typing]);

    const submit = (value) => {
        if (!introDone) return;
        runRef.current(value);
        if (value.trim()) setHistory((h) => [...h, value.trim()]);
        setHistIdx(-1);
        setInput('');
    };

    const onKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            submit(input);
        } else if (e.key === 'c' && e.ctrlKey && !window.getSelection()?.toString()) {
            e.preventDefault();
            if (busy) interrupt();
            else {
                setLines((prev) => [...prev, S({ t: `${PROMPT} `, c: 'prompt' }, { t: `${input}^C`, c: 'dim' })]);
                setInput('');
            }
        } else if (e.key === 'l' && e.ctrlKey) {
            e.preventDefault();
            queue.current = [];
            setLines([]);
        } else if (e.key === 'ArrowUp' && history.length) {
            e.preventDefault();
            const idx = histIdx === -1 ? history.length - 1 : Math.max(0, histIdx - 1);
            setHistIdx(idx);
            setInput(history[idx]);
        } else if (e.key === 'ArrowDown' && histIdx !== -1) {
            e.preventDefault();
            const idx = histIdx + 1;
            setHistIdx(idx >= history.length ? -1 : idx);
            setInput(idx >= history.length ? '' : history[idx]);
        } else if (e.key === 'Tab' && input) {
            const matches = COMPLETIONS.filter((c) => c.toLowerCase().startsWith(input.toLowerCase()));
            if (matches.length === 1) {
                e.preventDefault();
                setInput(matches[0]);
            }
        }
    };

    const renderSeg = (seg, j) => {
        const cls = seg.c ? `term-${seg.c}` : undefined;
        if (seg.run) {
            return (
                <button key={j} type="button" className={`term-run ${cls ?? ''}`} onClick={() => submit(seg.run)}>
                    {seg.t}
                </button>
            );
        }
        if (seg.href) {
            const newTab = seg.href.startsWith('http') || seg.href.startsWith('/');
            return (
                <a
                    key={j}
                    className="term-link"
                    href={seg.href}
                    {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                    {seg.t}
                </a>
            );
        }
        return (
            <span key={j} className={cls}>
                {seg.t}
            </span>
        );
    };

    return (
        <div className="term">
            <div className="term-titlebar">
                <span className="term-lights" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                </span>
                <span className="term-title">{term.title}</span>
            </div>

            {/* Clicking the body focuses the prompt, like a real terminal,
                unless the visitor is selecting text to copy. */}
            <div
                ref={bodyRef}
                className="term-body"
                onClick={(e) => {
                    if (e.target.closest('a, button')) return;
                    if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
                }}
            >
                <div role="log" aria-live="polite" aria-relevant="additions">
                    {lines.map((line, i) => (
                        <div key={i} className={`term-line${line.pre ? ' is-pre' : ''}`}>
                            {line.segs.length ? line.segs.map(renderSeg) : ' '}
                        </div>
                    ))}
                </div>

                <div className="term-line term-input-line">
                    <span className="term-prompt" aria-hidden="true">
                        {PROMPT}&nbsp;
                    </span>
                    {introDone ? (
                        <input
                            ref={inputRef}
                            className="term-input"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={onKeyDown}
                            aria-label={term.inputLabel}
                            autoComplete="off"
                            autoCapitalize="off"
                            autoCorrect="off"
                            spellCheck="false"
                        />
                    ) : (
                        <span aria-hidden="true">
                            {typing}
                            <span className="term-cursor" />
                        </span>
                    )}
                </div>
            </div>

            <div className="term-quick">
                <span className="term-quick-label">{term.quickLabel}</span>
                {QUICK.map((cmd) => (
                    <button key={cmd} type="button" onClick={() => submit(cmd)} disabled={!introDone}>
                        {cmd}
                    </button>
                ))}
            </div>
        </div>
    );
}
