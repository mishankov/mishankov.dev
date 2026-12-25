import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL('../dist/' + path, import.meta.url), 'utf8');

test('English and Russian pages link to one another', async () => {
  const home = await read('index.html');
  const ru = await read('ru/index.html');
  assert.match(home, /lang="en"/);
  assert.match(home, /href="\/ru\/"/);
  assert.match(home, /id="projects"/);
  assert.match(ru, /lang="ru"/);
  assert.match(ru, /href="\/" lang="en"/);
  assert.match(ru, /href="https:\/\/t.me\/mishankov"/);
});

test('home page advertises a working RSS channel', async () => {
  assert.match(await read('index.html'), /href="\/rss.xml"/);
  assert.match(await read('rss.xml'), /<channel>[\s\S]*mishankov\.dev[\s\S]*<\/channel>/);
});
