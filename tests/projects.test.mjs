import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { projects, slides, getProjectStatus } from '../src/data/projects.js';

test('all 12 catalog entries map to unique corresponding carousel slides', () => {
  assert.equal(projects.length, 12);
  assert.ok(!projects.some(p => p.id === 'portfolio' || p.title === 'Personal Portfolio'));
  assert.ok(!slides.some(s => s.title === 'Personal Portfolio'));
  assert.equal(slides.length, projects.length);
  assert.equal(new Set(projects.map(p => p.id)).size, projects.length);
  assert.equal(new Set(slides.map(s => s.image)).size, slides.length);
  projects.forEach((p, i) => {
    assert.equal(slides[i].title, p.title);
    assert.equal(slides[i].liveUrl ?? null, p.liveUrl ?? null);
    assert.ok(existsSync(new URL('../public' + slides[i].image, import.meta.url)), slides[i].image);
    assert.ok(p.highlights.length);
    assert.ok(p.fullDescription);
    assert.doesNotMatch(JSON.stringify(p), /ajanta|pharmacy/i);
  });
});
test('concepts and private development projects are not marked as live', () => {
  assert.equal(getProjectStatus(projects.find(p => p.id === 'project-tracker')), 'CONCEPT');
  assert.equal(getProjectStatus(projects.find(p => p.id === 'skillora')), 'CONCEPT');
  assert.equal(getProjectStatus(projects.find(p => p.id === 'evolve')), 'DEVELOPMENT PROJECT');
  assert.equal(getProjectStatus(projects.find(p => p.id === 'dont-open-the-door')), 'PLAYABLE DEMO');
});
