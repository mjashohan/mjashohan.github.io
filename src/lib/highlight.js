// Tiny line-based syntax highlighter for the terminal's `cat` output.
// Just enough for the files in src/data/terminalFiles.js: not a real parser.
// Each function turns one line into segments: { t: text, c?: token class }.
// Token classes: kw, str, ann, num, ty, key, com, punct, head.

const JAVA_RE =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(@\w+)|\b(package|import|public|private|protected|final|static|class|extends|implements|return|throw|new|void|int|boolean)\b|\b([A-Z]\w*)\b|\b(\d+)\b/g;
const JAVA_GROUPS = ['com', 'str', 'ann', 'kw', 'ty', 'num'];

function java(line) {
  if (/^\s*(\/\*\*|\*\/|\*)/.test(line)) return [{ t: line, c: 'com' }];
  const out = [];
  let last = 0;
  for (const m of line.matchAll(JAVA_RE)) {
    if (m.index > last) out.push({ t: line.slice(last, m.index) });
    const g = m.slice(1).findIndex((x) => x !== undefined);
    out.push({ t: m[0], c: JAVA_GROUPS[g] });
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push({ t: line.slice(last) });
  return out;
}

function yamlValue(v) {
  const trimmed = v.trim();
  if (!trimmed) return [{ t: v }];
  const lead = v.slice(0, v.indexOf(trimmed));
  const tail = v.slice(lead.length + trimmed.length);
  let c = 'str';
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) c = 'num';
  else if (/^(true|false|null)$/.test(trimmed)) c = 'kw';
  return [{ t: lead }, { t: trimmed, c }, { t: tail }];
}

function yaml(line) {
  const hash = line.indexOf('#');
  const code = hash >= 0 ? line.slice(0, hash) : line;
  const comment = hash >= 0 ? [{ t: line.slice(hash), c: 'com' }] : [];

  const key = code.match(/^(\s*)([\w-]+)(:)(.*)$/);
  if (key) return [{ t: key[1] }, { t: key[2], c: 'key' }, { t: key[3] }, ...yamlValue(key[4]), ...comment];

  const item = code.match(/^(\s*)(- )(.*)$/);
  if (item) return [{ t: item[1] }, { t: item[2], c: 'punct' }, ...yamlValue(item[3]), ...comment];

  return [{ t: code }, ...comment];
}

function md(line) {
  if (/^#{1,6} /.test(line)) return [{ t: line, c: 'head' }];
  if (/^ {4}/.test(line)) return [{ t: line, c: 'str' }];
  const parts = [];
  let rest = line;
  const bullet = rest.match(/^(\s*- )/);
  if (bullet) {
    parts.push({ t: bullet[1], c: 'punct' });
    rest = rest.slice(bullet[1].length);
  }
  rest.split(/("[^"]*")/).forEach((seg) => seg && parts.push({ t: seg, c: seg.startsWith('"') ? 'str' : undefined }));
  return parts;
}

export const highlight = { java, yaml, md };
