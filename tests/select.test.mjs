import test from 'node:test';
import assert from 'node:assert/strict';
import { criteria, select } from '../skills/khmer-social-captions/scripts/select.mjs';

const drafts = () => [
  'I put my hands out for the bouquet. My sister gave me a key.',
  'Everyone watched the flowers. Did you see what changed hands?',
  'ចុះសោក្នុងដៃប្អូនស្រីកូនក្រមុំហ្នឹង?'
].map((story, i) => ({
  angle: ['sister', 'viewer', 'object'][i], story, cta: 'Finish The Spare Key, episode 7, on Soriya Play.',
  scores: Object.fromEntries(criteria.map(k => [k, k === 'accuracy' || i === 1 ? 5 : 4])), spoilerFree: true
}));

test('selects the best eligible story, including Khmer, and respects history', () => {
  const a = drafts();
  assert.equal(select(a), a[1]);
  assert.equal(select(a, [a[1].story, a[0].story]), a[2]);
  a[1].scores.accuracy = 4;
  assert.equal(select(a), a[0]);
  a[0].spoilerFree = false;
  assert.equal(select(a), a[2]);
});

test('requires independent variations and complete scores', () => {
  const a = drafts();
  assert.throws(() => select(a.slice(1)), /three/);
  assert.throws(() => select([...a, { ...a[0], angle: 'bride', story: a[0].story + ' 💔' }]), /duplicate/);
  assert.throws(() => select([...a, { ...a[0], angle: 'new', story: 'I put my hands out for the last train.' }]), /duplicate/);
  for (const k of criteria) {
    const rows = drafts();
    delete rows[0].scores[k];
    assert.throws(() => select(rows), /seven/);
  }
});

test('fails closed even with enthusiastic scores', () => {
  for (const problem of [
    { story: 'In this gripping drama, a bride hands her sister a key.' },
    { story: 'You won’t believe what she handed over!' },
    { story: 'In this episode, she uncovers a shocking secret.' },
    { story: 'Download the series here!' },
    { story: 'A key? 💔💔💔' }, { story: 'The key. #fyp #viral #drama #follow' },
    { cta: 'Install the app. '.repeat(10).trim() }, { spoilerFree: false }
  ]) assert.throws(() => select(drafts().map((v, i) => ({ ...v, ...problem, story: problem.story ? v.angle + ' ' + problem.story : v.story }))), /Rewrite/);
  assert.throws(() => select(drafts().map(v => ({ ...v, scores: { ...v.scores, emotion: 2 } }))), /rescore/);
});
