const EMOTION = ['love','lost','alone','hope','finally','never','secret','heart','tears','home','friend','mother','waited','missing','wanted'];
const CURIOSITY = ['why','how','what','nobody','until','but','then','suddenly','discovered','truth'];
export function scoreHook(text=''){
  const t = String(text).trim(); const low = t.toLowerCase();
  const words = low.split(/\s+/).filter(Boolean);
  let score = 0; const reasons = [];
  if (words.length >= 4 && words.length <= 14) { score += 2; reasons.push('Short enough to read in 3 seconds'); }
  else reasons.push('Aim for 4-14 words');
  if (/\d/.test(t)) { score += 2; reasons.push('Concrete number adds credibility'); }
  if (EMOTION.some(w => low.includes(w))) { score += 2; reasons.push('Emotional word present'); }
  if (CURIOSITY.some(w => low.includes(w))) { score += 2; reasons.push('Curiosity gap present'); }
  if (/[?!…]/.test(t) || t.endsWith('...')) { score += 1; reasons.push('Open ending invites the next scene'); }
  if (/^[A-Z0-9]/.test(t)) { score += 1; reasons.push('Clean opening capitalization'); }
  return { score: Math.min(10, score), reasons };
}
export function makeBrief({audience='global viewers', topic='a lonely character finds a friend', platform='Reels/Shorts'}={}){
  return {
    audience, platform,
    hook: `Nobody wanted him... until ${topic.includes('friend') ? 'one small friend stayed' : 'everything changed'}.`,
    beats: ['0-3s: emotional close-up hook','3-10s: the problem gets worse','10-20s: a small act of kindness','20-30s: warm payoff + comment question'],
    captionQuestion: 'Who would you hold on a hard day?',
    checklist: ['Original characters only','AI label on publish','Captions in English','Comment question pinned']
  };
}
