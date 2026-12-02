import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const config = await readFile(path.join(root, 'astro.config.mjs'), 'utf8');
const configuredBase = config.match(/\bbase:\s*['"]([^'"]+)['"]/)?.[1] ?? '/';
const base = configuredBase === '/' ? '' : `/${configuredBase.split('/').filter(Boolean).join('/')}`;
const errors = [];
const pages = new Map();
let referenceCount = 0;
let structuredDataCount = 0;

async function findHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(directory, entry.name);
      if (entry.isDirectory()) return findHtmlFiles(entryPath);
      return entry.isFile() && entry.name.endsWith('.html') ? [entryPath] : [];
    }),
  );

  return files.flat();
}

function attributes(html, name) {
  const pattern = new RegExp(`\\s${name}\\s*=\\s*(["'])(.*?)\\1`, 'gis');
  return [...html.matchAll(pattern)].map((match) => match[2]);
}

function splitReference(reference) {
  const hashIndex = reference.indexOf('#');
  const beforeHash = hashIndex === -1 ? reference : reference.slice(0, hashIndex);
  const fragment = hashIndex === -1 ? '' : reference.slice(hashIndex + 1);
  const queryIndex = beforeHash.indexOf('?');

  return {
    pathname: queryIndex === -1 ? beforeHash : beforeHash.slice(0, queryIndex),
    fragment,
  };
}

function resolvePath(file, pathname) {
  if (!pathname) return file;

  let target;
  if (pathname === base) {
    target = path.join(dist, 'index.html');
  } else if (pathname.startsWith(`${base}/`)) {
    target = path.join(dist, decodeURIComponent(pathname.slice(base.length + 1)));
  } else if (pathname.startsWith('/')) {
    throw new Error(`root-relative URL does not include ${base}: ${pathname}`);
  } else {
    target = path.resolve(path.dirname(file), decodeURIComponent(pathname));
  }

  return target.endsWith(path.sep) ? path.join(target, 'index.html') : target;
}

function validateStructuredData(value, file, property = 'JSON-LD') {
  if (Array.isArray(value)) {
    value.forEach((item, index) => validateStructuredData(item, file, `${property}[${index}]`));
  } else if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) {
      validateStructuredData(item, file, `${property}.${key}`);
    }
  } else if (typeof value === 'string' && /^https?:\/\//i.test(value)) {
    try {
      if (new URL(value).pathname.startsWith('//')) {
        errors.push(`${relative(file)}: ${property} has a double-slash path: ${value}`);
      }
    } catch {
      errors.push(`${relative(file)}: ${property} is not a valid absolute URL: ${value}`);
    }
  }
}

try {
  const htmlFiles = await findHtmlFiles(dist);
  if (htmlFiles.length === 0) throw new Error('No HTML files found in dist/');

  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    const ids = new Set();
    const references = [];
    const mainLandmarks = html.match(/<main\b[^>]*>/gi) ?? [];
    if (mainLandmarks.length !== 1) {
      errors.push(`${relative(file)}: expected exactly one <main>, found ${mainLandmarks.length}`);
    }

    const structuredData = html.matchAll(
      /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    );
    for (const match of structuredData) {
      structuredDataCount += 1;
      try {
        validateStructuredData(JSON.parse(match[1]), file);
      } catch (error) {
        errors.push(`${relative(file)}: invalid JSON-LD: ${error.message}`);
      }
    }

    for (const id of attributes(html, 'id')) {
      if (ids.has(id)) errors.push(`${relative(file)}: duplicate id "${id}"`);
      ids.add(id);
    }

    for (const name of ['href', 'src', 'poster']) {
      for (const value of attributes(html, name)) references.push({ name, value });
    }

    pages.set(file, { ids, references });
  }

  for (const [file, { references }] of pages) {
    for (const { name, value } of references) {
      if (!value || value.startsWith('//') || /^[a-z][a-z\d+.-]*:/i.test(value)) continue;

      try {
        const { pathname, fragment } = splitReference(value);
        let target = resolvePath(file, pathname);
        referenceCount += 1;

        if (!target.startsWith(`${dist}${path.sep}`) && target !== dist) {
          throw new Error('reference escapes the build directory');
        }

        let targetPage = pages.get(target);
        if (!targetPage && pages.has(path.join(target, 'index.html'))) {
          target = path.join(target, 'index.html');
          targetPage = pages.get(target);
        }

        if (!targetPage) {
          const targetStat = await stat(target).catch(() => null);
          if (!targetStat?.isFile()) throw new Error('target does not exist');
        }

        if (fragment && targetPage && !targetPage.ids.has(decodeURIComponent(fragment))) {
          throw new Error(`fragment "#${fragment}" does not exist`);
        }
      } catch (error) {
        errors.push(`${relative(file)}: invalid ${name}="${value}": ${error.message}`);
      }
    }
  }

  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else {
    console.log(
      `Validated ${pages.size} HTML files, ${referenceCount} local references and ${structuredDataCount} JSON-LD blocks.`,
    );
  }
} catch (error) {
  console.error(`Unable to validate the build: ${error.message}`);
  console.error('Run "npm run build" before "npm run check:links".');
  process.exitCode = 1;
}

function relative(file) {
  return path.relative(root, file);
}
