import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { matchesPublication, publicationSearchText } from '../src/lib/publication-filter.mjs';
import { publications } from '../src/data/publications.ts';
import { research } from '../src/data/research.ts';
import { media } from '../src/data/media.ts';
import { news } from '../src/data/home.ts';
import { peopleGroups, alumni } from '../src/data/people.ts';
import {
  getPublications,
  getResearch,
  getNews,
  getFaculty,
  getPeopleGroups,
} from '../src/i18n/content.ts';
import { localizedPath, pagePath, displayName } from '../src/i18n/locales.ts';
import { newestPublicationFirst } from '../src/lib/publication-order.mjs';

const dist = resolve(process.env.SITE_TEST_DIST || 'dist');
const base = (process.env.BASE_PATH || '/').replace(/\/$/, '');
const origin = 'https://local.test';
const englishPages = ['', 'research', 'publications', 'people', 'media'];
const pages = [...englishPages, ...englishPages.map((page) => `zh/${page}`)];
const htmlPath = (path) => join(dist, path, 'index.html');

test('publication order uses dates across status and retains partial-date precision', () => {
  const entries = [
    { title: 'Published', date: '2026-02' },
    { title: 'Preprint', date: '2026-05-20' },
    { title: 'Older', date: '2025-12-30' },
  ];
  assert.deepEqual(
    entries.sort(newestPublicationFirst).map((p) => p.title),
    ['Preprint', 'Published', 'Older'],
  );
  assert.deepEqual(
    publications.map((p) => p.id),
    [...publications].sort(newestPublicationFirst).map((p) => p.id),
  );
  for (const area of research) {
    assert.deepEqual(
      area.publications,
      publications.filter((p) => p.topics.includes(area.id)).map((p) => p.id),
    );
  }
});

test('search combines words, Unicode normalization, and research area', () => {
  const title = 'SSR Humanoid traversal Ruiqi Yu 2026';
  assert.equal(
    matchesPublication(title, 'locomotion control', 'ＨＵＭＡＮＯＩＤ  yu', 'locomotion'),
    true,
  );
  assert.equal(matchesPublication(title, 'locomotion control', 'Yu 2025', 'all'), false);
  assert.equal(matchesPublication(title, 'locomotion control', 'Yu', 'navigation'), false);
  assert.equal(matchesPublication(title, 'locomotion control', '   ', 'all'), true);
  assert.equal(matchesPublication(title, 'locomotion control', '', 'motion'), false);
});

test('paper acronyms, author names and years match complete tokens', () => {
  assert.equal(matchesPublication('Conference on SSRR, 2022', 'navigation', 'SSR', 'all'), false);
  assert.equal(
    matchesPublication('SSR: Scaling Surefooted Traversal', 'locomotion', 'ssr', 'all'),
    true,
  );
  assert.equal(matchesPublication('Liang Wang', '', 'Li', 'all'), false);
  assert.equal(
    matchesPublication(
      'CReF, IEEE Robotics and Automation Letters (RA-L), 2026',
      '',
      'ra-l 2026',
      'all',
    ),
    true,
  );
  assert.equal(matchesPublication('研究地形重建方法', '', '地形', 'all'), true);
});

test('Research contains each paper once and configured thumbnails resolve', () => {
  const displayed = research.flatMap((area) => area.publications);
  assert.equal(new Set(displayed).size, displayed.length);
  for (const paper of publications) {
    assert.ok(paper.topics.length <= 1, paper.id);
    if (paper.image) assert.ok(existsSync(resolve('public', paper.image.slice(1))), paper.id);
  }
});

test('research, news and media references resolve', () => {
  const ids = new Set(publications.map((p) => p.id));
  const topics = new Set(research.map((r) => r.id));
  assert.equal(ids.size, publications.length, 'Duplicate publication IDs');
  for (const area of research)
    for (const id of area.publications) assert.ok(ids.has(id), `${area.id}: ${id}`);
  for (const entry of news) {
    const target = new URL(entry.href, origin);
    assert.equal(target.origin, origin);
    assert.equal(target.pathname, '/publications/');
    if (ids.has(entry.publicationId)) assert.equal(target.hash, `#${entry.publicationId}`);
    else assert.equal(target.hash, '', 'Do not link to a paper that has not been added yet');
  }
  for (const entry of media) assert.ok(ids.has(entry.publication.id));
  for (const p of publications) {
    for (const topic of p.topics) assert.ok(topics.has(topic), topic);
    for (const field of ['paper', 'video', 'code', 'project'])
      if (p[field]) assert.equal(new URL(p[field]).protocol, 'https:');
  }
});

test('bibliography records have evidence, unique identifiers, and consistent research classifications', () => {
  const dois = new Set();
  for (const paper of publications) {
    assert.ok(Number.isInteger(paper.year), `Unexpected year: ${paper.id}`);
    if (paper.status !== 'template')
      assert.ok(paper.sources?.length, `Missing evidence: ${paper.id}`);
    assert.ok(paper.authors.length > 0, `Missing authors: ${paper.id}`);
    assert.equal(new Set(paper.authors).size, paper.authors.length, `Repeated author: ${paper.id}`);
    if (paper.doi) {
      const doi = paper.doi.toLowerCase();
      assert.ok(!dois.has(doi), `Duplicate DOI: ${doi}`);
      dois.add(doi);
    }
    for (const topic of paper.topics) {
      assert.ok(
        research.find((area) => area.id === topic)?.publications.includes(paper.id),
        `Classified paper absent from Research: ${paper.id}`,
      );
    }
  }
  for (const area of research) {
    assert.equal(new Set(area.publications).size, area.publications.length);
    for (const id of area.publications) {
      assert.ok(
        publications.find((paper) => paper.id === id)?.topics.includes(area.id),
        `Research paper has inconsistent topic: ${id}`,
      );
    }
  }
});

test('all ten pages have one heading, unique IDs, accessible entry points, and draft protection', () => {
  for (const page of pages) {
    const html = readFileSync(htmlPath(page), 'utf8');
    assert.equal((html.match(/<h1\b/g) || []).length, 1, page);
    assert.ok(html.includes(`<html lang="${page.startsWith('zh/') ? 'zh-CN' : 'en'}"`));
    assert.match(html, /id="main"/);
    assert.ok(
      html.includes(`aria-label="${page.startsWith('zh/') ? '主导航' : 'Main navigation'}"`),
    );
    assert.match(html, /aria-current="page"/);
    if (process.env.PUBLIC_SITE_DRAFT !== 'false')
      assert.match(html, /name="robots" content="noindex, nofollow"/);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, `Duplicate HTML IDs: ${page}`);
  }
});

test('built internal routes, fragment links, scripts, and images resolve', () => {
  const files = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (path.endsWith('.html')) files.push(path);
    }
  };
  walk(dist);
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    const relative = file.slice(dist.length).replace(/index\.html$/, '');
    for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const link = match[1];
      if (/^(https?:|mailto:|tel:|data:|\/\/)/.test(link)) continue;
      const url = new URL(link, `${origin}${base}${relative}`);
      assert.ok(url.pathname.startsWith(`${base}/`), `Missing base prefix: ${link}`);
      let target = join(dist, decodeURIComponent(url.pathname.slice(base.length)));
      if (url.pathname.endsWith('/')) target = join(target, 'index.html');
      assert.ok(existsSync(target), `${file}: missing ${link}`);
      if (url.hash && target.endsWith('.html'))
        assert.ok(
          readFileSync(target, 'utf8').includes(`id="${decodeURIComponent(url.hash.slice(1))}"`),
          `Missing anchor: ${link}`,
        );
    }
  }
});

test('publication resources remain available without JavaScript', () => {
  const publicationPage = readFileSync(htmlPath('publications'), 'utf8');
  for (const p of publications) {
    assert.ok(publicationPage.includes(`id="${p.id}"`));
    if (p.paper) assert.ok(publicationPage.includes(p.paper.replaceAll('&', '&amp;')), p.id);
    if (p.status === 'template') assert.match(publicationPage, /\(Template\)/);
  }
});

test('Home renders a static campus cover without requesting a video playlist', () => {
  const html = readFileSync(htmlPath(''), 'utf8');
  assert.match(html, /Yuquan campus/);
  assert.doesNotMatch(html, /<video\b|data-clips=|ssr-stairs\.mp4/);
});

test('Research and Publications render the same complete paper records', () => {
  const researchPage = readFileSync(htmlPath('research'), 'utf8');
  const publicationPage = readFileSync(htmlPath('publications'), 'utf8');
  const entries = (html) =>
    new Map(
      [
        ...html.matchAll(
          /<article\b[^>]*data-publication-id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g,
        ),
      ].map((match) => [match[1], match[2]]),
    );
  const selected = entries(researchPage);
  const all = entries(publicationPage);
  assert.equal(selected.size, publications.filter((p) => p.topics.length).length);
  for (const area of research) {
    assert.ok(researchPage.includes(`href="#${area.id}"`));
    for (const id of area.publications) {
      assert.ok(selected.has(id), `Missing research paper: ${id}`);
      const normalizeCitationId = (html) =>
        html
          .replace(/(id|aria-controls)="[^"]+-citation"/g, '$1="citation"')
          .replace(/<span class="publication-alias"[^>]*><\/span>/g, '');
      assert.equal(
        normalizeCitationId(selected.get(id)),
        normalizeCitationId(all.get(id)),
        `Inconsistent paper record: ${id}`,
      );
      assert.match(selected.get(id), /class="publication-summary"/);
    }
  }
});

test('removed Contact page is absent from output and navigation', () => {
  assert.equal(existsSync(htmlPath('contact')), false);
  for (const page of pages) {
    assert.doesNotMatch(readFileSync(htmlPath(page), 'utf8'), /href="[^"]*\/contact\/"/);
  }
});

test('alumni sort by year, PhD priority, then board order in both languages', () => {
  const names = alumni.map((person) => person.name);
  assert.equal(names.length, 72);
  assert.equal(new Set(names).size, names.length);
  assert.ok(!names.some((name) => /Peizhuo|培卓/.test(name)));
  const current = new Set(
    peopleGroups.flatMap((group) => group.members.map((person) => person.name)),
  );
  for (const name of names)
    assert.ok(!current.has(name), `Current member listed as alumnus: ${name}`);

  let lastYear = '9999';
  let seenNonPhd = false;
  for (const person of alumni) {
    for (const date of [person.startDate, person.endDate]) {
      if (date) assert.match(date, /^\d{4}(?:-(?:0[1-9]|1[0-2]))?$/);
    }
    const year = person.endDate?.slice(0, 4) ?? '';
    assert.ok(year <= lastYear, `Out-of-order alumnus: ${person.name}`);
    if (year !== lastYear) seenNonPhd = false;
    if (year && person.degree === 'phd') assert.ok(!seenNonPhd, `PhD not first: ${person.name}`);
    else seenNonPhd = true;
    lastYear = year;
    if (person.degree) assert.ok(person.degreeBasis && person.startDate && person.endDate);
  }
  // March and June graduates follow the board order, not a month-based ordering.
  assert.deepEqual(
    alumni.filter((person) => person.endDate?.startsWith('2026')).map((person) => person.name),
    [
      'Zhicheng Wang (王志成)',
      'Yaojie Shen (沈尧杰)',
      'Shixin Luo (罗世鑫)',
      'Songbo Li (李松波)',
      'Yinuo Yu (俞一诺)',
      'Yanwei Hu (胡鄢伟)',
      'Jiaqi Zhang (张家齐)',
      'Di Meng (孟荻)',
    ],
  );
  assert.equal(alumni.find((person) => person.endDate?.startsWith('2025')).name, 'Jing Xu (徐静)');
  assert.equal(alumni.find((person) => person.name.includes('杨太文')).startDate, '2018-10');
  assert.equal(alumni.find((person) => person.name.includes('李庆标')).degree, undefined);
  assert.equal(alumni.find((person) => person.name.includes('金礼森')).endDate, undefined);
  assert.deepEqual(names.slice(-3), [
    'Lisen Jin (金礼森)',
    'Peng Gao (高鹏)',
    'Mengqi Dai (戴梦奇)',
  ]);

  for (const locale of ['en', 'zh']) {
    const html = readFileSync(htmlPath(locale === 'zh' ? 'zh/people' : 'people'), 'utf8');
    const section = html.match(/<ul class="alumni-list">([\s\S]*?)<\/ul>/)?.[1];
    assert.ok(section, `Missing alumni list for ${locale}`);
    assert.equal([...section.matchAll(/class="alumni-name"/g)].length, names.length);
    assert.doesNotMatch(
      section,
      /Peizhuo|培卓|undefined|Invalid Date|NaN|\{(?:start|end|degree|year)\}/,
    );
    const dates = [...section.matchAll(/data-end-date="([^"]+)"/g)].map((match) => match[1]);
    assert.deepEqual(
      dates,
      alumni.filter((person) => person.endDate).map((person) => person.endDate),
    );
  }
});

test('approved chronology survives metadata merges', () => {
  const ordered = publications.map((p) => p.id);
  const legacy = [
    'yussr',
    'hao2026cref',
    'guide',
    'luo2026look',
    'wang2026puma',
    'yu2025start',
    'wang2025efficient',
    'plateau-wheel-legged',
    'li2025move',
    'meng2025hierarchical',
    'communication-maintained-exploration',
    'wang2024toward',
    'pie',
    'zhang2024lidar',
    'wei2023learning',
    'xue2023efficient',
    'nonlinear-solution-existence',
    'legged-robotics-editorial',
    'bandwidth-constrained-exploration',
    'wang2022hybrid',
    'wang2022efficient',
  ];
  assert.deepEqual(
    ordered.filter((id) => legacy.includes(id)),
    legacy,
  );
  assert.equal(publications.find((p) => p.id === 'wang2026puma').date, '2026-01-22');
  assert.equal(publications.find((p) => p.id === 'yu2025start').date, '2025-12-18');
});

test('actual records support paper acronyms and restored keywords without SSRR false positives', () => {
  const search = (query) =>
    publications
      .filter((p) => matchesPublication(publicationSearchText(p), p.topics.join(' '), query, 'all'))
      .map((p) => p.id);
  assert.deepEqual(search('SSR'), ['yussr']);
  assert.deepEqual(search('LF2WB'), ['luo2026look']);
  assert.ok(search('RA-L').includes('hao2026cref'));
  assert.ok(search('地形重建').includes('yu2025start'));
  assert.ok(search('GAN').includes('shi2021unsupervised'));
  assert.equal(search('no-such-publication').length, 0);
});

test('Media shows the nine selected papers in the shared publication order', () => {
  const ids = [
    'yussr',
    'hao2026cref',
    'guide',
    'luo2026look',
    'wang2026puma',
    'yu2025start',
    'li2025move',
    'wang2024toward',
    'pie',
  ];
  assert.deepEqual(
    media.map((entry) => entry.publication.id),
    ids,
  );
  assert.deepEqual(
    media.map((entry) => entry.publication),
    publications.filter((p) => ids.includes(p.id)),
  );
  const html = readFileSync(htmlPath('media'), 'utf8');
  assert.equal((html.match(/<video\b/g) ?? []).length, 9);
  assert.doesNotMatch(html, /<iframe\b|<dialog\b|\sdownload(?:=|\s|>)/);
  assert.equal((html.match(/controlslist="nodownload"/g) ?? []).length, 9);
  assert.equal((html.match(/preload="none"/g) ?? []).length, 9);
  for (const entry of media) {
    const paper = entry.publication;
    assert.ok(html.includes(`href="${base}/publications/#${paper.id}"`), paper.id);
    for (const field of ['paper', 'pdf', 'project'])
      if (paper[field])
        assert.ok(html.includes(paper[field].replaceAll('&', '&amp;')), `${paper.id}: ${field}`);
    for (const asset of [entry.src, entry.poster]) assert.ok(existsSync(join(dist, asset)), asset);
    assert.equal(readFileSync(join(dist, entry.src)).subarray(4, 8).toString(), 'ftyp');
  }
});

test('locale paths preserve route fragments and deployment bases without double prefixes', () => {
  assert.equal(localizedPath('/publications/#yussr', 'zh'), '/zh/publications/#yussr');
  assert.equal(localizedPath('/zh/research/#navigation', 'en'), '/research/#navigation');
  assert.equal(localizedPath('/zh/', 'zh'), '/zh/');
  assert.equal(pagePath('/lab/zh/people/', '/lab/'), '/people/');
  assert.equal(pagePath('/laboratory/', '/lab/'), '/laboratory/');
  assert.equal(localizedPath('/404.html', 'zh'), '/zh/404/');
  assert.equal(localizedPath('/zh/404/', 'en'), '/404.html');
  assert.equal(displayName('Ruiqi Yu (于瑞骐)', 'zh'), '于瑞骐 (Ruiqi Yu)');
  assert.equal(displayName('Mustofa', 'zh'), 'Mustofa');
});

test('Chinese translations cover every publication, topic, news item and member', () => {
  for (const paper of publications) assert.equal(typeof paper.summaryZh, 'string', paper.id);
  for (const item of news) {
    for (const field of ['beforeNameZh', 'afterNameZh', 'afterVenueZh'])
      assert.equal(typeof item[field], 'string');
  }
  for (const group of peopleGroups) {
    assert.equal(typeof group.titleZh, 'string');
    for (const person of group.members) {
      if (person.interests) assert.equal(typeof person.interestsZh, 'string', person.name);
      for (const link of person.links) assert.equal(typeof link.labelZh, 'string', person.name);
    }
  }
  const chinese = getPublications('zh');
  assert.equal(chinese.length, publications.length);
  chinese.forEach((paper, index) => {
    const original = publications[index];
    assert.match(paper.summary, /\p{Script=Han}/u, paper.id);
    for (const field of [
      'id',
      'title',
      'authors',
      'venue',
      'date',
      'year',
      'topics',
      'citation',
      'image',
      'paper',
      'pdf',
      'supplement',
      'video',
      'code',
      'project',
    ]) {
      assert.deepEqual(paper[field], original[field], `${paper.id}: changed ${field}`);
    }
  });
  getResearch('zh').forEach((area, index) => {
    assert.match(area.description, /\p{Script=Han}/u);
    assert.deepEqual(area.publications, research[index].publications);
  });
  getNews('zh').forEach((item, index) => {
    for (const field of ['date', 'name', 'venue', 'publicationId', 'href'])
      assert.equal(item[field], news[index][field], field);
    assert.match(item.afterName + item.afterVenue, /\p{Script=Han}/u);
  });
  for (const person of getFaculty('zh')) assert.match(person.bio, /\p{Script=Han}/u);
  for (const group of getPeopleGroups('zh')) {
    assert.match(group.title, /\p{Script=Han}/u);
    for (const person of group.members) {
      if (person.interests) assert.match(person.interests, /\p{Script=Han}/u, person.name);
    }
  }
});

test('both language searches accept Chinese and English while preserving exact acronym matches', () => {
  for (const locale of ['en', 'zh']) {
    const papers = getPublications(locale);
    const search = (query) =>
      papers
        .filter((p) =>
          matchesPublication(publicationSearchText(p), p.topics.join(' '), query, 'all'),
        )
        .map((p) => p.id);
    assert.deepEqual(search('SSR'), ['yussr']);
    assert.deepEqual(search('LF2WB'), ['luo2026look']);
    assert.ok(search('地形重建').includes('yu2025start'));
    assert.ok(search('quadruped').includes('yu2025start'));
  }
});

test('language links target corresponding pages and localized navigation stays in its language', () => {
  for (const locale of ['en', 'zh']) {
    for (const page of englishPages) {
      const relative = `${locale === 'zh' ? 'zh/' : ''}${page}`;
      const html = readFileSync(htmlPath(relative), 'utf8');
      const route = page ? `/${page}/` : '/';
      const other = locale === 'en' ? 'zh' : 'en';
      const switchTag = html.match(/<a\b[^>]*class="language-switch"[^>]*>/)?.[0];
      assert.ok(switchTag?.includes(`href="${base}${localizedPath(route, other)}"`), relative);
      const nav = html.match(/<nav id="site-nav"[\s\S]*?<\/nav>/)?.[0];
      for (const target of englishPages) {
        assert.ok(
          nav?.includes(`href="${base}${localizedPath(target ? `/${target}/` : '/', locale)}"`),
          target,
        );
      }
      for (const tag of ['en', 'zh-CN', 'x-default']) assert.ok(html.includes(`hreflang="${tag}"`));
    }
  }
});

test('Chinese pages render the same bibliography and media with original proper names', () => {
  const escape = (text) =>
    text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const chinesePublications = readFileSync(htmlPath('zh/publications'), 'utf8');
  const chineseResearch = readFileSync(htmlPath('zh/research'), 'utf8');
  const chineseMedia = readFileSync(htmlPath('zh/media'), 'utf8');
  const chineseHome = readFileSync(htmlPath('zh'), 'utf8');
  const ids = (html, attribute) =>
    [...html.matchAll(new RegExp(`${attribute}="([^"]+)"`, 'g'))].map((m) => m[1]);
  assert.deepEqual(
    ids(chinesePublications, 'data-publication-id'),
    publications.map((p) => p.id),
  );
  assert.deepEqual(
    ids(chineseResearch, 'data-publication-id'),
    research.flatMap((r) => r.publications),
  );
  assert.deepEqual(
    ids(chineseMedia, 'data-media-publication'),
    media.map((m) => m.publication.id),
  );
  for (const paper of publications) {
    assert.ok(chinesePublications.includes(escape(paper.title)), paper.id);
    assert.ok(chinesePublications.includes(escape(paper.venue)), paper.id);
    assert.ok(chinesePublications.includes(escape(paper.citation)), paper.id);
    assert.ok(chinesePublications.includes(escape(paper.summaryZh)), paper.id);
  }
  for (const entry of media) {
    assert.ok(chineseMedia.includes(`href="${base}/zh/publications/#${entry.publication.id}"`));
    assert.ok(chineseMedia.includes(`src="${base}${entry.src}"`));
  }
  for (const item of news) assert.ok(chineseHome.includes(`href="${base}/zh${item.href}"`));
});
