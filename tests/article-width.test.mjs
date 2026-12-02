import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const css = readFileSync(fileURLToPath(new URL('../src/styles/main.css', import.meta.url)), 'utf8');
const rule = (pattern) => css.match(pattern)?.[1] ?? '';

test('article content and paragraphs use the main responsive container width', () => {
  const article = rule(/\.article-body\s*\{([^}]*)\}/);
  assert.match(article, /width:\s*100%/);
  assert.match(article, /min-width:\s*0/);
  assert.doesNotMatch(article, /max-width:\s*\d+(?:\.\d+)?ch/);

  // Non-article pages retain their intentional paragraph measure.
  assert.match(rule(/\bp\s*\{([^}]*)\}/), /max-width:\s*78ch/);
  assert.match(rule(/\.article-body p\s*\{([^}]*)\}/), /max-width:\s*none/);
  assert.match(rule(/\.container\s*\{([^}]*)\}/), /var\(--content-width\)/);
});

test('article code, tables, equations, hero and card thumbnails remain responsive', () => {
  assert.match(rule(/\.article-body img\s*\{([^}]*)\}/), /max-width:\s*100%/);
  assert.match(rule(/\.article-body pre\s*\{([^}]*)\}/), /overflow-x:\s*auto/);
  assert.match(rule(/\.article-body table\s*\{([^}]*)\}/), /overflow-x:\s*auto/);
  assert.match(rule(/\.article-body \.katex-display\s*\{([^}]*)\}/), /overflow-x:\s*auto/);
  const hero = rule(/\.article-body \.article-cover--cvrp\s*\{([^}]*)\}/);
  assert.match(hero, /width:\s*100%/);
  assert.match(hero, /height:\s*auto/);
  assert.match(rule(/\.article-card-cover\s*\{([^}]*)\}/), /aspect-ratio:\s*16\s*\/\s*9/);
  assert.match(rule(/\.article-toc\s*\{([^}]*)\}/), /margin-top:\s*2rem/);
});
