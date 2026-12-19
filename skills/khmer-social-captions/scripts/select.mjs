// Editorial scores come from a reviewer who saw the edit. This module never posts.
export const criteria = ['hook', 'emotion', 'curiosity', 'authenticity', 'readability', 'conversion', 'accuracy'];

const normalize = s => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
const opening = s => normalize(s.split(/\n|[.!?។]/u)[0]);

function similar(a, b) {
  if (a === b) return true;
  const stem = a.split(' ').slice(0, 6);
  if (stem.length === 6 && stem.join(' ') === b.split(' ').slice(0, 6).join(' ')) return true;
  const grams = s => new Set(Array.from({ length: s.length - 2 }, (_, i) => s.slice(i, i + 3)));
  const x = grams(a), y = grams(b);
  const overlap = [...x].filter(g => y.has(g)).length;
  return overlap > 0 && 2 * overlap >= 0.8 * (x.size + y.size);
}

const filler = /(?:you won['’]t believe|what happens next|wait (?:for it|until the end)|watch (?:till|until) the end|in (?:a world|this (?:episode|drama|series|video|clip))|get ready (?:to|for)|a (?:story|tale) of (?:revenge|love|betrayal)|an? (?:shocking|unforgettable) (?:secret|twist|journey)|(?:embark on|join us|dive into|discover the|experience the)|(?:gripping|heartwarming|emotional|thrilling) (?:drama|journey|tale|story|series)|this (?:story|drama|series) (?:is about|follows|explores)|unexpected twist|everything (?:changes|changed)|must[- ]watch|don['’]t miss|what would you do|will leave you speechless|តើនឹងមានអ្វីកើតឡើងបន្ត|កុំភ្លេចតាមដាន)/iu;
const promotion = /(?:https?:|www\.|\b(?:download|install|link in bio|watch now|tap here|swipe up)\b|ទាញយក)/iu;

function problem({ story, cta, scores, spoilerFree }, recent) {
  if (scores.accuracy !== 5 || !spoilerFree) return 'verify facts and withhold the reveal';
  if (criteria.some(k => scores[k] < 4)) return 'weak editorial score';
  if (recent.some(s => similar(opening(s), opening(story)))) return 'repeated opening';
  if (filler.test(story) || filler.test(cta) || promotion.test(story) || /#/.test(story)) return 'generic or promotional story';
  if (story.length > 480 || story.split('\n').some(s => s.length > 180)) return 'long story paragraph';
  if (cta.length > 100 || cta.split(/\s+/).length > 18 || /[\r\n#]|https?:|step \d|click here|download now|don['’]t miss|hurry/i.test(cta))
    return 'long or generic CTA';
  if (((story + cta).match(/\p{Extended_Pictographic}/gu) ?? []).length > 2) return 'too many emojis';
}

export function select(variants, recent = []) {
  if (!Array.isArray(variants) || variants.length < 3) throw Error('Write at least three variations');
  if (!Array.isArray(recent) || recent.some(s => typeof s !== 'string' || !opening(s))) throw Error('Invalid recent openings');
  const hooks = [], angles = new Set(), failures = [];
  let best, total = -1;
  for (const v of variants) {
    if (![v?.story, v?.angle, v?.cta].every(s => typeof s === 'string' && s.trim() === s && normalize(s))
      || !opening(v.story) || typeof v.spoilerFree !== 'boolean') throw Error('Incomplete variation');
    if (criteria.some(k => !Number.isInteger(v.scores?.[k]) || v.scores[k] < 1 || v.scores[k] > 5))
      throw Error('Score all seven criteria from 1 to 5');
    const hook = opening(v.story);
    if (angles.has(normalize(v.angle)) || hooks.some(h => similar(hook, h))) throw Error('Rewrite near-duplicate angles or hooks');
    angles.add(normalize(v.angle));
    hooks.push(hook);
    const reason = problem(v, recent);
    if (reason) { failures.push(reason); continue; }
    const sum = criteria.reduce((n, k) => n + v.scores[k], 0);
    if (sum > total || (sum === total && v.scores.hook > best.scores.hook)) {
      best = v;
      total = sum;
    }
  }
  if (!best) throw Error('Rewrite and rescore: ' + [...new Set(failures)].join(', '));
  return best;
}
