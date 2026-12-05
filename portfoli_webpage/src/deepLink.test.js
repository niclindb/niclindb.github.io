import { parseHash, syncHash } from './deepLink';
import { sections } from './content';

const at = (label) => sections.findIndex((s) => s.label === label);

test('every section and project has its own link', () => {
  const slugs = sections.flatMap((s) => [s.slug, ...(s.projects ?? []).map((p) => p.slug)]);
  expect(slugs.every(Boolean)).toBe(true);
  expect(new Set(slugs).size).toBe(slugs.length);
});

test('a section link opens that section', () => {
  expect(parseHash('#web-apps')).toEqual({ index: at('Web Apps'), project: null });
  expect(parseHash('#Skills')).toEqual({ index: at('Skills'), project: null });
});

test('a project link opens its section at that project', () => {
  expect(parseHash('#bracelet-studio')).toEqual({ index: at('Web Apps'), project: 'bracelet-studio' });
  expect(parseHash('#top-ledger')).toEqual({ index: at('Web Apps'), project: 'top-ledger' });
  expect(parseHash('#northern-oasis-camping')).toEqual({ index: at('Web Apps'), project: 'northern-oasis-camping' });
});

test('unknown or empty links leave the bubbles showing', () => {
  expect(parseHash('')).toBeNull();
  expect(parseHash('#')).toBeNull();
  expect(parseHash('#nope')).toBeNull();
});

test('the old About Me link opens Experience', () => {
  expect(parseHash('#about-me')).toEqual({ index: at('Experience'), project: null });
});

const historyStep = () => new Promise((resolve) => window.addEventListener('popstate', resolve, { once: true }));

test('opening a section adds one history entry, so Back closes it', async () => {
  window.history.replaceState(null, '', '/');
  const start = window.history.length;
  syncHash(at('Skills'));
  expect(window.location.hash).toBe('#skills');
  expect(window.history.length).toBe(start + 1);

  // Moving to another section replaces the entry instead of adding one
  syncHash(at('Education'));
  expect(window.location.hash).toBe('#education');
  expect(window.history.length).toBe(start + 1);

  // Closing from the page steps back over the entry it added
  const stepped = historyStep();
  syncHash(null);
  await stepped;
  expect(window.location.hash).toBe('');
});

test('a section opened from a link closes without leaving the site', () => {
  window.history.replaceState(null, '', '/#skills');
  syncHash(at('Skills'));
  syncHash(null);
  expect(window.location.hash).toBe('');

  // A project link stays while its section is open
  window.history.replaceState(null, '', '/#bracelet-studio');
  syncHash(at('Web Apps'));
  expect(window.location.hash).toBe('#bracelet-studio');
});
