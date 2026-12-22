import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import glob from 'fast-glob';
import matter from 'gray-matter';

const root = path.resolve(import.meta.dirname, '..');
const runtime = path.join(root, 'runtime');

function metadata(filename) {
  const source = fs.readFileSync(filename, 'utf8').replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');
  // Require a YAML header before passing input to the multi-language parser.
  const header = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(source);
  if (!header) throw new Error('Expected YAML between two --- lines');

  try {
    return matter(header[0]).data;
  } catch (error) {
    // Support unquoted subtitles such as "Računi: pregled uplata".
    const quoted = header[1].split('\n').map(line => {
      const pair = /^([\w-]+):\s+(.+)$/.exec(line);
      if (!pair || !pair[2].includes(': ') || /^['"]/.test(pair[2])) return line;
      return pair[1] + ': ' + JSON.stringify(pair[2]);
    }).join('\n');
    if (quoted === header[1]) throw error;
    return matter('---\n' + quoted + '\n---').data;
  }
}

function describe(file) {
  const data = metadata(path.join(root, file));
  const read = key => String(data[key] ?? '').trim() || null;
  const dir = path.posix.dirname(file);
  const section = dir.split('/')[0];
  const permalink = read('permalink');
  const route = permalink?.match(/^\/(blog|news)\/(?:[^/]+\/)*([^/]+)\/?$/);
  if (route?.[1] !== section) throw new Error('Invalid permalink for ' + section);

  const publication = data['posted-on'] ?? dir.match(/\d{4}-\d{2}-\d{2}/)?.[0];
  const date = new Date(publication);
  if (!Number.isFinite(date.getTime())) throw new Error('Missing or invalid publication date');

  const cover = read('image-url');
  const slug = route[2];
  return {
    root: section, dir, slug, permalink,
    title: read('title') ?? slug,
    summary: read('description'),
    postedOn: date.toISOString().substring(0, 10),
    category: read('category'),
    imageUrl: cover && 'img/' + path.posix.basename(cover),
    authorName: read('author-name'),
    authorImage: read('author-image'),
    readTime: read('read-time'),
    pinned: ['1', 'true', 'yes'].includes(read('pinned')?.toLowerCase())
  };
}

function zipPosts(files) {
  // Always start a fresh archive so removed posts disappear on the next build.
  const temp = fs.mkdtempSync(path.join(runtime, '.build-'));
  const archive = path.join(temp, 'posts.zip');
  const options = { cwd: root, stdio: 'inherit' };
  try {
    if (!files.length) {
      // Empty ZIP end-of-central-directory record. Info-ZIP rejects empty input.
      fs.writeFileSync(archive, Buffer.concat([Buffer.from('PK\x05\x06'), Buffer.alloc(18)]));
    } else if (process.platform === 'win32') {
      const list = path.join(temp, 'files.txt');
      fs.writeFileSync(list, files.join('\n') + '\n');
      execFileSync('tar.exe', ['-c', '--format', 'zip', '-f', archive, '-T', list], options);
    } else {
      execFileSync('zip', ['-q', archive, ...files], options);
    }
    fs.renameSync(archive, path.join(runtime, 'posts.zip'));
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
}

function save(name, value) {
  fs.writeFileSync(path.join(runtime, name), JSON.stringify(value, null, 2));
}

const posts = new Map();
const files = glob.sync('{blog,news}/**/post.md', { cwd: root, followSymbolicLinks: false }).sort();
for (const file of files) {
  try {
    const post = describe(file);
    const key = post.permalink.toLowerCase().replace(/\/$/, '');
    if (posts.has(key)) throw new Error('Duplicate permalink with ' + posts.get(key).dir);
    posts.set(key, post);
  } catch (error) {
    throw new Error(file + ': ' + error.message, { cause: error });
  }
}

const titles = new Intl.Collator('hr', { sensitivity: 'accent' });
const items = Array.from(posts.values()).sort((left, right) =>
  right.postedOn.localeCompare(left.postedOn) || titles.compare(left.title, right.title));
const revision = {
  generatedAt: new Date().toISOString(),
  commit: process.env.GITHUB_SHA?.substring(0, 12) ?? ''
};

fs.mkdirSync(runtime, { recursive: true });
zipPosts(files);
save('index.json', { version: 1, ...revision, count: items.length, items });
save('version.json', revision);
console.log('Mink.Articles built %d posts', items.length);
