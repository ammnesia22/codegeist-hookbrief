const EMOTION=['love','lost','alone','hope','finally','never','secret','heart','tears','home','friend','mother','waited','missing','wanted'];
const CURIOSITY=['why','how','what','nobody','until','but','then','suddenly','discovered','truth'];
function scoreHook(text){const t=text.trim(),low=t.toLowerCase(),words=low.split(/\s+/).filter(Boolean);let s=0;const r=[];
if(words.length>=4&&words.length<=14){s+=2;r.push('Short enough to read in 3 seconds')}else r.push('Aim for 4-14 words');
if(/\d/.test(t)){s+=2;r.push('Concrete number adds credibility')}
if(EMOTION.some(w=>low.includes(w))){s+=2;r.push('Emotional word present')}
if(CURIOSITY.some(w=>low.includes(w))){s+=2;r.push('Curiosity gap present')}
if(/[?!…]/.test(t)||t.endsWith('...')){s+=1;r.push('Open ending invites the next scene')}
if(/^[A-Z0-9]/.test(t)){s+=1;r.push('Clean opening')}
return{score:Math.min(10,s),reasons:r}}
document.getElementById('scoreBtn').onclick=()=>{const r=scoreHook(document.getElementById('hook').value);
document.getElementById('scoreOut').innerHTML='<h2>'+r.score+'/10</h2><ul>'+r.reasons.map(x=>'<li>'+x+'</li>').join('')+'</ul>'};
document.getElementById('briefBtn').onclick=()=>{const a=document.getElementById('audience').value,t=document.getElementById('topic').value;
document.getElementById('briefOut').textContent=['Audience: '+a,'Topic: '+t,'Hook: Nobody wanted him... until one small friend stayed.','0-3s emotional close-up','3-10s problem gets worse','10-20s small act of kindness','20-30s warm payoff','Caption question: Who would you hold on a hard day?','Checklist: original characters, AI label, English captions, pinned comment'].join('\n')};
