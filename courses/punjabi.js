// Punjabi: built by build.py from /Users/Documents/Code/CC/punjabi-trainer/content.html. Edit that file, not this one.
const MOD={"lang": true, "talk": false, "title": "Punjabi Trainer", "header": "Punjabi · skill trainer", "ctitle": "PUNJABI", "course": "Punjabi (Gurmukhi): five strands, taught in small lessons", "key": "punjabi-ma-v1", "exam": null, "pace": "Self-paced · no deadline", "mock": {"n": 20, "min": 25, "name": "Checkpoint test", "desc": "20 questions across all the skills, 25 minutes.", "hide": true}, "ivl": 1, "pqName": "Quiz so far", "phubDesc": "Speaking, listening, reading and writing practice. Nothing here is recorded.", "daysHead": ["Milestone", "What you can do", "Progress"], "id": "punjabi", "code": "Punjabi", "name": "English → Punjabi, all four skills", "what": "Goal", "doc": "progress/punjabi", "planTop": "\u003ch2>Punjabi\u003c/h2>\n\u003cp>Everyday Punjabi in the \u003cb>Gurmukhi\u003c/b> script: grammar, reading, writing, listening and speaking. A skill opens once everything it needs is mastered.\u003c/p>\n\u003cp>\u003cb>Start with the placement check.\u003c/b> Press \"I don't know\" rather than guessing.\u003c/p>\n\u003cp>\u003cb>Romanisation.\u003c/b> It shows how a word is \u003ci>said\u003c/i>. A bar is a long vowel (ā, ī, ū). A dot underneath (ṭ, ḍ, ṇ, ṛ, ḷ) is a tongue curled back. An \u003ci>h\u003c/i> after a consonant (kh, th) is a puff of air. A tilde (ā̃) goes through the nose. \u003cb>à\u003c/b> is a low tone, \u003cb>á\u003c/b> a high one: ਘਰ \u003ci>kàr\u003c/i>, ਚਾਹ \u003ci>chā́\u003c/i>.\u003c/p>\n\u003cp>\u003cb>Typing.\u003c/b> On the iPhone: \u003ci>Settings → General → Keyboard → Keyboards → Add New Keyboard → Punjabi (Gurmukhi)\u003c/i>. On the Mac: \u003ci>System Settings → Keyboard → Text Input → Edit → + → Punjabi\u003c/i>.\u003c/p>", "planBottom": "\u003ch3>What the app teaches, and what it leaves out\u003c/h3>\n\u003cul class=\"note\">\n\u003cli>\u003cb>Standard Punjabi of India\u003c/b>, based on the Majhi dialect. Malwai, Doabi and Pakistani Punjabi differ in some words and endings.\u003c/li>\n\u003cli>\u003cb>ਤੂੰ and ਤੁਸੀਂ.\u003c/b> ਤੁਸੀਂ is for elders, strangers and any group. ਤੂੰ is for friends, brothers and sisters, and children.\u003c/li>\n\u003cli>\u003cb>Respect takes the plural:\u003c/b> ਦਾਦੀ ਜੀ ਆ ਰਹੇ ਹਨ. Some speakers use the feminine plural for a woman (ਰਹੀਆਂ); the app uses -ੇ.\u003c/li>\n\u003cli>\u003cb>\"Was\":\u003c/b> the app uses ਸੀ, and ਸਨ for \"they\". In print you'll also meet ਮੈਂ ਸਾਂ and ਤੁਸੀਂ ਸੋ.\u003c/li>\n\u003cli>\u003cb>Said and written:\u003c/b> ਵਿੱਚ is often just ’ਚ, ਉੱਤੇ is ’ਤੇ, and ਹਨ is often ਨੇ in speech.\u003c/li>\n\u003cli>\u003cb>Voices\u003c/b> are synthetic: one woman and one man.\u003c/li>\n\u003c/ul>\n\u003cp class=\"note\">If an answer looks wrong, press \u003cb>Flag\u003c/b> on that question.\u003c/p>"};
KPN=[46,33,28,24,17,38,38,35,26,47,46,36,56,37,20,60,47,20,57,15,8,52,58,6];
//<core>
// lang.js: shared layer for script-based language courses (Gujarati, Hindi, …). build.py puts it at the top of the core of
// any course whose meta has "lang": true, so the engine, ELEC and AQA courses never load it.
// Nothing here runs at load: the functions read the course's own data when called. A language course defines:
//   L_ALL, L_VOW (letters as [letter, romanisation, how to say]), CONS (consonants for syllables), MATRA (vowel signs, [[sign],…]),
//   CONF ({letter: look-alike}), say(text) → play buttons, rm(s) → romanisation html,
//   LG = {name:'Gujarati', sc:s=>html in the script's font, rom1:syllable→romanisation, rom:word→romanisation, mut:word→[near misspellings],
//         digit0:code point of the digit 0, noAud:Set of letters never played alone,
//         typeLetters, typeWords, meanWords, hearWords, hearTypeWords ([word, English] lists; hearTypeWords defaults to typeWords), dictWords (extra words with audio)}
// Names are prefixed lg/LG so they never clash with the engine or a course.
const lgBig=(s,e=1.8)=>LG.sc(`<span style="font-size:${e}em">${s}</span>`);
const lSay=l=>`${rm(l[1])}: ${l[2]}`;
const sayQ=(lines,q)=>`${say(lines)}<div style="margin-top:6px">${q}</div>`;
const sayL=c=>LG.noAud&&LG.noAud.has(c)?'':say(c);
const LS=s=>s.split(' ').map(x=>{const l=L_ALL.find(y=>y[0]===x);if(!l)throw Error('no letter '+x);return l});
// coverage parts: each item must be answered right `cover` times before the part ends; gi(item,n), n = right answers so far
const ckp=(n,t,items,gi,cover=2)=>({n,t,items,gi,cover,g:()=>gi(pick(items),R(0,cover))});
// multiple choice from a candidate list: 3 distinct wrong options
function lgQ(q,c,cands,steps,o){const w=shuf([...new Set(cands)].filter(x=>x&&x!==c)).slice(0,3);if(!w.length)throw Error('no distractors for '+c);return mcq(q,c,w,steps,o)}
// the 3 nearest wrong letters: its look-alike first, then random ones with a different sound
const lgNear=(l,pool)=>{const near=CONF[l[0]]?pool.filter(x=>x[0]===CONF[l[0]]):[];return [...near,...shuf(pool.filter(x=>x!==l))].filter((x,i,a)=>a.indexOf(x)===i&&x[1]!==l[1]).slice(0,3)};
// what each sound-alike pair differs by (by romanisation, so it holds for every Indic script), to explain a wrong pick by ear
const LG_FEAT=(()=>{const f={},add=(ps,a,b)=>ps.forEach(([x,y])=>{f[x+'|'+y]=[a,b];f[y+'|'+x]=[b,a]});
  add([['ka','kha'],['cha','chha'],['pa','pha'],['ta','tha'],['ṭa','ṭha']],'no puff of air','a puff of air');
  add([['ga','gha'],['ja','jha'],['ba','bha'],['da','dha'],['ḍa','ḍha']],'plain, no breath','breathy');
  add([['ṭa','ta'],['ṭha','tha'],['ḍa','da'],['ḍha','dha'],['ṇa','na'],['ḷa','la']],'tongue curled back','tongue against the teeth');return f})();
// why[x] for every wrong letter x: what the pick sounds like next to what the clip actually was
function lgHeardWhy(l,xs){const L=c=>L_ALL.find(y=>y[0]===c),w={},sc=LG.sc;
  for(const x of xs){if(x===l[0])continue;const o=L(x);if(!o)continue;const ft=LG_FEAT[o[1]+'|'+l[1]];
    // one pattern for every pick: "You picked X xa: how it sounds. But the clip was Y ya: how it sounds."
    const a=ft?ft[0]:o[2],b=ft?ft[1]:l[2],end=t=>/[.!?]$/.test(t)?t:t+'.';
    w[x]=`You picked ${sc(o[0])} ${rm(o[1])}: ${end(a)} But the clip was ${sc(l[0])} ${rm(l[1])}: ${end(b)}`}return w}
// the look-alike note only names a letter the learner has met: one in this question's own set, or in a lesson already learned
const lgMet=(x,pool)=>{if(pool.some(l=>l[0]===x))return true;try{return T.some(t=>learned(t.id)&&t.kp.some(k=>(kpItems(k)||[]).some(i=>Array.isArray(i)&&i[0]===x)))}catch(e){return false}};
// Only what the learner has been taught (27 Dec 2026): a part or drill that draws from a shared word list goes through lgMine, which keeps the words
// taught in a finished lesson or known from Anki. [word, meaning] has to be taught with that meaning; a bare word (or shown=true) only has to have been shown.
// Fewer than `min` left: words from the learner's finished word lessons top it up; still too few (or no learner, as in the tests): the list as it is.
let LG_SH={k:null};
let LG_HOLD=false;   // on while one list is being filtered: nothing can be learned meanwhile, so the key isn't rebuilt for every word
const lgHold=f=>{if(LG_HOLD)return f();lgShownSet();LG_HOLD=true;try{return f()}finally{LG_HOLD=false}};
function lgShownSet(){if(LG_HOLD)return LG_SH;const L=T.filter(t=>learned(t.id)),k=L.map(t=>t.id).join();if(LG_SH.k===k)return LG_SH;const s=new Set;
  for(const t of L)for(const p of t.kp)for(const i of kpItems(p)||[]){const w=Array.isArray(i)?i[0]:i;if(typeof w==='string')s.add(w.normalize('NFC'))}
  return LG_SH={k,s,L}}
function lgTaught(x,shown){const w=(Array.isArray(x)?x[0]:x).normalize('NFC'),m=Array.isArray(x)?x[1]:null,src=lgSources().get(w)||[],ext=n=>typeof LG_EXT==='function'&&LG_EXT(w,n);
  if(src.some(([v,n])=>learned(v)&&(m==null||shown||lgSame(m,n))))return true;if((shown||m==null)&&lgShownSet().s.has(w))return true;return m!=null?ext(m):src.some(([,n])=>ext(n))}
function lgMine(pool,min=8,shown=false){let k;try{k=lgHold(()=>pool.filter(x=>lgTaught(x,shown)));if(k.length>=min)return k;
    if(Array.isArray(pool[0])&&!shown){const has=new Set(k.map(x=>x[0]));for(const [w,r] of lgSources()){const y=r.find(([v])=>learned(v));if(y&&!has.has(w)&&!/\s/.test(w)){has.add(w);k.push([w,y[1]])}}}
  }catch(e){return pool}return k.length>=min?k:pool}
const lgEnough=(pool,min=8,shown=false)=>{try{return lgHold(()=>pool.filter(x=>lgTaught(x,shown))).length>=min||lgMine(pool,min,shown)!==pool}catch(e){return true}};
// A lesson turns a picked answer into a typed one only when every word of it, and of what stays on show, has been on screen: in this lesson so far, or in a finished
// lesson's explanations and lists (27 Dec 2026). Until then the sentence stays multiple choice, and that is what shows it. Another ending of a shown word counts as shown.
// Reviews are not checked: their lesson is finished. Japanese has no word list in this script, so nothing is held back there.
const lgWs=h=>lgPlain(h).normalize('NFC').match(/[\u0900-\u0963\u0970-\u097F\u0A00-\u0A65\u0A70-\u0A76\u0A80-\u0AE5\u0AF0-\u0AFF\u200c\u200d]+/gu)||[],lgLen=x=>[...x.replace(/\p{M}/gu,'')].length;
const lgStem=x=>{const s=x.replace(/(વું|વુ|ना|ਣਾ|ਨਾ)$/u,'').replace(/\p{M}+$/u,'');return lgLen(s)>=2?s:x},lgBase=x=>{const y=x.replace(/(ને|માં|થી|નો|ની|નું|ના|નાં)$/u,'');return lgLen(y)>=2?y:x};
let LG_SC={k:null};
function lgScreen(){const L=T.filter(t=>learned(t.id)),k=L.map(t=>t.id).join();if(LG_SC.k===k)return LG_SC.s;const s=new Set,put=h=>lgWs(h).forEach(w=>{s.add(w);s.add(lgStem(w))});
  for(const t of L)for(const p of t.kp){put(p.t);if(p.list)put(p.list);for(const i of kpItems(p)||[])(Array.isArray(i)?i:[i]).forEach(x=>typeof x==='string'&&put(x))}LG_SC={k,s};return s}
function lgReady(q,c){if(!q||!c||c.type!=='lesson')return !!q;const W=[...lgWs(q.full||''),...lgWs(q.q)];if(!W.length)return true;const far=lgScreen(),near=new Set;
  for(const h of [...(c.hist||[]),...TOP[c.id].kp.slice(0,c.k+1).map(k=>k.t+(k.list||''))])lgWs(h).forEach(w=>{near.add(w);near.add(lgStem(w))});
  return W.every(w=>[w,lgStem(w),lgBase(w)].some(x=>near.has(x)||far.has(x)))}
// letters: dir true = sound → letter, false = letter → sound
function lgLetterQ(l,dir,pool=L_ALL){const w=lgNear(l,pool),sc=LG.sc;
  return Object.assign(dir?mcq(`Which letter says ${rm(l[1])} (${l[2]})?`,l[0],w.map(x=>x[0]),[`${rm(l[1])} = ${sc(l[0])}: ${l[2]}.${CONF[l[0]]&&lgMet(CONF[l[0]],pool)?` Don't mix it up with ${sc(CONF[l[0]])}.`:''} ${sayL(l[0])}`])
   :mcq(`What sound is ${lgBig(l[0])}?`,l[1],w.map(x=>x[1]),[`${sc(l[0])} = ${lSay(l)}. ${sayL(l[0])}`]),{it:l[0]})}
// श and ष sound the same: never both on offer by ear
const lgSh=l=>/^(sha|ṣha|ṣa)$/.test(l[1].normalize('NFC'));
// hear a letter, pick it (letters with no good lone clip are asked by sight instead)
function lgSoundQ(l,pool=L_ALL){if(LG.noAud&&LG.noAud.has(l[0]))return lgLetterQ(l,true,pool);const w=lgNear(l,lgSh(l)?pool.filter(x=>x===l||!lgSh(x)):pool).map(x=>x[0]);
  return mcq(sayQ(l[0],'Which letter did you hear?'),l[0],w,[`The clip was ${LG.sc(l[0])}: ${lSay(l)}.`],{why:lgHeardWhy(l,w),it:l[0]})}
// a coverage item for letter lessons: 1st test by sight, 2nd by sight or by ear
function lgLetterItem(l,n,pool){if(n%2===0)return lgLetterQ(l,false,pool);if(Math.random()<.5||LG.noAud&&LG.noAud.has(l[0]))return lgLetterQ(l,true,pool);return lgSoundQ(l,pool)}
// pick from a pool without repeating the last n picks (drills)
const lgNoRep=(st,k,pool,n=8)=>{st[k]=st[k]||[];let x,t=0;do x=pick(pool);while(st[k].includes(x)&&++t<50);st[k].push(x);if(st[k].length>n)st[k].shift();return x};
// consonant + vowel sign
function lgSylQ(){const c=pick(CONS),m=pick(MATRA.slice(0,9)),x=c[0]+m[0];return lgQ(`What sound is ${lgBig(x,1.6)}?`,LG.rom1(x),MATRA.slice(0,9).filter(y=>y!==m).map(y=>LG.rom1(c[0]+y[0])),[`${LG.sc(c[0])} + ${LG.sc(m[0])} = ${rm(LG.rom1(x))}.`])}
// a meaning asked as a question: leave out a note in brackets that gives the word away; every listed word with that meaning is right
const lgAsk=(m,w)=>m.replace(/\s*\([^()]*\)/g,b=>b.normalize('NFC').includes(w.normalize('NFC'))?'':b).replace(/[\s;,]+$/,'').trim()||m;
const lgSame1=(m,n)=>{const f=x=>x.split(/[;,/]/).map(y=>y.trim().toLowerCase()).filter(Boolean),a=f(m);return f(n).some(x=>a.includes(x))};
const lgAlt=(w,L)=>L.filter(x=>x[0]!==w[0]&&x[1]===w[1]).map(x=>x[0]);
function lgTypeQ(st){const N=LG.name;if(Math.random()<.5){const l=lgNoRep(st,'tl',lgMine(LG.typeLetters||L_ALL,8,true));return txt(`Type the ${N} letter for ${rm(l[1])} (${l[2]})`,l[0],[`${rm(l[1])} = ${LG.sc(l[0])}.`],{loose:true,ph:`type in ${N}`})}
  const w=lgNoRep(st,'tw',lgMine(LG.typeWords));return txt(`Type the ${N} for <b>${lgAsk(w[1],w[0])}</b>`,w[0],[`${w[1]} = ${LG.sc(w[0])} (${rm(LG.rom(w[0]))}).`],{loose:true,alt:lgAlt(w,LG.typeWords),ph:`type in ${N}`})}
function lgHearWordQ(st){const H=lgMine(LG.hearWords),v=lgNoRep(st,'hw',H),w=v[0],alts=[...LG.mut(w),...shuf(H).slice(0,4).map(x=>x[0])].filter((x,i,a)=>x!==w&&a.indexOf(x)===i).slice(0,3);
  return mcq(sayQ(w,'Which word did you hear?'),w,alts,[`${LG.sc(w)} (${rm(LG.rom(w))}): ${v[1]}.`])}
function lgHearMeanQ(st){const H=lgMine(LG.hearWords),v=lgNoRep(st,'hm',H);return lgQ(sayQ(v[0],'What does it mean?'),v[1],shuf(H.filter(x=>!lgSame1(x[1],v[1]))).slice(0,6).map(x=>x[1]),[`${LG.sc(v[0])} (${rm(LG.rom(v[0]))}) = ${v[1]}.`])}
function lgHearTypeQ(st){const w=lgNoRep(st,'ht',lgMine([...(LG.dictWords||[]),...(LG.hearTypeWords||LG.typeWords).map(x=>x[0])]));return txt(sayQ(w,`Type the word you hear, in ${LG.name}.`),w,[`${LG.sc(w)} (${rm(LG.rom(w))}).`],{loose:true,ph:`type in ${LG.name}`})}
function lgMeanQ(st){const M=lgMine(LG.meanWords),v=lgNoRep(st,'mn',M),o=M.filter(x=>x[0]!==v[0]&&!lgSame1(x[1],v[1])),sc=LG.sc;
  return Math.random()<.5?lgQ(`What does ${sc(v[0])} mean?`,v[1],shuf(o).slice(0,6).map(x=>x[1]),[`${sc(v[0])} (${rm(LG.rom(v[0]))}) = ${v[1]}.`]):lgQ(`Which word means <b>${lgAsk(v[1],v[0])}</b>?`,v[0],shuf(o).slice(0,6).map(x=>x[0]),[`${v[1]} = ${sc(v[0])} (${rm(LG.rom(v[0]))}).`])}
const lgDigit=d=>String.fromCodePoint(LG.digit0+ +d);
function lgDigitQ(){const n=R(1,9999),g=String(n).split('').map(lgDigit).join('');return num(`What number is ${lgBig(g,1.5)}?`,n,[`${g.split('').map((c,i)=>LG.sc(c)+' = '+String(n)[i]).join(', ')}.`])}
// vowels only: vowel letters by sight (both ways) and by ear, and vowel signs on consonants
function lgVowelQ(st){const r=Math.random(),l=lgNoRep(st,'v',L_VOW,5);return r<.35?lgLetterQ(l,Math.random()<.5,L_VOW):r<.7?lgSoundQ(l,L_VOW):lgSylQ()}
// the standard Practice hub for a language course; extra drills (an array) go before the mixed test
function lgDrills(extra=[]){const N=LG.name,V=L_VOW.slice(0,4).map(x=>x[0]).join(' '),C=CONS[0][0],syl=[1,2,3,4].map(i=>C+MATRA[i][0]).join(', ');
    const LIS=[st=>lgSoundQ(lgNoRep(st,'ms',L_ALL)),lgHearWordQ,lgHearMeanQ],WRI=[lgTypeQ,lgHearTypeQ];
  return [
 {sec:'read',name:'Letter match',icon:L_VOW[0][0],desc:`Endless: match ${N} letters with their sounds, both ways.`,g:(i,st)=>{const P=lgMine(L_ALL,8,true);return lgLetterQ(lgNoRep(st,'l',P),Math.random()<.4,P)}},
 {sec:'read',name:'Vowels',icon:L_VOW[0][0],desc:`Endless, vowels only: vowel letters (${V}…) by sight and by ear, and vowel signs on consonants.`,g:(i,st)=>lgVowelQ(st)},
 {sec:'read',name:'Vowel signs',icon:C+MATRA[0][0],desc:`Endless: read consonant + vowel-sign syllables (${syl}…).`,g:()=>lgSylQ()},
 {sec:'read',name:'Word meanings',on:()=>lgEnough(LG.meanWords),icon:'?',desc:`Endless: ${N} word → English meaning, and back.`,g:(i,st)=>lgMeanQ(st)},
 {sec:'read',name:LG.digitName||`${N} digits`,icon:lgDigit(1),desc:`Endless: read numbers written in ${LG.digitName||N+' digits'} (${lgDigit(0)}–${lgDigit(9)}).`,g:()=>lgDigitQ()},
 {sec:'read',name:'Character test',icon:'✓',n:20,desc:'20 different letters, one try each. Pick the right sound for each, then see your score and the ones you missed.',g:(i,st)=>{if(!st.order)st.order=shuf(L_ALL).slice(0,20);return lgLetterQ(st.order[i],false)}},
 {sec:'listen',name:'Sound match',icon:'▶',desc:'Endless: hear a letter, then pick it. Links the sounds to the shapes.',g:(i,st)=>{const P=lgMine(L_ALL,8,true);return lgSoundQ(lgNoRep(st,'s',P),P)}},
 {sec:'listen',name:'Hear the word',on:()=>lgEnough(LG.hearWords),icon:'👂',desc:'Endless: hear a common word, then pick how it is spelled or what it means.',g:(i,st)=>Math.random()<.5?lgHearWordQ(st):lgHearMeanQ(st)},
 {sec:'listen',name:'Listening test',on:()=>lgEnough(LG.hearWords),icon:'✓',n:20,desc:'20 questions: letters, words and meanings by ear, then your score and the misses.',g:(i,st)=>pick(LIS)(st)},
 {sec:'write',name:'Type it',on:()=>lgEnough(LG.typeWords),icon:'⌨',desc:`Endless: type the ${N} letter for a sound, or the word for an English meaning. Needs a ${N} keyboard.`,g:(i,st)=>lgTypeQ(st)},
 {sec:'write',name:'Hear and type',on:()=>lgEnough(LG.typeWords),icon:'✎',desc:`Endless dictation: hear a word and type it in ${N}.`,g:(i,st)=>lgHearTypeQ(st)},
 {sec:'write',name:'Writing test',on:()=>lgEnough(LG.typeWords),icon:'✓',n:20,desc:`20 questions typed in ${N}: letters, words from English, and dictation. Then your score and the misses.`,g:(i,st)=>pick(WRI)(st)},
 ...extra]}
// Practice hub areas (20 Dec 2026): the hub opens on these four; each drill above carries sec. Talk joins Speaking from voice.js.
const PHUB_SECS=[{k:'speak',n:'Speaking',ic:'🗣',d:'Talk: a spoken conversation with feedback on each line.'},
 {k:'listen',n:'Listening',ic:'👂',d:'Hear letters and words, then pick what you heard or what it means.'},
 {k:'read',n:'Reading',ic:'📖',d:'Letters, vowel signs, words and numbers by sight.'},
 {k:'write',n:'Writing',ic:'✎',d:'Type letters and words, and take dictation.'}]

// ---------- audio everywhere (v2.8): every script word the learner meets can be heard ----------
// A course also sets LG.re (one character of its script, e.g. /[઀-૿]/), LG.file(text,voice) → clip path, LG.audio (Map path → {text,voice}).
// Every clip these make is registered in LG.audio when the function runs, so scripts/audio_sync.js finds and renders it before a deploy.
// Voice gender follows grammatical gender (19 Dec 2026): LG.gender(text) → 'm' | 'f' | null, from the course's own agreement rules
// (जाता, जाऊँगा, ભણતો, ગયો → m; जाती, बोलूँगी, ગઈ → f). A gendered clip always gets that voice, whatever voice the caller asked for,
// so a learner never hears a woman say मैं जाता हूँ. LG.voiceFix {text: voice} pins single clips a learner judged by ear (e.g. a
// curled ડ the other voice gets wrong). Ungendered text keeps the caller's voice. A course's LG.file must pass its voice through lgVoice.
function lgVoice(t,v){const k=String(t).trim(),fx=LG.voiceFix&&LG.voiceFix[k];if(fx)return fx;const g=LG.gender&&LG.gender(k);return g||v}
const lgPlain=h=>String(h??'').replace(/<[^>]*>/g,' ').replace(/&nbsp;|&amp;|&[a-z]+;/g,' ');
// runs of script text: words joined by spaces/punctuation stay one run (a phrase or sentence is spoken as one clip)
// LG_HAVE (written into the app by build.py) is the set of clips that exist; a word with no clip gets no button. In node (audio_sync.js) it's undefined, so everything is registered for rendering.
const lgHas=w=>typeof LG_HAVE==='undefined'||LG_HAVE.has(LG.file(w));
const lgIsNum=w=>[...w].every(ch=>{const d=ch.codePointAt(0)-LG.digit0;return d>=0&&d<=9||/\s/.test(ch)});
// one written syllable (letter, letter + sign, or a joined letter): exactly one base letter not preceded by a virama (block offset 0x4D in every Indic script)
const lgOneSyl=w=>{const a=[...w];let n=0;a.forEach((ch,i)=>{if(!/\p{M}/u.test(ch)&&!(i&&(a[i-1].codePointAt(0)&0x7F)===0x4D))n++});return n===1};
// a list of 3+ single letters or syllables ("ત થ દ ધ") is split into its letters; a phrase stays whole
const lgSplit=s=>{const t=s.split(/[\s,]+/).filter(Boolean);return (t.length>=3||/,/.test(s))&&t.length>1&&t.every(lgOneSyl)?t:[s]};
// a run with no letter in it (a lone sign like ं or ઁ, quoted while teaching it) has nothing to say, so it gets no clip
function lgRuns(h){const c=LG.re.source,re=new RegExp(`${c}+(?:[\\s,?!।]+${c}+)*`,'g');return [...new Set((lgPlain(h).match(re)||[]).flatMap(s=>lgSplit(s.trim())))].filter(w=>w&&/\p{L}/u.test(w)&&!lgIsNum(w)&&!(LG.noAud&&LG.noAud.has(w))&&lgHas(w))}
const lgSayBox=(ws,lab='▶ Play')=>`<span class="gsay" data-f="${ws.map(w=>LG.file(w)).join(' ')}"><button type="button" class="btn ghost" data-sp="1">${lab}</button><button type="button" class="btn ghost" data-sp="0.7">Slow</button></span>`;
// lesson explanation: every word it teaches (in the text, and the first field of each item) as a tap-to-hear chip, plus "hear them all"
function lgTeachWords(kp){const ws=[];const add=h=>{for(const w of lgRuns(h))if(!ws.includes(w))ws.push(w)};add(kp.t||'');
  for(const x of (kp.items||(kp.g&&kp.g.items)||[])){const v=Array.isArray(x)?x[0]:x;if(typeof v==='string')add(v)}
  if(!ws.length)return '';const W=ws.slice(0,40);
  return `<div class="lwords"><div class="row" style="align-items:center"><span class="note">Hear the ${W.length>1?'words':'word'} in this part:</span>${W.length>1?lgSayBox(W,'▶ All'):''}</div><div class="lwl">${W.map(w=>`<span class="gsay lw" data-f="${LG.file(w)}"><button type="button" class="btn ghost" data-sp="1">${LG.sc(w)}</button></span>`).join('')}</div></div>`}
// after an answer (and in a worked example): play the script word or sentence it was about, unless the question already has a player
function lgFbSay(q){if(!q||/class="gsay/.test(q.q))return '';const s=LG.re.test(lgPlain(q.show))?q.show:q.q,ws=lgRuns(s);if(!ws.length)return '';return `<div class="fbsay"><span class="note">Hear it:</span>${lgSayBox(ws)}</div>`}
// romanised → script typing (keyboard practice and reading backwards from the romanisation)
const lgRomTypeQ=w=>txt(`Type in ${LG.name}: ${rm(LG.rom(w))}`,w,[`${rm(LG.rom(w))} → ${LG.sc(w)}.`],{loose:true,ph:`type in ${LG.name}`});

// Vocab lessons (built by scripts/newwords.js from the course's gloss.txt): every word a lesson uses before any earlier lesson taught it
// is taught first in a "Words:" lesson (strand V) that the lesson needs. Spec: {id,f,n,pre,w:[[word,meaning]…]} or {f,need:[ids]}.
function lgVocab(spec){if(!spec||!spec.length)return;if(!STR.V)STR.V='Vocabulary';const ix=id=>T.findIndex(t=>t.id===id),allM=[...new Set(spec.flatMap(v=>(v.w||[]).map(r=>r[1])))],allR=spec.flatMap(v=>v.w||[]);
  const others=(m,pool,bad=[],more=allM)=>{const o=shuf([...new Set(pool)].filter(x=>x!==m&&!bad.includes(x)));return o.length>=3?o.slice(0,3):[...o,...shuf([...new Set(more)].filter(x=>x!==m&&!o.includes(x)&&!bad.includes(x)))].slice(0,3)};
  // the cold first ask takes its wrong options from the whole course, so the last words of a lesson can't be got by elimination;
  // a meaning that shares a word with the right one is left out, as it could be right too
  const tk=lgTk;
  // same kind of meaning (verb against verbs, name against names), so the grammar of the options gives nothing away
  const kind=m=>/\((a |man's |woman's |place |city)?name\)/.test(m)?'name':/^to /.test(m)?'verb':/^\(/.test(m)?'form':/^(I|he|she|they|we|you|it)\b/.test(m)?'person':/^(of|after|before|in|on|at|from|for|with|by|than)\b/.test(m)?'prep':/ing\b/.test(m)?'ing':'other';
  const far=m=>{const a=new Set(tk(m)),ok=allM.filter(x=>x!==m&&!tk(x).some(w=>a.has(w))),p=ok.filter(x=>kind(x)===kind(m));const o=shuf(p).slice(0,3);return o.length===3?o:ok.length>=3?[...o,...shuf(ok.filter(x=>!o.includes(x)))].slice(0,3):others(m,allM)};
  // a lesson of fewer than 4 words borrows wrong options from other lessons: words, not meanings, and none that could also be right
  const far2=x=>{const a=new Set(tk(x[1]));return allR.filter(r=>!tk(r[1]).some(w=>a.has(w))).map(r=>r[0])};
  for(const v of spec){const y=ix(v.f);if(y<0)continue;const Y=T[y];
    if(v.need){for(const id of v.need)if(!Y.pre.includes(id)){Y.pre.push(id);Y.enc=Object.assign({},Y.enc,{[id]:.3})}continue}
    const W=v.w,M=W.map(r=>r[1]),S=W.map(r=>r[0]);
    const table=`<table class="vtab"><tbody>${W.map(([w,m])=>`<tr><td>${LG.sc(w)}</td><td>${rm(LG.rom(w))}</td><td>${m}</td></tr>`).join('')}</tbody></table>`;
    const g1=(x,n)=>mcq(sayQ(x[0],`${LG.sc(x[0])}: what does it mean?`),x[1],n===0?far(x[1]):others(x[1],M),[`${LG.sc(x[0])} (${rm(LG.rom(x[0]))}) = ${x[1]}.`]),
      g2=x=>mcq(`Which means <b>${lgAsk(x[1],x[0])}</b>?`,LG.sc(x[0]),others(x[0],S,allR.filter(r=>r[1]===x[1]).map(r=>r[0]),far2(x)).map(w=>LG.sc(w)),[`${x[1]} = ${LG.sc(x[0])} (${rm(LG.rom(x[0]))}).`]);
    const kp=[{n:'Word → meaning',t:`New words for <b>${Y.n}</b>. Learn these first: the lesson uses them. Tap a word to hear it.${table}`,noEx:1,list:table,items:W,cover:2,gi:g1,g:()=>g1(pick(W),0)},
      {n:'Meaning → word',t:`Now the other way: pick the ${LG.name} for the meaning.${table}`,noEx:1,list:table,items:W,cover:W.length<=4?2:1,gi:g2,g:()=>g2(pick(W))}];
    T.splice(y,0,{id:v.id,s:'V',n:v.n,nb:/^Words: /.test(v.n)?v.n.slice(7).split(' · ')[0].replace(/( [\[(]\d+(\/| of )\d+[\])])+$/,''):'',pre:v.pre.slice(),enc:{},vocab:1,fo:v.f,kp})}
  // titles: "Words for C4 Present tense (2/5)". The spec's name gives the exact lesson the words are for ("… · Simple present endings"), which read as
  // if the word lesson taught that; so only the topic is named, and all its word lessons are numbered in course order
  const G={};for(const t of T)if(t.nb)(G[t.nb]=G[t.nb]||[]).push(t);for(const [b,l] of Object.entries(G))l.forEach((t,i)=>t.n=`Words for ${b}${l.length>1?` (${i+1}/${l.length})`:''}`)}
globalThis.EXT=Object.assign(globalThis.EXT||{},{teach:lgTeachWords,fb:lgFbSay});

// ---------- produced grammar answers (22 Dec 2026) ----------
// Turns a grammar multiple-choice question into one you answer yourself: the words that differ between the options become the gap.
// Returns null (stay with multiple choice) when the answer isn't in the script, when more than 3 words would be needed, when the question
// only makes sense with options on show, or when a wrong option would pass as right once typing slips are forgiven.
const lgProdTopic=id=>!!TOP[id]&&(LG.prod||['C','S','W']).includes(TOP[id].s);
const lgFlat=x=>lgPlain(x).replace(/\s+/g,' ').trim(),lgSt=x=>x.replace(/[?!.,;:।…]/g,'');
// Speaking and writing sentences can be said more than one right way, so there the first letter of each missing word can be shown (cue): only after a try that didn't match, or an empty Check, and a sentence
// whose options differ all over (or are free sentences) gets one or two of its words as the gap instead: a different place each time, never a word the question already shows.
function lgProd(q,id){if(!q||q.kind!=='mcq'||q.noProd||/of these|gsay/i.test(q.q))return null;const A=lgFlat(q.ch[q.ans]);if(!LG.re.test(A)||/[a-z]/i.test(A)||lgIsNum(A))return null;   // not every keyboard has the script's digits
  const a=A.split(' '),W=q.ch.filter((_,j)=>j!==q.ans).map(x=>lgFlat(x).split(' ')),cue=!!q.bank&&!!id&&!!TOP[id]&&TOP[id].s!=='C';let g=lgGap(a,W,q);
  let r=g&&lgProdMk(q,a,W,g,cue);if(r||!cue||a.length<2)return r||null;
  const seen=new Set((lgPlain(q.q).split(/\s+/)).map(lgSt)),len=w=>[...lgSt(w)].length,ok=a.map(w=>LG.re.test(w)&&!seen.has(lgSt(w))),mx=Math.max(0,...a.map((w,i)=>ok[i]?len(w):0)),st=shuf(a.map((_,i)=>i).filter(i=>ok[i]&&len(a[i])>=Math.min(4,mx)));
  for(const i of st)for(const n of a.length>=5&&ok[i+1]&&!/[.,?!।]$/.test(a[i])?[2,1]:[1]){r=lgProdMk(q,a,W,a.map((_,k)=>k>=i&&k<i+n),cue);if(r)return r}
  return null}
// the words that differ between the options
function lgGap(a,W,q){const same=W.filter(w=>w.length===a.length);let gap;
  if(same.length)gap=a.map((x,i)=>same.some(w=>lgSt(w[i])!==lgSt(x)));
  else{let i=0,j=0;while(i<a.length&&W.every(w=>w[i]===a[i]))i++;while(j<a.length-i&&W.every(w=>w[w.length-1-j]===a[a.length-1-j]))j++;gap=a.map((_,k)=>k>=i&&k<a.length-j)}
  const n=gap.filter(Boolean).length,run=gap.lastIndexOf(true)-gap.indexOf(true)+1;if(!n||n>3||(run>n&&n>2))return null;
  return q.bank&&(run>n||(n===a.length&&n>1))?null:gap}  // a whole free sentence can be said more than one right way
function lgProdMk(q,a,W,gap,cue){const A=a.join(' '),n=gap.filter(Boolean).length,
  cut=w=>w.length===a.length?w.filter((_,i)=>gap[i]).join(' '):w.join(' '),ans=a.filter((_,i)=>gap[i]).map(lgSt).join(' '),alts=[ans,...ans.split(' ').flatMap((w,i,L)=>(LG.alts&&LG.alts[w]||[]).map(v=>L.map((x,j)=>j===i?v:x).join(' ')))],whole=n<a.length;
  const nats=[...alts,...(whole?[A]:[])].map(prodNat),rom=LG.rom(ans),res=[...alts.map(x=>LG.rom(x)),...(whole?[LG.rom(A)]:[])].map(prodRe),t={prod:1,kind:'txt',nats,res};
  const bad=v=>prodOk(t,v)||prodOk(t,LG.rom(v)),same=w=>lgSt(cut(w))===ans;   // an option that has the gap's own words right differs elsewhere, in what is on show
  for(const w of W){if(!(cue&&same(w))&&bad(cut(w)))return null;if(bad(w.join(' ')))return null}
  if(lgPlain(q.q).split(/\s+/).some(w=>lgSt(w)&&prodOk(t,lgSt(w))))return null;   // the question gives the answer away
  t.sk=alts.map(x=>prodSk(LG.rom(x)));if(W.some(w=>[cut(w),w.join(' ')].some(v=>!(cue&&lgSt(v)===ans)&&prodOk(t,LG.rom(v)))))delete t.sk;
  const c1=w=>cue?`<span class="cl" hidden>${[...lgSt(w)][0]}</span>___`:'___',gl=a.map((x,i)=>gap[i]?c1(x)+(cue?(x.match(/[?!.,;:।…]+$/)||[''])[0]:''):x).join(' '),line=whole||cue?`<div class="gapline">${LG.sc(cue?gl:gl.replace(/___( ___)+/g,'___'))}</div>`:'';
  return {...t,...(cue?{cue:1}:{}),q:q.q.replace(/\s*[—–:-]\s*which is right\?/i,'')+line,ans,rom,full:A,show:`${LG.sc(ans)} (${rm(rom)})`,steps:q.steps,viz:q.viz,ph:'type or say it'}}
// ---------- words already known (23 Dec 2026) ----------
// A word can sit in the lists of two lessons that don't build on each other. Whichever comes second counts it as done: same word, meanings that share
// a word, learned elsewhere and not overdue for review there. Sources: other word lessons, and the lessons that teach words themselves (LG.wordLessons).
const LG_SMALL=new Set('to the an of in on at by for from with and or as is are am was were be not it he she they we you will'.split(' ')),lgTk=m=>(String(m).toLowerCase().match(/[a-z']{2,}/g)||[]).filter(w=>!LG_SMALL.has(w));
const lgSame=(a,b)=>{const x=lgTk(a),y=new Set(lgTk(b));return x.length&&y.size?x.some(w=>y.has(w)):a===b};
// Rebuilt whenever lessons have been added: start-up samples questions before the word lessons exist, and a list kept from then held a tenth of the words (30 Dec 2026).
let LG_SRC=null,LG_SRCN=-1;
function lgSources(){if(LG_SRC&&LG_SRCN===T.length)return LG_SRC;LG_SRC=new Map;LG_SRCN=T.length;const re=LG.wordLessons||/^r3[a-z](_|$)/;
  for(const t of T)if(t.vocab||re.test(t.id))for(const r of t.vocab?t.kp[0].items:t.kp.flatMap(k=>k.items||[]))if(Array.isArray(r)&&typeof r[1]==='string'){const k=r[0].normalize('NFC');if(!LG_SRC.has(k))LG_SRC.set(k,[]);LG_SRC.get(k).push([t.id,r[1]])}
  return LG_SRC}
// for each word of a word lesson: the lesson it is already known from, '@ext' (known outside the app: LG_EXT, e.g. from Anki), or null
function lgKnown(id){const s=S.t[id];if(s&&(s.demoted||s.st==='failed'))return TOP[id].kp[0].items.map(()=>null);   // failed before: every word is asked again
  return TOP[id].kp[0].items.map(([w,m])=>{const x=(lgSources().get(w.normalize('NFC'))||[]).find(([v,n])=>v!==id&&learned(v)&&!isDue(v)&&lgSame(m,n));return x?x[0]:typeof LG_EXT==='function'&&LG_EXT(w.normalize('NFC'),m)?'@ext':null})}

// ---------- helpers (prefixed pa/PA to stay clear of engine names) ----------
const pa=s=>`<span class="pa" lang="pa">${s}</span>`;
const rm=s=>`<i class="rom">${s}</i>`;
const paCap=s=>s[0].toUpperCase()+s.slice(1);
const paQ=lgQ;
// the shared language layer (engine/lang.js) reads this; getters so the word lists can be defined further down
const LG={mix:{pc3:'gender',pc3b:'gender',pc3c:'gender',pc4:'tense',pc4b:'tense',pc5:['past','tense'],pc5b:['past','tense'],pc5b_3:['past','me'],pc5b_4:['past','me'],pc4c:'me',pc4d:'me',pc6:'tense',pc6b:'you',pc1a_3:'you'},get alts(){return PA_ALTS},bcp:'pa-IN',form:['pr1','pr1b','pr1c','pr1d','pr1e','pr1f','pr1g','pr2','pr2b','pr2c','pr2d','pr2e','pr2f','pr2g','pw1','pw1b','pl0','pl1','ps1','pw3'],wordLessons:/^pr3[a-z](_|$)/,get gloss(){return typeof PA_GLOSS==='undefined'?'':PA_GLOSS},speak:{ps2:0,ps3:3000,ps4:0,ps5:0},talkAfter:'ps3',get all(){return paAllAudio},get gender(){return paGender},get noAud(){return PA_NOAUD},name:'Punjabi',re:/[\u0A00-\u0A7F]/,get file(){return paFile},get audio(){return PA_AUDIO},sc:s=>pa(s),get rom1(){return paRom1},get rom(){return paRom},get mut(){return paMut},digit0:0xA66,digitName:'Gurmukhi digits',
  get typeLetters(){return [...L_C1,...L_C2,...L_VOW]},get typeWords(){return PA_TYPE},get meanWords(){return PV},get hearWords(){return PV},get dictWords(){return PA_DICT_W}};
// a bank of [question, correct, [wrong…], explanation]
const paBank=(items,pre='')=>{const gi=it=>mcq(pre+it[0],it[1],[...new Set(it[2])].filter(x=>x!==it[1]),[it[3]],{bank:1}),g=()=>gi(pick(items));g.items=items;g.gi=gi;g.cover=1;return g};
const PA_VO={f:'pa-female',m:'pa-male'};
// Grammatical gender of a clip's text, for lgVoice. Only forms that agree with the subject count: -ਦਾ/-ਦੀ before "to be" or at the end, ਰਿਹਾ/ਰਹੀ,
// ਗਿਆ/ਗਈ, ਆਇਆ/ਆਈ, futures in -ਗਾ/-ਗੀ. -ਦੇ, ਰਹੇ, -ਗੇ are men, a mixed group or anyone respected: masculine only after ਅਸੀਂ. ਚਾਹੀਦਾ agrees with the thing.
const PA_GAUX=/^(ਹਾਂ|ਹੈਂ|ਹੈ|ਹੋ|ਹਨ|ਸੀ|ਸਨ)$/,PA_NOTG=new Set(['ਚਾਹੀਦਾ','ਚਾਹੀਦੀ','ਚਾਹੀਦੇ','ਚਾਹੀਦੀਆਂ','ਦੁਖਦਾ','ਦੁਖਦੀ','ਜਲਦੀ','ਸਰਦੀ','ਹਲਦੀ','ਸ਼ਾਦੀ','ਚਾਂਦੀ']);
function paGender(t){const w=String(t).normalize('NFC').replace(/[।.,!?;:"'“”‘’()\-]/g,' ').split(/\s+/).filter(Boolean),we=w.includes('ਅਸੀਂ');let m=0,f=0;
  if(/ਜੀ (.*)?(ਹਨ|ਸਨ|ਰਹੇ|ਗਏ|ਆਏ)/.test(w.join(' ')))return null;
  w.forEach((x,i)=>{if(PA_NOTG.has(x))return;const nx=w[i+1],end=!nx||PA_GAUX.test(nx),long=[...x].length>3;
    if(/^(ਰਿਹਾ|ਗਿਆ|ਆਇਆ|ਸਕਦਾ)$/.test(x)||/(ਂ|ੇ)ਗਾ$/.test(x)||long&&/ਦਾ$/.test(x)&&end||we&&(/^(ਰਹੇ|ਗਏ|ਆਏ|ਸਕਦੇ)$/.test(x)||/ਂਗੇ$/.test(x)||long&&/ਦੇ$/.test(x)&&end))m++;
    if(/^(ਰਹੀ|ਰਹੀਆਂ|ਗਈ|ਗਈਆਂ|ਆਈ|ਆਈਆਂ|ਸਕਦੀ|ਸਕਦੀਆਂ)$/.test(x)||/(ਂ|ੇ)ਗੀ(ਆਂ)?$/.test(x)||long&&/ਦੀ(ਆਂ)?$/.test(x)&&end)f++});
  return m&&!f?'m':f&&!m?'f':null}
const paHash=s=>{let h=5381;for(const c of s)h=(Math.imul(h,33)^c.codePointAt(0))>>>0;return h.toString(36)};
const PA_AUDIO=new Map();
const paFile=(t,v='f')=>{t=String(t).normalize('NFC');v=lgVoice(t,v);const f=`audio/pa/${v}${paHash(v+'|'+t)}.mp3`;if(!PA_AUDIO.has(f))PA_AUDIO.set(f,{text:PA_NAMES[t]||t,voice:PA_VO[v]});return f};
// lines: a string, or [[voice,text],…] for a dialogue
const say=lines=>{const L=typeof lines==='string'?[['f',lines]]:lines;return `<span class="gsay" data-f="${L.map(([v,t])=>paFile(t,v)).join(' ')}"><button type="button" class="btn ghost" data-sp="1">▶ Play</button><button type="button" class="btn ghost" data-sp="0.7">Slow</button></span>`};
const paScript=lines=>(typeof lines==='string'?[['f',lines]]:lines).map(([v,t])=>pa(t)).join('<br>');

// ---------- romanisation: how a word is said ----------
// kh = puff of air, ṭ = tongue curled back, ā = long, ā̃ = nasal, à = low tone, á = high tone; silent a dropped.
// Tone rules (checked against Wiktionary's Punjabi IPA): ਘ ਝ ਢ ਧ ਭ open a word as k ch ṭ t p with a low tone. Later in a word they are plain g j ḍ d b, and
// the vowel before is high, unless a short open syllable stands before a long vowel (ਸੁਧਾਰ, ਪੜ੍ਹਾਈ): then the vowel after is low. ਹ, except at the start
// of a word, and the small ਹ under a letter do the same and aren't said themselves. PA_SAY holds the words that don't follow the rule.
const PC={'ਕ':'k','ਖ':'kh','ਗ':'g','ਘ':'gh','ਙ':'ṅ','ਚ':'ch','ਛ':'chh','ਜ':'j','ਝ':'jh','ਞ':'ñ','ਟ':'ṭ','ਠ':'ṭh','ਡ':'ḍ','ਢ':'ḍh','ਣ':'ṇ','ਤ':'t','ਥ':'th','ਦ':'d','ਧ':'dh','ਨ':'n','ਪ':'p','ਫ':'ph','ਬ':'b','ਭ':'bh','ਮ':'m','ਯ':'y','ਰ':'r','ਲ':'l','ਵ':'v','ੜ':'ṛ','ਸ':'s','ਹ':'h'};
const PNUK={'s':'sh','kh':'ḵh','g':'ġ','j':'z','ph':'f','l':'ḷ'};
const PVW={'ਅ':'a','ਆ':'ā','ਇ':'i','ਈ':'ī','ਉ':'u','ਊ':'ū','ਏ':'e','ਐ':'ai','ਓ':'o','ਔ':'au'};
const PMT={'ਾ':'ā','ਿ':'i','ੀ':'ī','ੁ':'u','ੂ':'ū','ੇ':'e','ੈ':'ai','ੋ':'o','ੌ':'au'};
const PDEV={'gh':['k','g'],'jh':['ch','j'],'ḍh':['ṭ','ḍ'],'dh':['t','d'],'bh':['p','b']};
const PA_SAY={'ਕਿਉਂਕਿ':'kiũki','ਦੋਸਤ':'dost','ਦੋਸਤਾਂ':'dostā̃','ਵਧੀਆ':'vádīā','ਨਹੀਂ':'náī̃','ਉਹਨੂੰ':'ónū̃','ਇਹਨੂੰ':'énū̃'};
const paTone=(v,t)=>v?v[0]+(v[0]==='ā'||v[0]==='ī'||v[0]==='ū'?'':'')+(t==='h'?'\u0301':'\u0300')+v.slice(1):v;
// lit: letter by letter (ghar, chāh), for people who type the h
function paRom1(w,lit=false){w=w.normalize('NFC');if(!lit&&PA_SAY[w])return PA_SAY[w].normalize('NFC');const t=[],ch=[...w];
  for(let i=0;i<ch.length;i++){const c=ch[i],L=t[t.length-1];
    if(c==='੍'){const n=ch[i+1];if(L){if(n==='ਹ'){L.ph=1;i++}else{L.v='';L.s=0;L.j=1}}continue}
    if(PC[c]){t.push({c:PC[c],v:'a',s:1,g:t.gem});t.gem=0}
    else if(c==='਼'){if(L&&PNUK[L.c])L.c=PNUK[L.c]}
    else if(PMT[c]){if(L){L.v=PMT[c];L.s=0}}
    else if(PVW[c])t.push({c:'',v:PVW[c],s:0,ind:1});
    else if(c==='ਂ'||c==='ੰ'){if(L)L.n=1}
    else if(c==='ੱ')t.gem=1;
    else if(c==='ਃ'){}
    else t.push({c:'',v:c,s:0,raw:1})}
  const isV=x=>x&&x.v&&!x.raw,sy=t.filter(isV).length;let li=t.length-1;while(li>=0&&t[li].raw)li--;
  if(li>0&&t[li].s&&!t[li].n&&sy>1)t[li].v='';
  for(let i=li-1;i>0;i--){const x=t[i],p=t[i-1],n=t[i+1];if(x.s&&!x.n&&x.c&&isV(p)&&n&&n.c&&isV(n))x.v=''}
  const LONG=/^(ā|ī|ū|e|o|ai|au)$/;
  if(!lit)for(let i=0;i<=li;i++){const x=t[i],p=t[i-1],n=t[i+1];
    const place=()=>{// where the tone of a consonant inside a word goes
      if(!p){x.t='l';return}const q=p.v?p:t[i-2],open=p.v&&!x.g&&!p.n&&!LONG.test(p.v);if(LONG.test(x.v)&&open&&(!x.s))x.t='l';else if(q)q.t='h'};
    if(PDEV[x.c]){const d=PDEV[x.c];if(!p){x.c=d[0];x.t='l'}else{x.c=d[1];place()}}
    else if(x.ph)place();
    else if(x.c==='h'&&p&&p.v){
      if(!x.v||x.s){// ਚਾਹ, ਬਾਹਰ, ਇਹ, ਕਿਹੜਾ
        x.c='';x.v='';x.dead=1;p.t='h';if(p.v==='i')p.v='e';else if(p.v==='u')p.v='o'}
      else if((x.v==='i'||x.v==='u')&&p.v==='a'){p.v=x.v==='i'?'ai':'au';p.t='h';p.n=p.n||x.n;p.s=0;x.c='';x.v='';x.n=0;x.dead=1}
      else if(LONG.test(p.v)){x.c='';p.t='h'}
      else{x.c='';x.t='l'}}}
  else t.forEach(x=>{if(x.ph)x.h2='h'});
  const T2=t.filter(x=>!x.dead);
  return T2.map((x,i)=>{let c=x.c;if(x.g&&c)c=c==='chh'?'cchh':c==='ch'?'cch':c==='sh'?'ssh':c[0]+c;let s=c+(x.h2||'')+(x.t?paTone(x.v,x.t):x.v);
    if(x.n){const nx=T2[i+1],k=nx&&nx.c;s+=k&&/^[kgcjṭḍtdpbmnṇṅf]/.test(k)?(/^(p|b|m|f)/.test(k)?'m':/^[ṭḍṇ]/.test(k)?'ṇ':/^[kgṅ]/.test(k)?'ṅ':'n'):'\u0303'}return s}).join('').normalize('NFC')}
const paEach=(w,f)=>w.split(/([\s,।?!.’'"“”…\-]+)/).map(x=>/^[\s,।?!.’'"“”…\-]*$/.test(x)?x:f(x)).join('');
const PA_ZW='\u200b',paRom=w=>{const s=String(w).replace(/।/g,'.');if(s.includes(PA_ZW)){const [b,k]=s.split(PA_ZW);const r=paEach(b,x=>paRom1(x,true));return k===undefined||k===''?r:r.replace(/cch/g,'chch')}return paEach(s,x=>paRom1(x))};
// typed romanised answers: the letter-by-letter spelling (ghar, chāh, baut/bahut) counts too. Each word gets marked copies that LG.rom reads letter by letter.
// PA_ALT: other everyday words or spellings for the same thing.
const PA_ALT={'ਉੱਤੇ':['ਤੇ'],'ਦੇਖਣਾ':['ਵੇਖਣਾ'],'ਬਾਰੀ':['ਖਿੜਕੀ'],'ਖਿੜਕੀ':['ਬਾਰੀ'],'ਛੇਤੀ':['ਜਲਦੀ'],'ਖ਼ੁਸ਼':['ਖੁਸ਼'],'ਅਖ਼ਬਾਰ':['ਅਖਬਾਰ'],'ਉਨ੍ਹਾਂ':['ਉਹਨਾਂ'],'ਇਨ੍ਹਾਂ':['ਇਹਨਾਂ'],'ਠੰਢਾ':['ਠੰਡਾ'],'ਠੰਢੀ':['ਠੰਡੀ'],'ਠੰਢ':['ਠੰਡ'],'ਥੋੜ੍ਹਾ':['ਥੋੜਾ'],'ਬੁਖ਼ਾਰ':['ਬੁਖਾਰ'],'ਫ਼ੋਨ':['ਫੋਨ'],'ਖ਼ਰੀਦ':['ਖਰੀਦ'],'ਅਖ਼ੀਰ':['ਅਖੀਰ']};
const PA_ALTS=new Proxy(PA_ALT,{get:(o,w)=>typeof w!=='string'||!/[\u0A00-\u0A7F]/.test(w)?undefined:[...(o[w]||[]),...(paRom1(w,true)!==paRom1(w)?[w+PA_ZW]:[]),...(/ੱ[ਚਛ]/.test(w)?[w+PA_ZW+'c']:[])]});
// A lone letter's clip says its name, which starts with its sound (the voice can't say a bare consonant). Vowel letters and dotted letters have no clip.
const PA_NOAUD=new Set([...'ਅਆਇਈਉਊਏਐਓਔ','ਸ਼','ਜ਼','ਫ਼','ਖ਼','ਗ਼','ਲ਼'].map(x=>x.normalize('NFC')));
const PA_NAMES=Object.fromEntries('ਕੱਕਾ ਖੱਖਾ ਗੱਗਾ ਘੱਗਾ ਚੱਚਾ ਛੱਛਾ ਜੱਜਾ ਝੱਜਾ ਟੈਂਕਾ ਠੱਠਾ ਡੱਡਾ ਢੱਡਾ ਣਾਣਾ ਤੱਤਾ ਥੱਥਾ ਦੱਦਾ ਧੱਦਾ ਨੱਨਾ ਪੱਪਾ ਫੱਫਾ ਬੱਬਾ ਭੱਬਾ ਮੱਮਾ ਯੱਯਾ ਰਾਰਾ ਲੱਲਾ ਵੱਵਾ ੜਾੜਾ ਸੱਸਾ ਹਾਹਾ'.split(' ').map(w=>[w[0],w]));

// ---------- Core data ----------
// persons: k = key. ਤੁਸੀਂ, ਅਸੀਂ and ਉਹ (they) take plural verb forms. ਤੁਸੀਂ to one woman still takes -ੇ, so f is only used where the form really changes.
const PA_PR=[
 {k:'1s',pa:'ਮੈਂ',en:'I'},{k:'2s',pa:'ਤੂੰ',en:'you (to a friend, a brother or sister, or a child)'},{k:'2p',pa:'ਤੁਸੀਂ',en:'you (to an elder or a stranger, or to several people)'},
 {k:'3s',pa:'ਉਹ',en:'he / she / that'},{k:'1p',pa:'ਅਸੀਂ',en:'we'},{k:'3p',pa:'ਉਹ',en:'they'}];
const PA_PRQ=[...PA_PR.slice(0,3),{pa:'ਉਹ',en:'he / she / they / that'},{pa:'ਇਹ',en:'he / she / they / this (close by)'},PA_PR[4]];
const PA_AUX={'1s':'ਹਾਂ','2s':'ਹੈਂ','2p':'ਹੋ','3s':'ਹੈ','1p':'ਹਾਂ','3p':'ਹਨ'};
const paPl=k=>k==='2p'||k==='1p'||k==='3p';
// English subject, and a cue for what English doesn't show
const enS=(p,f)=>({'1s':'I','2s':'you','2p':'you','3s':f?'she':'he','1p':'we','3p':'they'})[p.k];
const enBe=p=>p.k==='1s'?'am':p.k==='3s'?'is':'are';
const enCue=(p,f)=>({'1s':` (said by a ${f?'woman':'man'})`,'2s':` (to a ${f?'girl':'boy'}, ਤੂੰ)`,'2p':' (to your grandfather)','1p':f?' (a group of women)':' (men, or a mixed group)','3p':f?' (a group of women)':' (men, or a mixed group)'})[p.k]||'';
const paF=p=>p.k==='2p'?false:Math.random()<.5;
// g stem · p present stem · f3 future "they"
const PA_V=[
 {g:'ਕਰ',p:'ਕਰ',f3:'ਕਰਨਗੇ',o:'ਕੰਮ',e:['work','works','working']},
 {g:'ਬੋਲ',p:'ਬੋਲ',f3:'ਬੋਲਣਗੇ',o:'ਪੰਜਾਬੀ',e:['speak Punjabi','speaks Punjabi','speaking Punjabi']},
 {g:'ਲਿਖ',p:'ਲਿਖ',f3:'ਲਿਖਣਗੇ',o:'ਚਿੱਠੀ',e:['write a letter','writes a letter','writing a letter']},
 {g:'ਖੇਡ',p:'ਖੇਡ',f3:'ਖੇਡਣਗੇ',o:'ਹਾਕੀ',e:['play hockey','plays hockey','playing hockey']},
 {g:'ਪੜ੍ਹ',p:'ਪੜ੍ਹ',f3:'ਪੜ੍ਹਨਗੇ',o:'ਅਖ਼ਬਾਰ',e:['read the newspaper','reads the newspaper','reading the newspaper']},
 {g:'ਸੁਣ',p:'ਸੁਣ',f3:'ਸੁਣਨਗੇ',o:'ਗਾਣੇ',e:['listen to songs','listens to songs','listening to songs']},
 {g:'ਸਿੱਖ',p:'ਸਿੱਖ',f3:'ਸਿੱਖਣਗੇ',o:'ਪੰਜਾਬੀ',e:['learn Punjabi','learns Punjabi','learning Punjabi']},
 {g:'ਦੇਖ',p:'ਦੇਖ',f3:'ਦੇਖਣਗੇ',o:'ਟੀਵੀ',e:['watch TV','watches TV','watching TV']},
 {g:'ਬਣਾ',p:'ਬਣਾਉਂ',f3:'ਬਣਾਉਣਗੇ',o:'ਖਾਣਾ',e:['cook','cooks','cooking'],vow:1},
 {g:'ਜਾ',p:'ਜਾਂ',f3:'ਜਾਣਗੇ',o:'ਘਰ',e:['go home','goes home','going home'],vow:1},
 {g:'ਖਾ',p:'ਖਾਂ',f3:'ਖਾਣਗੇ',o:'ਰੋਟੀ',e:['eat roti','eats roti','eating roti'],vow:1},
 {g:'ਪੀ',p:'ਪੀਂ',f3:'ਪੀਣਗੇ',o:'ਚਾਹ',e:['drink tea','drinks tea','drinking tea'],vow:1}];
const paEnd=(k,f)=>f?(paPl(k)?'ੀਆਂ':'ੀ'):paPl(k)?'ੇ':'ਾ';
const paPresV=(v,k,f)=>v.p+'ਦ'+paEnd(k,f);
const paPres=(v,k,f)=>paPresV(v,k,f)+' '+PA_AUX[k];
const paRah=(k,f)=>f?(paPl(k)?'ਰਹੀਆਂ':'ਰਹੀ'):paPl(k)?'ਰਹੇ':'ਰਿਹਾ';
const paProg=(v,k,f)=>v.g+' '+paRah(k,f)+' '+PA_AUX[k];
const paNeg=(v,k,f)=>'ਨਹੀਂ '+paPresV(v,k,f);
// future: stem + person + ਗਾ / ਗੀ / ਗੇ / ਗੀਆਂ
const paFut=(v,k,f)=>{const G=f?(paPl(k)?'ਗੀਆਂ':'ਗੀ'):paPl(k)?'ਗੇ':'ਗਾ';if(k==='3p')return v.f3.replace(/ਗੇ$/,G);
  return v.g+(v.vow?{'1s':'ਵਾਂ','2s':'ਵੇਂ','3s':'ਵੇ','1p':'ਵਾਂ','2p':'ਓ'}:{'1s':'ਾਂ','2s':'ੇਂ','3s':'ੇ','1p':'ਾਂ','2p':'ੋ'})[k]+G};
const enPres=(v,p,f)=>`${paCap(enS(p,f))} ${p.k==='3s'?v.e[1]:v.e[0]}.`;
const enProg=(v,p,f)=>`${paCap(enS(p,f))} ${enBe(p)} ${v.e[2]} right now.`;
const enNeg=(v,p,f)=>`${paCap(enS(p,f))} ${p.k==='3s'?"doesn't":"don't"} ${v.e[0]}.`;
const enFut=(v,p,f)=>`${paCap(enS(p,f))} will ${v.e[0]}.`;
let PA_FORCE=null;// set by byPerson so a generator's single pickPr() returns a chosen person
const pickPr=(ex=[])=>PA_FORCE&&!ex.includes(PA_FORCE)?PA_PR.find(p=>p.k===PA_FORCE):pick(PA_PR.filter(p=>!ex.includes(p.k)));
const byPerson=(kp,ex=[],cover=2)=>{const g0=kp.g;return {...kp,items:PA_PR.filter(p=>!ex.includes(p.k)),cover,gi:p=>{PA_FORCE=p.k;try{return g0()}finally{PA_FORCE=null}}}};

// nouns with gender (m/f), English gloss, plural: the regular ones show it in the ending
const PA_REG=[['ਮੁੰਡਾ','m','boy'],['ਕਮਰਾ','m','room'],['ਬੱਚਾ','m','child'],['ਕੁੱਤਾ','m','dog'],['ਦਰਵਾਜ਼ਾ','m','door'],['ਪੱਖਾ','m','fan'],['ਕੇਲਾ','m','banana'],['ਘੋੜਾ','m','horse'],['ਕੱਪੜਾ','m','cloth'],['ਪੈਸਾ','m','coin'],
 ['ਕੁੜੀ','f','girl'],['ਰੋਟੀ','f','roti'],['ਕੁਰਸੀ','f','chair'],['ਬਿੱਲੀ','f','cat'],['ਬਾਰੀ','f','window'],['ਗੱਡੀ','f','car'],['ਸਬਜ਼ੀ','f','vegetable'],['ਚਾਬੀ','f','key'],['ਨਦੀ','f','river'],['ਟੋਪੀ','f','hat']];
// nouns whose gender has to be learnt
const PA_TRAP=[['ਘਰ','m','house','ends in a consonant, masculine'],['ਪਾਣੀ','m','water','ends in -ī, but masculine'],['ਆਦਮੀ','m','man','ends in -ī, but masculine'],['ਹਾਥੀ','m','elephant','ends in -ī, but masculine'],['ਦਿਨ','m','day','masculine'],['ਹੱਥ','m','hand','masculine'],['ਦੁੱਧ','m','milk','masculine'],['ਪਿੰਡ','m','village','masculine'],['ਸ਼ਹਿਰ','m','city','masculine'],['ਮੀਂਹ','m','rain','masculine'],['ਕੰਮ','m','work','masculine'],['ਨੱਕ','m','nose','masculine'],
 ['ਗੱਲ','f','talk, matter','feminine'],['ਰਾਤ','f','night','feminine'],['ਕਿਤਾਬ','f','book','no -ī, but feminine'],['ਚਾਹ','f','tea','feminine'],['ਦਾਲ','f','dal','feminine'],['ਸੜਕ','f','road','feminine'],['ਅੱਖ','f','eye','no -ī, but feminine'],['ਭਾਸ਼ਾ','f','language','ends in -ā, but feminine'],['ਹਵਾ','f','air, wind','ends in -ā, but feminine'],['ਦੁਕਾਨ','f','shop','no -ī, but feminine'],['ਬੱਸ','f','bus','feminine'],['ਜੀਭ','f','tongue','feminine']];
const GNAME={m:'masculine',f:'feminine'};
const GEND={m:'ਾ',f:'ੀ',mp:'ੇ',fp:'ੀਆਂ'};
const agr=(stem,g)=>stem+GEND[g];
// feminine plurals (-ਾਂ / -ੀਆਂ) and masculine ones (-ਾ → -ੇ; the rest don't change)
const PA_PLU=[['ਮੁੰਡਾ','ਮੁੰਡੇ','boys','m'],['ਕਮਰਾ','ਕਮਰੇ','rooms','m'],['ਕੁੱਤਾ','ਕੁੱਤੇ','dogs','m'],['ਘਰ','ਘਰ','houses','m'],['ਹੱਥ','ਹੱਥ','hands','m'],['ਕੁੜੀ','ਕੁੜੀਆਂ','girls','f'],['ਰੋਟੀ','ਰੋਟੀਆਂ','rotis','f'],['ਗੱਡੀ','ਗੱਡੀਆਂ','cars','f'],['ਕਿਤਾਬ','ਕਿਤਾਬਾਂ','books','f'],['ਅੱਖ','ਅੱਖਾਂ','eyes','f'],['ਗੱਲ','ਗੱਲਾਂ','matters, things said','f'],['ਭੈਣ','ਭੈਣਾਂ','sisters','f']];

// ---------- Reading data: [letter, romanisation, how to say it] ----------
const L_C1=[['ਕ','ka','k as in "skin", no puff of air'],['ਖ','kha','k with a puff of air, as in "kite"'],['ਗ','ga','g as in "go"'],['ਚ','cha','ch as in "chair", no puff'],['ਛ','chha','ch with a puff of air'],['ਜ','ja','j as in "jam"'],
 ['ਟ','ṭa','hard t, tongue curled back'],['ਠ','ṭha','hard t with a puff of air'],['ਡ','ḍa','hard d, tongue curled back'],['ਣ','ṇa','n with the tongue curled back'],
 ['ਤ','ta','soft t, tongue against the teeth'],['ਥ','tha','soft t with a puff of air (not the English "th")'],['ਦ','da','soft d, tongue against the teeth'],['ਨ','na','n as in "no"']];
const L_C2=[['ਪ','pa','p as in "spin", no puff'],['ਫ','pha','p with a puff of air'],['ਬ','ba','b as in "bat"'],['ਮ','ma','m as in "map"'],['ਯ','ya','y as in "yes"'],['ਰ','ra','a light, tapped r'],['ਲ','la','l as in "let"'],['ਵ','va','between v and w'],
 ['ਸ','sa','s as in "sun"'],['ਹ','ha','h as in "hat"'],['ੜ','ṛa','a flap: curl the tongue back and flick it forward']];
// the five tone letters, as they sound at the start of a word
const L_TON=[['ਘ','kà','k with a low, rising voice'],['ਝ','chà','ch with a low, rising voice'],['ਢ','ṭà','hard t with a low, rising voice'],['ਧ','tà','soft t with a low, rising voice'],['ਭ','pà','p with a low, rising voice']];
const L_NUK=[['ਸ਼','sha','sh as in "ship"'],['ਜ਼','za','z as in "zoo"'],['ਫ਼','fa','f as in "fan"'],['ਖ਼','ḵha','a rough kh in the throat (often said like ਖ)'],['ਗ਼','ġa','a soft gargled g (often said like ਗ)'],['ਲ਼','ḷa','l with the tongue curled back']];
const L_VOW=[['ਅ','a','short, like the u in "cup"'],['ਆ','ā','long, like the a in "father"'],['ਇ','i','short, like the i in "sit"'],['ਈ','ī','long, like the ee in "see"'],['ਉ','u','short, like the u in "put"'],['ਊ','ū','long, like the oo in "food"'],['ਏ','e','like the e in "café"'],['ਐ','ai','like the a in "bad"'],['ਓ','o','like the o in "go"'],['ਔ','au','like the aw in "saw"']];
const L_ALL=[...L_C1,...L_C2,...L_TON,...L_NUK,...L_VOW];
const MATRA=[['ਾ'],['ਿ'],['ੀ'],['ੁ'],['ੂ'],['ੇ'],['ੈ'],['ੋ'],['ੌ'],['ਂ']];
const CONS=[...L_C1,...L_C2].filter(l=>!['ਣ','ੜ','ਹ','ਯ'].includes(l[0]));
// letters easy to confuse (by shape or by sound), used for wrong options
const CONF={'ਸ':'ਮ','ਮ':'ਸ','ਬ':'ਥ','ਥ':'ਖ','ਖ':'ਥ','ਪ':'ਧ','ਧ':'ਪ','ਟ':'ਠ','ਠ':'ਟ','ਡ':'ਤ','ਤ':'ਟ','ਕ':'ਖ','ਗ':'ਰ','ਰ':'ਗ','ਦ':'ਡ','ਣ':'ਨ','ਨ':'ਣ','ਵ':'ਫ','ਫ':'ਢ','ਘ':'ਅ','ਅ':'ਘ','ੜ':'ਡ','ਢ':'ਫ','ਚ':'ਛ','ਛ':'ਚ','ਜ':'ਜ਼','ਜ਼':'ਜ','ਝ':'ਚ','ਭ':'ਤ','ਹ':'ਰ','ਲ':'ਲ਼','ਲ਼':'ਲ','ਸ਼':'ਸ','ਫ਼':'ਫ','ਖ਼':'ਖ','ਗ਼':'ਗ','ਯ':'ਪ','ਉ':'ਓ','ਓ':'ਉ','ਐ':'ਅ','ਔ':'ਅ','ਏ':'ਇ','ਇ':'ਈ','ਈ':'ਇ','ਊ':'ਉ','ਆ':'ਅ'};
const MSWAP={'ਿ':'ੀ','ੀ':'ਿ','ੁ':'ੂ','ੂ':'ੁ','ੇ':'ੈ','ੈ':'ੇ','ੋ':'ੌ','ੌ':'ੋ','ਾ':'','ੱ':''};
const MUT={'ਘ':'ਗ','ਧ':'ਦ','ਭ':'ਬ','ਝ':'ਜ','ਢ':'ਡ','ਟ':'ਠ','ਠ':'ਟ','ਣ':'ਨ','ਨ':'ਣ','ਦ':'ਡ','ਡ':'ਦ','ਤ':'ਟ','ਚ':'ਛ','ਛ':'ਚ','ਕ':'ਖ','ਖ':'ਕ','ਪ':'ਫ','ਫ':'ਪ','ੜ':'ਰ','ਰ':'ੜ','ਗ':'ਘ','ਬ':'ਭ','ਲ':'ਰ'};
function paMut(w){const out=new Set(),ch=[...w.normalize('NFC')];for(let t=0;t<40&&out.size<6;t++){const i=R(0,ch.length-1),c=ch[i];if(ch[i+1]==='਼'||ch[i-1]==='੍')continue;let r=null;
  if(MUT[c]&&Math.random()<.6)r=MUT[c];else if(c in MSWAP)r=MSWAP[c];else continue;const x=[...ch];x[i]=r;const s=x.join('');if(s!==w&&s)out.add(s)}return [...out]}
const PA_TIPPI=['ਪੰਜ','ਰੰਗ','ਮੁੰਡਾ','ਪਿੰਡ','ਖੰਡ','ਬੰਦ','ਕੰਮ','ਅੰਬ','ਚੰਦ','ਸੁੰਦਰ'];
const PA_BINDI=['ਮਾਂ','ਹਾਂ','ਮੈਂ','ਕਿਉਂ','ਤੁਸੀਂ','ਅਸੀਂ','ਗਾਂ','ਨਵਾਂ','ਤੋਂ','ਨਾਂ'];
const PA_ADD=['ਬੱਚਾ','ਅੱਜ','ਇੱਕ','ਹੱਥ','ਅੱਖ','ਕੁੱਤਾ','ਬਿੱਲੀ','ਗੱਡੀ','ਰੱਬ','ਪੱਕਾ','ਸੱਤ','ਅੱਠ'];
const PA_ADDP=[['ਪਤਾ','known; address','ਪੱਤਾ','leaf'],['ਸਤ','essence','ਸੱਤ','seven'],['ਕਦ','when','ਕੱਦ','height'],['ਗਲ','neck','ਗੱਲ','talk, matter'],['ਜਗ','jug','ਜੱਗ','the world'],['ਪਕਾ','cook (a command)','ਪੱਕਾ','firm, sure'],['ਸਦਾ','always','ਸੱਦਾ','invitation'],['ਬਚਾ','save (a command)','ਬੱਚਾ','child']];
const PA_FOOT=['ਪੜ੍ਹ','ਕੱਲ੍ਹ','ਪ੍ਰੇਮ','ਉਨ੍ਹਾਂ','ਸ੍ਰੀ','ਖੋਲ੍ਹ','ਪ੍ਰੀਤ','ਸ੍ਵਰ','ਗ੍ਰਾਮ','ਤਰ੍ਹਾਂ'];
const PA_FT=[['ਪ੍ਰ','pr'],['ਸ੍ਰ','sr'],['ਗ੍ਰ','gr'],['ਕ੍ਰ','kr'],['ਤ੍ਰ','tr'],['ਸ੍ਵ','sv'],['ਦ੍ਰ','dr'],['ਬ੍ਰ','br']];
const PA_NUKW=['ਸ਼ਾਮ','ਬਾਜ਼ਾਰ','ਫ਼ੋਨ','ਖ਼ੁਸ਼','ਸਬਜ਼ੀ','ਜ਼ਰੂਰ','ਅਖ਼ਬਾਰ','ਦਰਵਾਜ਼ਾ','ਦੇਸ਼','ਫ਼ਿਲਮ','ਕੋਸ਼ਿਸ਼','ਮੇਜ਼'];
const PA_SILENT=['ਦਿਨ','ਕਾਰ','ਨਾਮ','ਰਾਤ','ਸੜਕ','ਕਿਤਾਬ','ਦੁਕਾਨ','ਕਮਰਾ','ਕਰਦਾ','ਆਪਣਾ','ਬਦਲਣਾ','ਖਿੜਕੀ'];
const PA_START=['ਘਰ','ਘੋੜਾ','ਧੀ','ਭਰਾ','ਭੈਣ','ਝੂਠ','ਢੋਲ','ਧੁੱਪ','ਭੁੱਖ','ਘਿਓ','ਭਾਰਾ','ਧੋਬੀ'];
const PA_LATE=['ਦੁੱਧ','ਅੱਧਾ','ਜੀਭ','ਕੁਝ','ਸਮਝ','ਚਾਹ','ਬਾਹਰ','ਇਹ','ਉਹ','ਸ਼ਹਿਰ','ਬਹੁਤ','ਕਿਹੜਾ'];
// words that need only the letters and vowel signs of R1 and R2
const PA_EASY=['ਪਾਣੀ','ਕੁੜੀ','ਦਾਲ','ਰੋਟੀ','ਚਾਬੀ','ਕੇਲਾ','ਮਾਮਾ','ਨਦੀ','ਕੌਣ','ਮੇਰਾ','ਦਿਨ','ਰਾਤ','ਕਿਤਾਬ','ਟੋਪੀ'];
const PA_WORDS=['ਮੁੰਡਾ','ਕੁੜੀ','ਕਮਰਾ','ਦਰਵਾਜ਼ਾ','ਬਾਜ਼ਾਰ','ਸਮਝਣਾ','ਸਵਾਲ','ਜਵਾਬ','ਰਸੋਈ','ਮਸਾਲਾ','ਕੱਪੜੇ','ਸੜਕ','ਪੰਜਾਬ','ਸਕੂਲ','ਪਤੰਗ','ਦੁੱਧ','ਘੋੜਾ','ਸ਼ਹਿਰ'];
// common words that are worth a card: Punjabi, English, example (all have audio). The example is shown when the word is taught and after an answer, never in an option: it contains the word asked
const PV=[['ਕੀ','what'],['ਕਿਉਂ','why'],['ਕਿੱਥੇ','where'],['ਕਦੋਂ','when'],['ਕੌਣ','who'],['ਕਿੰਨਾ','how much'],['ਕਿਵੇਂ','how'],['ਕਿਹੜਾ','which'],['ਹੁਣ','now'],['ਬਾਅਦ ਵਿੱਚ','later'],['ਕੱਲ੍ਹ','yesterday / tomorrow'],['ਅੱਜ','today'],['ਹਮੇਸ਼ਾ','always'],['ਕਦੇ-ਕਦੇ','sometimes'],['ਇੱਥੇ','here'],['ਉੱਥੇ','there'],
 ['ਬਹੁਤ','very, a lot'],['ਥੋੜ੍ਹਾ','a little'],['ਸਾਰੇ','all, everyone'],['ਕੁਝ','something, some'],['ਹਾਂ ਜੀ','yes (polite)'],['ਨਹੀਂ','no, not'],['ਠੀਕ ਹੈ','okay'],['ਸ਼ੁਕਰੀਆ','thank you'],['ਅਤੇ','and'],['ਪਰ','but'],['ਵੀ','also, too'],['ਇਸ ਲਈ','so, that\'s why'],['ਕਿਉਂਕਿ','because'],['ਜੇ','if'],
 ['ਮਾਂ','mother'],['ਪਿਤਾ','father'],['ਭਰਾ','brother'],['ਭੈਣ','sister'],['ਪੁੱਤਰ','son'],['ਧੀ','daughter'],['ਦੋਸਤ','friend'],['ਬੱਚਾ','child'],['ਘਰਵਾਲਾ','husband'],['ਘਰਵਾਲੀ','wife'],['ਮੁੰਡਾ','boy'],['ਕੁੜੀ','girl'],
 ['ਦਾਦਾ',"grandfather (father's father)"],['ਦਾਦੀ',"grandmother (father's mother)"],['ਨਾਨਾ',"grandfather (mother's father)"],['ਨਾਨੀ',"grandmother (mother's mother)"],['ਤਾਇਆ',"uncle (father's elder brother)"],['ਚਾਚਾ',"uncle (father's younger brother)"],['ਭੂਆ',"aunt (father's sister)"],['ਮਾਮਾ',"uncle (mother's brother)"],['ਮਾਸੀ',"aunt (mother's sister)"],['ਭਾਬੀ',"sister-in-law (brother's wife)"],
 ['ਘਰ','house, home'],['ਕਮਰਾ','room'],['ਰਸੋਈ','kitchen'],['ਬਾਰੀ','window'],['ਪਾਣੀ','water'],['ਦੁੱਧ','milk'],['ਖਾਣਾ','food; to eat'],['ਰੋਟੀ','roti, flatbread; a meal'],['ਚੌਲ','rice'],['ਸਬਜ਼ੀ','vegetables'],['ਦਾਲ','dal'],['ਚਾਹ','tea'],['ਖੰਡ','sugar'],['ਲੂਣ','salt'],['ਮਿਠਾਈ','sweets'],
 ['ਪੀਣਾ','to drink'],['ਜਾਣਾ','to go'],['ਆਉਣਾ','to come'],['ਸੌਣਾ','to sleep'],['ਬੈਠਣਾ','to sit'],['ਦੇਣਾ','to give'],['ਲੈਣਾ','to take'],['ਬੋਲਣਾ','to speak'],['ਸਮਝਣਾ','to understand'],['ਕਰਨਾ','to do'],['ਦੱਸਣਾ','to tell'],
 ['ਪਸੰਦ','liked','ਮੈਨੂੰ ਪਸੰਦ ਹੈ: I like it'],['ਚਾਹੀਦਾ','needed, wanted','ਮੈਨੂੰ ਚਾਹੀਦਾ ਹੈ: I need it'],['ਪਤਾ','known','ਮੈਨੂੰ ਪਤਾ ਹੈ: I know'],['ਯਾਦ','remembered','ਮੈਨੂੰ ਯਾਦ ਹੈ: I remember'],
 ['ਚੰਗਾ','good'],['ਮਾੜਾ','bad'],['ਵੱਡਾ','big'],['ਛੋਟਾ','small'],['ਗਰਮ','hot'],['ਠੰਢਾ','cold'],['ਮਿੱਠਾ','sweet'],['ਔਖਾ','difficult'],['ਸੌਖਾ','easy'],['ਮਹਿੰਗਾ','expensive'],['ਸਸਤਾ','cheap'],['ਛੇਤੀ','quickly, early'],['ਦੇਰ','delay','ਦੇਰ ਹੋ ਗਈ: it got late'],['ਨਵਾਂ','new'],
 ['ਹੱਥ','hand'],['ਅੱਖ','eye'],['ਸਿਰ','head'],['ਢਿੱਡ','stomach'],['ਦਰਦ','pain'],['ਬੁਖ਼ਾਰ','fever'],['ਦਵਾਈ','medicine'],
 ['ਨਾਂ','name'],['ਕੰਮ','work'],['ਦਿਨ','day'],['ਰਾਤ','night'],['ਸਮਾਂ','time'],['ਮੀਂਹ','rain'],['ਧੁੱਪ','sunshine'],['ਰੁੱਖ','tree'],
 ['ਦੁਕਾਨ','shop'],['ਸ਼ਹਿਰ','city'],['ਪਿੰਡ','village'],['ਸੜਕ','road'],['ਪੈਸੇ','money'],['ਗੱਲ','talk, matter'],['ਭੁੱਖ','hunger'],['ਕੁੱਤਾ','dog'],['ਕਿਤਾਬ','book'],['ਗੱਡੀ','car; train'],
 ['ਅੱਛਾ','I see; really?'],['ਵਾਹ','wow'],['ਓਹੋ','oh no'],['ਸ਼ਾਬਾਸ਼','well done'],['ਪੁੱਤ','dear (to any child)'],['ਫਿਰ','then, again'],['ਹੋਰ','more, other'],['ਕੋਈ','someone; any'],
 ['ਰੋਜ਼','every day'],['ਸਵੇਰੇ','in the morning'],['ਸਕੂਲ','school'],['ਬੱਸ','bus; just, enough'],['ਸਾਲ','year'],['ਮਹੀਨਾ','month'],['ਹਫ਼ਤਾ','week'],['ਘੰਟਾ','hour']];
const VW=s=>s.split('|').map(x=>{const v=PV.find(y=>y[0]===x);if(!v)throw Error('no word '+x);return v});

// ---------- audio banks ----------
const PA_MP=[['ਕੋੜਾ','a whip','ਘੋੜਾ','a horse'],['ਕਰ','do (a command)','ਘਰ','house'],['ਪਾਰ','across','ਭਾਰ','weight'],['ਪਤਾ','known; address','ਪੱਤਾ','a leaf'],['ਗਲ','neck','ਗੱਲ','talk, matter'],['ਬਚਾ','save (a command)','ਬੱਚਾ','a child'],['ਪਲ','a moment','ਫਲ','fruit'],['ਕਦ','when','ਕੱਦ','height'],['ਦਿਨ','day','ਦੀਨ','humble'],['ਸੁਣਾ','tell a story (a command)','ਸੋਨਾ','gold'],['ਕਰਦਾ','does (man)','ਕਰਦੀ','does (woman)'],['ਗਿਆ','went (man)','ਗਈ','went (woman)'],['ਕਾਰ','car','ਖਾਰ','jealousy']];
const PA_L2=[['ਮੇਰਾ ਨਾਂ ਅਨਿਲ ਹੈ।','My name is Anil.',['His name is Anil.','Is your name Anil?','Anil is my brother.']],
 ['ਮੈਂ ਲੰਡਨ ਵਿੱਚ ਰਹਿੰਦਾ ਹਾਂ।','I live in London.',['I lived in London.','I am going to London.','I work in London.']],
 ['ਅੱਜ ਸੋਮਵਾਰ ਹੈ।','Today is Monday.',['Tomorrow is Monday.','Yesterday was Monday.','Today is Sunday.']],
 ['ਮੈਨੂੰ ਭੁੱਖ ਲੱਗੀ ਹੈ।',"I'm hungry.",["I'm thirsty.","I'm tired.","I've already eaten."]],
 ['ਥੋੜ੍ਹਾ ਪਾਣੀ ਦਿਓ ਜੀ।','Please give me some water.',['Do you want some water?','The water is cold.','Where is the water?']],
 ['ਅਸੀਂ ਤਿੰਨ ਭੈਣਾਂ ਹਾਂ।','We are three sisters.',['I have three sisters.','We are three brothers.','My three sisters are here.']],
 ['ਤੁਸੀਂ ਚਾਹ ਪੀਓਗੇ?','Will you have some tea?',['Did you drink the tea?','Do you like tea?','Please make some tea.']],
 ['ਬੱਸ ਕਦੋਂ ਆਵੇਗੀ?','When will the bus come?',['Where is the bus stop?','The bus has come.','Why is the bus late?']],
 ['ਮੇਰੇ ਕੋਲ ਸਮਾਂ ਨਹੀਂ ਹੈ।',"I don't have time.",['I have plenty of time.','What time is it?',"I'm on time."]],
 ['ਹੌਲੀ ਬੋਲੋ ਜੀ, ਮੈਨੂੰ ਸਮਝ ਨਹੀਂ ਆਈ।',"Please speak slowly, I didn't understand.",["Speak louder, I can't hear.",'Please speak Punjabi.',"Don't talk, listen."]],
 ['ਨਾਨੀ ਜੀ ਬਾਹਰ ਧੁੱਪ ਵਿੱਚ ਬੈਠੇ ਹਨ।','Grandma is sitting outside in the sun.',['Grandma is cooking in the kitchen.','Grandma has gone outside.','Grandpa is sitting in his room.']],
 ['ਕੱਲ੍ਹ ਮੇਰਾ ਜਨਮ ਦਿਨ ਸੀ।','Yesterday was my birthday.',['Tomorrow is my birthday.','Today is my birthday.','When is your birthday?']],
 ['ਇਹ ਕਿੰਨੇ ਦਾ ਹੈ?','How much is this?',['What is this?','Whose is this?','How many are there?']],
 ['ਮੈਂ ਬਹੁਤ ਥੱਕ ਗਈ ਹਾਂ।',"I'm very tired.",["I'm bored.","I'm late.","I'm ready."]]];
const PA_L3=[
 [[['f','ਕਿੱਥੇ ਜਾ ਰਿਹਾ ਹੈਂ?'],['m','ਦੁਕਾਨ ਤੇ। ਦੁੱਧ ਮੁੱਕ ਗਿਆ ਹੈ।'],['f','ਚੰਗਾ, ਮੇਰੇ ਲਈ ਅੰਬ ਲੈ ਆਈਂ।']],'What does she ask him to bring?','Mangoes',['Milk','Tea','Nothing, she is going with him']],
 [[['m','ਤੁਹਾਡਾ ਕੀ ਹਾਲ ਹੈ?'],['f','ਮੈਂ ਠੀਕ ਹਾਂ। ਤੁਸੀਂ ਸੁਣਾਓ?'],['m','ਬੱਸ, ਥੋੜ੍ਹਾ ਸਿਰ ਦੁਖਦਾ ਹੈ।']],'How is the man?','His head hurts a little',['He is very well','He has a high fever','His stomach hurts a little']],
 [[['f','ਗੱਡੀ ਕਿੰਨੇ ਵਜੇ ਹੈ?'],['m','ਸੱਤ ਵਜੇ। ਅਸੀਂ ਛੇ ਵਜੇ ਘਰੋਂ ਚੱਲਾਂਗੇ।']],'When does the train leave?','At seven',['At six','At eight','At half past seven']],
 [[['m','ਚੱਲ, ਅੱਜ ਬਾਹਰ ਰੋਟੀ ਖਾਂਦੇ ਹਾਂ।'],['f','ਅੱਜ ਨਹੀਂ। ਮੈਂ ਸਾਗ ਬਣਾਇਆ ਹੈ।']],'Why does she say no?','She has already made saag',["She isn't hungry",'The restaurant is closed','She is meeting some friends']],
 [[['f','ਤੇਰਾ ਇਮਤਿਹਾਨ ਕਦੋਂ ਹੈ?'],['m','ਅਗਲੇ ਹਫ਼ਤੇ। ਅਜੇ ਬਹੁਤ ਕੁਝ ਪੜ੍ਹਨਾ ਹੈ।']],'What does he say about the exam?','It is next week and he has a lot left to study',['It was last week and it went well','It is tomorrow and he is ready for it','It is next week and he has studied it all']],
 [[['m','ਇਹ ਕੁੜਤਾ ਕਿੰਨੇ ਦਾ ਹੈ?'],['f','ਅੱਠ ਸੌ ਰੁਪਏ ਦਾ।'],['m','ਬਹੁਤ ਮਹਿੰਗਾ ਹੈ। ਕੁਝ ਘੱਟ ਕਰੋ ਜੀ।']],'What does he want?','A lower price',['A bigger size','A different colour','To give it back']],
 [[['f','ਤੁਸੀਂ ਪੰਜਾਬੀ ਕਿੱਥੋਂ ਸਿੱਖੀ?'],['m','ਆਪਣੀ ਨਾਨੀ ਤੋਂ। ਉਹ ਸਿਰਫ਼ ਪੰਜਾਬੀ ਬੋਲਦੇ ਸਨ।']],'How did he learn Punjabi?','From his grandmother, who spoke nothing else',['At a school near his house','From his wife and her family','On a long visit to Punjab']],
 [[['m','ਬੱਸ ਅੱਡਾ ਕਿੱਧਰ ਹੈ ਜੀ?'],['f','ਸਿੱਧੇ ਜਾਓ, ਫਿਰ ਖੱਬੇ ਮੁੜੋ।']],'What are the directions?','Straight on, then left',['Right, then straight on','Straight on, then right','Back the way he came']]];
const PA_L4=[
 [[['m','ਅੱਜ ਸ਼ਾਮ ਨੂੰ ਪੰਜਾਬ ਵਿੱਚ ਬਹੁਤ ਮੀਂਹ ਪਵੇਗਾ। ਲੋਕ ਘਰ ਤੋਂ ਬਾਹਰ ਨਾ ਜਾਣ।']],'What are people told to do?','Stay at home',['Leave the city','Save water','Drive slowly']],
 [[['f','ਪੰਜ ਵਜੇ ਵਾਲੀ ਬੱਸ ਅੱਜ ਨਹੀਂ ਚੱਲੇਗੀ। ਅਗਲੀ ਬੱਸ ਛੇ ਵਜੇ ਆਵੇਗੀ।']],'What has changed?','The five o\'clock bus is cancelled',['The six o\'clock bus is cancelled','The bus will leave an hour early','The bus stop has been moved']],
 [[['m','ਸ਼ਹਿਰ ਵਿੱਚ ਦੋ ਨਵੇਂ ਸਕੂਲ ਬਣ ਰਹੇ ਹਨ। ਇਹ ਅਗਲੇ ਸਾਲ ਖੁੱਲ੍ਹਣਗੇ।']],'What is the news?','Two new schools will open next year',['Two old schools will close next year','Ten new schools opened this year','Two new roads will open next year']],
 [[['f','ਦੁਕਾਨ ਦਸ ਮਿੰਟਾਂ ਵਿੱਚ ਬੰਦ ਹੋ ਜਾਵੇਗੀ। ਕਿਰਪਾ ਕਰਕੇ ਛੇਤੀ ਆਓ।']],'What is being announced?','The shop is about to close',['The shop has just opened','Everything is cheaper today','A child has been found']],
 [[['m','ਪਿਛਲੇ ਹਫ਼ਤੇ ਠੰਢ ਬਹੁਤ ਸੀ। ਇਸ ਹਫ਼ਤੇ ਧੁੱਪ ਨਿਕਲੇਗੀ।']],'What will this week be like?','Sunny, after a cold week',['Cold, after a sunny week','Even colder than last week','Rainy, after a cold week']],
 [[['f','ਕੱਲ੍ਹ ਰਾਤ ਪਿੰਡ ਵਿੱਚ ਬਿਜਲੀ ਚਲੀ ਗਈ ਸੀ। ਹੁਣ ਸਭ ਠੀਕ ਹੈ।']],'What happened in the village?','The power went off last night',['The water stopped last night','The power is still off now','There was a storm this morning']]];
const PA_L5=[
 [[['f','ਤੂੰ ਸਾਰਾ ਦਿਨ ਕਿੱਥੇ ਸੀ?'],['m','ਦੋਸਤਾਂ ਨਾਲ ਸੀ, ਮੰਮੀ।'],['f','ਫ਼ੋਨ ਤਾਂ ਚੁੱਕ ਲੈਂਦਾ!']],'Why is his mother annoyed?',"He didn't pick up his phone",['He came home late from work','He forgot the shopping again','He failed one of his exams']],
 [[['m','ਦਾਦੀ ਜੀ, ਰੋਟੀ ਤਿਆਰ ਹੈ?'],['f','ਪੰਜ ਮਿੰਟ, ਪੁੱਤ। ਤੂੰ ਪਾਣੀ ਰੱਖ ਦੇ।']],'What does Grandma ask him to do?','Put the water out',['Make the rotis','Wash his hands','Call the others']],
 [[['f','ਇਸ ਵਾਰ ਵਿਸਾਖੀ ਤੇ ਪਿੰਡ ਚੱਲੀਏ?'],['m','ਹਾਂ, ਬੇਬੇ ਨੂੰ ਮਿਲਿਆਂ ਬਹੁਤ ਸਮਾਂ ਹੋ ਗਿਆ।']],'Why does he want to go to the village?',"He hasn't seen his grandmother for a long time",['He wants to get out of the busy city','His grandmother is ill and needs help','There is a wedding there at Vaisakhi']],
 [[['m','ਓਏ ਯਾਰ, ਗੱਡੀ ਚੱਲਦੀ ਨਹੀਂ।'],['f','ਤੇਲ ਪਾਇਆ ਸੀ?'],['m','ਓਹੋ! ਉਹ ਤਾਂ ਮੈਂ ਭੁੱਲ ਗਿਆ।']],"What's wrong with the car?",'It has run out of fuel',['It has a flat tyre','He has lost the key','The battery is dead']],
 [[['f','ਚਾਹ ਬਣਾ ਦਿਆਂ?'],['m','ਹਾਂ, ਪਰ ਖੰਡ ਥੋੜ੍ਹੀ ਪਾਈਂ।']],'What does he want?','Tea with only a little sugar',['Tea with plenty of sugar','Milk with a little sugar','Nothing, he has had his tea']],
 [[['m','ਮਾਸੀ ਜੀ, ਹੁਣ ਤੁਹਾਡਾ ਕੀ ਹਾਲ ਹੈ?'],['f','ਠੀਕ ਹਾਂ ਪੁੱਤ, ਬੱਸ ਗੋਡੇ ਦੁਖਦੇ ਹਨ।']],'How is his aunt?','Fine, but her knees hurt',['Fine, but her head hurts','Not well at all, she says','Fine, nothing hurts now']],
 [[['f','ਬੱਚਿਓ, ਟੀਵੀ ਬੰਦ ਕਰੋ। ਸਵੇਰੇ ਸਕੂਲ ਜਾਣਾ ਹੈ।'],['m','ਬੱਸ ਪੰਜ ਮਿੰਟ, ਮੰਮੀ!']],'What does the boy want?','To watch TV a little longer',['To stay at home tomorrow','To eat before he sleeps','To go to school early']],
 [[['m','ਤੂੰ ਕਦੋਂ ਆਵੇਂਗੀ? ਸਾਰੇ ਤੇਰੀ ਉਡੀਕ ਕਰ ਰਹੇ ਹਨ।'],['f','ਬੱਸ ਨਹੀਂ ਮਿਲੀ, ਅੱਧਾ ਘੰਟਾ ਲੱਗੇਗਾ।']],'Why is she late?','She missed the bus',['She forgot about it','She was still at work','She lost her way']]];
const PA_DICT_W=['ਘਰ','ਪਾਣੀ','ਕੁੜੀ','ਸਕੂਲ','ਕੁਰਸੀ','ਬੱਚਾ','ਰਸੋਈ','ਦੁਕਾਨ','ਪੰਜਾਬੀ','ਕਿਤਾਬ','ਭੈਣ','ਦੁੱਧ'];
const PA_DICT_S=['ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ','ਮੈਨੂੰ ਨਹੀਂ ਪਤਾ','ਕੱਲ੍ਹ ਮਿਲਾਂਗੇ','ਉਹ ਘਰ ਵਿੱਚ ਹੈ','ਤੁਸੀਂ ਕਦੋਂ ਆਓਗੇ','ਅੱਜ ਮੀਂਹ ਪਿਆ','ਮੇਰੀ ਭੈਣ ਡਾਕਟਰ ਹੈ','ਅਸੀਂ ਪੰਜਾਬੀ ਸਿੱਖ ਰਹੇ ਹਾਂ','ਚਾਹ ਠੰਢੀ ਹੋ ਗਈ','ਬੱਸ ਦੇਰ ਨਾਲ ਆਈ'];
const PA_S1=[['ਮੈਂ ਘਰ ਜਾ ਰਿਹਾ ਹਾਂ',['ਮੈਂ ਘਰ ਜਾਵਾਂਗਾ','ਮੈਂ ਘਰ ਗਿਆ','ਤੂੰ ਘਰ ਜਾ ਰਿਹਾ ਹੈਂ']],['ਤੁਸੀਂ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹੋ',['ਤੁਸੀਂ ਕਿੱਥੇ ਸੀ','ਤੁਸੀਂ ਕਦੋਂ ਆਓਗੇ','ਉਹ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹਨ']],['ਮੈਨੂੰ ਚਾਹ ਪਸੰਦ ਹੈ',['ਮੈਨੂੰ ਚਾਹ ਪਸੰਦ ਨਹੀਂ','ਉਸ ਨੂੰ ਚਾਹ ਪਸੰਦ ਹੈ','ਮੈਨੂੰ ਚਾਹ ਚਾਹੀਦੀ ਹੈ']],['ਅਸੀਂ ਕੱਲ੍ਹ ਮਿਲਾਂਗੇ',['ਅਸੀਂ ਕੱਲ੍ਹ ਮਿਲੇ','ਅਸੀਂ ਅੱਜ ਮਿਲਾਂਗੇ','ਤੁਸੀਂ ਕੱਲ੍ਹ ਮਿਲੋਗੇ']],['ਮੈਂ ਰੋਟੀ ਖਾਧੀ',['ਮੈਂ ਰੋਟੀ ਬਣਾਈ','ਉਸ ਨੇ ਰੋਟੀ ਖਾਧੀ','ਮੈਂ ਚੌਲ ਖਾਧੇ']],['ਬੱਸ ਦੇਰ ਨਾਲ ਆਈ',['ਬੱਸ ਛੇਤੀ ਆਈ','ਬੱਸ ਦੇਰ ਨਾਲ ਆਵੇਗੀ','ਗੱਡੀ ਦੇਰ ਨਾਲ ਆਈ']],['ਦਾਲ ਗਰਮ ਹੈ',['ਦਾਲ ਠੰਢੀ ਹੈ','ਚਾਹ ਗਰਮ ਹੈ','ਦਾਲ ਗਰਮ ਨਹੀਂ ਹੈ']],['ਬਾਰੀ ਖੋਲ੍ਹੋ',['ਦਰਵਾਜ਼ਾ ਖੋਲ੍ਹੋ','ਬਾਰੀ ਬੰਦ ਕਰੋ','ਬਾਰੀ ਖੋਲ੍ਹ']]];
// family: [Punjabi, who]
const PA_FAM=[['ਦਾਦਾ ਜੀ',"your father's father"],['ਦਾਦੀ ਜੀ',"your father's mother"],['ਨਾਨਾ ਜੀ',"your mother's father"],['ਨਾਨੀ ਜੀ',"your mother's mother"],['ਤਾਇਆ ਜੀ',"your father's elder brother"],['ਤਾਈ ਜੀ',"your father's elder brother's wife"],
 ['ਚਾਚਾ ਜੀ',"your father's younger brother"],['ਚਾਚੀ ਜੀ',"your father's younger brother's wife"],['ਭੂਆ ਜੀ',"your father's sister"],['ਫੁੱਫੜ ਜੀ',"your father's sister's husband"],['ਮਾਮਾ ਜੀ',"your mother's brother"],['ਮਾਮੀ ਜੀ',"your mother's brother's wife"],
 ['ਮਾਸੀ ਜੀ',"your mother's sister"],['ਮਾਸੜ ਜੀ',"your mother's sister's husband"],['ਵੀਰ ਜੀ','your elder brother'],['ਭੈਣ ਜੀ','your elder sister'],['ਭਾਬੀ ਜੀ',"your elder brother's wife"],['ਜੀਜਾ ਜੀ',"your elder sister's husband"]];
const PA_FAMQ=(x,k)=>k%2===0?paQ(`What do you call ${x[1]}?`,x[0],PA_FAM.map(y=>y[0]),[`${x[1]} = ${pa(x[0])}. ${say(x[0])}`]):paQ(sayQ(x[0],'Who is this?'),x[1],PA_FAM.map(y=>y[1]),[`${pa(x[0])} = ${x[1]}.`]);
function paAllAudio(){PA_MP.forEach(p=>{paFile(p[0]);paFile(p[2])});PA_L2.forEach(x=>paFile(x[0]));[PA_L3,PA_L4,PA_L5].forEach(L=>L.forEach(x=>x[0].forEach(([v,t])=>paFile(t,v))));
  PA_DICT_W.forEach((t,i)=>paFile(t,i%2?'m':'f'));PA_DICT_S.forEach((t,i)=>paFile(t,i%2?'m':'f'));PA_S1.forEach(x=>paFile(x[0],'m'));L_ALL.filter(l=>!PA_NOAUD.has(l[0])).forEach(l=>paFile(l[0]));PV.forEach(v=>paFile(v[0]));PA_DICT_W.forEach(t=>paFile(t));PA_FAM.forEach(x=>paFile(x[0]));PA_ADDP.forEach(p=>{paFile(p[0]);paFile(p[2])});return [...PA_AUDIO].map(([file,o])=>({file,...o}))}

// ---------- generators used by several topics ----------
const asQ=(o,pre='')=>mcq(pre+o.q,o.c,shuf([...new Set(o.w)].filter(x=>x!==o.c)).slice(0,3),o.steps);
const SAY='Say it in Punjabi: ';
function genC1(){const p=pickPr(),f=paF(p),c=pick([['ਘਰ ਵਿੱਚ','at home'],['ਖ਼ੁਸ਼','happy'],['ਤਿਆਰ','ready'],['ਇੱਥੇ','here'],['ਉੱਥੇ','there'],['ਬਿਮਾਰ','ill'],['ਠੀਕ','fine']]),neg=Math.random()<.4;
  const right=`${p.pa} ${c[0]} ${neg?'ਨਹੀਂ ':''}${PA_AUX[p.k]}`,E=`${paCap(enS(p,f))} ${enBe(p)}${neg?' not':''} ${c[1]}.${p.k==='2s'?' (to a friend)':p.k==='2p'?' (to an elder)':''}`;
  const other=[...new Set(Object.values(PA_AUX))].filter(a=>a!==PA_AUX[p.k]);
  const w=neg?[`${p.pa} ਨਹੀਂ ${c[0]} ${PA_AUX[p.k]}`,`${p.pa} ${c[0]} ${PA_AUX[p.k]} ਨਹੀਂ`,`${p.pa} ${c[0]} ਨਹੀਂ ${pick(other)}`]:other.map(a=>`${p.pa} ${c[0]} ${a}`);
  return {q:`${SAY}<b>${E}</b>`,c:right,w,steps:[`${pa(p.pa)}${p.k==='3p'?' (they)':''} takes ${pa(PA_AUX[p.k])}.${neg?` "Not" is ${pa('ਨਹੀਂ')}, just before the verb.`:''}`,`${pa(right)} (${rm(paRom(right))}).`]}}
const whyEnd=(k,f)=>f?(paPl(k)?'A group of women: -ੀਆਂ':'A woman or girl: -ੀ'):paPl(k)?'Several people, or respect: -ੇ':'A man or boy: -ਾ';
function genC4(){const v=pick(PA_V),p=pickPr(),f=paF(p),right=`${p.pa} ${v.o} ${paPres(v,p.k,f)}`;
  const w=[...PA_PR.map(x=>paPres(v,x.k,f)),paPres(v,p.k,!f)].filter(x=>x!==paPres(v,p.k,f)).map(x=>`${p.pa} ${v.o} ${x}`);
  return {q:`${SAY}<b>${enPres(v,p,f)}</b>${enCue(p,f)}`,c:right,w,steps:[`${whyEnd(p.k,f)}. Then ${pa(PA_AUX[p.k])}.`,`${pa(right)}.`]}}
// past with an object. [object, English, gender/number, verb]
const PA_OBJ=[['ਰੋਟੀ','ate the roti','f','ਖਾ'],['ਕੇਲਾ','ate a banana','m','ਖਾ'],['ਚੌਲ','ate the rice','mp','ਖਾ'],['ਚਾਹ','drank the tea','f','ਪੀ'],['ਦੁੱਧ','drank the milk','m','ਪੀ'],['ਕਿਤਾਬ','read the book','f','ਪੜ੍ਹ'],['ਅਖ਼ਬਾਰ','read the newspaper','m','ਪੜ੍ਹ'],['ਚਿੱਠੀ','wrote a letter','f','ਲਿਖ'],['ਫ਼ਿਲਮ','watched a film','f','ਦੇਖ'],['ਕੰਮ','did the work','m','ਕਰ'],['ਗੱਲਾਂ','listened to what was said','fp','ਸੁਣ'],['ਕੱਪੜੇ','washed the clothes','mp','ਧੋ'],['ਰੋਟੀਆਂ','made rotis','fp','ਬਣਾ']];
const PA_TPP={'ਖਾ':['ਖਾਧਾ','ਖਾਧੀ','ਖਾਧੇ','ਖਾਧੀਆਂ'],'ਪੀ':['ਪੀਤਾ','ਪੀਤੀ','ਪੀਤੇ','ਪੀਤੀਆਂ'],'ਪੜ੍ਹ':['ਪੜ੍ਹਿਆ','ਪੜ੍ਹੀ','ਪੜ੍ਹੇ','ਪੜ੍ਹੀਆਂ'],'ਲਿਖ':['ਲਿਖਿਆ','ਲਿਖੀ','ਲਿਖੇ','ਲਿਖੀਆਂ'],'ਦੇਖ':['ਦੇਖਿਆ','ਦੇਖੀ','ਦੇਖੇ','ਦੇਖੀਆਂ'],'ਕਰ':['ਕੀਤਾ','ਕੀਤੀ','ਕੀਤੇ','ਕੀਤੀਆਂ'],'ਸੁਣ':['ਸੁਣਿਆ','ਸੁਣੀ','ਸੁਣੇ','ਸੁਣੀਆਂ'],'ਧੋ':['ਧੋਤਾ','ਧੋਤੀ','ਧੋਤੇ','ਧੋਤੀਆਂ'],'ਬਣਾ':['ਬਣਾਇਆ','ਬਣਾਈ','ਬਣਾਏ','ਬਣਾਈਆਂ']};
const GI={m:0,f:1,mp:2,fp:3},GLONG={m:'masculine',f:'feminine',mp:'masculine plural',fp:'feminine plural'};
// [subject as said, English, cue, the wrong subject form]
const PA_ERGS=[['ਮੈਂ','I','','ਮੈਂ ਨੇ'],['ਤੂੰ','You',' (to a friend)','ਤੂੰ ਨੇ'],['ਤੁਸੀਂ','You',' (to an elder)','ਤੁਸੀਂ ਨੇ'],['ਅਸੀਂ','We','','ਅਸੀਂ ਨੇ'],['ਉਸ ਨੇ','He','','ਉਹ'],['ਉਸ ਨੇ','She','','ਉਹ'],['ਉਨ੍ਹਾਂ ਨੇ','They','','ਉਹ'],['ਅਮਨ ਨੇ','Aman','','ਅਮਨ'],['ਮੇਰੇ ਭਰਾ ਨੇ','My brother','','ਮੇਰਾ ਭਰਾ']];
function genC5t(){const o=pick(PA_OBJ),s=pick(PA_ERGS),P=PA_TPP[o[3]],vf=P[GI[o[2]]],third=/ਨੇ$/.test(s[0]),right=`${s[0]} ${o[0]} ${vf}`;
  const w=[`${s[3]} ${o[0]} ${vf}`,...shuf(P.filter(x=>x!==vf)).slice(0,2).map(x=>`${s[0]} ${o[0]} ${x}`)];
  return {q:`${SAY}<b>${s[1]} ${o[1]}.</b>${s[2]}`,c:right,w,steps:[third?`Past with an object: he, she, they and names take ${pa('ਨੇ')}.`:`${pa(s[0])} never takes ${pa('ਨੇ')}.`,`The verb agrees with the <b>object</b>: ${pa(o[0])} is ${GLONG[o[2]]}, so ${pa(vf)}.`,`${pa(right)}.`]}}
// past without an object: [m, f, m pl, f pl]
const PA_INTR=[[['ਆਇਆ','ਆਈ','ਆਏ','ਆਈਆਂ'],'came',['ਘਰ','home']],[['ਗਿਆ','ਗਈ','ਗਏ','ਗਈਆਂ'],'went',['ਬਾਜ਼ਾਰ','to the market']],[['ਬੈਠਾ','ਬੈਠੀ','ਬੈਠੇ','ਬੈਠੀਆਂ'],'sat',['ਬਾਹਰ','outside']],[['ਉੱਠਿਆ','ਉੱਠੀ','ਉੱਠੇ','ਉੱਠੀਆਂ'],'got up',['ਛੇਤੀ','early']],[['ਸੁੱਤਾ','ਸੁੱਤੀ','ਸੁੱਤੇ','ਸੁੱਤੀਆਂ'],'slept',['ਦੇਰ ਨਾਲ','late']],[['ਹੱਸਿਆ','ਹੱਸੀ','ਹੱਸੇ','ਹੱਸੀਆਂ'],'laughed',['ਬਹੁਤ','a lot']]];
const PA_ISUB=[['ਮੈਂ','I','m',' (said by a man)'],['ਮੈਂ','I','f',' (said by a woman)'],['ਤੂੰ','You','m',' (to a boy)'],['ਤੂੰ','You','f',' (to a girl)'],['ਉਹ','He','m',''],['ਉਹ','She','f',''],['ਅਸੀਂ','We','mp',' (men, or a mixed group)'],['ਅਸੀਂ','We','fp',' (a group of women)'],['ਤੁਸੀਂ','You','mp',' (to your grandfather)'],['ਉਹ','They','mp',' (men, or a mixed group)'],['ਕੁੜੀਆਂ','The girls','fp',''],['ਅਮਨ','Aman','m',' (a man)']];
function genC5i(){const v=pick(PA_INTR),s=pick(PA_ISUB),a=Math.random()<.6?v[2]:null,vf=v[0][GI[s[2]]];
  const right=`${s[0]} ${a?a[0]+' ':''}${vf}`,w=v[0].filter(x=>x!==vf).map(x=>`${s[0]} ${a?a[0]+' ':''}${x}`);
  return {q:`${SAY}<b>${s[1]} ${v[1]}${a?' '+a[1]:''}.</b>${s[3]}`,c:right,w,steps:[`No object, so the verb agrees with the subject: ${GLONG[s[2]]}${s[0]==='ਤੁਸੀਂ'?' (respect)':''} → ${pa(vf)}.`,`${pa(right)}.`]}}
function genC6(){const v=pick(PA_V),p=pickPr(),f=paF(p),r=paFut(v,p.k,f),right=`${p.pa} ${v.o} ${r}`;
  const w=[...PA_PR.map(x=>paFut(v,x.k,f)),paFut(v,p.k,!f),paPres(v,p.k,f)].filter(x=>x!==r).map(x=>`${p.pa} ${v.o} ${x}`);
  return {q:`${SAY}<b>${enFut(v,p,f)}</b>${enCue(p,f)}`,c:right,w,steps:[`${pa(p.pa)}${p.k==='3p'?' (they)':''}: ${pa(paFut(v,p.k,false))}${f?`; for ${paPl(p.k)?'women':'a woman'}, ${pa(r)}`:''}.`,`${pa(right)}.`]}}

// ---------- letter questions ----------
const big=(s,e=1.8)=>pa(`<span style="font-size:${e}em">${s}</span>`);
const paWordRomQ=(w,pool)=>{const r=paRom(w);return paQ(`How do you say ${pa(w)}?`,r,[...paMut(w).map(paRom),...shuf(pool).slice(0,3).map(paRom)].filter(x=>x!==r),[`${pa(w)} = ${rm(r)}. ${say(w)}`])};
const lettersKP=(n,t,ls,pool,cover=2)=>({...ckp(n,t,ls,(l,k)=>lgLetterItem(l,k,pool),cover),mix:cover===1});
function paMatraItem(m,n,set){const c=pick(CONS),s=c[0]+m[0],oth=set.filter(x=>x!==m);
  return n%2===0?paQ(`What sound is ${big(s,1.6)}?`,paRom1(s),oth.map(x=>paRom1(c[0]+x[0])),[`${pa(c[0])} + ${pa(m[0])} = ${rm(paRom1(s))}.`])
   :paQ(`Which one says ${rm(paRom1(s))}?`,s,oth.map(x=>c[0]+x[0]),[`${rm(paRom1(s))} = ${pa(c[0])} + ${pa(m[0])} = ${pa(s)}.`])}
const matraKP=(n,t,ms,set,cover=2)=>ckp(n,t,ms,(m,k)=>paMatraItem(m,k,set),cover);
function paReadItem(w,n,pool){if(n%2===0)return paWordRomQ(w,pool);const r=paRom(w);
  return paQ(`Which spelling says ${rm(r)}?`,w,[...paMut(w),...shuf(pool)].filter(x=>x!==w&&paRom(x)!==r),[`${rm(r)} = ${pa(w)}.`])}
const readKP=(n,t,ws,pool,cover=1)=>ckp(n,t,ws,(w,k)=>paReadItem(w,k,pool),cover);
// words that can share a meaning: never offered as wrong answers for each other (ਅੱਛਾ is also used for "good")
const PA_CLOSE=[['ਅੱਛਾ','ਚੰਗਾ']],paClose=(a,b)=>PA_CLOSE.some(c=>c.includes(a)&&c.includes(b));
const paMean=v=>v[1]+(v[2]?` (${v[2]})`:'');
function paVocabItem(v,n,pool){const o=pool.filter(x=>x[0]!==v[0]&&!lgSame1(x[1],v[1])&&!paClose(x[0],v[0])),ex=[`${pa(v[0])} (${rm(paRom(v[0]))}) = ${paMean(v)}. ${say(v[0])}`];
  if(n%2===0)return paQ(`What does ${pa(v[0])} mean?`,v[1],shuf(o).slice(0,8).map(x=>x[1]),ex);
  if(Math.random()<.4)return paQ(sayQ(v[0],'What does it mean?'),v[1],shuf(o).slice(0,8).map(x=>x[1]),ex);
  return paQ(`Which word means <b>${lgAsk(v[1],v[0])}</b>?`,v[0],shuf(o).slice(0,8).map(x=>x[0]),ex)}
// more: {notes:[[word,html]]} a line shown only in the half that has the word; {names:[…]} titles of the halves
const vocabKP=(n,t,vs,pool,more={})=>({...ckp(n,t,vs,(v,k)=>paVocabItem(v,k,pool)),...more});
const vlist=vs=>vs.map(v=>`${pa(v[0])} ${paMean(v)}`).join(' · ');
// wrong options: only nouns whose gender has been taught by this group of six
function paGenItem(x,n){const why=GNAME[x[1]]+(x[3]===GNAME[x[1]]?'':': '+x[3]);if(n%2===0)return mcq(`What gender is ${pa(x[0])} (${x[2]})?`,GNAME[x[1]],[GNAME[x[1]==='m'?'f':'m']],[`${pa(x[0])} is ${why}.`]);
  const o=shuf([...PA_TRAPX.slice(0,(Math.floor(PA_TRAPX.indexOf(x)/6)+1)*6),...PA_REG].filter(y=>y[1]!==x[1]));return paQ(`Which of these nouns is <b>${GNAME[x[1]]}</b>?`,x[0],o.map(y=>y[0]),[`${pa(x[0])} (${x[2]}) is ${why}.`])}
const PA_TRAPX=(()=>{const g=['m','f'].map(x=>PA_TRAP.filter(y=>y[1]===x)),o=[];for(let i=0;o.length<PA_TRAP.length;i++)g.forEach(a=>a[i]&&o.push(a[i]));return o})();
const PA_LOOK=[['ਸ','ਮ'],['ਖ','ਥ'],['ਪ','ਧ'],['ਟ','ਠ'],['ਤ','ਭ'],['ਘ','ਅ'],['ਗ','ਰ'],['ਫ','ਢ'],['ਡ','ੜ'],['ਉ','ਓ']];

// ---------- topics ----------
const T=[
// ===== READING: letters first =====
{id:'pr1',s:'R',n:'R1 Letters: k, g, ch, j',pre:[],enc:{},kp:[
 lettersKP('ka kha ga',`Punjabi is written in <b>Gurmukhi</b>, left to right, with a line along the top. Each letter carries a short <i>a</i>: ${pa('ਕ')} is ${rm('ka')}. When you play a letter you hear its name, which starts with its sound: ${rm('kakkā')}.<br>${pa('ਕ')} ${rm('ka')} has no puff of air, like the k in "skin". ${pa('ਖ')} ${rm('kha')} has one, like the k in "kite". ${pa('ਗ')} ${rm('ga')} is a plain g.`,LS('ਕ ਖ ਗ'),LS('ਕ ਖ ਗ ਚ ਜ')),
 lettersKP('cha chha ja',`${pa('ਚ')} ${rm('cha')} as in "chair", with no puff · ${pa('ਛ')} ${rm('chha')}, with a puff · ${pa('ਜ')} ${rm('ja')} as in "jam".`,LS('ਚ ਛ ਜ'),LS('ਕ ਖ ਗ ਚ ਛ ਜ')),
 lettersKP('All six, mixed',`${pa('ਕ ਖ ਗ ਚ ਛ ਜ')}, shuffled.`,LS('ਕ ਖ ਗ ਚ ਛ ਜ'),LS('ਕ ਖ ਗ ਚ ਛ ਜ'),1)]},
{id:'pr1b',s:'R',n:"R1b Letters: the t's, d's and n's",pre:['pr1'],enc:{pr1:.3},kp:[
 lettersKP('Hard ṭ, ḍ and ṇ',`For the <b>hard</b> ones, curl the tongue back to the roof of the mouth. The romanisation has a dot underneath:<br>${pa('ਟ')} ${rm('ṭa')} · ${pa('ਠ')} ${rm('ṭha')} (with a puff) · ${pa('ਡ')} ${rm('ḍa')} · ${pa('ਣ')} ${rm('ṇa')}.<br>${pa('ਣ')} is everywhere in Punjabi. It never starts a word.`,LS('ਟ ਠ ਡ ਣ'),LS('ਟ ਠ ਡ ਣ')),
 lettersKP('Soft t, d and n',`For the <b>soft</b> ones, the tongue touches the back of the top teeth:<br>${pa('ਤ')} ${rm('ta')} · ${pa('ਥ')} ${rm('tha')} (a puff, not the English "th") · ${pa('ਦ')} ${rm('da')} · ${pa('ਨ')} ${rm('na')}.`,LS('ਤ ਥ ਦ ਨ'),LS('ਤ ਥ ਦ ਨ')),
 lettersKP('Hard or soft? All eight',`Hard ${pa('ਟ ਠ ਡ ਣ')} and soft ${pa('ਤ ਥ ਦ ਨ')}, shuffled.`,LS('ਟ ਠ ਡ ਣ ਤ ਥ ਦ ਨ'),LS('ਟ ਠ ਡ ਣ ਤ ਥ ਦ ਨ'),1)]},
{id:'pr1c',s:'R',n:'R1c Letters: p, b, m, y, r, l, v',pre:['pr1b'],enc:{pr1b:.3},kp:[
 lettersKP('pa pha ba ma',`${pa('ਪ')} ${rm('pa')} as in "spin" · ${pa('ਫ')} ${rm('pha')} (with a puff) · ${pa('ਬ')} ${rm('ba')} · ${pa('ਮ')} ${rm('ma')}.`,LS('ਪ ਫ ਬ ਮ'),LS('ਪ ਫ ਬ ਮ')),
 lettersKP('ya ra la va',`${pa('ਯ')} ${rm('ya')} · ${pa('ਰ')} ${rm('ra')}, a light tapped r · ${pa('ਲ')} ${rm('la')} · ${pa('ਵ')} ${rm('va')}, between v and w.`,LS('ਯ ਰ ਲ ਵ'),LS('ਪ ਫ ਬ ਮ ਯ ਰ ਲ ਵ')),
 lettersKP('All eight, mixed',`${pa('ਪ ਫ ਬ ਮ ਯ ਰ ਲ ਵ')}, shuffled.`,LS('ਪ ਫ ਬ ਮ ਯ ਰ ਲ ਵ'),LS('ਪ ਫ ਬ ਮ ਯ ਰ ਲ ਵ'),1)]},
{id:'pr1d',s:'R',n:'R1d Letters: s, h and the flap ṛ',pre:['pr1c'],enc:{pr1c:.3},kp:[
 lettersKP('sa ha ṛa',`${pa('ਸ')} ${rm('sa')} · ${pa('ਹ')} ${rm('ha')} · ${pa('ੜ')} ${rm('ṛa')}: curl the tongue back and flick it forward, as in ${pa('ਕੁੜੀ')} ${rm('kuṛī')}, girl.<br>${pa('ਸ')} is open at the top; ${pa('ਮ')} is closed.`,LS('ਸ ਹ ੜ'),LS('ਸ ਮ ਹ ਰ ੜ ਡ'))]},
{id:'pr1e',s:'R',n:'R1e Vowel letters',pre:['pr1'],enc:{pr1:.2},kp:[
 lettersKP('a, i and u: short and long',`A vowel at the start of a word sits on one of three carriers.<br>${pa('ਅ')} ${rm('a')} (cup) · ${pa('ਆ')} ${rm('ā')} (father)<br>${pa('ਇ')} ${rm('i')} (sit) · ${pa('ਈ')} ${rm('ī')} (see)<br>${pa('ਉ')} ${rm('u')} (put) · ${pa('ਊ')} ${rm('ū')} (food)`,LS('ਅ ਆ ਇ ਈ ਉ ਊ'),LS('ਅ ਆ ਇ ਈ ਉ ਊ')),
 lettersKP('e, ai, o and au',`${pa('ਏ')} ${rm('e')} (café) · ${pa('ਐ')} ${rm('ai')} (bad) · ${pa('ਓ')} ${rm('o')} (go) · ${pa('ਔ')} ${rm('au')} (saw).<br>${pa('ਓ')} is the ${pa('ਉ')} carrier with its top left open.`,LS('ਏ ਐ ਓ ਔ'),LS('ਅ ਆ ਇ ਈ ਉ ਊ ਏ ਐ ਓ ਔ')),
 lettersKP('All ten, mixed',`All ten vowel letters, shuffled.`,L_VOW,L_VOW,1)]},
{id:'pr1g',s:'R',n:'R1f The five tone letters',pre:['pr1d'],enc:{pr1d:.3,pr1b:.2},chk:'A Punjabi speaker hears ਘਰ, not ਕਰ, when you say it.',kp:[
 lettersKP('Low tone',`Punjabi has <b>tones</b>: the pitch of your voice is part of the word. Five letters mark it. At the start of a word they sound like ones you know, but the voice drops <b>low</b>, then climbs. The romanisation shows this as ${rm('à')}:<br>${pa('ਘ')} ${rm('kà')} · ${pa('ਝ')} ${rm('chà')} · ${pa('ਢ')} ${rm('ṭà')} · ${pa('ਧ')} ${rm('tà')} · ${pa('ਭ')} ${rm('pà')}.<br>So ${pa('ਕਰ')} ${rm('kar')} is "do", and ${pa('ਘਰ')} ${rm('kàr')} is "house".`,L_TON,[...L_TON,...LS('ਕ ਚ ਟ ਤ ਪ')]),
 ckp('Which letter?',`The same sound, with and without the low tone: ${pa('ਕ ਘ')} · ${pa('ਚ ਝ')} · ${pa('ਟ ਢ')} · ${pa('ਤ ਧ')} · ${pa('ਪ ਭ')}.`,[['ਕ','ਘ'],['ਚ','ਝ'],['ਟ','ਢ'],['ਤ','ਧ'],['ਪ','ਭ']],(p,k)=>{const l=LS(p[1-k%2])[0],o=LS(p[k%2])[0],x=shuf(L_ALL.filter(y=>y!==l&&y!==o&&/^(kh|ch|ṭ|t|p|g|j|d|b)/.test(y[1]))).slice(0,2);return mcq(`Which letter says ${rm(l[1])}${/\u0300/.test(l[1].normalize('NFD'))?', with a low tone':', with a level voice'}?`,l[0],[o[0],...x.map(y=>y[0])],[`${pa(l[0])} = ${rm(l[1])}. ${pa(o[0])} = ${rm(o[1])}.`],{it:l[0]})})]},
{id:'pr1f',s:'R',n:'R1g Look-alikes',pre:['pr1g','pr1e'],enc:{pr1g:.3,pr1e:.4,pr1d:.4,pr1c:.3,pr1b:.3,pr1:.3},chk:'You say the sound of every letter in a shuffled grid in under 2 minutes.',kp:[
 ckp('Look-alikes',`These differ by one small stroke:<br>${PA_LOOK.map(p=>pa(p.join(' / '))).join(' · ')}`,PA_LOOK,(p,k)=>{const l=LS(p[k%2])[0],o=LS(p[1-k%2])[0];return mcq(`What sound is ${big(l[0])}?`,l[1],[o[1],...lgNear(l,L_ALL.filter(x=>!L_NUK.includes(x))).map(x=>x[1]).filter(x=>x!==o[1])].slice(0,3),[`${pa(l[0])} = ${lSay(l)}. Its look-alike ${pa(o[0])} is ${rm(o[1])}.`],{it:l[0]})}),
 {n:'The whole set',t:`Every letter so far, both ways.`,g:()=>lgLetterQ(pick(L_ALL.filter(l=>!L_NUK.includes(l))),Math.random()<.5,L_ALL.filter(l=>!L_NUK.includes(l)))}]},
{id:'pr2',s:'R',n:'R2 Vowel signs',pre:['pr1f'],enc:{pr1f:.6,pr1e:.3},chk:'You read 20 consonant + vowel-sign syllables aloud without hesitating.',kp:[
 matraKP('ā, i and ī',`After a consonant, a vowel becomes a <b>sign</b>:<br>${pa('ਕਾ')} ${rm('kā')} · ${pa('ਕਿ')} ${rm('ki')} · ${pa('ਕੀ')} ${rm('kī')}.<br>The short-i sign ${pa('ਿ')} is written <b>before</b> the letter but said after it.`,[['ਾ'],['ਿ'],['ੀ']],[['ਾ'],['ਿ'],['ੀ'],['']]),
 matraKP('u and ū',`Below the letter: one stroke for ${pa('ਕੁ')} ${rm('ku')}, two for ${pa('ਕੂ')} ${rm('kū')}.`,[['ੁ'],['ੂ']],[['ਾ'],['ਿ'],['ੀ'],['ੁ'],['ੂ']]),
 matraKP('e, ai, o and au',`Above the letter: ${pa('ਕੇ')} ${rm('ke')} (one stroke) · ${pa('ਕੈ')} ${rm('kai')} (two) · ${pa('ਕੋ')} ${rm('ko')} · ${pa('ਕੌ')} ${rm('kau')}.`,[['ੇ'],['ੈ'],['ੋ'],['ੌ']],MATRA.slice(0,9)),
 matraKP('All nine signs, mixed',`All nine signs, on different letters.`,MATRA.slice(0,9),MATRA.slice(0,9),1)]},
{id:'pr2b',s:'R',n:'R2b Nasal signs: tippi and bindi',pre:['pr2'],enc:{pr2:.5},kp:[
 readKP('Tippi',`${pa('ੰ')} is the <b>tippi</b>. It goes with no vowel sign, ${pa('ਿ')}, ${pa('ੁ')} and ${pa('ੂ')}. Before a consonant it is an n or m, or ng (${rm('ṅ')}) before ${pa('ਕ ਖ ਗ ਘ')}:<br>${pa('ਪੰਜ')} ${rm('panj')}, five · ${pa('ਪਿੰਡ')} ${rm('piṇḍ')}, village · ${pa('ਅੰਬ')} ${rm('amb')}, mango · ${pa('ਰੰਗ')} ${rm('raṅg')}, colour.<br>Before ${pa('ਮ')} or ${pa('ਨ')} it doubles the letter: ${pa('ਕੰਮ')} ${rm('kamm')}, work.`,PA_TIPPI,PA_TIPPI),
 readKP('Bindi',`${pa('ਂ')} is the <b>bindi</b>. It goes with the other vowel signs and with most vowel letters. At the end of a word the vowel goes through the nose:<br>${pa('ਮਾਂ')} ${rm('mā̃')}, mother · ${pa('ਮੈਂ')} ${rm('maĩ')}, I · ${pa('ਤੁਸੀਂ')} ${rm('tusī̃')}, you.`,PA_BINDI,PA_BINDI),
 ckp('Which mark?',`Tippi ${pa('ੰ')} with no sign, ${pa('ਿ ੁ ੂ')}. Bindi ${pa('ਂ')} with ${pa('ਾ ੀ ੇ ੈ ੋ ੌ')}.`,[['ਮੂੰਹ','ਮੂਂਹ','mouth'],['ਮਾਂ','ਮਾੰ','mother'],['ਪਿੰਡ','ਪਿਂਡ','village'],['ਗਾਂ','ਗਾੰ','cow'],['ਮੁੰਡਾ','ਮੁਂਡਾ','boy'],['ਨਹੀਂ','ਨਹੀੰ','no'],['ਰੰਗ','ਰਂਗ','colour'],['ਤੋਂ','ਤੋੰ','from']],x=>{const t=/ੰ/.test(x[0]);return mcq(`Which spelling is right for "${x[2]}"?`,x[0],[x[1]],[`${pa(x[0])}: ${t?'tippi':'bindi'}.`])},1)]},
{id:'pr2c',s:'R',n:'R2c Addak: the double letter',pre:['pr2'],enc:{pr2:.5},kp:[
 readKP('Addak',`${pa('ੱ')} is the <b>addak</b>. It doubles the letter <b>after</b> it: hold that letter a moment longer.<br>${pa('ਬੱਚਾ')} ${rm('bacchā')}, child · ${pa('ਅੱਜ')} ${rm('ajj')}, today · ${pa('ਸੱਤ')} ${rm('satt')}, seven.`,PA_ADD,PA_ADD),
 ckp('Single or double?',`The addak changes the word: ${pa('ਪਤਾ')} ${rm('patā')} is "known", ${pa('ਪੱਤਾ')} ${rm('pattā')} is "leaf".`,PA_ADDP,(p,k)=>{const a=k%2===0,w=a?p[2]:p[0];return Math.random()<.5?mcq(sayQ(w,'Which word did you hear?'),w,[a?p[0]:p[2]],[`${pa(w)} ${rm(paRom(w))}: ${a?p[3]:p[1]}. ${pa(a?p[0]:p[2])} is ${a?p[1]:p[3]}.`]):paQ(`Which spelling says ${rm(paRom(w))}?`,w,[a?p[0]:p[2],...paMut(w).filter(x=>paRom(x)!==paRom(w)).slice(0,2)],[`${rm(paRom(w))} = ${pa(w)}.`])})]},
{id:'pr2e',s:'R',n:'R2d Letters with a dot',pre:['pr2'],enc:{pr2:.3},kp:[
 lettersKP('Six dotted letters',`A dot underneath makes a new sound:<br>${pa('ਸ਼')} ${rm('sha')} · ${pa('ਜ਼')} ${rm('za')} · ${pa('ਫ਼')} ${rm('fa')} · ${pa('ਖ਼')} ${rm('ḵha')} · ${pa('ਗ਼')} ${rm('ġa')} · ${pa('ਲ਼')} ${rm('ḷa')}.<br>People often leave the dot out. Many say ${pa('ਖ਼')} and ${pa('ਗ਼')} like ${pa('ਖ')} and ${pa('ਗ')}.`,L_NUK,[...L_NUK,...LS('ਸ ਜ ਫ ਖ ਗ ਲ')]),
 readKP('Words with a dot',`${pa('ਸ਼ਾਮ')} evening · ${pa('ਬਾਜ਼ਾਰ')} market · ${pa('ਫ਼ੋਨ')} phone.`,PA_NUKW,PA_NUKW)]},
{id:'pr2d',s:'R',n:'R2e Letters at the foot',pre:['pr2b','pr2c'],enc:{pr2:.4},kp:[
 ckp('Small ਰ and small ਵ',`Three letters can shrink and sit under another. A small ${pa('ਰ')} follows it with no vowel between: ${pa('ਪ੍ਰ')} ${rm('pr')}. A small ${pa('ਵ')} is rarer: ${pa('ਸ੍ਵ')} ${rm('sv')}.`,PA_FT,(c,n)=>{const o=PA_FT.filter(x=>x!==c);return n%2===0?paQ(`What sound is ${big(c[0],1.6)}?`,c[1],o.map(x=>x[1]),[`${pa(c[0])} = ${rm(c[1])}.`]):paQ(`Which one says ${rm(c[1])}?`,c[0],o.map(x=>x[0]),[`${rm(c[1])} = ${pa(c[0])}.`])},1),
 readKP('Small ਹ, and words',`A small ${pa('ਹ')} isn't said. It marks a tone:<br>${pa('ਪੜ੍ਹ')} ${rm('páṛ')}, read · ${pa('ਕੱਲ੍ਹ')} ${rm('káll')}, yesterday or tomorrow.<br>${rm('á')} is a <b>high</b> tone: the voice jumps up, then falls.<br>Before a long vowel, it gives that vowel a <b>low</b> tone instead: ${pa('ਉਨ੍ਹਾਂ')} ${rm(paRom('ਉਨ੍ਹਾਂ'))}, them · ${pa('ਤਰ੍ਹਾਂ')} ${rm(paRom('ਤਰ੍ਹਾਂ'))}, way.`,PA_FOOT,[...PA_FOOT,...PA_ADD])]},
{id:'pr2g',s:'R',n:'R2f Tone inside a word',pre:['pr2d','pr2e'],enc:{pr2d:.4,pr1g:.5},chk:'A Punjabi speaker says your ਚਾਹ and ਦੁੱਧ sound right.',kp:[
 readKP('Tone letters at the start',`At the start, a tone letter gives a <b>low</b> tone:<br>${pa('ਘਰ')} ${rm('kàr')}, house · ${pa('ਧੀ')} ${rm('tī̀')}, daughter · ${pa('ਭਰਾ')} ${rm('pàrā')}, brother.`,PA_START,PA_START),
 readKP('Later in the word',`Later in a word, the same letters are plain ${rm('g j ḍ d b')}, and the vowel <b>before</b> them goes <b>high</b>: ${pa('ਦੁੱਧ')} ${rm('dúdd')}, milk.<br>${pa('ਹ')} works the same way. It isn't said, but it lifts the vowel: ${pa('ਚਾਹ')} ${rm('chā́')}, tea · ${pa('ਬਾਹਰ')} ${rm('bā́r')}, outside · ${pa('ਸ਼ਹਿਰ')} ${rm('sháir')}, city.<br>Before ${pa('ਹ')}, short i sounds like e and short u like o: ${pa('ਇਹ')} ${rm('é')}, this · ${pa('ਉਹ')} ${rm('ó')}, that.`,PA_LATE,PA_LATE)]},
{id:'pr2f',s:'R',n:'R2g Whole words and the silent a',pre:['pr2d','pr2e'],enc:{pr2b:.4,pr2c:.4,pr2:.3},chk:'You read 30 common words aloud in under 2 minutes.',kp:[
 readKP('The silent a',`The short ${rm('a')} at the end of a word is silent: ${pa('ਦਿਨ')} is ${rm('din')}. One between two spoken syllables often drops too: ${pa('ਕਮਰਾ')} is ${rm('kamrā')}, ${pa('ਕਰਦਾ')} is ${rm('kardā')}.`,PA_SILENT,PA_SILENT)]},
// ----- R3: vocabulary in small themed lessons -----
{id:'pr3a',s:'R',n:'R3a Question words and time',pre:['pr2f','pr2g'],enc:{pr2f:.3},kp:[
 vocabKP('Who, what, where…',`${vlist(VW('ਕੀ|ਕਿਉਂ|ਕਿੱਥੇ|ਕਦੋਂ|ਕੌਣ|ਕਿੰਨਾ|ਕਿਵੇਂ|ਕਿਹੜਾ'))}`,VW('ਕੀ|ਕਿਉਂ|ਕਿੱਥੇ|ਕਦੋਂ|ਕੌਣ|ਕਿੰਨਾ|ਕਿਵੇਂ|ਕਿਹੜਾ'),PV),
 vocabKP('When and where',`${vlist(VW('ਹੁਣ|ਬਾਅਦ ਵਿੱਚ|ਕੱਲ੍ਹ|ਅੱਜ|ਹਮੇਸ਼ਾ|ਕਦੇ-ਕਦੇ|ਇੱਥੇ|ਉੱਥੇ'))}`,VW('ਹੁਣ|ਬਾਅਦ ਵਿੱਚ|ਕੱਲ੍ਹ|ਅੱਜ|ਹਮੇਸ਼ਾ|ਕਦੇ-ਕਦੇ|ਇੱਥੇ|ਉੱਥੇ'),PV,{notes:[['ਕੱਲ੍ਹ',`The verb tells you which day ${pa('ਕੱਲ੍ਹ')} is.`]]})]},
{id:'pr3b',s:'R',n:'R3b Amounts, replies and joining words',pre:['pr3a'],enc:{pr3a:.2},kp:[
 vocabKP('How much, and replies',`${vlist(VW('ਬਹੁਤ|ਥੋੜ੍ਹਾ|ਸਾਰੇ|ਕੁਝ|ਹਾਂ ਜੀ|ਨਹੀਂ|ਠੀਕ ਹੈ|ਸ਼ੁਕਰੀਆ'))}`,VW('ਬਹੁਤ|ਥੋੜ੍ਹਾ|ਸਾਰੇ|ਕੁਝ|ਹਾਂ ਜੀ|ਨਹੀਂ|ਠੀਕ ਹੈ|ਸ਼ੁਕਰੀਆ'),PV),
 vocabKP('Joining words',`${vlist(VW('ਅਤੇ|ਪਰ|ਵੀ|ਇਸ ਲਈ|ਕਿਉਂਕਿ|ਜੇ'))}`,VW('ਅਤੇ|ਪਰ|ਵੀ|ਇਸ ਲਈ|ਕਿਉਂਕਿ|ਜੇ'),PV,{notes:[['ਅਤੇ',`In speech ${pa('ਅਤੇ')} is usually ${pa('ਤੇ')}.`]]})]},
{id:'pr3c',s:'R',n:'R3c People',pre:['pr3b'],enc:{pr3b:.2},kp:[
 vocabKP('Close family',`${vlist(VW('ਮਾਂ|ਪਿਤਾ|ਭਰਾ|ਭੈਣ|ਪੁੱਤਰ|ਧੀ'))}`,VW('ਮਾਂ|ਪਿਤਾ|ਭਰਾ|ਭੈਣ|ਪੁੱਤਰ|ਧੀ'),PV),
 vocabKP('More people',`${vlist(VW('ਦੋਸਤ|ਬੱਚਾ|ਮੁੰਡਾ|ਕੁੜੀ|ਘਰਵਾਲਾ|ਘਰਵਾਲੀ'))}`,VW('ਦੋਸਤ|ਬੱਚਾ|ਮੁੰਡਾ|ਕੁੜੀ|ਘਰਵਾਲਾ|ਘਰਵਾਲੀ'),PV)]},
{id:'pr3k',s:'R',n:'R3d Relatives',pre:['pr3c'],enc:{pr3c:.3},kp:[
 vocabKP("Father's side",`${vlist(VW('ਦਾਦਾ|ਦਾਦੀ|ਤਾਇਆ|ਚਾਚਾ|ਭੂਆ'))}`,VW('ਦਾਦਾ|ਦਾਦੀ|ਤਾਇਆ|ਚਾਚਾ|ਭੂਆ'),PV),
 vocabKP("Mother's side, and a sister-in-law",`${vlist(VW('ਨਾਨਾ|ਨਾਨੀ|ਮਾਮਾ|ਮਾਸੀ|ਭਾਬੀ'))}`,VW('ਨਾਨਾ|ਨਾਨੀ|ਮਾਮਾ|ਮਾਸੀ|ਭਾਬੀ'),PV)]},
{id:'pr3d',s:'R',n:'R3e Home and food',pre:['pr3c'],enc:{pr3c:.2},kp:[
 vocabKP('Around the house',`${vlist(VW('ਘਰ|ਕਮਰਾ|ਰਸੋਈ|ਬਾਰੀ|ਪਾਣੀ|ਦੁੱਧ|ਚਾਹ'))}`,VW('ਘਰ|ਕਮਰਾ|ਰਸੋਈ|ਬਾਰੀ|ਪਾਣੀ|ਦੁੱਧ|ਚਾਹ'),PV,{names:['Around the house','Drinks']}),
 vocabKP('Food',`${vlist(VW('ਖਾਣਾ|ਰੋਟੀ|ਚੌਲ|ਸਬਜ਼ੀ|ਦਾਲ|ਖੰਡ|ਲੂਣ|ਮਿਠਾਈ'))}`,VW('ਖਾਣਾ|ਰੋਟੀ|ਚੌਲ|ਸਬਜ਼ੀ|ਦਾਲ|ਖੰਡ|ਲੂਣ|ਮਿਠਾਈ'),PV)]},
{id:'pr3e',s:'R',n:'R3f First verbs',pre:['pr3d'],enc:{pr3d:.2},kp:[
 vocabKP('Doing words (1)',`Verbs are listed ending in ${pa('-ਣਾ')}: ${vlist(VW('ਪੀਣਾ|ਜਾਣਾ|ਆਉਣਾ|ਸੌਣਾ|ਬੈਠਣਾ'))}`,VW('ਪੀਣਾ|ਜਾਣਾ|ਆਉਣਾ|ਸੌਣਾ|ਬੈਠਣਾ'),PV),
 vocabKP('Doing words (2)',`${vlist(VW('ਕਰਨਾ|ਦੇਣਾ|ਲੈਣਾ|ਬੋਲਣਾ|ਸਮਝਣਾ|ਦੱਸਣਾ'))}`,VW('ਕਰਨਾ|ਦੇਣਾ|ਲੈਣਾ|ਬੋਲਣਾ|ਸਮਝਣਾ|ਦੱਸਣਾ'),PV,{notes:[['ਕਰਨਾ',`After ${pa('ਰ')}, ${pa('ੜ')} or ${pa('ਣ')} the ending is ${pa('-ਨਾ')}: ${pa('ਕਰਨਾ')}.`]]}),
 vocabKP('Liking, needing, knowing',`These go with ${pa('ਮੈਨੂੰ')}, "to me": ${vlist(VW('ਪਸੰਦ|ਚਾਹੀਦਾ|ਪਤਾ|ਯਾਦ'))}`,VW('ਪਸੰਦ|ਚਾਹੀਦਾ|ਪਤਾ|ਯਾਦ'),PV)]},
{id:'pr3f',s:'R',n:'R3g Describing words',pre:['pr3e'],enc:{pr3e:.2},kp:[
 vocabKP('Good, big, hot…',`${vlist(VW('ਚੰਗਾ|ਮਾੜਾ|ਵੱਡਾ|ਛੋਟਾ|ਗਰਮ|ਠੰਢਾ|ਮਿੱਠਾ'))}`,VW('ਚੰਗਾ|ਮਾੜਾ|ਵੱਡਾ|ਛੋਟਾ|ਗਰਮ|ਠੰਢਾ|ਮਿੱਠਾ'),PV),
 vocabKP('Easy, expensive, early…',`${vlist(VW('ਔਖਾ|ਸੌਖਾ|ਮਹਿੰਗਾ|ਸਸਤਾ|ਛੇਤੀ|ਦੇਰ|ਨਵਾਂ'))}`,VW('ਔਖਾ|ਸੌਖਾ|ਮਹਿੰਗਾ|ਸਸਤਾ|ਛੇਤੀ|ਦੇਰ|ਨਵਾਂ'),PV)]},
{id:'pr3g',s:'R',n:'R3h Everyday nouns',pre:['pr3b'],enc:{pr3b:.1},kp:[
 vocabKP('Body and health',`${vlist(VW('ਹੱਥ|ਅੱਖ|ਸਿਰ|ਢਿੱਡ|ਦਰਦ|ਬੁਖ਼ਾਰ|ਦਵਾਈ'))}`,VW('ਹੱਥ|ਅੱਖ|ਸਿਰ|ਢਿੱਡ|ਦਰਦ|ਬੁਖ਼ਾਰ|ਦਵਾਈ'),PV),
 vocabKP('Time, weather and more',`${vlist(VW('ਨਾਂ|ਕੰਮ|ਦਿਨ|ਰਾਤ|ਸਮਾਂ|ਮੀਂਹ|ਧੁੱਪ|ਰੁੱਖ'))}`,VW('ਨਾਂ|ਕੰਮ|ਦਿਨ|ਰਾਤ|ਸਮਾਂ|ਮੀਂਹ|ਧੁੱਪ|ਰੁੱਖ'),PV),
 vocabKP('Out and about, and more',`${vlist(VW('ਦੁਕਾਨ|ਸ਼ਹਿਰ|ਪਿੰਡ|ਸੜਕ|ਪੈਸੇ|ਗੱਲ|ਭੁੱਖ|ਗੱਡੀ'))}`,VW('ਦੁਕਾਨ|ਸ਼ਹਿਰ|ਪਿੰਡ|ਸੜਕ|ਪੈਸੇ|ਗੱਲ|ਭੁੱਖ|ਗੱਡੀ'),PV)]},
{id:'pr3h',s:'R',n:'R3i Talk words and the calendar',pre:['pr3g'],enc:{pr3g:.2},kp:[
 vocabKP('Little words in every conversation',`${vlist(VW('ਅੱਛਾ|ਵਾਹ|ਓਹੋ|ਸ਼ਾਬਾਸ਼|ਪੁੱਤ|ਫਿਰ|ਹੋਰ|ਕੋਈ'))}`,VW('ਅੱਛਾ|ਵਾਹ|ਓਹੋ|ਸ਼ਾਬਾਸ਼|ਪੁੱਤ|ਫਿਰ|ਹੋਰ|ਕੋਈ'),PV),
 vocabKP('Daily life and the calendar',`${vlist(VW('ਰੋਜ਼|ਸਵੇਰੇ|ਸਕੂਲ|ਬੱਸ|ਸਾਲ|ਮਹੀਨਾ|ਹਫ਼ਤਾ|ਘੰਟਾ'))}`,VW('ਰੋਜ਼|ਸਵੇਰੇ|ਸਕੂਲ|ਬੱਸ|ਸਾਲ|ਮਹੀਨਾ|ਹਫ਼ਤਾ|ਘੰਟਾ'),PV)]},
// ===== CORE =====
{id:'pc1a',s:'C',n:'C1a Pronouns, and the two "you"s',pre:['pr2b'],enc:{},kp:[
 {n:'Pronouns',t:`${pa('ਮੈਂ')} I · ${pa('ਅਸੀਂ')} we · ${pa('ਉਹ')} he, she, they, that (said ${rm('ó')}) · ${pa('ਇਹ')} the same, for someone or something close by (said ${rm('é')}).<br>"You" splits in two:<br><b>${pa('ਤੁਸੀਂ')}</b>: elders, strangers, and more than one person.<br><b>${pa('ਤੂੰ')}</b>: friends, brothers and sisters, children.`,
  items:PA_PRQ,cover:2,gi:(p,k)=>k%2===0?paQ(`Which pronoun means <b>${p.en}</b>?`,p.pa,PA_PRQ.map(x=>x.pa),[`${p.en} = ${pa(p.pa)} (${rm(paRom(p.pa))}).`]):paQ(`What does ${pa(p.pa)} mean?`,p.en,PA_PRQ.map(x=>x.en),[`${pa(p.pa)} (${rm(paRom(p.pa))}) = ${p.en}.`])},
 {n:'Which "you"?',t:`Respect or number: ${pa('ਤੁਸੀਂ')}. Close and equal, or younger: ${pa('ਤੂੰ')}. When in doubt, use ${pa('ਤੁਸੀਂ')}.`,
  g:paBank([['Your grandmother','ਤੁਸੀਂ'],['Your younger cousin','ਤੂੰ'],['A shopkeeper','ਤੁਸੀਂ'],['Your best friend','ਤੂੰ'],['Two of your friends together','ਤੁਸੀਂ'],['Your little brother','ਤੂੰ'],["Your friend's mother",'ਤੁਸੀਂ'],['A child in the street','ਤੂੰ']].map(([q,a])=>[`Which "you" for: <b>${q}</b>?`,a,['ਤੁਸੀਂ','ਤੂੰ'].filter(x=>x!==a),q.startsWith('Two')?'More than one person: always ਤੁਸੀਂ.':a==='ਤੁਸੀਂ'?'Older, or someone you don\'t know well: ਤੁਸੀਂ.':'Close, or younger: ਤੂੰ.']))}]},
{id:'pc1',s:'C',n:'C1 To be',pre:['pc1a'],enc:{pc1a:.5},chk:'You say 20 short English sentences in Punjabi aloud with no errors.',kp:[
 byPerson({n:'"To be" for every person',t:`${pa('ਮੈਂ … ਹਾਂ')} I am · ${pa('ਅਸੀਂ … ਹਾਂ')} we are<br>${pa('ਤੂੰ … ਹੈਂ')} · ${pa('ਤੁਸੀਂ … ਹੋ')} you are<br>${pa('ਉਹ … ਹੈ')} he or she is · ${pa('ਉਹ … ਹਨ')} they are<br>The verb goes last: ${pa('ਮੈਂ ਘਰ ਵਿੱਚ ਹਾਂ')}, I am at home. "Not" is ${pa('ਨਹੀਂ')}, just before the verb: ${pa('ਮੈਂ ਘਰ ਵਿੱਚ ਨਹੀਂ ਹਾਂ')}.<br>Someone you respect also takes ${pa('ਹਨ')}: ${pa('ਦਾਦੀ ਜੀ ਘਰ ਵਿੱਚ ਹਨ')}, Grandma is at home.`,g:()=>asQ(genC1())}),
 {n:'"My, your…"',t:`${pa('ਮੇਰਾ')} my · ${pa('ਤੇਰਾ')} your (${pa('ਤੂੰ')}) · ${pa('ਤੁਹਾਡਾ')} your (${pa('ਤੁਸੀਂ')}) · ${pa('ਸਾਡਾ')} our · ${pa('ਉਸ ਦਾ')} his, her · ${pa('ਉਨ੍ਹਾਂ ਦਾ')} their.`,
  g:()=>{const P=[['my','ਮੇਰਾ'],['your (to a friend)','ਤੇਰਾ'],['your (to an elder)','ਤੁਹਾਡਾ'],['his','ਉਸ ਦਾ'],['her','ਉਸ ਦਾ'],['our','ਸਾਡਾ'],['their','ਉਨ੍ਹਾਂ ਦਾ']],N=[['ਨਾਂ','name'],['ਘਰ','house'],['ਭਰਾ','brother'],['ਕਮਰਾ','room'],['ਦੋਸਤ','friend (a man)'],['ਪਿੰਡ','village']],p=pick(P),n=pick(N),right=`${p[1]} ${n[0]}`;
   return paQ(`"${p[0]} ${n[1]}" in Punjabi?`,right,P.filter(x=>x[1]!==p[1]).map(x=>`${x[1]} ${n[0]}`),[`${p[0]} = ${pa(p[1])}: ${pa(right)} (${rm(paRom(right))}).`])}},
 {n:'Whole sentences',t:`${pa('ਕੀ')} means what: ${pa('ਇਹ ਕੀ ਹੈ?')} What is this?<br>At the start it makes a yes/no question: ${pa('ਕੀ ਤੁਸੀਂ ਤਿਆਰ ਹੋ?')} Are you ready?`,
  g:paBank([[SAY+'<b>What is your name?</b> (to an elder)','ਤੁਹਾਡਾ ਨਾਂ ਕੀ ਹੈ?',['ਤੇਰਾ ਨਾਂ ਕੀ ਹੈ?','ਤੁਹਾਡਾ ਨਾਂ ਕਿੱਥੇ ਹੈ?','ਤੁਸੀਂ ਨਾਂ ਕੀ ਹੋ?'],'To an elder, "your" is ਤੁਹਾਡਾ; "what" is ਕੀ.'],
   [SAY+'<b>My name is Aman.</b>','ਮੇਰਾ ਨਾਂ ਅਮਨ ਹੈ।',['ਮੈਂ ਨਾਂ ਅਮਨ ਹੈ।','ਮੇਰਾ ਨਾਂ ਅਮਨ ਹਾਂ।','ਸਾਡਾ ਨਾਂ ਅਮਨ ਹੈ।'],'The name "is": ਹੈ.'],
   [SAY+'<b>This is my house.</b>','ਇਹ ਮੇਰਾ ਘਰ ਹੈ।',['ਉਹ ਤੇਰਾ ਘਰ ਹੈ।','ਇਹ ਮੇਰਾ ਘਰ ਹਾਂ।','ਇਹ ਮੈਂ ਘਰ ਹੈ।'],'ਇਹ = this, close by.'],
   [SAY+'<b>Are you ready?</b> (to an elder)','ਕੀ ਤੁਸੀਂ ਤਿਆਰ ਹੋ?',['ਕੀ ਤੁਸੀਂ ਤਿਆਰ ਹੈਂ?','ਕੀ ਤੂੰ ਤਿਆਰ ਹੋ?','ਕੀ ਤੁਸੀਂ ਤਿਆਰ ਹਨ?'],'ਤੁਸੀਂ takes ਹੋ.'],
   [SAY+"<b>He isn't here.</b>",'ਉਹ ਇੱਥੇ ਨਹੀਂ ਹੈ।',['ਉਹ ਨਹੀਂ ਇੱਥੇ ਹੈ।','ਉਹ ਇੱਥੇ ਹੈ ਨਹੀਂ।','ਉਹ ਇੱਥੇ ਨਹੀਂ ਹੋ।'],'ਨਹੀਂ goes just before ਹੈ.'],
   [SAY+'<b>We are friends.</b>','ਅਸੀਂ ਦੋਸਤ ਹਾਂ।',['ਅਸੀਂ ਦੋਸਤ ਹਨ।','ਅਸੀਂ ਦੋਸਤ ਹੋ।','ਸਾਡਾ ਦੋਸਤ ਹਾਂ।'],'ਅਸੀਂ takes ਹਾਂ, like ਮੈਂ.'],
   [SAY+'<b>Where are you?</b> (to a friend)','ਤੂੰ ਕਿੱਥੇ ਹੈਂ?',['ਤੂੰ ਕਿੱਥੇ ਹੋ?','ਤੂੰ ਕਿੱਥੇ ਹਾਂ?','ਤੁਸੀਂ ਕਿੱਥੇ ਹੈਂ?'],'ਤੂੰ takes ਹੈਂ.'],
   [SAY+'<b>They are at home.</b>','ਉਹ ਘਰ ਵਿੱਚ ਹਨ।',['ਉਹ ਘਰ ਵਿੱਚ ਹੈ।','ਉਹ ਘਰ ਵਿੱਚ ਹੋ।','ਉਹ ਘਰ ਵਿੱਚ ਹਾਂ।'],'ਉਹ is "he", "she" or "they"; ਹਨ makes it "they".']])}]},
{id:'pc2',s:'C',n:'C2 Postpositions',pre:['pc1'],enc:{pc1:.4},chk:'You say where 10 things are in your house, aloud, in Punjabi.',kp:[
 ckp('After the noun',`"In", "from", "to" come <b>after</b> the noun: ${pa('ਘਰ ਵਿੱਚ')}, in the house.<br>${pa('ਵਿੱਚ')} in · ${pa('ਉੱਤੇ')} on · ${pa('ਤੋਂ')} from · ${pa('ਨੂੰ')} to (a person) · ${pa('ਨਾਲ')} with · ${pa('ਲਈ')} for · ${pa('ਤੱਕ')} until · ${pa('ਕੋਲ')} near, beside.`,
  [['in','ਵਿੱਚ'],['on','ਉੱਤੇ'],['from','ਤੋਂ'],['to (a person)','ਨੂੰ'],['with','ਨਾਲ'],['for','ਲਈ'],['until','ਤੱਕ'],['near, beside','ਕੋਲ']],(p,k)=>{const P=[['in','ਵਿੱਚ'],['on','ਉੱਤੇ'],['from','ਤੋਂ'],['to (a person)','ਨੂੰ'],['with','ਨਾਲ'],['for','ਲਈ'],['until','ਤੱਕ'],['near, beside','ਕੋਲ']];
   return k%2===0?paQ(`"${p[0]}" in Punjabi is…`,p[1],P.map(x=>x[1]),[`${p[0]} = ${pa(p[1])}, after the noun.`]):paQ(`What does ${pa(p[1])} mean?`,p[0],P.map(x=>x[0]),[`${pa(p[1])} = ${p[0]}.`])}),
 {n:'-ਾ becomes -ੇ before them',t:`A masculine noun ending in ${pa('-ਾ')} changes to ${pa('-ੇ')} before a postposition: ${pa('ਮੁੰਡਾ')} → ${pa('ਮੁੰਡੇ ਨੂੰ')}, to the boy · ${pa('ਕਮਰਾ')} → ${pa('ਕਮਰੇ ਵਿੱਚ')}, in the room.<br>Other nouns stay: ${pa('ਘਰ ਵਿੱਚ')}, ${pa('ਕੁੜੀ ਨੂੰ')}.`,
  g:()=>{const [N,P]=pick([[[['ਮੁੰਡਾ','the boy'],['ਬੱਚਾ','the child'],['ਕੁੱਤਾ','the dog'],['ਘੋੜਾ','the horse'],['ਕੁੜੀ','the girl']],[['ਨੂੰ','to'],['ਲਈ','for'],['ਨਾਲ','with'],['ਕੋਲ','near']]],
    [[['ਕਮਰਾ','the room'],['ਘਰ','the house'],['ਗੱਡੀ','the car'],['ਸ਼ਹਿਰ','the city'],['ਦੁਕਾਨ','the shop']],[['ਵਿੱਚ','in'],['ਤੋਂ','from'],['ਕੋਲ','near']]]]),n=pick(N),p=pick(P),ch=/ਾ$/.test(n[0]),base=n[0].replace(/ਾ$/,''),right=(ch?base+'ੇ':n[0])+' '+p[0];
   const w=ch?[n[0]+' '+p[0],base+'ੀ '+p[0],p[0]+' '+n[0]]:[p[0]+' '+n[0],n[0].replace(/ੀ$/,'')+'ੇ '+p[0],n[0]+' ਦਾ '+p[0]];
   return paQ(`"${p[1]} ${n[1]}": ${pa(n[0])} + ${pa(p[0])}`,right,w,[ch?`${pa(n[0])} ends in -ਾ, so ${pa(base+'ੇ')} before ${pa(p[0])}.`:`${pa(n[0])} doesn't change.`,`${pa(right)}.`])}},
 {n:"'s: ਦਾ, ਦੀ, ਦੇ, ਦੀਆਂ",t:`"Aman's house" is ${pa('ਅਮਨ ਦਾ ਘਰ')}. ${pa('ਦਾ')} agrees with the <b>thing owned</b>:<br>${pa('ਦਾ')} masculine · ${pa('ਦੀ')} feminine · ${pa('ਦੇ')} masculine plural · ${pa('ਦੀਆਂ')} feminine plural.<br>${pa('ਅਮਨ ਦੀ ਕਿਤਾਬ')} Aman's book · ${pa('ਅਮਨ ਦੇ ਕੱਪੜੇ')} Aman's clothes · ${pa('ਅਮਨ ਦੀਆਂ ਕਿਤਾਬਾਂ')} Aman's books.<br>Nouns in ${pa('-ਾ')} are usually masculine, plural ${pa('-ੇ')}: ${pa('ਕੁੱਤਾ, ਕੁੱਤੇ')}. Nouns in ${pa('-ੀ')} are usually feminine, plural ${pa('-ੀਆਂ')}: ${pa('ਗੱਡੀ, ਗੱਡੀਆਂ')}.<br>${pa('ਘਰ')} is masculine. ${pa('ਭੈਣ')} and ${pa('ਕਿਤਾਬ')} are feminine, plural ${pa('ਭੈਣਾਂ')}, ${pa('ਕਿਤਾਬਾਂ')}.`,
  g:()=>{const O=[['ਅਮਨ','Aman'],['ਸਿਮਰਨ','Simran'],['ਮੇਰੇ ਭਰਾ','my brother'],['ਮੇਰੀ ਭੈਣ','my sister']],N=[['ਘਰ','m','house'],['ਕਿਤਾਬ','f','book'],['ਗੱਡੀ','f','car'],['ਕਮਰਾ','m','room'],['ਕੱਪੜੇ','mp','clothes'],['ਕੁੱਤੇ','mp','dogs'],['ਕਿਤਾਬਾਂ','fp','books'],['ਭੈਣਾਂ','fp','sisters']],D={m:'ਦਾ',f:'ਦੀ',mp:'ਦੇ',fp:'ਦੀਆਂ'},o=pick(O),n=pick(N),right=`${o[0]} ${D[n[1]]} ${n[0]}`;
   return paQ(`"${o[1]}'s ${n[2]}" in Punjabi?`,right,Object.values(D).filter(x=>x!==D[n[1]]).map(x=>`${o[0]} ${x} ${n[0]}`),[`${pa(n[0])} is ${GLONG[n[1]]}, so ${pa(D[n[1]])}.`,`${pa(right)}.`])}},
 {n:'Fill the gap',t:`"With" is ${pa('ਨਾਲ')}, for people and for tools. You also talk ${pa('ਨਾਲ')} someone.`,
  g:paBank([[`${pa('ਮੈਂ ਕਮਰੇ ___ ਹਾਂ।')} (I am in the room)`,'ਵਿੱਚ',['ਉੱਤੇ','ਤੋਂ','ਨੂੰ'],'In = ਵਿੱਚ.'],
   [`${pa('ਕਿਤਾਬ ਮੇਜ਼ ___ ਹੈ।')} (The book is on the table)`,'ਉੱਤੇ',['ਵਿੱਚ','ਨੂੰ','ਤੱਕ'],'On = ਉੱਤੇ.'],
   [`${pa('ਉਹ ਦਿੱਲੀ ___ ਹੈ।')} (She is from Delhi)`,'ਤੋਂ',['ਵਿੱਚ','ਨੂੰ','ਤੱਕ'],'From = ਤੋਂ.'],
   [`${pa('ਇਹ ਚਾਹ ਮਾਂ ___ ਹੈ।')} (This tea is for Mum)`,'ਲਈ',['ਨੂੰ','ਤੋਂ','ਨਾਲ'],'For = ਲਈ.'],
   [`${pa('ਉਹ ਦੋਸਤ ___ ਹੈ।')} (He is with a friend)`,'ਨਾਲ',['ਲਈ','ਵਿੱਚ','ਤੱਕ'],'With = ਨਾਲ.'],
   [`${pa('ਦੁਕਾਨ ਪੰਜ ਵਜੇ ___ ਖੁੱਲ੍ਹੀ ਹੈ।')} (The shop is open until five)`,'ਤੱਕ',['ਤੋਂ','ਨੂੰ','ਵਿੱਚ'],'Until = ਤੱਕ.'],
   [`${pa('ਇਹ ਸਿਮਰਨ ___ ਘਰ ਹੈ।')} (This is Simran's house)`,'ਦਾ',['ਦੀ','ਦੇ','ਨੂੰ'],'ਘਰ is masculine, so ਦਾ.'],
   [`${pa('ਕੁੱਤਾ ਦਰਵਾਜ਼ੇ ___ ਹੈ।')} (The dog is by the door)`,'ਕੋਲ',['ਵਿੱਚ','ਤੱਕ','ਲਈ'],'Beside = ਕੋਲ.']])}]},
{id:'pc3',s:'C',n:'C3 Gender & agreement',pre:['pc2'],enc:{pc2:.4,pc1:.3},chk:'You read 20 noun + adjective pairs aloud with the right endings.',kp:[
 {n:'Gender from the ending',t:`Every noun is <b>masculine or feminine</b>.<br>Ends in ${pa('-ਾ')}: usually masculine (${pa('ਮੁੰਡਾ')}, ${pa('ਕਮਰਾ')}).<br>Ends in ${pa('-ੀ')}: usually feminine (${pa('ਕੁੜੀ')}, ${pa('ਰੋਟੀ')}).`,
  g:()=>{const n=pick(PA_REG),e=pa(n[1]==='m'?'-ਾ':'-ੀ');return Math.random()<.5?mcq(`What gender is ${pa(n[0])} (${n[2]})?`,GNAME[n[1]],[GNAME[n[1]==='m'?'f':'m']],[`${pa(n[0])} ends in ${e}: ${GNAME[n[1]]}.`]):paQ(`Which of these nouns is <b>${GNAME[n[1]]}</b>?`,n[0],PA_REG.filter(x=>x[1]!==n[1]).map(x=>x[0]),[`${pa(n[0])} (${n[2]}) ends in ${e}: ${GNAME[n[1]]}.`])}},
 {n:'Adjectives agree',t:`Adjectives in ${pa('-ਾ')} change with the noun:<br>${pa('ਚੰਗਾ ਮੁੰਡਾ')} · ${pa('ਚੰਗੀ ਕੁੜੀ')} · ${pa('ਚੰਗੇ ਮੁੰਡੇ')} · ${pa('ਚੰਗੀਆਂ ਕੁੜੀਆਂ')}.<br>Others never change: ${pa('ਲਾਲ')} red, ${pa('ਗਰਮ')} hot, ${pa('ਸਾਫ਼')} clean.`,
  g:()=>{if(Math.random()<.15){const a=pick([['ਲਾਲ','red'],['ਸਾਫ਼','clean']]),n=pick([['ਗੱਡੀ','car'],['ਕਮਰਾ','room'],['ਕੁਰਸੀ','chair'],['ਕੱਪੜਾ','cloth']]);return paQ(`"${a[1]} ${n[1]}"`,`${a[0]} ${n[0]}`,['ਾ','ੀ','ੇ'].map(e=>`${a[0]}${e} ${n[0]}`),[`${pa(a[0])} never changes.`])}
   const A=[['ਚੰਗ','good'],['ਵੱਡ','big'],['ਛੋਟ','small'],['ਪੁਰਾਣ','old'],['ਕਾਲ','black']],N=[['ਮੁੰਡਾ','m','boy'],['ਕੁੱਤਾ','m','dog'],['ਕੁੜੀ','f','girl'],['ਬਿੱਲੀ','f','cat'],['ਕੁੱਤੇ','mp','dogs'],['ਕੁੜੀਆਂ','fp','girls'],['ਕਮਰਾ','m','room'],['ਗੱਡੀ','f','car'],['ਕੁਰਸੀ','f','chair'],['ਟੋਪੀ','f','hat'],['ਕਮਰੇ','mp','rooms'],['ਕਿਤਾਬਾਂ','fp','books'],['ਗੱਡੀਆਂ','fp','cars']],a=pick(A),n=pick(a[0]==='ਪੁਰਾਣ'?N.slice(6):N),right=`${agr(a[0],n[1])} ${n[0]}`;
   return paQ(`"${a[1]} ${n[2]}"`,right,['m','f','mp','fp'].filter(x=>x!==n[1]).map(x=>`${agr(a[0],x)} ${n[0]}`),[`${pa(n[0])} is ${GLONG[n[1]]}, so ${pa(agr(a[0],n[1]))}.`])}},
 {n:'"My, your…" agree too',t:`${pa('ਮੇਰਾ')} works like an adjective: ${pa('ਮੇਰਾ ਭਰਾ')} · ${pa('ਮੇਰੀ ਭੈਣ')} · ${pa('ਮੇਰੇ ਦੋਸਤ')} my friends · ${pa('ਮੇਰੀਆਂ ਭੈਣਾਂ')} my sisters.<br>Someone you respect takes ${pa('-ੇ')}: ${pa('ਮੇਰੇ ਪਿਤਾ ਜੀ')}.<br>So does a masculine noun before a postposition: ${pa('ਮੇਰੇ ਘਰ ਵਿੱਚ')}.`,
  g:()=>{const Pz=[['ਮੇਰ','my'],['ਤੇਰ','your (to a friend)'],['ਸਾਡ','our'],['ਤੁਹਾਡ','your (to an elder)']],p=pick(Pz);
   if(Math.random()<.35){const N=[['ਘਰ','m','ਵਿੱਚ','in','house','ਘਰ'],['ਕਮਰਾ','m','ਵਿੱਚ','in','room','ਕਮਰੇ'],['ਭਰਾ','m','ਨਾਲ','with','brother','ਭਰਾ'],['ਭੈਣ','f','ਨਾਲ','with','sister','ਭੈਣ'],['ਗੱਡੀ','f','ਵਿੱਚ','in','car','ਗੱਡੀ']],n=pick(p[0]==='ਤੁਹਾਡ'?N.filter(x=>x[0]!=='ਭਰਾ'):N),right=`${p[0]}${n[1]==='f'?'ੀ':'ੇ'} ${n[5]} ${n[2]}`;
    return paQ(`"${n[3]} ${p[1]} ${n[4]}"`,right,[`${p[0]}ਾ ${n[5]} ${n[2]}`,`${p[0]}${n[1]==='f'?'ੇ':'ੀ'} ${n[5]} ${n[2]}`,`${p[0]}ੀਆਂ ${n[5]} ${n[2]}`],[n[1]==='f'?`${pa(n[0])} is feminine: -ੀ.`:`Masculine, before ${pa(n[2])}: -ੇ.`,`${pa(right)}.`])}
   const N=[['ਭਰਾ','m','brother'],['ਭੈਣ','f','sister'],['ਧੀ','f','daughter'],['ਘਰ','m','house'],['ਕਿਤਾਬ','f','book'],['ਪਿਤਾ ਜੀ','mp','father'],['ਕੱਪੜੇ','mp','clothes'],['ਭੈਣਾਂ','fp','sisters'],['ਕਿਤਾਬਾਂ','fp','books']],n=pick(p[0]==='ਤੁਹਾਡ'?N.slice(1):N),right=`${agr(p[0],n[1])} ${n[0]}`;
   return paQ(`"${p[1]} ${n[2]}"`,right,['m','f','mp','fp'].filter(x=>x!==n[1]).map(x=>`${agr(p[0],x)} ${n[0]}`),[n[0]==='ਪਿਤਾ ਜੀ'?`Respect: -ੇ.`:`${pa(n[0])} is ${GLONG[n[1]]}: ${pa(agr(p[0],n[1]))}.`])}},
 ckp('One and many',`Masculine ${pa('-ਾ')} → ${pa('-ੇ')}: ${pa('ਮੁੰਡਾ, ਮੁੰਡੇ')}. Other masculine nouns stay the same: ${pa('ਘਰ')}, ${pa('ਹੱਥ')}.<br>Feminine nouns add ${pa('-ਆਂ')} or ${pa('-ਾਂ')}: ${pa('ਕੁੜੀ, ਕੁੜੀਆਂ')} · ${pa('ਕਿਤਾਬ, ਕਿਤਾਬਾਂ')}. ${pa('ਅੱਖ')}, ${pa('ਗੱਲ')} and ${pa('ਭੈਣ')} are feminine too.`,PA_PLU,x=>{const b=x[0].replace(/[ਾੀ]$/,'');return paQ(`${pa(x[0])} → "${x[2]}"`,x[1],[b+'ੇ',b+'ਾਂ',x[0]==='ਅੱਖ'?x[0]:b+'ੀਆਂ',b+'ੀ'].filter(y=>y!==x[1]&&!(x[1]===x[0]&&y===x[0])).slice(0,3),[`${pa(x[0])} is ${GNAME[x[3]]}: ${pa(x[1])}.`])},1)]},
{id:'pc3b',s:'C',n:'C3b Gender: nouns to learn (1)',pre:['pc3'],enc:{pc3:.4},kp:[
 ckp('First six',`These don't show their gender, or break the rule:<br>${PA_TRAPX.slice(0,6).map(x=>`${pa(x[0])} ${x[2]} (${x[1]})`).join(' · ')}`,PA_TRAPX.slice(0,6),paGenItem),
 ckp('Next six',`${PA_TRAPX.slice(6,12).map(x=>`${pa(x[0])} ${x[2]} (${x[1]})`).join(' · ')}`,PA_TRAPX.slice(6,12),paGenItem)]},
{id:'pc3c',s:'C',n:'C3c Gender: nouns to learn (2)',pre:['pc3b'],enc:{pc3b:.5},chk:'You give the gender of 24 common nouns with at most 2 mistakes.',kp:[
 ckp('Six more',`${PA_TRAPX.slice(12,18).map(x=>`${pa(x[0])} ${x[2]} (${x[1]})`).join(' · ')}`,PA_TRAPX.slice(12,18),paGenItem),
 ckp('The last six',`${PA_TRAPX.slice(18).map(x=>`${pa(x[0])} ${x[2]} (${x[1]})`).join(' · ')}`,PA_TRAPX.slice(18),paGenItem)]},
{id:'pc4',s:'C',n:'C4 Present tense',pre:['pc1'],enc:{pc1:.4},chk:'You describe your daily routine aloud for a minute, with the right endings.',kp:[
 byPerson({n:'Present endings',t:`Stem + ${pa('-ਦਾ / -ਦੀ / -ਦੇ / -ਦੀਆਂ')} + "to be". For ${pa('ਬੋਲਣਾ')}, to speak:<br>${pa('ਮੈਂ ਬੋਲਦਾ ਹਾਂ')} (a man) · ${pa('ਮੈਂ ਬੋਲਦੀ ਹਾਂ')} (a woman)<br>${pa('ਉਹ ਬੋਲਦਾ ਹੈ')} he · ${pa('ਉਹ ਬੋਲਦੀ ਹੈ')} she<br>${pa('ਤੁਸੀਂ ਬੋਲਦੇ ਹੋ')} · ${pa('ਅਸੀਂ ਬੋਲਦੇ ਹਾਂ')} · ${pa('ਉਹ ਬੋਲਦੇ ਹਨ')}<br>A group of women: ${pa('ਅਸੀਂ ਬੋਲਦੀਆਂ ਹਾਂ')}.<br>A stem ending in a vowel adds a nasal: ${pa('ਖਾਂਦਾ')} eats, ${pa('ਜਾਂਦਾ')} goes, ${pa('ਪੀਂਦਾ')} drinks.<br>${pa('ਖਾਣਾ ਬਣਾਉਣਾ')} is to cook (${pa('ਖਾਣਾ')}, food).`,
  g:()=>{const v=pick(PA_V),p=pickPr(),f=paF(p),right=paPres(v,p.k,f);return paQ(`<b>${enPres(v,p,f)}</b>${enCue(p,f)}<br>${pa(`${p.pa} ${v.o} ___`)}`,right,[...PA_PR.map(x=>paPres(v,x.k,f)),paPres(v,p.k,!f)],[`${whyEnd(p.k,f)}, then ${pa(PA_AUX[p.k])}.`,`${pa(right)}.`])}}),
 byPerson({n:'Whole sentences',t:`Subject, object, verb: ${pa('ਮੈਂ ਚਾਹ ਪੀਂਦਾ ਹਾਂ')}, I drink tea.`,g:()=>asQ(genC4())},[],1)]},
{id:'pc4b',s:'C',n:'C4b Ongoing and negative',pre:['pc4'],enc:{pc4:.5},kp:[
 byPerson({n:'Right now: ਰਿਹਾ',t:`Stem + ${pa('ਰਿਹਾ / ਰਹੀ / ਰਹੇ / ਰਹੀਆਂ')} + "to be":<br>${pa('ਮੈਂ ਖਾ ਰਿਹਾ ਹਾਂ')} I'm eating (a man) · ${pa('ਮੈਂ ਖਾ ਰਹੀ ਹਾਂ')} (a woman) · ${pa('ਉਹ ਖਾ ਰਹੇ ਹਨ')} they're eating. ${pa('ਜਾ')} go · ${pa('ਪੀ')} drink · ${pa('ਬਣਾ')} make.`,
  g:()=>{const v=pick(PA_V),p=pickPr(),f=paF(p),right=`${p.pa} ${v.o} ${paProg(v,p.k,f)}`;
   return paQ(`${SAY}<b>${enProg(v,p,f)}</b>${enCue(p,f)}`,right,[`${p.pa} ${v.o} ${paProg(v,p.k,!f)}`,`${p.pa} ${v.o} ${paPres(v,p.k,f)}`,...PA_PR.filter(x=>PA_AUX[x.k]!==PA_AUX[p.k]).map(x=>`${p.pa} ${v.o} ${v.g} ${paRah(p.k,f)} ${PA_AUX[x.k]}`)],[`${whyEnd(p.k,f)}: ${pa(paRah(p.k,f))}, then ${pa(PA_AUX[p.k])}.`,`${pa(right)}.`])}}),
 byPerson({n:'"Don\'t": ਨਹੀਂ',t:`${pa('ਨਹੀਂ')} goes before the verb, and ${pa('ਹਾਂ / ਹੈ / ਹਨ')} usually drops:<br>${pa('ਮੈਂ ਚਾਹ ਨਹੀਂ ਪੀਂਦਾ')}, I don't drink tea (a man).`,
  g:()=>{const v=pick(PA_V),p=pickPr(),f=paF(p),right=`${p.pa} ${v.o} ${paNeg(v,p.k,f)}`;
   return paQ(`${SAY}<b>${enNeg(v,p,f)}</b>${enCue(p,f)}`,right,[`${p.pa} ${v.o} ${paNeg(v,p.k,!f)}`,`${p.pa} ਨਹੀਂ ${v.o} ${paPres(v,p.k,f)}`,`${p.pa} ${v.o} ${paPresV(v,p.k,f)} ਨਹੀਂ`],[`${pa('ਨਹੀਂ')} before the verb, and "to be" drops.`,`${pa(right)}.`])}},[],1)]},
{id:'pc4c',s:'C',n:'C4c ਮੈਨੂੰ: liking, knowing, having',pre:['pc2','pc4'],enc:{pc2:.4,pc4:.3},chk:'You tell a relative 5 things you like, know or have, without stopping to think.',kp:[
 ckp('"To me": ਮੈਨੂੰ, ਤੈਨੂੰ…',`Many feelings are said "to me": ${pa('ਮੈਨੂੰ ਚਾਹ ਪਸੰਦ ਹੈ')}, I like tea.<br>${pa('ਮੈਂ')} → ${pa('ਮੈਨੂੰ')} · ${pa('ਤੂੰ')} → ${pa('ਤੈਨੂੰ')} · ${pa('ਅਸੀਂ')} → ${pa('ਸਾਨੂੰ')} · ${pa('ਤੁਸੀਂ')} → ${pa('ਤੁਹਾਨੂੰ')} · ${pa('ਉਹ')} → ${pa('ਉਸ ਨੂੰ')} (him, her), ${pa('ਉਨ੍ਹਾਂ ਨੂੰ')} (them).`,
  [['ਮੈਨੂੰ','me'],['ਤੈਨੂੰ','you (a friend)'],['ਸਾਨੂੰ','us'],['ਤੁਹਾਨੂੰ','you (an elder)'],['ਉਸ ਨੂੰ','him / her'],['ਉਨ੍ਹਾਂ ਨੂੰ','them']],(x,k)=>{const D=[['ਮੈਨੂੰ','me'],['ਤੈਨੂੰ','you (a friend)'],['ਸਾਨੂੰ','us'],['ਤੁਹਾਨੂੰ','you (an elder)'],['ਉਸ ਨੂੰ','him / her'],['ਉਨ੍ਹਾਂ ਨੂੰ','them']];
   return k%2===0?paQ(`"To ${x[1]}"`,x[0],D.map(y=>y[0]),[`To ${x[1]} = ${pa(x[0])} (${rm(paRom(x[0]))}).`]):paQ(`${pa(x[0])} means "to…"`,x[1],D.map(y=>y[1]),[`${pa(x[0])} = to ${x[1]}.`])}),
 {n:'Like, know, feel',t:`${pa('ਮੈਨੂੰ … ਪਸੰਦ ਹੈ')} I like · ${pa('ਮੈਨੂੰ ਪਤਾ ਹੈ')} I know · ${pa('ਮੈਨੂੰ ਯਾਦ ਹੈ')} I remember · ${pa('ਮੈਨੂੰ ਭੁੱਖ ਲੱਗੀ ਹੈ')} I'm hungry.<br>The verb goes with the thing, never with the person.`,
  g:paBank([['<b>I like tea.</b>','ਮੈਨੂੰ ਚਾਹ ਪਸੰਦ ਹੈ।',['ਮੈਂ ਚਾਹ ਪਸੰਦ ਹਾਂ।','ਮੇਰਾ ਚਾਹ ਪਸੰਦ ਹੈ।','ਮੈਨੂੰ ਚਾਹ ਪਸੰਦ ਹਾਂ।'],'ਮੈਨੂੰ + thing + ਪਸੰਦ ਹੈ.'],
   ["<b>I don't know.</b>",'ਮੈਨੂੰ ਨਹੀਂ ਪਤਾ।',['ਮੈਂ ਨਹੀਂ ਪਤਾ।','ਮੈਨੂੰ ਪਤਾ ਹੈ।','ਮੇਰਾ ਨਹੀਂ ਪਤਾ।'],'ਮੈਨੂੰ ਨਹੀਂ ਪਤਾ, or ਮੈਨੂੰ ਪਤਾ ਨਹੀਂ.'],
   ['<b>Do you remember?</b> (to an elder)','ਤੁਹਾਨੂੰ ਯਾਦ ਹੈ?',['ਤੁਸੀਂ ਯਾਦ ਹੋ?','ਤੁਹਾਡਾ ਯਾਦ ਹੈ?','ਤੁਹਾਨੂੰ ਯਾਦ ਹੋ?'],'ਤੁਹਾਨੂੰ + ਯਾਦ ਹੈ.'],
   ['<b>She likes dal.</b>','ਉਸ ਨੂੰ ਦਾਲ ਪਸੰਦ ਹੈ।',['ਉਹ ਦਾਲ ਪਸੰਦ ਹੈ।','ਉਸ ਦਾ ਦਾਲ ਪਸੰਦ ਹੈ।','ਉਸ ਨੇ ਦਾਲ ਪਸੰਦ ਹੈ।'],'ਉਸ ਨੂੰ = to him, to her.'],
   ["<b>I'm hungry.</b>",'ਮੈਨੂੰ ਭੁੱਖ ਲੱਗੀ ਹੈ।',['ਮੈਂ ਭੁੱਖ ਲੱਗੀ ਹਾਂ।','ਮੈਨੂੰ ਭੁੱਖ ਲੱਗਾ ਹੈ।','ਮੇਰਾ ਭੁੱਖ ਹੈ।'],'ਭੁੱਖ is feminine, so ਲੱਗੀ.'],
   ['<b>We like the village.</b>','ਸਾਨੂੰ ਪਿੰਡ ਪਸੰਦ ਹੈ।',['ਅਸੀਂ ਪਿੰਡ ਪਸੰਦ ਹਾਂ।','ਸਾਡਾ ਪਿੰਡ ਪਸੰਦ ਹੈ।','ਸਾਨੂੰ ਪਿੰਡ ਪਸੰਦ ਹਾਂ।'],'ਸਾਨੂੰ = to us.'],
   ['<b>Do you like it?</b> (to a friend)','ਤੈਨੂੰ ਪਸੰਦ ਹੈ?',['ਤੂੰ ਪਸੰਦ ਹੈਂ?','ਤੇਰਾ ਪਸੰਦ ਹੈ?','ਤੈਨੂੰ ਪਸੰਦ ਹੈਂ?'],'ਤੈਨੂੰ + ਪਸੰਦ ਹੈ.'],
   ['<b>They know.</b>','ਉਨ੍ਹਾਂ ਨੂੰ ਪਤਾ ਹੈ।',['ਉਹ ਪਤਾ ਹਨ।','ਉਨ੍ਹਾਂ ਨੂੰ ਪਤਾ ਹਨ।','ਉਨ੍ਹਾਂ ਦਾ ਪਤਾ ਹੈ।'],'ਉਨ੍ਹਾਂ ਨੂੰ + ਪਤਾ ਹੈ.']])},
 {n:'Having',t:`Things: ${pa('ਮੇਰੇ ਕੋਲ ਗੱਡੀ ਹੈ')}, I have a car ("near me").<br>Family: ${pa('ਮੇਰੇ ਦੋ ਭਰਾ ਹਨ')}, I have two brothers.<br>Illness: ${pa('ਮੈਨੂੰ ਬੁਖ਼ਾਰ ਹੈ')}, I have a fever.<br>Aches: ${pa('ਮੇਰਾ ਸਿਰ ਦੁਖਦਾ ਹੈ')}, I have a headache (my head hurts). ${pa('ਸਿਰ')} is masculine.`,
  g:paBank([['<b>I have a car.</b>','ਮੇਰੇ ਕੋਲ ਗੱਡੀ ਹੈ।',['ਮੈਨੂੰ ਗੱਡੀ ਹੈ।','ਮੈਂ ਗੱਡੀ ਹਾਂ।','ਮੇਰਾ ਕੋਲ ਗੱਡੀ ਹੈ।'],'Things: ਮੇਰੇ ਕੋਲ.'],
   ['<b>Do you have time?</b> (to an elder)','ਕੀ ਤੁਹਾਡੇ ਕੋਲ ਸਮਾਂ ਹੈ?',['ਕੀ ਤੁਹਾਨੂੰ ਸਮਾਂ ਹੈ?','ਕੀ ਤੁਸੀਂ ਸਮਾਂ ਹੋ?','ਕੀ ਤੁਹਾਡਾ ਕੋਲ ਸਮਾਂ ਹੈ?'],'ਤੁਹਾਡੇ ਕੋਲ.'],
   ['<b>I have two brothers.</b>','ਮੇਰੇ ਦੋ ਭਰਾ ਹਨ।',['ਮੈਨੂੰ ਦੋ ਭਰਾ ਹਨ।','ਮੈਂ ਦੋ ਭਰਾ ਹਾਂ।','ਮੇਰੇ ਦੋ ਭਰਾ ਹਾਂ।'],'Family: ਮੇਰੇ.'],
   ['<b>I have a fever.</b>','ਮੈਨੂੰ ਬੁਖ਼ਾਰ ਹੈ।',['ਮੇਰੇ ਕੋਲ ਬੁਖ਼ਾਰ ਹੈ।','ਮੈਂ ਬੁਖ਼ਾਰ ਹਾਂ।','ਮੇਰਾ ਬੁਖ਼ਾਰ ਹਾਂ।'],'Illness: ਮੈਨੂੰ.'],
   ["<b>I don't have any money.</b>",'ਮੇਰੇ ਕੋਲ ਪੈਸੇ ਨਹੀਂ ਹਨ।',['ਮੈਨੂੰ ਪੈਸੇ ਨਹੀਂ ਹਨ।','ਮੇਰੇ ਕੋਲ ਪੈਸੇ ਨਹੀਂ ਹਾਂ।','ਮੈਂ ਪੈਸੇ ਨਹੀਂ ਹਾਂ।'],'ਪੈਸੇ is plural, so ਹਨ.'],
   ['<b>He has one sister.</b>','ਉਸ ਦੀ ਇੱਕ ਭੈਣ ਹੈ।',['ਉਸ ਨੂੰ ਇੱਕ ਭੈਣ ਹੈ।','ਉਸ ਦਾ ਇੱਕ ਭੈਣ ਹੈ।','ਉਹ ਇੱਕ ਭੈਣ ਹੈ।'],'Family: ਉਸ ਦੀ, as ਭੈਣ is feminine.'],
   ['<b>We have a dog.</b>','ਸਾਡੇ ਕੋਲ ਇੱਕ ਕੁੱਤਾ ਹੈ।',['ਸਾਨੂੰ ਇੱਕ ਕੁੱਤਾ ਹੈ।','ਅਸੀਂ ਇੱਕ ਕੁੱਤਾ ਹਾਂ।','ਸਾਡਾ ਕੋਲ ਇੱਕ ਕੁੱਤਾ ਹੈ।'],'ਸਾਡੇ ਕੋਲ.'],
   ['<b>She has a headache.</b>','ਉਸ ਦਾ ਸਿਰ ਦੁਖਦਾ ਹੈ।',['ਉਸ ਨੂੰ ਸਿਰ ਹੈ।','ਉਹ ਸਿਰ ਦੁਖਦੀ ਹੈ।','ਉਸ ਦਾ ਸਿਰ ਦੁਖਦੀ ਹੈ।'],'"Her head hurts": ਸਿਰ is masculine.']])}]},
{id:'pc4d',s:'C',n:'C4d ਚਾਹੀਦਾ: want, need, should',pre:['pc4c','pc3'],enc:{pc4c:.5,pc3:.4},chk:'You ask for five things in a shop, each with the right ending.',kp:[
 {n:'It agrees with the thing',t:`"I want water" is ${pa('ਮੈਨੂੰ ਪਾਣੀ ਚਾਹੀਦਾ ਹੈ')}. ${pa('ਚਾਹੀਦਾ')} agrees with the <b>thing wanted</b>:<br>${pa('ਪਾਣੀ ਚਾਹੀਦਾ ਹੈ')} · ${pa('ਚਾਹ ਚਾਹੀਦੀ ਹੈ')} · ${pa('ਪੈਸੇ ਚਾਹੀਦੇ ਹਨ')} · ${pa('ਕਿਤਾਬਾਂ ਚਾਹੀਦੀਆਂ ਹਨ')}.<br>${pa('ਦੁੱਧ')}, milk, is masculine: ${pa('ਦੁੱਧ ਚਾਹੀਦਾ ਹੈ')}. ${pa('ਦਵਾਈ')}, medicine, is feminine: ${pa('ਦਵਾਈ ਚਾਹੀਦੀ ਹੈ')}.`,
  g:()=>{const N=[['ਪਾਣੀ','m','water'],['ਦੁੱਧ','m','milk'],['ਘਰ','m','a house'],['ਚਾਹ','f','tea'],['ਰੋਟੀ','f','a roti'],['ਦਵਾਈ','f','medicine'],['ਕਿਤਾਬ','f','a book'],['ਪੈਸੇ','mp','money'],['ਕੱਪੜੇ','mp','clothes'],['ਕਿਤਾਬਾਂ','fp','books'],['ਰੋਟੀਆਂ','fp','rotis']],S=[['ਮੈਨੂੰ','I need'],['ਸਾਨੂੰ','We need'],['ਉਸ ਨੂੰ','She needs'],['ਉਨ੍ਹਾਂ ਨੂੰ','They need']],F={m:'ਚਾਹੀਦਾ ਹੈ',f:'ਚਾਹੀਦੀ ਹੈ',mp:'ਚਾਹੀਦੇ ਹਨ',fp:'ਚਾਹੀਦੀਆਂ ਹਨ'},n=pick(N),s=pick(S),right=`${s[0]} ${n[0]} ${F[n[1]]}`;
   return paQ(`${SAY}<b>${s[1]} ${n[2]}.</b>`,right,Object.values(F).filter(x=>x!==F[n[1]]).map(x=>`${s[0]} ${n[0]} ${x}`),[`${pa(n[0])} is ${GLONG[n[1]]}: ${pa(F[n[1]])}.`])}},
 {n:'"Should"',t:`With a verb it means "should": ${pa('ਤੈਨੂੰ ਸੌਣਾ ਚਾਹੀਦਾ ਹੈ')}, you should sleep.<br>If the verb has an object, both agree with it: ${pa('ਤੈਨੂੰ ਕਿਤਾਬ ਪੜ੍ਹਨੀ ਚਾਹੀਦੀ ਹੈ')}, you should read the book.`,
  g:paBank([['<b>You should sleep.</b> (to a friend)','ਤੈਨੂੰ ਸੌਣਾ ਚਾਹੀਦਾ ਹੈ।',['ਤੂੰ ਸੌਣਾ ਚਾਹੀਦਾ ਹੈਂ।','ਤੈਨੂੰ ਸੌਣਾ ਚਾਹੀਦੀ ਹੈ।','ਤੇਰਾ ਸੌਣਾ ਚਾਹੀਦਾ ਹੈ।'],'ਤੈਨੂੰ + verb + ਚਾਹੀਦਾ ਹੈ.'],
   ['<b>I should go home.</b>','ਮੈਨੂੰ ਘਰ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ।',['ਮੈਂ ਘਰ ਜਾਣਾ ਚਾਹੀਦਾ ਹਾਂ।','ਮੈਨੂੰ ਘਰ ਜਾਂਦਾ ਚਾਹੀਦਾ ਹੈ।','ਮੇਰਾ ਘਰ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ।'],'ਮੈਨੂੰ … ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ.'],
   ['<b>You should read this book.</b> (to an elder)','ਤੁਹਾਨੂੰ ਇਹ ਕਿਤਾਬ ਪੜ੍ਹਨੀ ਚਾਹੀਦੀ ਹੈ।',['ਤੁਹਾਨੂੰ ਇਹ ਕਿਤਾਬ ਪੜ੍ਹਨਾ ਚਾਹੀਦਾ ਹੈ।','ਤੁਸੀਂ ਇਹ ਕਿਤਾਬ ਪੜ੍ਹਨੀ ਚਾਹੀਦੀ ਹੋ।','ਤੁਹਾਨੂੰ ਇਹ ਕਿਤਾਬ ਪੜ੍ਹਨੇ ਚਾਹੀਦੇ ਹਨ।'],'ਕਿਤਾਬ is feminine: ਪੜ੍ਹਨੀ ਚਾਹੀਦੀ.'],
   ['<b>We should drink water.</b>','ਸਾਨੂੰ ਪਾਣੀ ਪੀਣਾ ਚਾਹੀਦਾ ਹੈ।',['ਸਾਨੂੰ ਪਾਣੀ ਪੀਣੀ ਚਾਹੀਦੀ ਹੈ।','ਅਸੀਂ ਪਾਣੀ ਪੀਣਾ ਚਾਹੀਦਾ ਹਾਂ।','ਸਾਡਾ ਪਾਣੀ ਪੀਣਾ ਚਾਹੀਦਾ ਹੈ।'],'ਪਾਣੀ is masculine.'],
   ['<b>He should make tea.</b>','ਉਸ ਨੂੰ ਚਾਹ ਬਣਾਉਣੀ ਚਾਹੀਦੀ ਹੈ।',['ਉਸ ਨੂੰ ਚਾਹ ਬਣਾਉਣਾ ਚਾਹੀਦਾ ਹੈ।','ਉਹ ਚਾਹ ਬਣਾਉਣੀ ਚਾਹੀਦੀ ਹੈ।','ਉਸ ਨੇ ਚਾਹ ਬਣਾਉਣੀ ਚਾਹੀਦੀ ਹੈ।'],'ਚਾਹ is feminine: ਬਣਾਉਣੀ ਚਾਹੀਦੀ.'],
   ["<b>You shouldn't go.</b> (to a friend)",'ਤੈਨੂੰ ਨਹੀਂ ਜਾਣਾ ਚਾਹੀਦਾ।',['ਤੂੰ ਨਹੀਂ ਜਾਣਾ ਚਾਹੀਦਾ।','ਤੈਨੂੰ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ।','ਤੈਨੂੰ ਨਹੀਂ ਜਾਂਦਾ ਚਾਹੀਦਾ।'],'ਨਹੀਂ before the verb, and ਹੈ drops.'],
   ['<b>They should wash the clothes.</b>','ਉਨ੍ਹਾਂ ਨੂੰ ਕੱਪੜੇ ਧੋਣੇ ਚਾਹੀਦੇ ਹਨ।',['ਉਨ੍ਹਾਂ ਨੂੰ ਕੱਪੜੇ ਧੋਣਾ ਚਾਹੀਦਾ ਹੈ।','ਉਹ ਕੱਪੜੇ ਧੋਣੇ ਚਾਹੀਦੇ ਹਨ।','ਉਨ੍ਹਾਂ ਨੂੰ ਕੱਪੜੇ ਧੋਣੀ ਚਾਹੀਦੀ ਹੈ।'],'ਕੱਪੜੇ is plural: ਧੋਣੇ ਚਾਹੀਦੇ ਹਨ.'],
   ['<b>What should I do?</b>','ਮੈਨੂੰ ਕੀ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ?',['ਮੈਂ ਕੀ ਕਰਨਾ ਚਾਹੀਦਾ ਹਾਂ?','ਮੈਨੂੰ ਕੀ ਕਰਦਾ ਚਾਹੀਦਾ ਹੈ?','ਮੇਰਾ ਕੀ ਕਰਨਾ ਚਾਹੀਦੀ ਹੈ?'],'ਮੈਨੂੰ + ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ.']])}]},
{id:'pc5',s:'C',n:'C5 Past: was, went, came',pre:['pc3','pc4b'],enc:{pc3:.5,pc4b:.4,pc4:.3},chk:'You say where you were and where you went yesterday, in 6 sentences.',kp:[
 {n:'Was: ਸੀ and ਸਨ',t:`${pa('ਸੀ')} is "was" for almost everyone: ${pa('ਮੈਂ ਘਰ ਸੀ')}, I was at home. It doesn't change for men and women.<br>"They", and anyone you respect, take ${pa('ਸਨ')}: ${pa('ਉਹ ਘਰ ਸਨ')}, they were at home · ${pa('ਦਾਦੀ ਜੀ ਘਰ ਸਨ')}, Grandma was at home.`,
  g:()=>{const S=[['ਮੈਂ','I was','ਸੀ'],['ਤੂੰ','You were','ਸੀ',' (to a friend)'],['ਉਹ','He was','ਸੀ'],['ਉਹ','She was','ਸੀ'],['ਉਹ','They were','ਸਨ'],['ਦਾਦੀ ਜੀ','Grandma was','ਸਨ'],['ਬੱਚੇ','The children were','ਸਨ'],['ਅਸੀਂ','We were','ਸੀ']],s=pick(S),c=pick([['ਘਰ ਵਿੱਚ','at home'],['ਬਿਮਾਰ','ill'],['ਉੱਥੇ','there'],['ਪਿੰਡ ਵਿੱਚ','in the village']]),right=`${s[0]} ${c[0]} ${s[2]}`;
   return mcq(`${SAY}<b>${s[1]} ${c[1]}.</b>${s[3]||''}`,right,[...new Set(['ਸੀ','ਸਨ','ਹੈ','ਹਨ'])].filter(x=>x!==s[2]).map(x=>`${s[0]} ${c[0]} ${x}`),[s[2]==='ਸਨ'?`Several people, or respect: ${pa('ਸਨ')}.`:`${pa('ਸੀ')}.`,`${pa(right)}.`])}},
 {n:'Went, came, sat',t:`With no object, the past agrees with the <b>subject</b>:<br>${pa('ਮੈਂ ਗਿਆ')} I went (a man) · ${pa('ਮੈਂ ਗਈ')} (a woman) · ${pa('ਉਹ ਗਏ')} they went · ${pa('ਕੁੜੀਆਂ ਗਈਆਂ')} the girls went.<br>${pa('ਆਇਆ, ਆਈ, ਆਏ, ਆਈਆਂ')} came · ${pa('ਬੈਠਾ, ਬੈਠੀ')} sat · ${pa('ਉੱਠਿਆ, ਉੱਠੀ')} got up · ${pa('ਹੱਸਿਆ, ਹੱਸੀ')} laughed.<br>${pa('ਸੌਣਾ')} → ${pa('ਸੁੱਤਾ, ਸੁੱਤੀ, ਸੁੱਤੇ, ਸੁੱਤੀਆਂ')} slept.`,g:()=>asQ(genC5i())}]},
{id:'pc5b',s:'C',n:'C5b Past with an object: ਨੇ',pre:['pc5'],enc:{pc5:.4,pc3:.4},chk:'You tell someone what you ate, read and did yesterday, without stopping.',kp:[
 ckp('Past forms to know',`Many everyday verbs have a past of their own:<br>${pa('ਖਾਣਾ')} → ${pa('ਖਾਧਾ')} · ${pa('ਪੀਣਾ')} → ${pa('ਪੀਤਾ')} · ${pa('ਕਰਨਾ')} → ${pa('ਕੀਤਾ')} · ${pa('ਦੇਣਾ')} → ${pa('ਦਿੱਤਾ')} · ${pa('ਲੈਣਾ')} → ${pa('ਲਿਆ')} · ${pa('ਕਹਿਣਾ')} → ${pa('ਕਿਹਾ')} · ${pa('ਧੋਣਾ')} → ${pa('ਧੋਤਾ')}.<br>The rest add ${pa('-ਇਆ')}: ${pa('ਦੇਖਣਾ')} → ${pa('ਦੇਖਿਆ')}.`,
  [['ਖਾਣਾ','ਖਾਧਾ','eat',['ਖਾਇਆ','ਖਾਂਦਾ']],['ਪੀਣਾ','ਪੀਤਾ','drink',['ਪੀਆ','ਪੀਂਦਾ']],['ਕਰਨਾ','ਕੀਤਾ','do',['ਕਰਿਆ','ਕਰਦਾ']],['ਦੇਣਾ','ਦਿੱਤਾ','give',['ਦੇਇਆ','ਦਿੰਦਾ']],['ਲੈਣਾ','ਲਿਆ','take',['ਲੈਤਾ','ਲੈਂਦਾ']],['ਕਹਿਣਾ','ਕਿਹਾ','say',['ਕਹਿਤਾ','ਕਹਿੰਦਾ']],['ਧੋਣਾ','ਧੋਤਾ','wash',['ਧੋਇਆ','ਧੋਂਦਾ']],['ਦੇਖਣਾ','ਦੇਖਿਆ','see',['ਦੇਖਤਾ','ਦੇਖਦਾ']]],
  (x,k)=>k%2===0?mcq(`The past of ${pa(x[0])} (to ${x[2]})?`,x[1],x[3],[`${pa(x[0])} → ${pa(x[1])} (${rm(paRom(x[1]))}).`],{noProd:1}):paQ(`${pa(x[1])} is the past of…`,x[0],['ਖਾਣਾ','ਪੀਣਾ','ਕਰਨਾ','ਦੇਣਾ','ਲੈਣਾ','ਕਹਿਣਾ','ਧੋਣਾ','ਦੇਖਣਾ'],[`${pa(x[1])} = past of ${pa(x[0])} (to ${x[2]}).`])),
 {n:'The verb agrees with the object',t:`"I ate the roti" is ${pa('ਮੈਂ ਰੋਟੀ ਖਾਧੀ')}, whoever "I" is: ${pa('ਰੋਟੀ')} is feminine. ${pa('ਮੈਂ ਕੇਲਾ ਖਾਧਾ')}: ${pa('ਕੇਲਾ')} is masculine.<br>He, she, they and names take ${pa('ਨੇ')}: ${pa('ਉਸ ਨੇ')} · ${pa('ਉਨ੍ਹਾਂ ਨੇ')} · ${pa('ਅਮਨ ਨੇ')}.<br>${pa('ਮੈਂ, ਤੂੰ, ਅਸੀਂ, ਤੁਸੀਂ')} <b>never</b> take ${pa('ਨੇ')}.<br>Masculine: ${pa('ਦੁੱਧ, ਕੰਮ, ਅਖ਼ਬਾਰ')}. Feminine: ${pa('ਚਾਹ, ਕਿਤਾਬ, ਫ਼ਿਲਮ')}. ${pa('ਚੌਲ')}, rice, is plural: ${pa('ਮੈਂ ਚੌਲ ਖਾਧੇ')}.`,g:()=>asQ(genC5t())},
 {n:'ਨੇ or not?',t:`${pa('ਨੇ')} needs two things: a past verb with an object, and someone other than I, we or you.<br>${pa('ਉਹ ਆਇਆ')} he came · ${pa('ਉਸ ਨੇ ਚਾਹ ਪੀਤੀ')} he drank tea · ${pa('ਅਸੀਂ ਚਾਹ ਪੀਤੀ')} we drank tea.`,
  g:paBank([['<b>She went home.</b>','ਉਹ ਘਰ ਗਈ।',['ਉਸ ਨੇ ਘਰ ਗਈ।','ਉਹ ਨੇ ਘਰ ਗਈ।','ਉਹ ਘਰ ਗਿਆ।'],'ਜਾਣਾ has no object: no ਨੇ.'],
   ['<b>She read the book.</b>','ਉਸ ਨੇ ਕਿਤਾਬ ਪੜ੍ਹੀ।',['ਉਹ ਕਿਤਾਬ ਪੜ੍ਹੀ।','ਉਸ ਨੇ ਕਿਤਾਬ ਪੜ੍ਹਿਆ।','ਉਹ ਨੇ ਕਿਤਾਬ ਪੜ੍ਹੀ।'],'With an object: ਉਸ ਨੇ.'],
   ['<b>We drank tea.</b>','ਅਸੀਂ ਚਾਹ ਪੀਤੀ।',['ਅਸੀਂ ਨੇ ਚਾਹ ਪੀਤੀ।','ਅਸੀਂ ਚਾਹ ਪੀਤਾ।','ਅਸੀਂ ਚਾਹ ਪੀਤੇ।'],'ਅਸੀਂ never takes ਨੇ.'],
   ['<b>Aman came late.</b> (a man)','ਅਮਨ ਦੇਰ ਨਾਲ ਆਇਆ।',['ਅਮਨ ਨੇ ਦੇਰ ਨਾਲ ਆਇਆ।','ਅਮਨ ਨੂੰ ਦੇਰ ਨਾਲ ਆਇਆ।','ਅਮਨ ਦੇਰ ਨਾਲ ਆਈ।'],'ਆਉਣਾ has no object: no ਨੇ.'],
   ['<b>Mum made rotis.</b>','ਮਾਂ ਨੇ ਰੋਟੀਆਂ ਬਣਾਈਆਂ।',['ਮਾਂ ਰੋਟੀਆਂ ਬਣਾਈਆਂ।','ਮਾਂ ਨੇ ਰੋਟੀਆਂ ਬਣਾਈ।','ਮਾਂ ਨੇ ਰੋਟੀਆਂ ਬਣਾਇਆ।'],'ਮਾਂ ਨੇ; ਰੋਟੀਆਂ is feminine plural.'],
   ['<b>Did you do the work?</b> (to a friend)','ਤੂੰ ਕੰਮ ਕੀਤਾ?',['ਤੂੰ ਨੇ ਕੰਮ ਕੀਤਾ?','ਤੂੰ ਕੰਮ ਕੀਤੀ?','ਤੈਨੂੰ ਕੰਮ ਕੀਤਾ?'],'ਤੂੰ never takes ਨੇ.'],
   ['<b>They watched a film.</b>','ਉਨ੍ਹਾਂ ਨੇ ਫ਼ਿਲਮ ਦੇਖੀ।',['ਉਹ ਫ਼ਿਲਮ ਦੇਖੀ।','ਉਨ੍ਹਾਂ ਫ਼ਿਲਮ ਦੇਖਿਆ।','ਉਨ੍ਹਾਂ ਨੇ ਫ਼ਿਲਮ ਦੇਖੇ।'],'They, with an object: ਉਨ੍ਹਾਂ ਨੇ.'],
   ['<b>The children slept.</b>','ਬੱਚੇ ਸੁੱਤੇ।',['ਬੱਚਿਆਂ ਨੇ ਸੁੱਤੇ।','ਬੱਚੇ ਸੁੱਤਾ।','ਬੱਚੇ ਨੇ ਸੁੱਤਾ।'],'No object: no ਨੇ.']])}]},
{id:'pc6',s:'C',n:'C6 Future: -ਗਾ',pre:['pc4'],enc:{pc4:.4},chk:'You make 5 plans aloud with the right endings.',kp:[
 byPerson({n:'Future endings',t:`Stem + a person ending + ${pa('ਗਾ')} (man), ${pa('ਗੀ')} (woman), ${pa('ਗੇ')} (several, or respect), ${pa('ਗੀਆਂ')} (women):<br>${pa('ਮੈਂ ਜਾਵਾਂਗਾ')} · ${pa('ਤੂੰ ਜਾਵੇਂਗਾ')} · ${pa('ਉਹ ਜਾਵੇਗਾ')} he<br>${pa('ਅਸੀਂ ਜਾਵਾਂਗੇ')} · ${pa('ਤੁਸੀਂ ਜਾਓਗੇ')} · ${pa('ਉਹ ਜਾਣਗੇ')} they<br>After a consonant the ${pa('ਵ')} goes: ${pa('ਬੋਲਾਂਗਾ, ਬੋਲੇਗਾ, ਬੋਲੋਗੇ, ਬੋਲਣਗੇ')}.`,g:()=>asQ(genC6())})]},
{id:'pc6b',s:'C',n:'C6b Asking and telling',pre:['pc6'],enc:{pc6:.3},chk:'You give 5 requests aloud, to a friend and to an elder.',kp:[
 {n:'To a friend, to an elder',t:`${pa('ਤੂੰ')}: the bare stem: ${pa('ਬੈਠ')} sit · ${pa('ਆ')} come · ${pa('ਖਾ')} eat.<br>${pa('ਤੁਸੀਂ')}: add ${pa('-ੋ')}, or ${pa('-ਓ')} after a vowel: ${pa('ਬੈਠੋ')} · ${pa('ਆਓ')} · ${pa('ਖਾਓ')}. ${pa('ਲੈ')} take → ${pa('ਲਓ')}.<br>${pa('ਜੀ')} makes it warmer: ${pa('ਬੈਠੋ ਜੀ')}.`,
  g:()=>{const V=[['ਕਰ','ਕਰੋ','ਕਰਦਾ','do it'],['ਬੈਠ','ਬੈਠੋ','ਬੈਠਾ','sit down'],['ਆ','ਆਓ','ਆਇਆ','come'],['ਖਾ','ਖਾਓ','ਖਾਂਦਾ','eat'],['ਲੈ','ਲਓ','ਲਿਆ','take it'],['ਪੀ','ਪੀਓ','ਪੀਤਾ','drink it'],['ਸੁਣ','ਸੁਣੋ','ਸੁਣਦਾ','listen'],['ਰੁਕ','ਰੁਕੋ','ਰੁਕਦਾ','wait'],['ਦੇਖ','ਦੇਖੋ','ਦੇਖਦਾ','look']],v=pick(V),e=Math.random()<.5,who=e?pick(['your grandmother','a shopkeeper','your uncle','two friends']):pick(['your younger brother','a friend','a child']);
   return mcq(`Tell ${who}: <b>"${paCap(v[3])}!"</b>`,e?v[1]:v[0],[e?v[0]:v[1],v[2]],[e?`${pa('ਤੁਸੀਂ')}: ${pa(v[1])}.`:`${pa('ਤੂੰ')}: ${pa(v[0])}.`])}},
 {n:'"Don\'t", and "do it later"',t:`"Don't" is ${pa('ਨਾ')}: ${pa('ਨਾ ਜਾਓ')}, don't go.<br>For later, ${pa('ਤੁਸੀਂ')} takes ${pa('-ਇਓ')} and ${pa('ਤੂੰ')} takes ${pa('-ਈਂ')}: ${pa('ਕੱਲ੍ਹ ਆਇਓ')} · ${pa('ਕੱਲ੍ਹ ਆਈਂ')}, come tomorrow.`,
  g:paBank([['To your uncle: <b>"Come tomorrow."</b>','ਕੱਲ੍ਹ ਆਇਓ।',['ਕੱਲ੍ਹ ਆਈਂ।','ਕੱਲ੍ਹ ਆ।','ਕੱਲ੍ਹ ਆਇਆ।'],'ਤੁਸੀਂ, later: -ਇਓ.'],
   ['To your friend: <b>"Come tomorrow."</b>','ਕੱਲ੍ਹ ਆਈਂ।',['ਕੱਲ੍ਹ ਆਇਓ।','ਕੱਲ੍ਹ ਆਓ।','ਕੱਲ੍ਹ ਆਈ।'],'ਤੂੰ, later: -ਈਂ.'],
   ['To your grandmother: <b>"Don\'t go."</b>','ਨਾ ਜਾਓ।',['ਨਾ ਜਾ।','ਨਹੀਂ ਜਾਂਦੇ।','ਨਾ ਗਏ।'],'ਨਾ + ਜਾਓ.'],
   ['To a child: <b>"Don\'t cry."</b>','ਨਾ ਰੋ।',['ਨਾ ਰੋਵੋ।','ਨਹੀਂ ਰੋਂਦਾ।','ਨਾ ਰੋਇਆ।'],'ਨਾ + the bare stem.'],
   ['To your younger brother: <b>"Wait here."</b>','ਇੱਥੇ ਰੁਕ।',['ਇੱਥੇ ਰੁਕੋ।','ਇੱਥੇ ਰੁਕਦਾ।','ਉੱਥੇ ਰੁਕ।'],'ਤੂੰ, now: the bare stem.'],
   ['To a guest: <b>"Please sit."</b>','ਬੈਠੋ ਜੀ।',['ਬੈਠ।','ਬੈਠੇ ਜੀ।','ਬੈਠਦੇ ਜੀ।'],'ਤੁਸੀਂ: ਬੈਠੋ.'],
   ['To a guest, offering tea: <b>"Have some tea."</b>','ਚਾਹ ਪੀਓ ਜੀ।',['ਚਾਹ ਪੀ।','ਚਾਹ ਪੀਤੀ ਜੀ।','ਚਾਹ ਪੀਂਦੇ ਜੀ।'],'ਤੁਸੀਂ: ਪੀਓ.'],
   ['To your little sister: <b>"Look!"</b>','ਦੇਖ!',['ਦੇਖੋ!','ਦੇਖੀ!','ਦੇਖਦੀ!'],'ਤੂੰ: ਦੇਖ (also ਵੇਖ).']])}]},
{id:'pc7',s:'C',n:'C7 Joining clauses',pre:['pc5b','pc6','pc6b'],enc:{pc5b:.5,pc6:.5},chk:'You tell a 1-minute story with if, because, when and but.',kp:[
 {n:'If … then: ਜੇ … ਤਾਂ',t:`${pa('ਜੇ ਤੂੰ ਆਵੇਂਗਾ, ਤਾਂ ਅਸੀਂ ਚੱਲਾਂਗੇ')}: if you come, we'll go. ${pa('ਤਾਂ')} is nearly always said.<br>The "if" part often uses the plain past: ${pa('ਜੇ ਮੀਂਹ ਪਿਆ, ਤਾਂ ਮੈਂ ਨਹੀਂ ਆਵਾਂਗਾ')}, if it rains, I won't come.<br>${pa('ਲੈ ਆ')} bring · ${pa('ਦੁਕਾਨ')}, shop, is feminine.`,
  g:paBank([['<b>If it rains, I won\'t come.</b> (a man)','ਜੇ ਮੀਂਹ ਪਿਆ, ਤਾਂ ਮੈਂ ਨਹੀਂ ਆਵਾਂਗਾ।',['ਜੇ ਮੀਂਹ ਪਿਆ, ਪਰ ਮੈਂ ਨਹੀਂ ਆਵਾਂਗਾ।','ਜੇ ਮੀਂਹ ਪਿਆ, ਤਾਂ ਮੈਂ ਨਹੀਂ ਆਵਾਂਗੀ।','ਮੀਂਹ ਪਿਆ, ਕਿਉਂਕਿ ਮੈਂ ਨਹੀਂ ਆਵਾਂਗਾ।'],'ਜੇ … ਤਾਂ …; a man: ਆਵਾਂਗਾ.'],
   ['<b>If you\'re tired, sleep.</b> (to a friend)','ਜੇ ਤੂੰ ਥੱਕਿਆ ਹੈਂ, ਤਾਂ ਸੌਂ ਜਾ।',['ਜੇ ਤੂੰ ਥੱਕਿਆ ਹੈਂ, ਪਰ ਸੌਂ ਜਾ।','ਤੂੰ ਥੱਕਿਆ ਹੈਂ, ਕਿਉਂਕਿ ਸੌਂ ਜਾ।','ਜੇ ਤੂੰ ਥੱਕਿਆ ਹੈਂ, ਤਾਂ ਸੌਂ ਗਿਆ।'],'ਤਾਂ + a command.'],
   ['<b>If you need anything, tell me.</b> (to an elder)','ਜੇ ਤੁਹਾਨੂੰ ਕੁਝ ਚਾਹੀਦਾ ਹੈ, ਤਾਂ ਮੈਨੂੰ ਦੱਸੋ।',['ਜੇ ਤੁਸੀਂ ਕੁਝ ਚਾਹੀਦਾ ਹੋ, ਤਾਂ ਮੈਨੂੰ ਦੱਸੋ।','ਜੇ ਤੁਹਾਨੂੰ ਕੁਝ ਚਾਹੀਦਾ ਹੈ, ਤਾਂ ਮੈਨੂੰ ਦੱਸ।','ਜੇ ਤੁਹਾਨੂੰ ਕੁਝ ਚਾਹੀਦਾ ਹੈ, ਪਰ ਮੈਂ ਦੱਸੋ।'],'ਤੁਹਾਨੂੰ … ਚਾਹੀਦਾ; to an elder ਦੱਸੋ.'],
   ['<b>If there\'s time, we\'ll drink tea.</b>','ਜੇ ਸਮਾਂ ਹੋਇਆ, ਤਾਂ ਚਾਹ ਪੀਵਾਂਗੇ।',['ਜੇ ਸਮਾਂ ਹੋਇਆ, ਪਰ ਚਾਹ ਪੀਵਾਂਗੇ।','ਜੇ ਸਮਾਂ ਹੋਇਆ, ਤਾਂ ਚਾਹ ਪੀਤੀ।','ਸਮਾਂ ਹੋਇਆ, ਕਿਉਂਕਿ ਚਾਹ ਪੀਵਾਂਗੇ।'],'ਜੇ … ਤਾਂ.'],
   ['<b>If she comes, I\'ll be happy.</b> (a man)','ਜੇ ਉਹ ਆਵੇਗੀ, ਤਾਂ ਮੈਂ ਖ਼ੁਸ਼ ਹੋਵਾਂਗਾ।',['ਜੇ ਉਹ ਆਵੇਗਾ, ਤਾਂ ਮੈਂ ਖ਼ੁਸ਼ ਹੋਵਾਂਗਾ।','ਜੇ ਉਹ ਆਵੇਗੀ, ਪਰ ਮੈਂ ਖ਼ੁਸ਼ ਹੋਵਾਂਗਾ।','ਜੇ ਉਹ ਆਵੇਗੀ, ਤਾਂ ਮੈਨੂੰ ਖ਼ੁਸ਼ ਹੋਵਾਂਗਾ।'],'She: ਆਵੇਗੀ.'],
   ['<b>If the shop is open, bring milk.</b> (to a friend)','ਜੇ ਦੁਕਾਨ ਖੁੱਲ੍ਹੀ ਹੈ, ਤਾਂ ਦੁੱਧ ਲੈ ਆ।',['ਜੇ ਦੁਕਾਨ ਖੁੱਲ੍ਹੀ ਹੈ, ਪਰ ਦੁੱਧ ਲੈ ਆ।','ਜੇ ਦੁਕਾਨ ਖੁੱਲ੍ਹਾ ਹੈ, ਤਾਂ ਦੁੱਧ ਲੈ ਆ।','ਦੁਕਾਨ ਖੁੱਲ੍ਹੀ ਹੈ, ਕਿਉਂਕਿ ਦੁੱਧ ਲੈ ਆ।'],'ਦੁਕਾਨ is feminine: ਖੁੱਲ੍ਹੀ.']])},
 {n:'Because, so, but, when',t:`${pa('ਕਿਉਂਕਿ')} because · ${pa('ਇਸ ਲਈ')} so · ${pa('ਪਰ')} but · ${pa('ਜਦੋਂ')} when.<br>${pa('ਮੈਂ ਨਹੀਂ ਆਇਆ ਕਿਉਂਕਿ ਮੈਂ ਬਿਮਾਰ ਸੀ')}, I didn't come because I was ill.<br>${pa('ਅਸੀਂ ਖਾਵਾਂਗੇ')} we'll eat.`,
  g:paBank([[`${pa('ਮੈਂ ਨਹੀਂ ਆਇਆ ___ ਮੈਂ ਬਿਮਾਰ ਸੀ।')} (because)`,'ਕਿਉਂਕਿ',['ਇਸ ਲਈ','ਪਰ','ਤਾਂ'],'Because = ਕਿਉਂਕਿ.'],
   [`${pa('ਬਾਹਰ ਮੀਂਹ ਸੀ, ___ ਅਸੀਂ ਘਰ ਰਹੇ।')} (so)`,'ਇਸ ਲਈ',['ਕਿਉਂਕਿ','ਜੇ','ਜਦੋਂ'],'So = ਇਸ ਲਈ.'],
   [`${pa('ਖਾਣਾ ਚੰਗਾ ਸੀ, ___ ਠੰਢਾ ਸੀ।')} (but)`,'ਪਰ',['ਕਿਉਂਕਿ','ਇਸ ਲਈ','ਜੇ'],'But = ਪਰ.'],
   [`${pa('___ ਮੈਂ ਛੋਟਾ ਸੀ, ਅਸੀਂ ਪਿੰਡ ਵਿੱਚ ਰਹਿੰਦੇ ਸੀ।')} (when)`,'ਜਦੋਂ',['ਜੇ','ਕਿਉਂਕਿ','ਇਸ ਲਈ'],'When = ਜਦੋਂ.'],
   [`${pa('ਮੈਂ ਥੱਕ ਗਈ ਸੀ, ___ ਛੇਤੀ ਸੌਂ ਗਈ।')} (so)`,'ਇਸ ਲਈ',['ਕਿਉਂਕਿ','ਪਰ','ਜੇ'],'So = ਇਸ ਲਈ.'],
   [`${pa('ਮੈਨੂੰ ਪੰਜਾਬੀ ਸਮਝ ਆਉਂਦੀ ਹੈ, ___ ਬੋਲਣਾ ਔਖਾ ਹੈ।')} (but)`,'ਪਰ',['ਇਸ ਲਈ','ਕਿਉਂਕਿ','ਤਾਂ'],'But = ਪਰ.'],
   [`${pa('ਉਹ ਖ਼ੁਸ਼ ਹੈ ___ ਅੱਜ ਉਸ ਦਾ ਜਨਮ ਦਿਨ ਹੈ।')} (because)`,'ਕਿਉਂਕਿ',['ਇਸ ਲਈ','ਪਰ','ਜੇ'],'Because = ਕਿਉਂਕਿ.'],
   [`${pa('___ ਪਿਤਾ ਜੀ ਆਉਣਗੇ, ਅਸੀਂ ਰੋਟੀ ਖਾਵਾਂਗੇ।')} (when)`,'ਜਦੋਂ',['ਕਿਉਂਕਿ','ਪਰ','ਇਸ ਲਈ'],'When = ਜਦੋਂ.']])}]},
{id:'pc7b',s:'C',n:'C7b Two verbs together, and "can"',pre:['pc5b','pc6b'],enc:{pc5b:.4,pc6b:.4},chk:'You use five of these pairs in a talk with a relative.',kp:[
 {n:'A second verb adds a shade',t:`${pa('ਜਾਣਾ')}: done, or gone: ${pa('ਸੌਂ ਜਾ')} go to sleep · ${pa('ਉਹ ਚਲਾ ਗਿਆ')} he left.<br>${pa('ਲੈਣਾ')}: for yourself: ${pa('ਖਾ ਲੈ')} eat up.<br>${pa('ਦੇਣਾ')}: for someone else: ${pa('ਦੱਸ ਦਿਓ')} tell me.<br>${pa('ਪੈਣਾ')}: suddenly: ${pa('ਉਹ ਡਿੱਗ ਪਿਆ')} he fell down.`,
  g:paBank([['<b>He left.</b>','ਉਹ ਚਲਾ ਗਿਆ।',['ਉਹ ਚਲਾ ਲਿਆ।','ਉਹ ਚਲਾ ਦਿੱਤਾ।','ਉਸ ਨੇ ਚਲਾ ਗਿਆ।'],'ਚਲਾ ਗਿਆ = went away.'],
   ['<b>Go to sleep.</b> (to a child)','ਸੌਂ ਜਾ।',['ਸੌਂ ਗਿਆ।','ਸੌਂ ਦੇ।','ਸੌਂ ਪਿਆ।'],'ਸੌਂ ਜਾਣਾ = go to sleep.'],
   ['<b>Eat up.</b> (to a friend)','ਖਾ ਲੈ।',['ਖਾ ਦੇ।','ਖਾ ਪੈ।','ਖਾ ਲਿਆ।'],'ਲੈਣਾ: for yourself.'],
   ['<b>Tell me.</b> (to an elder)','ਮੈਨੂੰ ਦੱਸ ਦਿਓ।',['ਮੈਨੂੰ ਦੱਸ ਲਓ।','ਮੈਨੂੰ ਦੱਸ ਜਾਓ।','ਮੈਨੂੰ ਦੱਸ ਦੇ।'],'ਦੇਣਾ: for someone else.'],
   ["<b>I've done the work.</b> (for you)",'ਮੈਂ ਕੰਮ ਕਰ ਦਿੱਤਾ।',['ਮੈਂ ਕੰਮ ਕਰ ਗਿਆ।','ਮੈਂ ਕੰਮ ਕਰ ਦਿੱਤੀ।','ਮੈਂ ਕੰਮ ਕਰ ਪਿਆ।'],'ਕਰ ਦਿੱਤਾ; ਕੰਮ is masculine.'],
   ['<b>The child fell down.</b>','ਬੱਚਾ ਡਿੱਗ ਪਿਆ।',['ਬੱਚਾ ਡਿੱਗ ਲਿਆ।','ਬੱਚਾ ਡਿੱਗ ਦਿੱਤਾ।','ਬੱਚੇ ਨੇ ਡਿੱਗ ਪਿਆ।'],'ਪੈਣਾ: something sudden.'],
   ['<b>Sit down.</b> (to an elder)','ਬੈਠ ਜਾਓ ਜੀ।',['ਬੈਠ ਲਓ ਜੀ।','ਬੈਠ ਦਿਓ ਜੀ।','ਬੈਠ ਜਾ।'],'ਬੈਠ ਜਾਣਾ = sit down.'],
   ['<b>The milk has run out.</b>','ਦੁੱਧ ਮੁੱਕ ਗਿਆ।',['ਦੁੱਧ ਮੁੱਕ ਲਿਆ।','ਦੁੱਧ ਮੁੱਕ ਦਿੱਤਾ।','ਦੁੱਧ ਮੁੱਕ ਗਈ।'],'It happened on its own: ਜਾਣਾ.']])},
 {n:'Can: ਸਕਣਾ',t:`Stem + ${pa('ਸਕਣਾ')}: ${pa('ਮੈਂ ਪੰਜਾਬੀ ਬੋਲ ਸਕਦਾ ਹਾਂ')}, I can speak Punjabi (a man) · ${pa('ਤੁਸੀਂ ਆ ਸਕਦੇ ਹੋ?')} can you come? · ${pa('ਮੈਂ ਨਹੀਂ ਆ ਸਕਦਾ')} I can't come.`,
  g:paBank([['<b>I can speak Punjabi.</b> (a man)','ਮੈਂ ਪੰਜਾਬੀ ਬੋਲ ਸਕਦਾ ਹਾਂ।',['ਮੈਂ ਪੰਜਾਬੀ ਬੋਲਣਾ ਸਕਦਾ ਹਾਂ।','ਮੈਂ ਪੰਜਾਬੀ ਬੋਲ ਸਕਦੀ ਹਾਂ।','ਮੈਨੂੰ ਪੰਜਾਬੀ ਬੋਲ ਸਕਦਾ ਹੈ।'],'Stem ਬੋਲ + ਸਕਦਾ ਹਾਂ.'],
   ['<b>I can speak Punjabi.</b> (a woman)','ਮੈਂ ਪੰਜਾਬੀ ਬੋਲ ਸਕਦੀ ਹਾਂ।',['ਮੈਂ ਪੰਜਾਬੀ ਬੋਲ ਸਕਦਾ ਹਾਂ।','ਮੈਂ ਪੰਜਾਬੀ ਬੋਲਦੀ ਸਕਦੀ ਹਾਂ।','ਮੈਂ ਪੰਜਾਬੀ ਬੋਲ ਸਕਦੀ ਹੈ।'],'A woman: ਸਕਦੀ.'],
   ['<b>Can you come tomorrow?</b> (to an elder)','ਤੁਸੀਂ ਕੱਲ੍ਹ ਆ ਸਕਦੇ ਹੋ?',['ਤੁਸੀਂ ਕੱਲ੍ਹ ਆਉਣਾ ਸਕਦੇ ਹੋ?','ਤੁਸੀਂ ਕੱਲ੍ਹ ਆ ਸਕਦਾ ਹੈ?','ਤੂੰ ਕੱਲ੍ਹ ਆ ਸਕਦੇ ਹੋ?'],'ਤੁਸੀਂ: ਸਕਦੇ ਹੋ.'],
   ["<b>I can't come.</b> (a man)",'ਮੈਂ ਨਹੀਂ ਆ ਸਕਦਾ।',['ਮੈਂ ਨਹੀਂ ਆਉਣਾ ਸਕਦਾ।','ਮੈਂ ਨਹੀਂ ਆ ਸਕਦੀ।','ਮੈਨੂੰ ਨਹੀਂ ਆ ਸਕਦਾ।'],'ਨਹੀਂ + stem + ਸਕਦਾ.'],
   ['<b>He can read.</b>','ਉਹ ਪੜ੍ਹ ਸਕਦਾ ਹੈ।',['ਉਹ ਪੜ੍ਹਨਾ ਸਕਦਾ ਹੈ।','ਉਸ ਨੂੰ ਪੜ੍ਹ ਸਕਦਾ ਹੈ।','ਉਹ ਪੜ੍ਹ ਸਕਦੀ ਹੈ।'],'Stem ਪੜ੍ਹ + ਸਕਦਾ ਹੈ.'],
   ['<b>We can go.</b> (a mixed group)','ਅਸੀਂ ਜਾ ਸਕਦੇ ਹਾਂ।',['ਅਸੀਂ ਜਾਣਾ ਸਕਦੇ ਹਾਂ।','ਅਸੀਂ ਜਾ ਸਕਦਾ ਹਾਂ।','ਸਾਨੂੰ ਜਾ ਸਕਦੇ ਹਾਂ।'],'ਅਸੀਂ: ਸਕਦੇ ਹਾਂ.'],
   ['<b>Can you hear?</b> (to a friend, a boy)','ਤੂੰ ਸੁਣ ਸਕਦਾ ਹੈਂ?',['ਤੂੰ ਸੁਣਨਾ ਸਕਦਾ ਹੈਂ?','ਤੂੰ ਸੁਣ ਸਕਦੇ ਹੋ?','ਤੈਨੂੰ ਸੁਣ ਸਕਦਾ ਹੈ?'],'ਤੂੰ: ਸਕਦਾ ਹੈਂ.'],
   ['<b>They can help.</b>','ਉਹ ਮਦਦ ਕਰ ਸਕਦੇ ਹਨ।',['ਉਹ ਮਦਦ ਕਰਨਾ ਸਕਦੇ ਹਨ।','ਉਹ ਮਦਦ ਕਰ ਸਕਦਾ ਹਨ।','ਉਹ ਮਦਦ ਕਰ ਸਕਦੇ ਹੋ।'],'They: ਸਕਦੇ ਹਨ.']])}]},
// ===== READING: sentences and texts =====
{id:'pr3',s:'R',n:'R3 Words to watch',pre:['pr3f','pr3h','pc5'],enc:{pr3f:.3,pr3g:.3,pr3e:.3,pr3d:.3,pr3c:.3,pr3b:.3,pr3a:.3},kp:[
 {n:'Words with two jobs',t:`${pa('ਕੱਲ੍ਹ')} is yesterday or tomorrow. ${pa('ਬੱਸ')} is a bus, or "just, enough". ${pa('ਪਤਾ')} is "known", or an address. ${pa('ਗੱਡੀ')} is a car or a train.`,
  g:paBank([[`${pa('ਕੱਲ੍ਹ ਮਿਲਾਂਗੇ')}: what is ${pa('ਕੱਲ੍ਹ')} here?`,'tomorrow',['yesterday','today','now'],'ਮਿਲਾਂਗੇ is future.'],[`${pa('ਕੱਲ੍ਹ ਮੀਂਹ ਪਿਆ')}: what is ${pa('ਕੱਲ੍ਹ')} here?`,'yesterday',['tomorrow','today','later'],'ਪਿਆ is past.'],
   [`${pa('ਬੱਸ, ਹੋਰ ਨਹੀਂ')}: what is ${pa('ਬੱਸ')} here?`,"that's enough",['the bus','sit down','one more'],'ਬੱਸ = enough; ਹੋਰ = more.'],[`${pa('ਬੱਸ ਦੇਰ ਨਾਲ ਆਈ')}: what is ${pa('ਬੱਸ')} here?`,'the bus',['enough','only','the road'],'It "came late".'],
   [`${pa('ਤੁਹਾਡਾ ਪਤਾ ਕੀ ਹੈ?')}: what is ${pa('ਪਤਾ')} here?`,'address',['known','leaf','name'],'"What is your address?"'],[`${pa('ਮੈਨੂੰ ਪਤਾ ਹੈ')}: what is ${pa('ਪਤਾ')} here?`,'known: "I know"',['address: "my address"','leaf: "my leaf"','needed: "I need it"'],'ਮੈਨੂੰ ਪਤਾ ਹੈ = I know.'],
   [`${pa('ਖਾਣਾ ਗਰਮ ਹੈ')}: what is ${pa('ਖਾਣਾ')} here?`,'the food',['to eat','the kitchen','he eats'],'Here it is a noun.'],[`${pa('ਮੈਨੂੰ ਖਾਣਾ ਚਾਹੀਦਾ ਹੈ ਕਿਉਂਕਿ ਭੁੱਖ ਲੱਗੀ ਹੈ')}: what is wanted?`,'food',['sleep','water','money'],'ਭੁੱਖ = hunger.']])},
 {n:'All the words, mixed',t:`Words from R3a to R3i, both ways.`,g:()=>paVocabItem(pick(PV),R(0,3),PV)}]},
{id:'pr4',s:'R',n:'R4 Sentences and short stories',pre:['pr3','pc2'],enc:{pr3:.6,pc2:.3},chk:"You read a children's story page aloud and say what happened.",kp:[
 {n:'Short texts',chunk:4,t:`Read it all aloud first, then answer.`,
  g:paBank([['ਮੈਂ ਰੋਜ਼ ਸਵੇਰੇ ਚਾਹ ਪੀਂਦਾ ਹਾਂ।','What does he say?','He drinks tea every morning',['He drank tea this morning','He never drinks tea in the morning','He makes tea every evening']],
   ['ਮੇਰੀ ਭੈਣ ਦਿੱਲੀ ਵਿੱਚ ਰਹਿੰਦੀ ਹੈ।','Who lives in Delhi?','My sister',['My brother','My mother','My friend']],
   ['ਬੱਚੇ ਬਾਹਰ ਖੇਡ ਰਹੇ ਹਨ।','What are the children doing?','Playing outside',['Eating outside','Sleeping inside','Going to school']],
   ['ਕੱਲ੍ਹ ਅਸੀਂ ਮਾਮਾ ਜੀ ਦੇ ਘਰ ਜਾਵਾਂਗੇ।','When is the visit?','Tomorrow',['Yesterday','Today','Next week']],
   ['ਅਮਨ ਛੇ ਵਜੇ ਉੱਠਦਾ ਹੈ। ਉਹ ਰੋਟੀ ਖਾਂਦਾ ਹੈ ਅਤੇ ਬੱਸ ਵਿੱਚ ਕੰਮ ਤੇ ਜਾਂਦਾ ਹੈ।','How does Aman get to work?','By bus',['On foot','By car','By train']],
   ['ਅੱਜ ਐਤਵਾਰ ਹੈ। ਮਾਂ ਰਸੋਈ ਵਿੱਚ ਹੈ। ਪਿਤਾ ਜੀ ਅਖ਼ਬਾਰ ਪੜ੍ਹ ਰਹੇ ਹਨ।','What is Dad doing?','Reading the newspaper',['Cooking in the kitchen','Watching television','Sleeping in his room']],
   ['ਕੱਲ੍ਹ ਬਹੁਤ ਮੀਂਹ ਪਿਆ। ਸੜਕ ਉੱਤੇ ਪਾਣੀ ਸੀ, ਇਸ ਲਈ ਬੱਚੇ ਸਕੂਲ ਨਹੀਂ ਗਏ।',"Why didn't the children go to school?",'There was water on the road',['They were ill at home','It was a holiday','The bus came late']],
   ['ਸਿਮਰਨ ਨੇ ਦੁਕਾਨ ਤੋਂ ਦੁੱਧ ਅਤੇ ਚੌਲ ਲਏ, ਪਰ ਖੰਡ ਭੁੱਲ ਗਈ।','What did Simran forget?','Sugar',['Milk','Rice','Money']],
   ['ਮੇਰੇ ਨਾਨਾ ਜੀ ਪਿੰਡ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ। ਉਨ੍ਹਾਂ ਕੋਲ ਦੋ ਕੁੱਤੇ ਅਤੇ ਇੱਕ ਘੋੜਾ ਹੈ।','What animals does Nana ji have?','Two dogs and a horse',['A dog and two horses','Two cats and a horse','Two dogs and a cat']],
   ['ਮੈਂ ਬੱਸ ਦੀ ਉਡੀਕ ਕੀਤੀ, ਪਰ ਬੱਸ ਨਹੀਂ ਆਈ। ਮੇਰਾ ਭਰਾ ਗੱਡੀ ਲੈ ਕੇ ਆ ਗਿਆ।','How did it end?','My brother came with the car',['The bus came in the end','I walked all the way home','My brother came on the bus']],
   ['ਦਾਦੀ ਜੀ ਨੂੰ ਬੁਖ਼ਾਰ ਸੀ। ਮੈਂ ਦਵਾਈ ਲੈ ਆਈ। ਹੁਣ ਉਹ ਠੀਕ ਹਨ।','How is Grandma now?','Better',['Still ill with a fever','Waiting for medicine','In a hospital']],
   ['ਚਾਚਾ ਜੀ ਦਾ ਵਿਆਹ ਅਗਲੇ ਮਹੀਨੇ ਹੈ। ਮੈਨੂੰ ਨਵੇਂ ਕੱਪੜੇ ਚਾਹੀਦੇ ਹਨ।','Why are new clothes needed?',"For Chacha ji's wedding",["For Chacha ji's birthday",'For a new job','For the winter']]].map(([h,q,a,w])=>[`${pa(h)}<br><b>${q}</b>`,a,w,`${pa(h)}<br>${rm(paRom(h))}`]))}]},
{id:'pr5',s:'R',n:'R5 Signs and messages',pre:['pr4','pc5b'],enc:{pr4:.6,pc5b:.3},chk:'You read and answer a family message in Gurmukhi.',kp:[
 {n:'Signs',t:`Signs use some formal words. These turn up everywhere.`,
  g:paBank([['ਬੰਦ','Closed',['Open','Push','Free']],['ਖੁੱਲ੍ਹਾ','Open',['Closed','Pull','Full']],['ਬੱਸ ਅੱਡਾ','Bus station',['Train station','Taxi stand','Car park']],['ਪੀਣ ਵਾਲਾ ਪਾਣੀ','Drinking water',['Hot water','No water here','Washroom']],['ਹਸਪਤਾਲ','Hospital',['Hotel','School','Police station']],['ਜੀ ਆਇਆਂ ਨੂੰ','Welcome',['Goodbye','Caution','Thank you']],['ਧਿਆਨ ਨਾਲ','Take care',['Keep left','Come in','No entry']],['ਪੰਜਾਬ ਪੁਲਿਸ','Punjab Police',['Punjab Roadways','Punjab Bank','Punjab School']],['ਅੰਦਰ ਆਉਣਾ ਮਨ੍ਹਾ ਹੈ','No entry',['Entrance','Exit','No parking']]].map(([h,e,w])=>[`What does this sign say? ${pa(h)}`,e,w,`${pa(h)} (${rm(paRom(h))}) = ${e}.`]))},
 {n:'Family messages',half:[`Messages are short and often drop the subject.<br>${pa('ਖਾ ਲਈ')} have eaten (${pa('ਰੋਟੀ')}) · ${pa('ਕੇ')} after doing: ${pa('ਪਹੁੰਚ ਕੇ')}, after arriving.`,`Messages are short and often drop the subject.`],t:`Messages are short and often drop the subject.`,
  g:paBank([['ਕਦੋਂ ਆ ਰਹੇ ਹੋ?','When are you coming?',['Where are you going?','Why did you come?','Are you coming?']],['ਰੋਟੀ ਖਾ ਲਈ?','Have you eaten?',['What did you eat?','Shall I make roti?','Who ate the roti?']],['ਘਰ ਪਹੁੰਚ ਗਏ?','Did you get home?',['Are you leaving home?','When will you get home?','Who is at home?']],['ਪਹੁੰਚ ਕੇ ਫ਼ੋਨ ਕਰੀਂ','Phone me when you get there',["Don't phone me today",'I will phone you later','Phone me before you leave']],['ਜਨਮ ਦਿਨ ਮੁਬਾਰਕ!','Happy birthday!',['Happy new year!','Get well soon!','Congratulations on the wedding!']],['ਸਭ ਠੀਕ ਹੈ?','Is everything okay?',['Everything is fine.','What happened?','Who is there?']],['ਦਾਦੀ ਜੀ ਠੀਕ ਨਹੀਂ ਹਨ','Grandma is not well',['Grandma is fine now','Grandma is not at home','Grandma did not call']],['ਅੱਜ ਰਾਤ ਰੋਟੀ ਸਾਡੇ ਘਰ ਖਾਇਓ','Eat at ours tonight',['We will eat at yours tonight','We ate out last night','Bring food to ours tonight']],['ਆਪਣਾ ਖ਼ਿਆਲ ਰੱਖੀਂ','Look after yourself',['Look after the house','Think about it','Remember me']]].map(([h,e,w])=>[`${pa(h)}<br>What does it mean?`,e,w,`${pa(h)} (${rm(paRom(h))}) = ${e}.`]))},
 {n:'Numbers',t:`${pa('੦ ੧ ੨ ੩ ੪ ੫ ੬ ੭ ੮ ੯')} are 0 to 9. In words: ${pa('ਇੱਕ')} 1 · ${pa('ਦੋ')} 2 · ${pa('ਤਿੰਨ')} 3 · ${pa('ਚਾਰ')} 4 · ${pa('ਪੰਜ')} 5 · ${pa('ਛੇ')} 6 · ${pa('ਸੱਤ')} 7 · ${pa('ਅੱਠ')} 8 · ${pa('ਨੌਂ')} 9 · ${pa('ਦਸ')} 10 · ${pa('ਸੌ')} 100.`,
  g:()=>{const N=[['ਇੱਕ','1'],['ਦੋ','2'],['ਤਿੰਨ','3'],['ਚਾਰ','4'],['ਪੰਜ','5'],['ਛੇ','6'],['ਸੱਤ','7'],['ਅੱਠ','8'],['ਨੌਂ','9'],['ਦਸ','10'],['ਸੌ','100']],p=pick(N);if(Math.random()<.6)return paQ(`What number is ${pa(p[0])}?`,p[1],N.map(x=>x[1]),[`${pa(p[0])} (${rm(paRom(p[0]))}) = ${p[1]}.`]);return lgDigitQ()}}]},
{id:'pr6',s:'R',n:'R6 Paragraphs',pre:['pr5','pc7'],enc:{pr5:.6,pc7:.3},chk:'You read a short Punjabi article and tell a relative what it said.',kp:[
 {n:'Paragraphs',t:`Read once for the gist, then answer.`,
  ...(()=>{const P=[['ਮੇਰਾ ਨਾਂ ਸਿਮਰਨ ਹੈ। ਮੈਂ ਲੰਡਨ ਵਿੱਚ ਰਹਿੰਦੀ ਹਾਂ ਅਤੇ ਇੱਕ ਹਸਪਤਾਲ ਵਿੱਚ ਕੰਮ ਕਰਦੀ ਹਾਂ। ਮੇਰਾ ਘਰਵਾਲਾ ਸਕੂਲ ਵਿੱਚ ਪੜ੍ਹਾਉਂਦਾ ਹੈ। ਸਾਡੇ ਦੋ ਬੱਚੇ ਹਨ।',[['Where does Simran work?','In a hospital',['In a school','In a shop','At home']],["What does her husband do?",'He teaches',['He is a doctor','He drives a bus','He has a shop']],['How many children do they have?','Two',['One','Three','None']]]],
    ['ਸਾਡਾ ਪਿੰਡ ਛੋਟਾ ਹੈ। ਪਿੰਡ ਵਿੱਚ ਇੱਕ ਸਕੂਲ ਅਤੇ ਦੋ ਦੁਕਾਨਾਂ ਹਨ। ਹਸਪਤਾਲ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਲੋਕ ਸ਼ਹਿਰ ਜਾਂਦੇ ਹਨ।',[['What does the village have?','A school and two shops',['Two schools and a shop','A school and a hospital','Only two shops']],['Why do people go to the city?','There is no hospital in the village',['There is no school in the village','There is more work in the city','The shops in the village are dear']],['What is the village like?','Small',['Old','Big','New']]]],
    ['ਜਦੋਂ ਮੈਂ ਛੋਟੀ ਸੀ, ਮੇਰੀ ਨਾਨੀ ਮੈਨੂੰ ਰੋਜ਼ ਰਾਤ ਨੂੰ ਕਹਾਣੀ ਸੁਣਾਉਂਦੀ ਸੀ। ਹੁਣ ਮੈਂ ਆਪਣੀ ਧੀ ਨੂੰ ਉਹੀ ਕਹਾਣੀਆਂ ਸੁਣਾਉਂਦੀ ਹਾਂ।',[['Who used to tell the stories?','Her grandmother',['Her mother','Her father','Her sister']],['When were they told?','Every night',['Every morning','On Sundays','In the holidays']],['Who hears them now?','Her daughter',['Her son','Her grandmother','Her brother']]]]];
   const gi=n=>{const p=P[n/3|0],x=p[1][n%3];return mcq(`${pa(p[0])}<br><b>${x[0]}</b>`,x[1],x[2],[`${rm(paRom(p[0]))}`])};return {items:P.flatMap((_,i)=>[i*3,i*3+1,i*3+2]),chunk:3,cover:1,gi,g:()=>gi(R(0,P.length*3-1))}})()}]},
// ===== WRITING =====
{id:'pw1',s:'W',n:'W1 Letters by hand',pre:['pr1f'],enc:{pr1f:.5},chk:'You write all the letters from memory in under 5 minutes.',kp:[
 {n:'Look-alike letters',t:`Write the letter, then draw the top line. These differ by one stroke: ${PA_LOOK.map(p=>pa(p.join(' / '))).join(' · ')}`,
  g:()=>{const p=pick(PA_LOOK),i=R(0,1),l=LS(p[i])[0],o=LS(p[1-i])[0];return mcq(`Which letter says ${rm(l[1])} (${l[2]})?`,l[0],[o[0],...lgNear(l,L_ALL.filter(x=>!L_NUK.includes(x))).map(x=>x[0]).filter(x=>x!==o[0])].slice(0,3),[`${rm(l[1])} = ${pa(l[0])}. ${pa(o[0])} is ${rm(o[1])}.`],{it:l[0]})}},
 {n:'Gurmukhi digits',t:`${pa('੦ ੧ ੨ ੩ ੪ ੫ ੬ ੭ ੮ ੯')} = 0 to 9.`,
  g:()=>{const n=R(10,2999),g=String(n).split('').map(lgDigit).join(''),sw=s=>{const a=[...s],i=R(0,a.length-2);[a[i],a[i+1]]=[a[i+1],a[i]];return a.join('')},rep=s=>{const a=[...s],i=R(0,a.length-1);a[i]=lgDigit((a[i].codePointAt(0)-0xA66+R(1,8))%10);return a.join('')};
   return paQ(`Write ${n} in Gurmukhi digits.`,g,[sw(g),rep(g),rep(g),rep(sw(g))],[`${String(n).split('').map((d,i)=>d+' = '+pa([...g][i])).join(', ')}.`])}}]},
{id:'pw1b',s:'W',n:'W1b Typing short words',pre:['pr2'],enc:{pr2:.4},chk:'You type 10 short words without looking for the keys.',kp:[
 {n:'Short words',form:1,half:[`Type the word you see in romanised letters. The short ${rm('a')} has no sign.<br>${pa('ਪਾਣੀ')} ${rm('pāṇī')} water · ${pa('ਕੁੜੀ')} ${rm('kuṛī')} girl · ${pa('ਦਾਲ')} ${rm('dāl')} dal · ${pa('ਰੋਟੀ')} ${rm('roṭī')} roti · ${pa('ਚਾਬੀ')} ${rm('chābī')} key · ${pa('ਕੇਲਾ')} ${rm('kelā')} banana · ${pa('ਮਾਮਾ')} ${rm('māmā')} mum's brother`,`Type the word you see in romanised letters. The short ${rm('a')} has no sign.<br>${pa('ਨਦੀ')} ${rm('nadī')} river · ${pa('ਕੌਣ')} ${rm('kauṇ')} who · ${pa('ਮੇਰਾ')} ${rm('merā')} my · ${pa('ਦਿਨ')} ${rm('din')} day · ${pa('ਰਾਤ')} ${rm('rāt')} night · ${pa('ਕਿਤਾਬ')} ${rm('kitāb')} book · ${pa('ਟੋਪੀ')} ${rm('ṭopī')} hat`],t:`Type the word you see in romanised letters: ${rm('din')} is ${pa('ਦਿਨ')}, and ${rm('dāl')} is ${pa('ਦਾਲ')}. The short ${rm('a')} has no sign.`,
  items:PA_EASY,cover:1,gi:w=>lgRomTypeQ(w),g:()=>lgRomTypeQ(pick(PA_EASY))}]},
{id:'pw2',s:'W',n:'W2 Typing',pre:['pr2f','pr2g','pw1b'],enc:{pr2f:.5,pw1b:.3},chk:'You type a 3-line message to a relative in Gurmukhi without help.',kp:[
 {n:'From the sound',form:1,t:`Type the word you see in romanised letters. A grave accent (${rm('à')}) at the start means a tone letter: ${rm('kàr')} is ${pa('ਘਰ')}.`,
  g:()=>lgRomTypeQ(pick(lgMine([...PA_WORDS,...PA_SILENT,...PV.map(x=>x[0])].filter((x,i,a)=>typeof x==='string'&&a.indexOf(x)===i&&!/਼/.test(x)))))},
 {n:'From the meaning',mix:true,pre:['pr3c','pr3d'],t:`Type the Punjabi word for the English.`,
  g:()=>{const v=pick(lgMine(VW('ਮਾਂ|ਭਰਾ|ਭੈਣ|ਧੀ|ਦੋਸਤ|ਬੱਚਾ|ਮੁੰਡਾ|ਕੁੜੀ|ਘਰ|ਕਮਰਾ|ਰਸੋਈ|ਪਾਣੀ|ਦੁੱਧ|ਚਾਹ|ਰੋਟੀ|ਚੌਲ|ਦਾਲ|ਖੰਡ|ਲੂਣ|ਮਿਠਾਈ')));return txt(`Type the Punjabi for <b>${lgAsk(v[1],v[0])}</b>`,v[0],[`${v[1]} = ${pa(v[0])} (${rm(paRom(v[0]))}).`],{loose:true,alt:lgAlt(v,PV),ph:'type in Punjabi'})}}]},
{id:'pw3',s:'W',n:'W3 Dictation',pre:['pr3d','pl2','pw2'],enc:{pr3d:.4,pl2:.4,pw2:.5},chk:'You write down 10 spoken sentences with at most 1 spelling mistake each.',kp:[
 {n:'Words',half:[`Listen, then type the word. Watch the addak ${pa('ੱ')} and the tone letters.<br>${pa('ਸਕੂਲ')} school · ${pa('ਕੁਰਸੀ')} chair`,`Listen, then type the word. Watch the addak ${pa('ੱ')} and the tone letters.<br>${pa('ਦੁਕਾਨ')} shop · ${pa('ਪੰਜਾਬੀ')} Punjabi · ${pa('ਕਿਤਾਬ')} book`],t:`Listen, then type the word. Watch the addak ${pa('ੱ')} and the tone letters.`,
  ...(()=>{const gi=i=>{const w=PA_DICT_W[i];return txt(sayQ([[i%2?'m':'f',w]],'Type what you hear.'),w,[`${pa(w)} (${rm(paRom(w))}).`],{loose:true,ph:'type in Punjabi'})};return {items:PA_DICT_W.map((_,i)=>i),cover:1,gi,g:()=>gi(R(0,PA_DICT_W.length-1))}})()},
 {n:'Short sentences',pre:['pc4b'],half:[`Whole sentences now.<br>${pa('ਮੈਨੂੰ ਨਹੀਂ ਪਤਾ')} I don't know · ${pa('ਮਿਲਾਂਗੇ')} we'll meet · ${pa('ਆਓਗੇ')} you will come`,`Whole sentences now.<br>${pa('ਮੀਂਹ')} rain, ${pa('ਮੀਂਹ ਪਿਆ')} it rained · ${pa('ਡਾਕਟਰ')} doctor · ${pa('ਸਿੱਖ ਰਹੇ ਹਾਂ')} are learning · ${pa('ਠੰਢੀ ਹੋ ਗਈ')} has gone cold · ${pa('ਦੇਰ ਨਾਲ')} late`],t:`Whole sentences now.`,
  ...(()=>{const gi=i=>{const w=PA_DICT_S[i];return txt(sayQ([[i%2?'m':'f',w]],'Type what you hear.'),w,[`${pa(w)} (${rm(paRom(w))}).`],{loose:true,ph:'type in Punjabi'})};return {items:PA_DICT_S.map((_,i)=>i),cover:1,gi,g:()=>gi(R(0,PA_DICT_S.length-1))}})()}]},
{id:'pw4',s:'W',n:'W4 Translation',pre:['pc3','pc5b','pw2'],enc:{pc3:.4,pc5b:.4,pw2:.3},kp:[
 {n:'English to Punjabi',t:`Say it aloud, then choose. Watch the endings, and ${pa('ਨੇ')}.`,g:()=>asQ(pick([genC1,genC4,genC5t,genC5i])())},
 {n:"Phrases that don't go word for word",t:`${pa('ਮੈਨੂੰ ਪੰਜਾਬੀ ਆਉਂਦੀ ਹੈ')}, I know Punjabi: "Punjabi comes to me".<br>${pa('ਮੈਨੂੰ ਠੰਢ ਲੱਗ ਰਹੀ ਹੈ')}, I'm cold: "cold is touching me".<br>${pa('ਦੇਰ')}, ${pa('ਯਾਦ')}, ${pa('ਸਮਝ')} and ${pa('ਉਮਰ')} are feminine.`,
  g:paBank([['<b>I know Punjabi.</b>','ਮੈਨੂੰ ਪੰਜਾਬੀ ਆਉਂਦੀ ਹੈ।',['ਮੈਂ ਪੰਜਾਬੀ ਆਉਂਦੀ ਹਾਂ।','ਮੈਨੂੰ ਪੰਜਾਬੀ ਆਉਂਦਾ ਹੈ।','ਮੇਰੀ ਪੰਜਾਬੀ ਆਉਂਦੀ ਹੈ।'],'"Punjabi comes to me"; ਪੰਜਾਬੀ is feminine.'],
   ["<b>I'm cold.</b>",'ਮੈਨੂੰ ਠੰਢ ਲੱਗ ਰਹੀ ਹੈ।',['ਮੈਂ ਠੰਢਾ ਹਾਂ।','ਮੈਨੂੰ ਠੰਢ ਲੱਗ ਰਿਹਾ ਹੈ।','ਮੇਰਾ ਠੰਢ ਲੱਗ ਰਹੀ ਹੈ।'],'ਠੰਢ is feminine: ਰਹੀ.'],
   ["<b>I'm late.</b>",'ਮੈਨੂੰ ਦੇਰ ਹੋ ਗਈ।',['ਮੈਂ ਦੇਰ ਹਾਂ।','ਮੈਨੂੰ ਦੇਰ ਹੋ ਗਿਆ।','ਮੈਂ ਦੇਰ ਹੋ ਗਈ।'],'"Lateness happened to me"; ਦੇਰ is feminine.'],
   ['<b>I miss you.</b> (to a friend)','ਮੈਨੂੰ ਤੇਰੀ ਯਾਦ ਆਉਂਦੀ ਹੈ।',['ਮੈਂ ਤੈਨੂੰ ਯਾਦ ਹਾਂ।','ਮੈਨੂੰ ਤੇਰਾ ਯਾਦ ਆਉਂਦਾ ਹੈ।','ਤੈਨੂੰ ਮੇਰੀ ਯਾਦ ਆਉਂਦੀ ਹੈ।'],'"Your memory comes to me".'],
   ['<b>What happened?</b>','ਕੀ ਹੋਇਆ?',['ਕੀ ਹੈ?','ਕੌਣ ਹੋਇਆ?','ਕੀ ਹੋਵੇਗਾ?'],'ਹੋਇਆ = happened.'],
   ["<b>It doesn't matter.</b>",'ਕੋਈ ਗੱਲ ਨਹੀਂ।',['ਗੱਲ ਨਹੀਂ ਹੈ।','ਕੋਈ ਨਹੀਂ ਹੈ।','ਕੀ ਗੱਲ ਹੈ?'],'"No matter": also "you\'re welcome".'],
   ["<b>I don't understand.</b>",'ਮੈਨੂੰ ਸਮਝ ਨਹੀਂ ਆਉਂਦੀ।',['ਮੈਂ ਸਮਝ ਨਹੀਂ ਆਉਂਦੀ।','ਮੈਨੂੰ ਸਮਝ ਨਹੀਂ ਆਉਂਦਾ।','ਮੇਰੀ ਸਮਝ ਨਹੀਂ ਹੈ।'],'ਸਮਝ is feminine: ਆਉਂਦੀ.'],
   ['<b>How old are you?</b> (to a child)','ਤੇਰੀ ਉਮਰ ਕਿੰਨੀ ਹੈ?',['ਤੂੰ ਕਿੰਨਾ ਪੁਰਾਣਾ ਹੈਂ?','ਤੇਰਾ ਉਮਰ ਕਿੰਨਾ ਹੈ?','ਤੂੰ ਕਿੰਨੀ ਉਮਰ ਹੈਂ?'],'"How much is your age?"; ਉਮਰ is feminine.']])}]},
{id:'pw5',s:'W',n:'W5 Fix the mistake',pre:['pc4d','pc6','pw4'],enc:{pc4d:.4,pc5b:.4,pw4:.5},chk:'A relative reads 5 sentences you wrote and finds no grammar mistakes.',kp:[
 {n:'Spot and fix the mistake',t:`Each sentence has <b>one</b> mistake. Pick the corrected version.<br>${pa('ਕਿੱਥੇ ਜਾ ਰਹੇ ਹੋ')} where are you going`,
  g:paBank([['ਮੈਂ ਨੇ ਰੋਟੀ ਖਾਧੀ।','ਮੈਂ ਰੋਟੀ ਖਾਧੀ।',['ਮੈਂ ਨੇ ਰੋਟੀ ਖਾਧਾ।','ਮੈਨੂੰ ਰੋਟੀ ਖਾਧੀ।'],'ਮੈਂ never takes ਨੇ.'],
   ['ਮੇਰਾ ਭੈਣ ਡਾਕਟਰ ਹੈ।','ਮੇਰੀ ਭੈਣ ਡਾਕਟਰ ਹੈ।',['ਮੇਰੇ ਭੈਣ ਡਾਕਟਰ ਹੈ।','ਮੇਰੀ ਭੈਣ ਡਾਕਟਰ ਹਨ।'],'ਭੈਣ is feminine: ਮੇਰੀ.'],
   ['ਤੁਸੀਂ ਕਿੱਥੇ ਜਾ ਰਿਹਾ ਹੈ?','ਤੁਸੀਂ ਕਿੱਥੇ ਜਾ ਰਹੇ ਹੋ?',['ਤੁਸੀਂ ਕਿੱਥੇ ਜਾ ਰਿਹਾ ਹੋ?','ਤੁਸੀਂ ਕਿੱਥੇ ਜਾ ਰਹੇ ਹਨ?'],'ਤੁਸੀਂ: ਰਹੇ ਹੋ.'],
   ['ਮੈਨੂੰ ਚਾਹ ਚਾਹੀਦਾ ਹੈ।','ਮੈਨੂੰ ਚਾਹ ਚਾਹੀਦੀ ਹੈ।',['ਮੈਂ ਚਾਹ ਚਾਹੀਦੀ ਹਾਂ।','ਮੈਨੂੰ ਚਾਹ ਚਾਹੀਦੇ ਹਨ।'],'ਚਾਹ is feminine: ਚਾਹੀਦੀ.'],
   ['ਉਹ ਕਮਰਾ ਵਿੱਚ ਹੈ।','ਉਹ ਕਮਰੇ ਵਿੱਚ ਹੈ।',['ਉਹ ਕਮਰੀ ਵਿੱਚ ਹੈ।','ਉਹ ਕਮਰਾ ਵਿੱਚ ਹਨ।'],'Before ਵਿੱਚ, ਕਮਰਾ becomes ਕਮਰੇ.'],
   ['ਅਮਨ ਚਾਹ ਪੀਤੀ।','ਅਮਨ ਨੇ ਚਾਹ ਪੀਤੀ।',['ਅਮਨ ਨੇ ਚਾਹ ਪੀਤਾ।','ਅਮਨ ਨੂੰ ਚਾਹ ਪੀਤੀ।'],'A name, with an object: ਨੇ.'],
   ['ਅਸੀਂ ਕੱਲ੍ਹ ਮਿਲੇਗਾ।','ਅਸੀਂ ਕੱਲ੍ਹ ਮਿਲਾਂਗੇ।',['ਅਸੀਂ ਕੱਲ੍ਹ ਮਿਲਾਂਗਾ।','ਅਸੀਂ ਕੱਲ੍ਹ ਮਿਲੋਗੇ।'],'ਅਸੀਂ: -ਾਂਗੇ.'],
   ['ਮੇਰੀ ਕਿਤਾਬਾਂ ਕਿੱਥੇ ਹਨ?','ਮੇਰੀਆਂ ਕਿਤਾਬਾਂ ਕਿੱਥੇ ਹਨ?',['ਮੇਰੇ ਕਿਤਾਬਾਂ ਕਿੱਥੇ ਹਨ?','ਮੇਰੀ ਕਿਤਾਬਾਂ ਕਿੱਥੇ ਹੈ?'],'Feminine plural: ਮੇਰੀਆਂ.']].map(([b,c,w,e])=>[`Which is the corrected sentence? ${pa(b)}`,c,w,e]))}]},
// ===== LISTENING =====
{id:'pl0',s:'L',n:'L1 Words by ear',pre:['pr2'],enc:{pr2:.4,pr1f:.2},chk:'You hear 10 short words and spell each one.',kp:[
 {n:'Which spelling?',form:1,t:`Listen for long and short vowels, and for hard and soft letters: ${pa('ਦਿਨ')} ${rm('din')} · ${pa('ਨਦੀ')} ${rm('nadī')} · ${pa('ਰੋਟੀ')} ${rm('roṭī')}.`,
  ...(()=>{const gi=w=>paQ(sayQ(w,'Which word did you hear?'),w,[...paMut(w),...shuf(PA_EASY).slice(0,3)].filter(x=>x!==w&&paRom(x)!==paRom(w)),[`${pa(w)} (${rm(paRom(w))}).`]);return {items:PA_EASY,cover:1,gi,g:()=>gi(pick(PA_EASY))}})()}]},
{id:'pl1',s:'L',n:'L1b Sounds and tones',pre:['pr2g','pl0'],enc:{pr2g:.3,pl0:.3},chk:'You can tell ਘਰ from ਕਰ when a family member says them.',kp:[
 {n:'What the tone marks tell you',t:`${rm('à')} low: the voice starts low and climbs. ${rm('á')} high: it jumps up and falls. No mark: level.`,
  g:paBank([['ਘਰ','k, with a low tone',['g with a breath','k, with a level tone','kh, with a puff of air']],['ਧੀ','t, with a low tone',['d with a breath','th, with a puff of air','d, with a level tone']],['ਭੈਣ','p, with a low tone',['b with a breath','ph, with a puff of air','b, with a level tone']],['ਝੂਠ','ch, with a low tone',['j with a breath','chh, with a puff of air','j, with a level tone']],['ਢੋਲ','ṭ, with a low tone',['ḍ with a breath','ṭh, with a puff of air','ḍ, with a level tone']],['ਦੁੱਧ','plain d, and a high tone before it',['d with a breath, and a level tone','t, and a low tone before it','plain d, and a level tone']],['ਚਾਹ','the h is silent, and the vowel is high',['the h is said clearly at the end','the h is silent, and the vowel is low','the h turns the ch into chh']],['ਪੜ੍ਹ','the h is silent, and the vowel is high',['the ṛ is said with a breath','the h is silent, and the vowel is low','there is a short a after the ṛ']]].map(([h,r,w],i)=>[i<5?`How does ${pa(h)} begin?`:i===5?`How is the end of ${pa(h)} said?`:`What does the ਹ do in ${pa(h)}?`,r,w,`${pa(h)} = ${rm(paRom(h))}. ${say(h)}`]))},
 {n:'Hear the difference',t:`Each pair differs by one thing: a tone, a puff, a long vowel or a doubled letter.`,
  ...(()=>{const gi=(p,k=R(0,1))=>{const a=k%2===0,w=a?p[2]:p[0],o=a?p[0]:p[2];return mcq(sayQ(w,'Which word did you hear?'),w,[o],[`You heard ${pa(w)} (${rm(paRom(w))}): ${a?p[3]:p[1]}. ${pa(o)} (${rm(paRom(o))}) means ${a?p[1]:p[3]}.`])};return {items:PA_MP,cover:1,gi:p=>gi(p),g:()=>gi(pick(PA_MP))}})()}]},
{id:'pl2',s:'L',n:'L2 Short sentences',pre:['pl1','pc1','pr3a'],enc:{pl1:.5,pc1:.4},chk:'You follow a 3-minute slow clip and answer 5 questions about it.',kp:[
 {n:'What was said?',chunk:7,t:`Listen twice before you look at the options.`,...(()=>{const gi=s=>mcq(sayQ(s[0],'What was said?'),s[1],s[2],[`${pa(s[0])} = ${s[1]}`]);return {items:PA_L2,cover:1,gi,g:()=>gi(pick(PA_L2))}})()}]},
{id:'pl3',s:'L',n:'L3 Everyday speech',pre:['pl2','pc4b'],enc:{pl2:.6,pc4b:.4,pl1:.3},chk:'You follow the main thread of a 10-minute Punjabi video without subtitles.',kp:[
 {n:'Two people talking',chunk:4,t:`Listen for who wants what, when and why.`,...(()=>{const gi=d=>mcq(sayQ(d[0],d[1]),d[2],d[3],[paScript(d[0])]);return {items:PA_L3,cover:1,gi,g:()=>gi(pick(PA_L3))}})()}]},
{id:'pl4',s:'L',n:'L4 Announcements',pre:['pl3','pc6'],enc:{pl3:.6,pc6:.4},chk:'You follow a short radio item and tell someone what it was about.',kp:[
 {n:'Announcements',chunk:3,t:`Catch the topic and one key fact.`,...(()=>{const gi=d=>mcq(sayQ(d[0],d[1]),d[2],d[3],[paScript(d[0])]);return {items:PA_L4,cover:1,gi,g:()=>gi(pick(PA_L4))}})()}]},
{id:'pl5',s:'L',n:'L5 Family talk',pre:['pl4','pc7b'],enc:{pl4:.6,pl3:.5},chk:'You follow a family conversation at full speed and join in once or twice.',kp:[
 {n:'At home',chunk:4,t:`Family talk is quick and casual: ${pa('ਪੁੱਤ')} for any child, ${pa('ਯਾਰ')} mate, ${pa('ਓਏ')} hey, ${pa('ਤਾਂ')} for stress.`,...(()=>{const gi=d=>mcq(sayQ(d[0],d[1]),d[2],d[3],[paScript(d[0])]);return {items:PA_L5,cover:1,gi,g:()=>gi(pick(PA_L5))}})()}]},
// ===== SPEAKING =====
{id:'ps1',s:'S',n:'S1 Rhythm',pre:['pl1'],enc:{pl1:.5},chk:'You say 10 words with the right number of syllables.',kp:[
 {n:'Spoken syllables',t:`Count what you say, not what is written: ${pa('ਕਰਦਾ')} is ${rm('kar-dā')}, 2 · ${pa('ਘਰ')} is ${rm('kàr')}, 1.`,
  g:()=>{const W=[['ਘਰ',1,'kàr'],['ਕਮਰਾ',2,'kam-rā'],['ਮੁੰਡਾ',2,'muṇ-ḍā'],['ਬਾਜ਼ਾਰ',2,'bā-zār'],['ਦਰਵਾਜ਼ਾ',3,'dar-vā-zā'],['ਆਪਣਾ',2,'āp-ṇā'],['ਭੈਣ',1,'pàiṇ'],['ਸੜਕ',2,'sa-ṛak'],['ਰਸੋਈ',3,'ra-so-ī'],['ਬੋਲਦਾ',2,'bol-dā'],['ਸ਼ਹਿਰ',1,'sháir'],['ਬਾਹਰ',1,'bā́r'],['ਦੁਕਾਨ',2,'du-kān'],['ਕਿਤਾਬ',2,'ki-tāb'],['ਪੰਜਾਬੀ',3,'pan-jā-bī']],w=pick(W);
   return num(`Say ${pa(w[0])} aloud. How many syllables do you actually say?`,w[1],[`${rm(w[2])}: ${w[1]}.`])}}]},
{id:'ps1b',s:'S',n:'S1b Listen and repeat',pre:['ps1','pc4b','pr3e'],enc:{ps1:.4,pc4b:.3},chk:'You repeat 8 short sentences straight after hearing them.',kp:[
 {n:'Listen, repeat, check',t:`Play it, say it aloud just behind the speaker, <i>then</i> pick what you heard.`,
  g:()=>{const s=pick(PA_S1);return mcq(sayQ([['m',s[0]]],'Say it aloud, then choose what you heard.'),s[0],s[1],[`${pa(s[0])} (${rm(paRom(s[0]))}).`])}}]},
{id:'ps2',s:'S',n:'S2 Survival phrases',pre:['ps1','pc1'],enc:{ps1:.3,pc1:.4},chk:'You get through a 5-minute call with a grandparent using only Punjabi.',kp:[
 {n:'What to say when…',half:[`${pa('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ')} hello (the usual Sikh greeting) · ${pa('ਤੁਹਾਡਾ ਕੀ ਹਾਲ ਹੈ?')} how are you? · ${pa('ਮੈਂ ਠੀਕ ਹਾਂ')} I'm fine · ${pa('ਮੈਨੂੰ ਸਮਝ ਨਹੀਂ ਆਈ')} I didn't understand · ${pa('ਹੌਲੀ ਬੋਲੋ ਜੀ')} please speak slowly`,`${pa('ਇਸ ਦਾ ਕੀ ਮਤਲਬ ਹੈ?')} what does this mean? · ${pa('ਸ਼ੁਕਰੀਆ ਜੀ')} thank you · ${pa('ਮਾਫ਼ ਕਰੋ ਜੀ')} sorry · ${pa('ਕੋਈ ਗੱਲ ਨਹੀਂ')} no problem`],t:`${pa('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ')} hello (the usual Sikh greeting) · ${pa('ਤੁਹਾਡਾ ਕੀ ਹਾਲ ਹੈ?')} how are you? · ${pa('ਮੈਂ ਠੀਕ ਹਾਂ')} I'm fine · ${pa('ਮੈਨੂੰ ਸਮਝ ਨਹੀਂ ਆਈ')} I didn't understand · ${pa('ਹੌਲੀ ਬੋਲੋ ਜੀ')} please speak slowly · ${pa('ਇਸ ਦਾ ਕੀ ਮਤਲਬ ਹੈ?')} what does this mean? · ${pa('ਸ਼ੁਕਰੀਆ ਜੀ')} thank you · ${pa('ਮਾਫ਼ ਕਰੋ ਜੀ')} sorry · ${pa('ਕੋਈ ਗੱਲ ਨਹੀਂ')} no problem`,
  g:paBank([['Greet your grandmother when you arrive.','ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ, ਦਾਦੀ ਜੀ।',['ਸ਼ੁਕਰੀਆ, ਦਾਦੀ ਜੀ।','ਠੀਕ ਹੈ, ਦਾਦੀ ਜੀ।','ਦਾਦੀ, ਕੀ ਹੈ?'],'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ + ਜੀ. In a Hindu family you may hear ਨਮਸਤੇ.'],
   ['Ask your grandfather how he is.','ਤੁਹਾਡਾ ਕੀ ਹਾਲ ਹੈ?',['ਤੇਰਾ ਕੀ ਹਾਲ ਹੈ?','ਤੁਹਾਡਾ ਕੀ ਨਾਂ ਹੈ?','ਤੁਸੀਂ ਕਿੱਥੇ ਹੋ?'],'To an elder: ਤੁਹਾਡਾ.'],
   ['Say you are fine.','ਮੈਂ ਠੀਕ ਹਾਂ।',['ਮੈਂ ਠੀਕ ਹੈ।','ਮੈਨੂੰ ਠੀਕ ਹਾਂ।','ਮੈਂ ਠੀਕ ਹੋ।'],'ਮੈਂ … ਹਾਂ.'],
   ["Say you didn't understand.",'ਮੈਨੂੰ ਸਮਝ ਨਹੀਂ ਆਈ।',['ਮੈਂ ਸਮਝ ਨਹੀਂ ਆਈ।','ਮੈਨੂੰ ਸਮਝ ਨਹੀਂ ਆਇਆ।','ਮੇਰਾ ਸਮਝ ਨਹੀਂ ਹੈ।'],'ਮੈਨੂੰ; ਸਮਝ is feminine: ਆਈ.'],
   ['Ask your aunt to speak slowly.','ਹੌਲੀ ਬੋਲੋ ਜੀ।',['ਹੌਲੀ ਬੋਲ।','ਹੌਲੀ ਬੋਲਦੇ ਜੀ।','ਛੇਤੀ ਬੋਲੋ ਜੀ।'],'ਤੁਸੀਂ: ਬੋਲੋ.'],
   ['Ask what a word means.','ਇਸ ਦਾ ਕੀ ਮਤਲਬ ਹੈ?',['ਇਸ ਦਾ ਕੀ ਨਾਂ ਹੈ?','ਇਹ ਕਿੱਥੇ ਹੈ?','ਇਸ ਦਾ ਕੀ ਹਾਲ ਹੈ?'],'ਮਤਲਬ = meaning.'],
   ['Thank a shopkeeper.','ਸ਼ੁਕਰੀਆ ਜੀ।',['ਠੀਕ ਹੈ ਜੀ।','ਮਾਫ਼ ਕਰੋ ਜੀ।','ਹਾਂ ਜੀ।'],'ਸ਼ੁਕਰੀਆ, or the more formal ਧੰਨਵਾਦ.'],
   ['Say sorry to a stranger.','ਮਾਫ਼ ਕਰੋ ਜੀ।',['ਸ਼ੁਕਰੀਆ ਜੀ।','ਮਾਫ਼ ਕਰ।','ਕੋਈ ਗੱਲ ਨਹੀਂ।'],'ਮਾਫ਼ ਕਰੋ = forgive me.'],
   ['Someone thanks you. Say "no problem".','ਕੋਈ ਗੱਲ ਨਹੀਂ।',['ਮੈਨੂੰ ਨਹੀਂ ਪਤਾ।','ਮਾਫ਼ ਕਰੋ ਜੀ।','ਨਹੀਂ ਜੀ।'],'"It is no matter".']])}]},
{id:'ps2b',s:'S',n:"S2b Family: who's who",pre:['ps2','pr3k'],enc:{ps2:.3,pr3k:.5},chk:"You name every relative in a family photo the way you'd address them.",kp:[
 ckp("Grandparents, and father's elder brother",`Add ${pa('ਜੀ')} and use the word instead of a name.<br>${PA_FAM.slice(0,6).map(x=>`${pa(x[0])}: ${x[1]}`).join(' · ')}`,PA_FAM.slice(0,6),PA_FAMQ),
 ckp('Uncles and aunts',`${PA_FAM.slice(6,12).map(x=>`${pa(x[0])}: ${x[1]}`).join(' · ')}`,PA_FAM.slice(6,12),PA_FAMQ),
 ckp("Mother's sister, and your generation",`${PA_FAM.slice(12).map(x=>`${pa(x[0])}: ${x[1]}`).join(' · ')}`,PA_FAM.slice(12),PA_FAMQ)]},
{id:'ps3',s:'S',n:'S3 Quick answers',pre:['ps1b','pc6','ps2'],enc:{pc4b:.4,pc6:.3,ps2:.4},chk:'You turn 20 English sentences into Punjabi aloud in under 3 seconds each.',kp:[
 {n:'English in, Punjabi out',t:`Say the Punjabi aloud before you look at the options. Aim for 3 seconds.`,g:()=>asQ(pick([genC1,genC4,genC4,genC6])())},
 {n:'With the past tense',mix:true,pre:['pc5b'],t:`The past is in the mix now. Listen to yourself for ${pa('ਨੇ')}.`,g:()=>asQ(pick([genC5t,genC5i,genC1,genC4])())}]},
{id:'ps4',s:'S',n:'S4 Talking about yourself',pre:['ps3','pc4c'],enc:{ps3:.5,pc5b:.4,pc4c:.4},chk:'You talk about yourself to a relative for 3 minutes without switching to English.',kp:[
 {n:'Your life, your family, your plans',chunk:5,t:`Say each one aloud first.`,
  g:paBank([['"I live in London." (a woman)','ਮੈਂ ਲੰਡਨ ਵਿੱਚ ਰਹਿੰਦੀ ਹਾਂ।',['ਮੈਂ ਲੰਡਨ ਵਿੱਚ ਰਹਿੰਦਾ ਹਾਂ।','ਮੈਂ ਲੰਡਨ ਨੂੰ ਰਹਿੰਦੀ ਹਾਂ।','ਮੈਨੂੰ ਲੰਡਨ ਵਿੱਚ ਰਹਿੰਦੀ ਹੈ।'],'A woman: ਰਹਿੰਦੀ.'],
   ['"I understand Punjabi, but I speak only a little." (a man)','ਮੈਨੂੰ ਪੰਜਾਬੀ ਸਮਝ ਆਉਂਦੀ ਹੈ, ਪਰ ਮੈਂ ਥੋੜ੍ਹੀ ਬੋਲਦਾ ਹਾਂ।',['ਮੈਂ ਪੰਜਾਬੀ ਸਮਝ ਆਉਂਦੀ ਹਾਂ, ਪਰ ਮੈਂ ਥੋੜ੍ਹੀ ਬੋਲਦਾ ਹਾਂ।','ਮੈਨੂੰ ਪੰਜਾਬੀ ਸਮਝ ਆਉਂਦੀ ਹੈ, ਪਰ ਮੈਂ ਥੋੜ੍ਹੀ ਬੋਲਦੀ ਹਾਂ।','ਮੈਨੂੰ ਪੰਜਾਬੀ ਸਮਝ ਆਉਂਦੀ ਹੈ, ਇਸ ਲਈ ਮੈਂ ਥੋੜ੍ਹੀ ਬੋਲਦਾ ਹਾਂ।'],'ਮੈਨੂੰ … ਸਮਝ ਆਉਂਦੀ ਹੈ; a man: ਬੋਲਦਾ.'],
   ['"I want to talk to my grandmother in Punjabi." (a woman)','ਮੈਂ ਦਾਦੀ ਜੀ ਨਾਲ ਪੰਜਾਬੀ ਵਿੱਚ ਗੱਲ ਕਰਨਾ ਚਾਹੁੰਦੀ ਹਾਂ।',['ਮੈਂ ਦਾਦੀ ਜੀ ਤੋਂ ਪੰਜਾਬੀ ਵਿੱਚ ਗੱਲ ਕਰਨਾ ਚਾਹੁੰਦੀ ਹਾਂ।','ਮੈਂ ਦਾਦੀ ਜੀ ਨਾਲ ਪੰਜਾਬੀ ਵਿੱਚ ਗੱਲ ਕਰਨਾ ਚਾਹੁੰਦਾ ਹਾਂ।','ਮੈਂ ਦਾਦੀ ਜੀ ਨਾਲ ਪੰਜਾਬੀ ਵਿੱਚ ਗੱਲ ਕਰਦੀ ਚਾਹੁੰਦੀ ਹਾਂ।'],'You talk ਨਾਲ (with) someone; ਚਾਹੁਣਾ = to want.'],
   ['"I work in an office." (a man)','ਮੈਂ ਦਫ਼ਤਰ ਵਿੱਚ ਕੰਮ ਕਰਦਾ ਹਾਂ।',['ਮੈਂ ਦਫ਼ਤਰ ਵਿੱਚ ਕੰਮ ਕਰਦੀ ਹਾਂ।','ਮੈਂ ਦਫ਼ਤਰ ਨੂੰ ਕੰਮ ਕਰਦਾ ਹਾਂ।','ਮੈਨੂੰ ਦਫ਼ਤਰ ਵਿੱਚ ਕੰਮ ਕਰਦਾ ਹੈ।'],'ਦਫ਼ਤਰ = office.'],
   ['"My family is from Punjab."','ਮੇਰਾ ਪਰਿਵਾਰ ਪੰਜਾਬ ਤੋਂ ਹੈ।',['ਮੇਰੀ ਪਰਿਵਾਰ ਪੰਜਾਬ ਤੋਂ ਹੈ।','ਮੇਰਾ ਪਰਿਵਾਰ ਪੰਜਾਬ ਨੂੰ ਹੈ।','ਮੈਂ ਪਰਿਵਾਰ ਪੰਜਾਬ ਤੋਂ ਹਾਂ।'],'ਪਰਿਵਾਰ is masculine; from = ਤੋਂ.'],
   ['"Yesterday I went to my uncle\'s house." (a woman)','ਕੱਲ੍ਹ ਮੈਂ ਚਾਚਾ ਜੀ ਦੇ ਘਰ ਗਈ।',['ਕੱਲ੍ਹ ਮੈਂ ਨੇ ਚਾਚਾ ਜੀ ਦੇ ਘਰ ਗਈ।','ਕੱਲ੍ਹ ਮੈਂ ਚਾਚਾ ਜੀ ਦੇ ਘਰ ਗਿਆ।','ਕੱਲ੍ਹ ਮੈਂ ਚਾਚਾ ਜੀ ਦੇ ਘਰ ਜਾਵਾਂਗੀ।'],'A woman: ਗਈ.'],
   ['"Next week I will go to India." (a man)','ਅਗਲੇ ਹਫ਼ਤੇ ਮੈਂ ਭਾਰਤ ਜਾਵਾਂਗਾ।',['ਅਗਲੇ ਹਫ਼ਤੇ ਮੈਂ ਭਾਰਤ ਜਾਵਾਂਗੀ।','ਅਗਲੇ ਹਫ਼ਤੇ ਮੈਂ ਭਾਰਤ ਗਿਆ।','ਅਗਲੇ ਹਫ਼ਤੇ ਮੈਂ ਭਾਰਤ ਜਾਵੇਗਾ।'],'ਮੈਂ: -ਵਾਂਗਾ.'],
   ['"I like cooking."','ਮੈਨੂੰ ਖਾਣਾ ਬਣਾਉਣਾ ਪਸੰਦ ਹੈ।',['ਮੈਂ ਖਾਣਾ ਬਣਾਉਣਾ ਪਸੰਦ ਹਾਂ।','ਮੈਨੂੰ ਖਾਣਾ ਬਣਾਉਂਦਾ ਪਸੰਦ ਹੈ।','ਮੇਰਾ ਖਾਣਾ ਬਣਾਉਣਾ ਪਸੰਦ ਹਾਂ।'],'ਮੈਨੂੰ + verb + ਪਸੰਦ ਹੈ.'],
   ['"I have one brother and two sisters."','ਮੇਰਾ ਇੱਕ ਭਰਾ ਅਤੇ ਦੋ ਭੈਣਾਂ ਹਨ।',['ਮੈਨੂੰ ਇੱਕ ਭਰਾ ਅਤੇ ਦੋ ਭੈਣਾਂ ਹਨ।','ਮੈਂ ਇੱਕ ਭਰਾ ਅਤੇ ਦੋ ਭੈਣਾਂ ਹਾਂ।','ਮੇਰਾ ਇੱਕ ਭਰਾ ਅਤੇ ਦੋ ਭੈਣ ਹੈ।'],'Two sisters: ਭੈਣਾਂ.'],
   ['"I learnt Punjabi at home."','ਮੈਂ ਪੰਜਾਬੀ ਘਰ ਵਿੱਚ ਸਿੱਖੀ।',['ਮੈਂ ਨੇ ਪੰਜਾਬੀ ਘਰ ਵਿੱਚ ਸਿੱਖੀ।','ਮੈਂ ਪੰਜਾਬੀ ਘਰ ਵਿੱਚ ਸਿੱਖਿਆ।','ਮੈਨੂੰ ਪੰਜਾਬੀ ਘਰ ਵਿੱਚ ਸਿੱਖੀ।'],'ਪੰਜਾਬੀ is feminine: ਸਿੱਖੀ. No ਨੇ with ਮੈਂ.']])}]},
{id:'ps5',s:'S',n:'S5 Conversation',pre:['ps4','pl3'],enc:{ps4:.5,pl3:.4},chk:'You hold a 15-minute conversation with a relative in Punjabi.',kp:[
 {n:'Reply naturally',chunk:5,t:`Answer as a man here. A woman changes ${pa('-ਾ')} to ${pa('-ੀ')}.`,
  g:paBank([['"ਤੁਸੀਂ ਕਿੱਥੋਂ ਹੋ?" (Where are you from?)','ਮੈਂ ਲੰਡਨ ਤੋਂ ਹਾਂ।',['ਮੈਂ ਲੰਡਨ ਜਾ ਰਿਹਾ ਹਾਂ।','ਲੰਡਨ ਬਹੁਤ ਵੱਡਾ ਹੈ।','ਮੈਂ ਲੰਡਨ ਵਿੱਚ ਸੀ।'],'ਤੋਂ = from.'],
   ['"ਰੋਟੀ ਖਾ ਲਈ?" (Have you eaten?)','ਹਾਂ ਜੀ, ਖਾ ਲਈ।',['ਹਾਂ ਜੀ, ਖਾਂਦਾ ਹਾਂ।','ਹਾਂ ਜੀ, ਰੋਟੀ ਹੈ।','ਹਾਂ ਜੀ, ਖਾ ਲਿਆ ਸੀ ਗਿਆ।'],'ਰੋਟੀ is feminine: ਖਾ ਲਈ.'],
   ['"ਅੱਜ-ਕੱਲ੍ਹ ਕੀ ਕਰ ਰਿਹਾ ਹੈਂ?" (What are you up to these days?)','ਮੈਂ ਪੜ੍ਹ ਰਿਹਾ ਹਾਂ।',['ਮੈਂ ਪੜ੍ਹਿਆ ਸੀ।','ਮੈਂ ਪੜ੍ਹ ਰਿਹਾ ਹੈਂ।','ਤੂੰ ਪੜ੍ਹ ਰਿਹਾ ਹੈਂ।'],'Ongoing: ਪੜ੍ਹ ਰਿਹਾ ਹਾਂ.'],
   ['"ਚਾਹ ਪੀਓਗੇ?" (Will you have tea?)','ਹਾਂ ਜੀ, ਥੋੜ੍ਹੀ।',['ਹਾਂ ਜੀ, ਥੋੜ੍ਹਾ।','ਹਾਂ ਜੀ, ਪੀਓਗੇ।','ਹਾਂ ਜੀ, ਪੀਂਦਾ ਸੀ।'],'ਚਾਹ is feminine: ਥੋੜ੍ਹੀ.'],
   ['"ਹੁਣ ਤੇਰਾ ਕੀ ਹਾਲ ਹੈ?" (How are you now?)','ਹੁਣ ਮੈਂ ਠੀਕ ਹਾਂ, ਸ਼ੁਕਰੀਆ।',['ਹੁਣ ਤੂੰ ਠੀਕ ਹੈਂ, ਸ਼ੁਕਰੀਆ।','ਹੁਣ ਮੈਨੂੰ ਠੀਕ ਹੈ, ਸ਼ੁਕਰੀਆ।','ਹੁਣ ਮੈਂ ਠੀਕ ਸੀ, ਸ਼ੁਕਰੀਆ।'],'ਮੈਂ ਠੀਕ ਹਾਂ.'],
   ['"ਕਿੰਨੇ ਦਿਨ ਰਹੋਗੇ?" (How long will you stay?)','ਇੱਕ ਹਫ਼ਤਾ।',['ਇੱਕ ਹਫ਼ਤੇ ਤੋਂ।','ਅਗਲੇ ਹਫ਼ਤੇ।','ਹਫ਼ਤੇ ਵਿੱਚ ਇੱਕ ਦਿਨ।'],'"One week."'],
   ['"ਪੰਜਾਬੀ ਕਿੱਥੋਂ ਸਿੱਖੀ?" (Where did you learn Punjabi?)','ਘਰ ਵਿੱਚ, ਮਾਂ ਤੋਂ।',['ਘਰ ਵਿੱਚ, ਮਾਂ ਨੂੰ।','ਘਰ ਵਿੱਚ ਸਿੱਖਾਂਗਾ।','ਪੰਜਾਬੀ ਬਹੁਤ ਚੰਗੀ ਹੈ।'],'From someone: ਤੋਂ.'],
   ['"ਵਿਆਹ ਤੇ ਆਓਗੇ ਨਾ?" (You\'ll come to the wedding, won\'t you?)','ਹਾਂ ਜੀ, ਜ਼ਰੂਰ ਆਵਾਂਗਾ।',['ਹਾਂ ਜੀ, ਜ਼ਰੂਰ ਆਇਆ।','ਹਾਂ ਜੀ, ਜ਼ਰੂਰ ਆਓਗੇ।','ਹਾਂ ਜੀ, ਵਿਆਹ ਸੀ।'],'ਜ਼ਰੂਰ = of course.'],
   ['"ਨਾਨੀ ਜੀ ਨੂੰ ਫ਼ੋਨ ਕੀਤਾ?" (Did you call Grandma?)','ਹੁਣੇ ਕਰਦਾ ਹਾਂ।',['ਹੁਣੇ ਕੀਤਾ ਕਰਾਂਗਾ।','ਹੁਣੇ ਕਰਦਾ ਹੈ।','ਹੁਣੇ ਫ਼ੋਨ ਹੈ।'],'ਹੁਣੇ = right now.'],
   ['"ਖਾਣਾ ਕਿਵੇਂ ਲੱਗਿਆ?" (How was the food?)','ਬਹੁਤ ਸੁਆਦ ਸੀ!',['ਬਹੁਤ ਭੁੱਖ ਸੀ!','ਬਹੁਤ ਸੁਆਦ ਹਾਂ!','ਬਹੁਤ ਖਾਣਾ ਸੀ!'],'ਸੁਆਦ = tasty.']].map(([q,...r])=>[q.replace(/"([^"(]*)"/,(m,x)=>pa(x)),...r]))}]},
{id:'ps6',s:'S',n:'S6 Stories and opinions',pre:['ps5','pc7'],enc:{ps5:.5,pc7:.4},chk:'You tell a family story for 2 minutes and give your opinion on something.',kp:[
 {n:'Telling a story',t:`${pa('ਪਹਿਲਾਂ')} first · ${pa('ਫਿਰ')} then · ${pa('ਉਸ ਤੋਂ ਬਾਅਦ')} after that · ${pa('ਅਚਾਨਕ')} suddenly · ${pa('ਅਖ਼ੀਰ ਵਿੱਚ')} in the end.`,
  g:paBank([[`${pa('___ ਮੈਂ ਕੰਮ ਕੀਤਾ, ਫਿਰ ਖਾਣਾ ਖਾਧਾ।')} (first)`,'ਪਹਿਲਾਂ',['ਫਿਰ','ਅਚਾਨਕ','ਅਖ਼ੀਰ ਵਿੱਚ'],'First = ਪਹਿਲਾਂ.'],
   [`${pa('ਅਸੀਂ ਖਾਣਾ ਖਾਧਾ, ___ ਫ਼ਿਲਮ ਦੇਖੀ।')} (then)`,'ਫਿਰ',['ਪਹਿਲਾਂ','ਅਚਾਨਕ','ਕਿਉਂਕਿ'],'Then = ਫਿਰ.'],
   [`${pa('ਅਸੀਂ ਗੱਲਾਂ ਕਰ ਰਹੇ ਸੀ, ___ ਬਿਜਲੀ ਚਲੀ ਗਈ।')} (suddenly)`,'ਅਚਾਨਕ',['ਪਹਿਲਾਂ','ਅਖ਼ੀਰ ਵਿੱਚ','ਇਸ ਲਈ'],'Suddenly = ਅਚਾਨਕ.'],
   [`${pa('___ ਸਾਰੇ ਘਰ ਪਹੁੰਚ ਗਏ।')} (in the end)`,'ਅਖ਼ੀਰ ਵਿੱਚ',['ਪਹਿਲਾਂ','ਅਚਾਨਕ','ਕਿਉਂਕਿ'],'In the end = ਅਖ਼ੀਰ ਵਿੱਚ.'],
   [`${pa('ਅਸੀਂ ਪਿੰਡ ਗਏ। ___ ਸ਼ਹਿਰ ਗਏ।')} (after that)`,'ਉਸ ਤੋਂ ਬਾਅਦ',['ਪਹਿਲਾਂ','ਅਚਾਨਕ','ਕਿਉਂਕਿ'],'After that = ਉਸ ਤੋਂ ਬਾਅਦ.']])},
 {n:'Giving your opinion',t:`${pa('ਮੈਨੂੰ ਲੱਗਦਾ ਹੈ ਕਿ…')} I think that… · ${pa('ਮੈਨੂੰ ਨਹੀਂ ਲੱਗਦਾ')} I don't think so · ${pa('ਤੁਸੀਂ ਠੀਕ ਕਹਿੰਦੇ ਹੋ')} you're right · ${pa('ਇਹ ਠੀਕ ਹੈ')} that's right · ${pa('ਇਹ ਸੱਚ ਹੈ, ਪਰ…')} that's true, but… · ${pa('ਤੁਹਾਨੂੰ ਕੀ ਲੱਗਦਾ ਹੈ?')} what do you think?`,
  g:()=>{const P=[['I think that…','ਮੈਨੂੰ ਲੱਗਦਾ ਹੈ ਕਿ…'],["You're right (to an elder)",'ਤੁਸੀਂ ਠੀਕ ਕਹਿੰਦੇ ਹੋ'],["That's true, but…",'ਇਹ ਸੱਚ ਹੈ, ਪਰ…'],['What do you think? (to an elder)','ਤੁਹਾਨੂੰ ਕੀ ਲੱਗਦਾ ਹੈ?'],["I don't think so",'ਮੈਨੂੰ ਨਹੀਂ ਲੱਗਦਾ'],["That's right",'ਇਹ ਠੀਕ ਹੈ']],p=pick(P);return paQ(`How do you say "${p[0]}"?`,p[1],P.map(x=>x[1]),[`${p[0]} = ${pa(p[1])} (${rm(paRom(p[1]))}).`],{noProd:1})}}]}
];
// A lesson opens only once every letter it shows has been taught: letters R1–R1f, vowel signs R2, nasals R2b, addak R2c, dotted letters R2d, small letters R2e.
// check.js measures this (every script character of every question against the lesson that teaches it).
const PA_SCRIPT=Object.fromEntries(['pc1'].map(id=>[id,['pr2d','pr2e']]));
for(const t of T)if(PA_SCRIPT[t.id])t.pre=[...new Set([...t.pre,...PA_SCRIPT[t.id]])];
{const done=new Set(),out=[],left=[...T];while(left.length){const i=left.findIndex(t=>t.pre.every(p=>done.has(p)));if(i<0)throw Error('prerequisite cycle: '+left.map(t=>t.id));const [t]=left.splice(i,1);out.push(t);done.add(t.id)}T.splice(0,T.length,...out)}
for(const t of T)for(const k of t.kp)if(!k.g)k.g=()=>k.gi(pick(k.items),R(0,1));
// lessons of at most 8 questions. capSplit leaves a single part alone up to twice the cap, so longer parts are cut here first.
// a part may carry notes (a line only for the lesson that has the word), names (titles of the halves) and half (a text for each half)
const paNotes=(k,t,its)=>t+(k.notes||[]).filter(([w])=>its.some(x=>x[0]===w)).map(x=>'<br>'+x[1]).join('');
for(const t of T)t.kp=t.kp.flatMap(k=>{const it=k.items||(k.g&&k.g.items),gi=k.gi||(k.g&&k.g.gi),cv=k.cover??(k.g&&k.g.cover)??2;if(!it||!gi||k.chunk||it.length*cv<=8)return [k.notes?{...k,t:paNotes(k,k.t,it)}:k];
  const m=Math.ceil(it.length/Math.floor(8/cv)),sz=Math.ceil(it.length/m),out=[];
  for(let j=0;j<it.length;j+=sz){const sub=it.slice(j,j+sz),vl=x=>{try{return vlist(x)}catch(e){return ''}},a=vl(it),t2=k.half?k.half[out.length]:paNotes(k,a&&k.t.includes(a)?k.t.replace(a,()=>vl(sub)):k.t,sub);out.push({...k,n:k.names?k.names[out.length]:`${k.n} (${out.length+1} of ${m})`,t:t2,items:sub,gi,cover:cv,g:()=>gi(pick(sub),R(0,cv-1)),...(k.eg&&j?{eg:undefined}:{})})}
  return out});
const PA_SPLIT_AT=1798200000000,TSPLIT={},TSPLIT_AT={},PA_PARTS=capSplit(T,8,PA_SPLIT_AT,TSPLIT,TSPLIT_AT);
// Lessons cut from one part: what only one of them needs, by lesson id. eg = a worked example that is not one of the lesson's own questions
// (a first lesson of a chunked part has no earlier text to take one from). Every spoken line here has a clip already.
{const L=id=>T.find(t=>t.id===id),say2=(l,q,a,w,en)=>()=>mcq(sayQ(l,q),a,w,[paScript(l)+`<br>${en}`]),read=(h,q,a,w)=>()=>mcq(`${pa(h)}<br><b>${q}</b>`,a,w,[`${pa(h)}<br>${rm(paRom(h))}`]);
 const add=(id,h)=>L(id).kp[0].t+='<br>'+h,eg=(id,f)=>L(id).kp[0].eg=f;
 L('pr5_4').n='R5 Signs and messages · Family messages (2 of 2), and numbers';
 add('pr4p2',`${pa('ਤੇ')} on, at, to; and`);
 add('pr4p3',`${pa('ਕੇ')} after doing: ${pa('ਲੈ ਕੇ')}, having taken · ${pa('ਲੈ ਆਈ')} brought`);
 add('pl3',`${pa('ਲੈ ਆਈਂ')} bring`);
 add('ps4',`${pa('ਪਰਿਵਾਰ')}, family, is masculine.`);
 eg('pl2',say2([['m','ਉਹ ਘਰ ਵਿੱਚ ਹੈ']],'What was said?','He is at home.',['He is not at home.','They are at home.','I am at home.'],'He is at home.'));
 eg('pl3',say2([['f','ਬੱਸ ਕਦੋਂ ਆਵੇਗੀ?'],['m','ਮੈਨੂੰ ਨਹੀਂ ਪਤਾ']],'What does the man say?',"He doesn't know",['The bus has gone','The bus is late','He is going by car'],"When will the bus come? I don't know."));
 eg('pl4',say2([['m','ਅੱਜ ਮੀਂਹ ਪਿਆ'],['m','ਬੱਸ ਦੇਰ ਨਾਲ ਆਈ']],'What happened to the bus?','It came late',['It came early','It did not come','It broke down'],'It rained today. The bus came late.'));
 eg('pl5',say2([['m','ਮੈਂ ਘਰ ਜਾ ਰਿਹਾ ਹਾਂ'],['f','ਕੱਲ੍ਹ ਮਿਲਾਂਗੇ']],'When will they meet?','Tomorrow',['Tonight','Next week','In an hour'],"I'm going home. See you tomorrow."));
 eg('pr4',read('ਮੇਰਾ ਭਰਾ ਘਰ ਵਿੱਚ ਹੈ। ਉਹ ਚਾਹ ਪੀ ਰਿਹਾ ਹੈ।','What is my brother doing?','Drinking tea',['Eating','Sleeping','Reading a book']));
 eg('pr6',read('ਮੇਰਾ ਨਾਂ ਅਮਨ ਹੈ। ਮੈਂ ਪਿੰਡ ਵਿੱਚ ਰਹਿੰਦਾ ਹਾਂ। ਮੇਰੇ ਕੋਲ ਦੋ ਕੁੱਤੇ ਹਨ।','Where does Aman live?','In a village',['In a city','In London','Near a school']));
 eg('ps4',()=>mcq('"I live in a village." (a man)','ਮੈਂ ਪਿੰਡ ਵਿੱਚ ਰਹਿੰਦਾ ਹਾਂ।',['ਮੈਂ ਪਿੰਡ ਵਿੱਚ ਰਹਿੰਦੀ ਹਾਂ।','ਮੈਂ ਪਿੰਡ ਨੂੰ ਰਹਿੰਦਾ ਹਾਂ।','ਮੈਨੂੰ ਪਿੰਡ ਵਿੱਚ ਰਹਿੰਦਾ ਹੈ।'],['A man: ਰਹਿੰਦਾ.'],{bank:1}));
 eg('ps5',()=>mcq(`${pa('ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ?')} (How are you?)`,'ਮੈਂ ਠੀਕ ਹਾਂ।',['ਮੈਂ ਠੀਕ ਹੋ।','ਤੁਸੀਂ ਠੀਕ ਹੋ।','ਮੈਨੂੰ ਠੀਕ ਹੈ।'],['ਮੈਂ … ਹਾਂ.'],{bank:1}))}
// Word lessons whose words are first used one lesson later than the one they were put in front of (the 8-question cut moved the questions on, and the
// word lists are locked): each opens in front of the lesson that uses it. Ids and words stay the same.
{const TO={vpc12:'pc1_3',vpc13:'pc1_4',vpc22:'pc2_3',vpc23:'pc2_4',vpc4c2:'pc4c_3',vpc4c3:'pc4c_4',vpc5b2:'pc5b_3',vpr52:'pr5_3',vpr52_2:'pr5_4'},lv=lgVocab;
 lgVocab=spec=>lv(spec.map(v=>{if(v.need){const need=v.need.filter(id=>!TO[id]||T.findIndex(t=>t.id===v.f)>=T.findIndex(t=>t.id===TO[id]));return {...v,need}}
  const f=TO[v.id];return f?{...v,f,pre:T.find(t=>t.id===f).pre.slice()}:v}))}
const STR={C:'Core grammar',R:'Reading',W:'Writing',L:'Listening',S:'Speaking'};

// ---------- practice drills (Practice hub; nothing recorded) ----------
const PA_TYPE=PV.filter(x=>!/਼/.test(x[0])&&!/ /.test(x[0]));
const DRILLS=lgDrills([{sec:'listen',name:'Tones',icon:'ਘ',desc:'Endless: hear one of two words that differ by a tone, a puff, a long vowel or a doubled letter.',g:(i,st)=>{const p=lgNoRep(st,'tn',PA_MP,5),a=Math.random()<.5,w=a?p[2]:p[0],o=a?p[0]:p[2];return mcq(sayQ(w,'Which word did you hear?'),w,[o],[`${pa(w)} (${rm(paRom(w))}): ${a?p[3]:p[1]}. ${pa(o)} (${rm(paRom(o))}): ${a?p[1]:p[3]}.`])}}]);
lgVocab([{"id":"vpc1","f":"pc1","n":"Words: C1 To be · \"To be\" for every person (1 of 2)","pre":["pc1a_3","pr2d_3","pr2e_4"],"w":[["ਠੀਕ","fine, OK"],["ਤਿਆਰ","ready"],["ਬਿਮਾਰ","ill"],["ਉੱਥੇ","there"],["ਖ਼ੁਸ਼","happy"],["ਇੱਥੇ","here"]]},{"f":"pc1","need":["vpc1"]},{"id":"vpc12","f":"pc1_2","n":"Words: C1 To be · \"To be\" for every person (2 of 2)","pre":["pc1"],"w":[["ਦੋਸਤ","friend"],["ਕਮਰਾ","room"],["ਨਾਂ","name"],["ਭਰਾ","brother"]]},{"f":"pc1_2","need":["vpc12"]},{"id":"vpc13","f":"pc1_3","n":"Words: C1 To be · \"My, your…\"","pre":["pc1_2"],"w":[["ਅਮਨ","Aman (a name)"],["ਕਿੱਥੇ","where"]]},{"f":"pc1_3","need":["vpc12","vpc13"]},{"f":"pc1_4","need":["vpc13"]},{"id":"vpc22","f":"pc2_2","n":"Words: C2 Postpositions · After the noun (2 of 2)","pre":["pc2"],"w":[["ਘੋੜਾ","horse"],["ਕੁੱਤਾ","dog"],["ਦੁਕਾਨ","shop"],["ਸ਼ਹਿਰ","city"],["ਗੱਡੀ","car; train"],["ਸਿਮਰਨ","Simran (a name)"],["ਭੈਣ","sister"]]},{"f":"pc2_2","need":["vpc22"]},{"id":"vpc23","f":"pc2_3","n":"Words: C2 Postpositions · -ਾ becomes -ੇ before them","pre":["pc2_2"],"w":[["ਮੇਜ਼","table"],["ਦਿੱਲੀ","Delhi"],["ਚਾਹ","tea"],["ਵਜੇ","o'clock"],["ਖੁੱਲ੍ਹੀ","open (feminine)"],["ਦਰਵਾਜ਼ੇ","door (before a postposition); doors"]]},{"f":"pc2_3","need":["vpc22","vpc23"]},{"f":"pc2_4","need":["vpc23"]},{"id":"vpc3","f":"pc3","n":"Words: C3 Gender & agreement · Gender from the ending (1/2)","pre":["pc2_4"],"w":[["ਪੱਖਾ","fan"],["ਟੋਪੀ","hat"],["ਬਾਰੀ","window"],["ਪੈਸਾ","coin; money"],["ਕੱਪੜਾ","cloth"],["ਨਦੀ","river"]]},{"id":"vpc3_2","f":"pc3","n":"Words: C3 Gender & agreement · Gender from the ending (2/2)","pre":["pc2_4"],"w":[["ਕੇਲਾ","banana"],["ਸਬਜ਼ੀ","vegetable"],["ਦਰਵਾਜ਼ਾ","door"],["ਚਾਬੀ","key"],["ਬਿੱਲੀ","cat"],["ਕੁਰਸੀ","chair"]]},{"f":"pc3","need":["vpc3","vpc3_2"]},{"id":"vpc32","f":"pc3_2","n":"Words: C3 Gender & agreement · Adjectives agree","pre":["pc3"],"w":[["ਕਾਲਾ","black"],["ਛੋਟਾ","small"],["ਪੁਰਾਣਾ","old (of things)"],["ਵੱਡਾ","big"],["ਧੀ","daughter"]]},{"f":"pc3_2","need":["vpc32"]},{"id":"vpc33","f":"pc3_3","n":"Words: C3 Gender & agreement · One and many (1 of 2)","pre":["pc3_2"],"w":[["ਹੱਥ","hand"],["ਅੱਖ","eye"],["ਗੱਲ","talk, matter"]]},{"f":"pc3_3","need":["vpc33"]},{"id":"vpc4","f":"pc4","n":"Words: C4 Present tense · Present endings (1 of 2) (1/3)","pre":["pc1_4"],"w":[["ਰੋਟੀ","roti; a meal"],["ਹਾਕੀ","hockey"],["ਖੇਡਣਾ","to play"],["ਪੰਜਾਬੀ","Punjabi"],["ਚਾਹ","tea"],["ਅਖ਼ਬਾਰ","newspaper"]]},{"id":"vpc4_2","f":"pc4","n":"Words: C4 Present tense · Present endings (1 of 2) (2/3)","pre":["pc1_4"],"w":[["ਪੜ੍ਹਨਾ","to read, to study"],["ਬਣਾਉਣਾ","to make"],["ਟੀਵੀ","TV"],["ਦੇਖਣਾ","to look, watch"],["ਗਾਣੇ","songs"],["ਸੁਣਨਾ","to listen, hear"]]},{"id":"vpc4_3","f":"pc4","n":"Words: C4 Present tense · Present endings (1 of 2) (3/3)","pre":["pc1_4"],"w":[["ਚਿੱਠੀ","letter"],["ਲਿਖਣਾ","to write"],["ਸਿੱਖਣਾ","to learn"],["ਕਰਨਾ","to do"]]},{"f":"pc4","need":["vpc4","vpc4_2","vpc4_3"]},{"id":"vpc4b","f":"pc4b","n":"Words: C4b Ongoing and negative · Right now: ਰਿਹਾ (1 of 2)","pre":["pc4_3"],"w":[["ਪੀਣਾ","to drink"],["ਜਾਣਾ","to go"]]},{"f":"pc4b","need":["vpc4b"]},{"id":"vpc4c2","f":"pc4c_2","n":"Words: C4c ਮੈਨੂੰ: liking, knowing, having · \"To me\": ਮੈਨੂੰ, ਤੈਨੂੰ… (2 of 2)","pre":["pc4c"],"w":[["ਦਾਲ","dal, lentils"]]},{"f":"pc4c_2","need":["vpc4c2"]},{"id":"vpc4c3","f":"pc4c_3","n":"Words: C4c ਮੈਨੂੰ: liking, knowing, having · Like, know, feel","pre":["pc4c_2"],"w":[["ਸਮਾਂ","time"],["ਇੱਕ","one, a"],["ਸਿਰ","head"],["ਦੁਖਣਾ","to hurt"]]},{"f":"pc4c_3","need":["vpc4c2","vpc4c3"]},{"f":"pc4c_4","need":["vpc4c3","vpc3"]},{"id":"vpc4d","f":"pc4d","n":"Words: C4d ਚਾਹੀਦਾ: want, need, should · It agrees with the thing","pre":["pc4c_4","pc3_4"],"w":[["ਦਵਾਈ","medicine"],["ਦੁੱਧ","milk"]]},{"f":"pc4d","need":["vpc4d"]},{"id":"vpc4d2","f":"pc4d_2","n":"Words: C4d ਚਾਹੀਦਾ: want, need, should · \"Should\"","pre":["pc4d"],"w":[["ਧੋਣਾ","to wash"]]},{"f":"pc4d_2","need":["vpc4b","vpc4d2"]},{"id":"vpc5","f":"pc5","n":"Words: C5 Past: was, went, came","pre":["pc3_4","pc4b_3"],"w":[["ਹੱਸਣਾ","to laugh"],["ਉੱਠਣਾ","to get up"],["ਬਾਹਰ","outside"],["ਸੌਣਾ","to sleep"],["ਛੇਤੀ","quickly, early"],["ਦੇਰ","delay (ਦੇਰ ਨਾਲ: late)"],["ਬਹੁਤ","very, a lot"]]},{"f":"pc5","need":["vpc5"]},{"id":"vpc5b2","f":"pc5b_2","n":"Words: C5b Past with an object: ਨੇ · Past forms to know (2 of 2)","pre":["pc5b"],"w":[["ਦੁੱਧ","milk"],["ਚੌਲ","rice (plural)"],["ਫ਼ਿਲਮ","film"]]},{"f":"pc5b_2","need":["vpc5b2"]},{"f":"pc6","need":["vpc4b"]},{"id":"vpc6b","f":"pc6b","n":"Words: C6b Asking and telling · To a friend, to an elder","pre":["pc6_2"],"w":[["ਲੈ","take"],["ਰੁਕਣਾ","to wait, stop"]]},{"f":"pc6b","need":["vpc6b"]},{"id":"vpc6b2","f":"pc6b_2","n":"Words: C6b Asking and telling · \"Don't\", and \"do it later\"","pre":["pc6b"],"w":[["ਰੋ","cry"]]},{"f":"pc6b_2","need":["vpc6b2"]},{"id":"vpc7","f":"pc7","n":"Words: C7 Joining clauses · If … then: ਜੇ … ਤਾਂ (1/2)","pre":["pc5b_4","pc6_2","pc6b_2"],"w":[["ਥੱਕ","to tire (ਥੱਕ ਗਿਆ: is tired)"],["ਸੌਂ","sleep (ਸੌਂ ਜਾ: go to sleep)"],["ਤੁਹਾਨੂੰ","to you (polite)"],["ਕੁਝ","something, some"],["ਚਾਹੀਦਾ","needed, wanted"]]},{"id":"vpc7_2","f":"pc7","n":"Words: C7 Joining clauses · If … then: ਜੇ … ਤਾਂ (2/2)","pre":["pc5b_4","pc6_2","pc6b_2"],"w":[["ਮੈਨੂੰ","to me"],["ਦੱਸਣਾ","to tell"],["ਸਮਾਂ","time"],["ਹੋਇਆ","happened, was"],["ਹੋਣਾ","to be, happen"]]},{"f":"pc7","need":["vpc7","vpc7_2"]},{"id":"vpc72","f":"pc7_2","n":"Words: C7 Joining clauses · Because, so, but, when (1/2)","pre":["pc7"],"w":[["ਠੰਢਾ","cold"],["ਰਹਿੰਦੇ","live, stay (plural, or respect)"],["ਸਮਝ","understanding"],["ਆਉਂਦੀ","comes (feminine)"]]},{"id":"vpc72_2","f":"pc7_2","n":"Words: C7 Joining clauses · Because, so, but, when (2/2)","pre":["pc7"],"w":[["ਔਖਾ","difficult"],["ਜਨਮ","birth (ਜਨਮ ਦਿਨ: birthday)"],["ਦਿਨ","day"],["ਆਉਣਗੇ","they will come"]]},{"f":"pc7_2","need":["vpc72","vpc72_2"]},{"id":"vpc7b","f":"pc7b","n":"Words: C7b Two verbs together, and \"can\" · A second verb adds a shade","pre":["pc5b_4","pc6b_2"],"w":[["ਮੁੱਕ","to run out (ਮੁੱਕ ਗਿਆ: has run out)"]]},{"f":"pc7b","need":["vpc7_2","vpc7b"]},{"id":"vpc7b2","f":"pc7b_2","n":"Words: C7b Two verbs together, and \"can\" · Can: ਸਕਣਾ","pre":["pc7b"],"w":[["ਮਦਦ","help"]]},{"f":"pc7b_2","need":["vpc7b2"]},{"id":"vpr3","f":"pr3","n":"Words: R3 Words to watch · Words with two jobs","pre":["pr3f_4","pr3h_4","pc5"],"w":[["ਮਿਲਾਂਗੇ","we will meet"],["ਪਿਆ","fell (ਮੀਂਹ ਪਿਆ: it rained)"],["ਹੋਰ","more, other"],["ਲੱਗੀ","struck, felt (ਭੁੱਖ ਲੱਗੀ: hungry)"]]},{"f":"pr3","need":["vpr3"]},{"id":"vpr32","f":"pr3_2","n":"Words: R3 Words to watch · All the words, mixed (1/2)","pre":["pr3"],"w":[["ਮਾਸੀ","aunt (mother's sister)"],["ਨਾਨਾ","grandfather (mother's father)"],["ਭਾਬੀ","sister-in-law (brother's wife)"],["ਭੂਆ","aunt (father's sister)"],["ਚਾਚਾ","uncle (father's younger brother)"]]},{"id":"vpr32_2","f":"pr3_2","n":"Words: R3 Words to watch · All the words, mixed (2/2)","pre":["pr3"],"w":[["ਨਾਨੀ","grandmother (mother's mother)"],["ਦਾਦਾ","grandfather (father's father)"],["ਮਾਮਾ","uncle (mother's brother)"],["ਤਾਇਆ","uncle (father's elder brother)"]]},{"f":"pr3_2","need":["vpr32","vpr32_2"]},{"id":"vpr4","f":"pr4","n":"Words: R4 Sentences and short stories (1/3)","pre":["pr3_2","pc2_4"],"w":[["ਰੋਜ਼","every day"],["ਸਵੇਰੇ","in the morning"],["ਰਹਿੰਦੀ","live, stay (a woman)"],["ਜਾਵਾਂਗੇ","we will go"]]},{"f":"pr4","need":["vpr4"]},{"id":"vpr4p2","f":"pr4p2","n":"Words: R4 Sentences and short stories (2/3)","pre":["pr4"],"w":[["ਛੇ","six"],["ਉੱਠਦਾ","get up (a man)"],["ਐਤਵਾਰ","Sunday"],["ਸਕੂਲ","school"],["ਨੇ","marks who did it (past)"],["ਲਏ","took, bought (plural object)"],["ਭੁੱਲ","to forget (ਭੁੱਲ ਗਿਆ: forgot)"]]},{"f":"pr4p2","need":["vpr4p2"]},{"id":"vpr4p3","f":"pr4p3","n":"Words: R4 Sentences and short stories (3/3) (1/2)","pre":["pr4p2"],"w":[["ਰਹਿੰਦੇ","live, stay (plural, or respect)"],["ਦੋ","two"],["ਇੱਕ","one, a"],["ਉਡੀਕ","waiting, a wait"],["ਕੀਤੀ","did (feminine)"],["ਲੈ","take"]]},{"id":"vpr4p3_2","f":"pr4p3","n":"Words: R4 Sentences and short stories (3/3) (2/2)","pre":["pr4p2"],"w":[["ਵਿਆਹ","wedding"],["ਅਗਲੇ","next (before a postposition)"],["ਮਹੀਨੇ","month (ਅਗਲੇ ਮਹੀਨੇ: next month); months"],["ਨਵੇਂ","new (plural)"],["ਚਾਹੀਦੇ","needed (plural)"]]},{"f":"pr4p3","need":["vpr4p3","vpr4p3_2"]},{"id":"vpr5","f":"pr5","n":"Words: R5 Signs and messages · Signs (1 of 2) (1/2)","pre":["pr4p3","pc5b_4"],"w":[["ਬੰਦ","closed, off"],["ਖੁੱਲ੍ਹਾ","open"],["ਅੱਡਾ","station, stand"],["ਪੀਣ","drinking"],["ਵਾਲਾ","the one (for / of)"],["ਹਸਪਤਾਲ","hospital"]]},{"id":"vpr5_2","f":"pr5","n":"Words: R5 Signs and messages · Signs (1 of 2) (2/2)","pre":["pr4p3","pc5b_4"],"w":[["ਆਇਆਂ","coming (ਜੀ ਆਇਆਂ ਨੂੰ: welcome)"],["ਧਿਆਨ","care, attention"],["ਪੰਜਾਬ","Punjab"],["ਪੁਲਿਸ","police"],["ਅੰਦਰ","inside"],["ਮਨ੍ਹਾ","not allowed"]]},{"f":"pr5","need":["vpr5","vpr5_2"]},{"id":"vpr52","f":"pr5_2","n":"Words: R5 Signs and messages · Signs (2 of 2) (1/2)","pre":["pr5"],"w":[["ਪਹੁੰਚ","to arrive (ਪਹੁੰਚ ਗਏ: arrived)"],["ਕਰੀਂ","do (later)"],["ਜਨਮ","birth (ਜਨਮ ਦਿਨ: birthday)"],["ਮੁਬਾਰਕ","congratulations, happy (birthday)"],["ਸਭ","all, everything"]]},{"id":"vpr52_2","f":"pr5_2","n":"Words: R5 Signs and messages · Signs (2 of 2) (2/2)","pre":["pr5"],"w":[["ਖਾਇਓ","eat (later, polite)"],["ਆਪਣਾ","one's own"],["ਖ਼ਿਆਲ","care, thought"],["ਰੱਖੀਂ","put, keep (later)"]]},{"f":"pr5_2","need":["vpr5_2","vpr52","vpr52_2"]},{"f":"pr5_3","need":["vpr52"]},{"f":"pr5_4","need":["vpr52","vpr52_2"]},{"id":"vpr6","f":"pr6","n":"Words: R6 Paragraphs (1/3)","pre":["pr5_4","pc7_2"],"w":[["ਲੰਡਨ","London"],["ਪੜ੍ਹਾਉਂਦਾ","teach (a man)"]]},{"f":"pr6","need":["vpr6"]},{"id":"vpr6p2","f":"pr6p2","n":"Words: R6 Paragraphs (2/3)","pre":["pr6"],"w":[["ਦੁਕਾਨਾਂ","shops"],["ਲੋਕ","people"]]},{"f":"pr6p2","need":["vpr6p2"]},{"id":"vpr6p3","f":"pr6p3","n":"Words: R6 Paragraphs (3/3)","pre":["pr6p2"],"w":[["ਕਹਾਣੀ","story"],["ਸੁਣਾਉਂਦੀ","tell (a story) (a woman)"],["ਆਪਣੀ","one's own (feminine)"],["ਉਹੀ","the same"],["ਕਹਾਣੀਆਂ","stories"]]},{"f":"pr6p3","need":["vpr6p3"]},{"id":"vpw42","f":"pw4_2","n":"Words: W4 Translation · Phrases that don't go word for word","pre":["pw4"],"w":[["ਯਾਦ","memory; remembered"],["ਹੋਇਆ","happened, was"],["ਕੋਈ","some, any; someone"],["ਸਮਝ","understanding"],["ਉਮਰ","age"]]},{"f":"pw4_2","need":["vpw42"]},{"id":"vpw5","f":"pw5","n":"Words: W5 Fix the mistake","pre":["pc4d_2","pc6_2","pw4_2"],"w":[["ਡਾਕਟਰ","doctor"],["ਮਿਲੇਗਾ","he will meet"],["ਮਿਲਣਾ","to meet, find"]]},{"f":"pw5","need":["vpw5"]},{"id":"vpl2","f":"pl2","n":"Words: L2 Short sentences (1/2) (1/2)","pre":["pl1_3","pc1_4","pr3a_4"],"w":[["ਅਨਿਲ","Anil (a name)"],["ਲੰਡਨ","London"],["ਰਹਿੰਦਾ","live, stay (a man)"],["ਸੋਮਵਾਰ","Monday"],["ਮੈਨੂੰ","to me"],["ਭੁੱਖ","hunger"],["ਲੱਗੀ","struck, felt (ਭੁੱਖ ਲੱਗੀ: hungry)"]]},{"id":"vpl2_2","f":"pl2","n":"Words: L2 Short sentences (1/2) (2/2)","pre":["pl1_3","pc1_4","pr3a_4"],"w":[["ਥੋੜ੍ਹਾ","a little"],["ਪਾਣੀ","water"],["ਦਿਓ","give (polite)"],["ਤਿੰਨ","three"],["ਭੈਣਾਂ","sisters"],["ਪੀਓਗੇ","you (polite) will drink"]]},{"f":"pl2","need":["vpl2","vpl2_2"]},{"id":"vpl2p2","f":"pl2p2","n":"Words: L2 Short sentences (2/2) (1/3)","pre":["pl2"],"w":[["ਬੱਸ","bus; just, enough"],["ਆਵੇਗੀ","she / it (feminine) will come"],["ਮੇਰੇ","my (plural, or before a postposition)"],["ਕੋਲ","near, with"],["ਸਮਾਂ","time"],["ਹੌਲੀ","slowly"]]},{"id":"vpl2p2_2","f":"pl2p2","n":"Words: L2 Short sentences (2/2) (2/3)","pre":["pl2"],"w":[["ਬੋਲੋ","speak (polite)"],["ਸਮਝ","understanding"],["ਆਈ","came (feminine)"],["ਨਾਨੀ","grandmother (mother's mother)"],["ਧੁੱਪ","sunshine"],["ਬੈਠੇ","sat (plural)"]]},{"id":"vpl2p2_3","f":"pl2p2","n":"Words: L2 Short sentences (2/2) (3/3)","pre":["pl2"],"w":[["ਜਨਮ","birth (ਜਨਮ ਦਿਨ: birthday)"],["ਸੀ","was"],["ਕਿੰਨੇ","how many"],["ਬਹੁਤ","very, a lot"],["ਥੱਕ","to tire (ਥੱਕ ਗਿਆ: is tired)"],["ਗਈ","went (feminine)"]]},{"f":"pl2p2","need":["vpl2p2","vpl2p2_2","vpl2p2_3"]},{"id":"vpl3","f":"pl3","n":"Words: L3 Everyday speech (1/2) (1/3)","pre":["pl2p2","pc4b_3"],"w":[["ਦੁਕਾਨ","shop"],["ਤੇ","on; and"],["ਮੁੱਕ","to run out (ਮੁੱਕ ਗਿਆ: has run out)"],["ਗਿਆ","went"],["ਚੰਗਾ","good; all right"],["ਲਈ","for"],["ਲੈ","take"]]},{"id":"vpl3_2","f":"pl3","n":"Words: L3 Everyday speech (1/2) (2/3)","pre":["pl2p2","pc4b_3"],"w":[["ਆਈਂ","come (later)"],["ਹਾਲ","condition (ਕੀ ਹਾਲ ਹੈ: how are you)"],["ਸੁਣਾਓ","tell (a story) (polite)"],["ਸਿਰ","head"],["ਦੁਖਦਾ","hurts (masculine: the head)"],["ਗੱਡੀ","car; train"],["ਵਜੇ","o'clock"]]},{"id":"vpl3_3","f":"pl3","n":"Words: L3 Everyday speech (1/2) (3/3)","pre":["pl2p2","pc4b_3"],"w":[["ਛੇ","six"],["ਘਰੋਂ","from home"],["ਚੱਲਾਂਗੇ","we will go"],["ਚੱਲ","come on, let's go"],["ਸਾਗ","saag (cooked greens)"],["ਬਣਾਇਆ","made"]]},{"f":"pl3","need":["vpl3","vpl3_2","vpl3_3"]},{"id":"vpl3p2","f":"pl3p2","n":"Words: L3 Everyday speech (2/2) (1/4)","pre":["pl3"],"w":[["ਇਮਤਿਹਾਨ","exam"],["ਅਗਲੇ","next (before a postposition)"],["ਹਫ਼ਤੇ","week (ਅਗਲੇ ਹਫ਼ਤੇ: next week); weeks"],["ਅਜੇ","still, yet"],["ਕੁਝ","something, some"],["ਕੁੜਤਾ","kurta, long shirt"],["ਅੱਠ","eight"]]},{"id":"vpl3p2_2","f":"pl3p2","n":"Words: L3 Everyday speech (2/2) (2/4)","pre":["pl3"],"w":[["ਸੌ","hundred"],["ਰੁਪਏ","rupees"],["ਮਹਿੰਗਾ","expensive"],["ਘੱਟ","less"],["ਕਰੋ","do (polite)"],["ਕਿੱਥੋਂ","from where"],["ਸਿੱਖੀ","learnt (feminine)"]]},{"id":"vpl3p2_3","f":"pl3p2","n":"Words: L3 Everyday speech (2/2) (3/4)","pre":["pl3"],"w":[["ਆਪਣੀ","one's own (feminine)"],["ਤੋਂ","from"],["ਸਿਰਫ਼","only"],["ਸਨ","were"],["ਅੱਡਾ","station, stand"],["ਕਿੱਧਰ","which way, where"],["ਸਿੱਧੇ","straight on"]]},{"id":"vpl3p2_4","f":"pl3p2","n":"Words: L3 Everyday speech (2/2) (4/4)","pre":["pl3"],"w":[["ਜਾਓ","go (polite)"],["ਫਿਰ","then, again"],["ਖੱਬੇ","left"],["ਮੁੜੋ","turn (polite)"]]},{"f":"pl3p2","need":["vpl3p2","vpl3p2_2","vpl3p2_3","vpl3p2_4"]},{"id":"vpl4","f":"pl4","n":"Words: L4 Announcements (1/2) (1/3)","pre":["pl3p2","pc6_2"],"w":[["ਨੂੰ","to (a person)"],["ਪੰਜਾਬ","Punjab"],["ਮੀਂਹ","rain"],["ਪਵੇਗਾ","will fall (ਮੀਂਹ ਪਵੇਗਾ: it will rain)"],["ਲੋਕ","people"],["ਨਾ","don't, not"]]},{"id":"vpl4_2","f":"pl4","n":"Words: L4 Announcements (1/2) (2/3)","pre":["pl3p2","pc6_2"],"w":[["ਜਾਣ","(let them) go"],["ਵਾਲੀ","the one (feminine)"],["ਚੱਲੇਗੀ","she / it (feminine) will go"],["ਅਗਲੀ","next (feminine)"],["ਦੋ","two"],["ਨਵੇਂ","new (plural)"]]},{"id":"vpl4_3","f":"pl4","n":"Words: L4 Announcements (1/2) (3/3)","pre":["pl3p2","pc6_2"],"w":[["ਸਕੂਲ","school"],["ਬਣ","to be made (ਬਣ ਰਹੇ ਹਨ: are being built)"],["ਸਾਲ","year"],["ਖੁੱਲ੍ਹਣਗੇ","they will open"]]},{"f":"pl4","need":["vpl4","vpl4_2","vpl4_3"]},{"id":"vpl4p2","f":"pl4p2","n":"Words: L4 Announcements (2/2) (1/3)","pre":["pl4"],"w":[["ਦਸ","ten"],["ਮਿੰਟਾਂ","minutes (before a postposition)"],["ਬੰਦ","closed, off"],["ਕਿਰਪਾ","kindness (ਕਿਰਪਾ ਕਰਕੇ: please)"],["ਕਰਕੇ","having done (ਕਿਰਪਾ ਕਰਕੇ: please)"]]},{"id":"vpl4p2_2","f":"pl4p2","n":"Words: L4 Announcements (2/2) (2/3)","pre":["pl4"],"w":[["ਛੇਤੀ","quickly, early"],["ਆਓ","come (polite)"],["ਪਿਛਲੇ","last (ਪਿਛਲੇ ਹਫ਼ਤੇ: last week)"],["ਠੰਢ","the cold"],["ਇਸ","this (before a postposition)"]]},{"id":"vpl4p2_3","f":"pl4p2","n":"Words: L4 Announcements (2/2) (3/3)","pre":["pl4"],"w":[["ਨਿਕਲੇਗੀ","she / it (feminine) will come out"],["ਰਾਤ","night"],["ਬਿਜਲੀ","electricity"],["ਚਲੀ","gone (ਚਲੀ ਗਈ: went away)"],["ਸਭ","all, everything"]]},{"f":"pl4p2","need":["vpl4p2","vpl4p2_2","vpl4p2_3"]},{"id":"vpl5","f":"pl5","n":"Words: L5 Family talk (1/2) (1/3)","pre":["pl4p2","pc7b_2"],"w":[["ਸਾਰਾ","whole, all"],["ਦੋਸਤਾਂ","friends (before a postposition)"],["ਮੰਮੀ","mum"],["ਚੁੱਕ","pick up"],["ਲੈਂਦਾ","take (a man)"],["ਮਿੰਟ","minute"]]},{"id":"vpl5_2","f":"pl5","n":"Words: L5 Family talk (1/2) (2/3)","pre":["pl4p2","pc7b_2"],"w":[["ਰੱਖ","put, keep"],["ਵਾਰ","time, occasion"],["ਵਿਸਾਖੀ","Vaisakhi (spring festival)"],["ਚੱਲੀਏ","shall we go"],["ਬੇਬੇ","grandma, mother (in villages)"],["ਮਿਲਿਆਂ","since meeting"]]},{"id":"vpl5_3","f":"pl5","n":"Words: L5 Family talk (1/2) (3/3)","pre":["pl4p2","pc7b_2"],"w":[["ਚੱਲਦੀ","goes, runs (feminine: a car, a bus)"],["ਤੇਲ","oil, fuel"],["ਪਾਇਆ","put in"],["ਓਹੋ","oh no"],["ਭੁੱਲ","to forget (ਭੁੱਲ ਗਿਆ: forgot)"]]},{"f":"pl5","need":["vpl5","vpl5_2","vpl5_3"]},{"id":"vpl5p2","f":"pl5p2","n":"Words: L5 Family talk (2/2) (1/3)","pre":["pl5"],"w":[["ਦਿਆਂ","shall I (for you)"],["ਪਰ","but"],["ਖੰਡ","sugar"],["ਥੋੜ੍ਹੀ","a little (feminine)"],["ਪਾਈਂ","put on, put in (later)"],["ਮਾਸੀ","aunt (mother's sister)"]]},{"id":"vpl5p2_2","f":"pl5p2","n":"Words: L5 Family talk (2/2) (2/3)","pre":["pl5"],"w":[["ਗੋਡੇ","knees"],["ਦੁਖਦੇ","hurt (plural, or respect)"],["ਬੱਚਿਓ","children (calling them)"],["ਸਵੇਰੇ","in the morning"],["ਆਵੇਂਗੀ","you will come (a woman)"],["ਸਾਰੇ","all, everyone"]]},{"id":"vpl5p2_3","f":"pl5p2","n":"Words: L5 Family talk (2/2) (3/3)","pre":["pl5"],"w":[["ਉਡੀਕ","waiting, a wait"],["ਮਿਲੀ","got, found (feminine)"],["ਅੱਧਾ","half"],["ਘੰਟਾ","hour"],["ਲੱਗੇਗਾ","it will take (time)"]]},{"f":"pl5p2","need":["vpl5p2","vpl5p2_2","vpl5p2_3"]},{"id":"vps1b","f":"ps1b","n":"Words: S1b Listen and repeat (1/2)","pre":["ps1","pc4b_3","pr3e_5"],"w":[["ਬੱਸ","bus; just, enough"],["ਦੇਰ","delay (ਦੇਰ ਨਾਲ: late)"],["ਮਿਲਣਾ","to meet, find"],["ਰਹਿਣਾ","to live, stay"],["ਗਰਮ","hot"]]},{"id":"vps1b_2","f":"ps1b","n":"Words: S1b Listen and repeat (2/2)","pre":["ps1","pc4b_3","pr3e_5"],"w":[["ਖੋਲ੍ਹਣਾ","to open (something)"]]},{"f":"ps1b","need":["vps1b","vps1b_2"]},{"id":"vps2","f":"ps2","n":"Words: S2 Survival phrases · What to say when… (1 of 2) (1/2)","pre":["ps1","pc1_4"],"w":[["ਮਾਫ਼","forgiven (ਮਾਫ਼ ਕਰੋ: sorry)"],["ਕੋਈ","some, any; someone"],["ਗੱਲ","talk, matter"]]},{"id":"vps2_2","f":"ps2","n":"Words: S2 Survival phrases · What to say when… (1 of 2) (2/2)","pre":["ps1","pc1_4"],"w":[["ਸ਼ੁਕਰੀਆ","thank you"]]},{"f":"ps2","need":["vps2","vps2_2"]},{"id":"vps4","f":"ps4","n":"Words: S4 Talking about yourself (1/2)","pre":["ps3_2","pc4c_4"],"w":[["ਰਹਿਣਾ","to live, stay"],["ਚਾਹੁਣਾ","to want"],["ਦਫ਼ਤਰ","office"],["ਪਰਿਵਾਰ","family"],["ਪੰਜਾਬ","Punjab"]]},{"f":"ps4","need":["vpl2","vps4"]},{"id":"vps4p2","f":"ps4p2","n":"Words: S4 Talking about yourself (2/2)","pre":["ps4"],"w":[["ਚਾਚਾ","uncle (father's younger brother)"],["ਅਗਲਾ","next"],["ਹਫ਼ਤਾ","week"],["ਭਾਰਤ","India"]]},{"f":"ps4p2","need":["vps4p2"]},{"id":"vps5p2","f":"ps5p2","n":"Words: S5 Conversation (2/2)","pre":["ps5"],"w":[["ਰਹੋਗੇ","you will stay"],["ਵਿਆਹ","wedding"],["ਆਓਗੇ","you (polite) will come"],["ਜ਼ਰੂਰ","certainly"],["ਹੁਣੇ","right now"],["ਲੱਗਿਆ","seemed (ਕਿਵੇਂ ਲੱਗਿਆ: how was it)"],["ਸੁਆਦ","tasty"]]},{"f":"ps5p2","need":["vps5p2"]},{"id":"vps6","f":"ps6","n":"Words: S6 Stories and opinions","pre":["ps5p2","pc7_2"],"w":[["ਬਿਜਲੀ","electricity"],["ਚਲੀ","gone (ਚਲੀ ਗਈ: went away)"],["ਪਹੁੰਚ","to arrive (ਪਹੁੰਚ ਗਏ: arrived)"]]},{"f":"ps6","need":["vps6"]}]);
//</core>
KPN=null;MAPX={"k":-1288913817,"w":3691,"x":[478.7,488.2,512.8,459.6,419.7,391.9,374.4,365.6,364.2,369.2,613.6,573.7,545.9,528.4,519.6,380.3,397.8,422.8,457.1,503.1,554.9,634.9,632.9,681.4,794.1,989,1289.7,1460,1625.9,1270.6,1037.8,862.4,1778.5,1944.4,1508.6,1195.3,1035.6,889.8,842.5,890.8,938.4,874.6,898.2,1223.9,1733.5,1672,1787.7,1062.9,1572.5,2121.7,2111.8,2298.8,2456.2,2861.1,2759.4,2883.5,2649.9,2650.8,2646,2879,3219.7,3119,3273,2988,2958.5,3273,3427,3145.5,3116,3362.3,3500.5,2972.6,2696.3,2667.7,2628.3,2831.8,2571.1,2555.1,2804.8,2800,3029.5,3370.2,3427,3581,3303,3273.5,3201.3,3185.5,740.5,692.7,720.9,791.1,815.5,995.6,1080.2,1318.2,1557.5,1987.3,1444.5,1096.9,1019.8,1136.3,1253.5,1582.7,1952.7,1651.5,1953.1,2747.2,2410.5,2797,2549.7,2797.5,1960.7,1332.1,874.3,552.5,335.9,200,126.9,107,2011.7,2158.7,2305.7,2245.1,2293.9,2568.5,2448.1,2335.8,2331,2574.5,2113.7,2413.5,2908.2,2620.3,2958,2710.7,2480.3,2289.5,2034.9,2033.5,3050.8,3031.5,2584.1,2334.5,2235.7,2064.4,2030.7,2493.3,2488.5,2728.5,3065.7,2963.3,3115.5,2670.8,2509.8,2409.8,2233.1,2394.1,2289.6,2355.8,2259.3,2079.1,2146.1,2720.4,2559.2,2276.4,2430.4,2235.3,2011.9,1590.2,1338.6,1273.8,1214.1,1361.1,1328.7,1520.6,1674.6,1471.8,1207.2,1009,987.6,955.1,1063.8,1459.1,1277.2,1032.1,925.4,817.7,825.6,783.4,1306,1471.9,1810.2,2767.3,2159.1,1900.8,1889.6,1992.1,2002.7,1617.5,1783.4,1964.2,1954.3,2144.8,2406.1,2084.1,2127.3,2092.5,2253.5,2414.5,2294.1,3343,2792.7,2495.5,2436.1,2264.2,2425.2,2586.2,2274,2153,2314,2475,2636,2286.8,2349.5,2496.5,2643.5,2627.3,2443.5,2590.5,2737.5,2276.1,2135.7,2275.7,2415.7,1986.6,1804.8,1944.8,2084.8,1861.4,2592.7,2782.3,2929.3,2989.3,2560.1,2707.1,2454.9,2722.5,2907.3,2884.5,2426.6,2177,1830.1,1732.2,2718.1,2712.6,2874.4,2709.7,2584.4,2392.8,2165.9,1895.1,1857.4,1913.3,1925.9]};
const LG_HAVE=new Set(["audio/monthly/pm01.mp3", "audio/monthly/pm02.mp3", "audio/monthly/pm03.mp3", "audio/monthly/pm04.mp3", "audio/monthly/pm05.mp3", "audio/monthly/pm06.mp3", "audio/monthly/pm07.mp3", "audio/monthly/pm08.mp3", "audio/monthly/pm09.mp3", "audio/monthly/pm10.mp3", "audio/monthly/pm11.mp3", "audio/monthly/pm12.mp3", "audio/monthly/pm13.mp3", "audio/monthly/pm14.mp3", "audio/monthly/pm15.mp3", "audio/monthly/pm16.mp3", "audio/monthly/pm17.mp3", "audio/monthly/pm18.mp3", "audio/monthly/pm19.mp3", "audio/monthly/pm20.mp3", "audio/monthly/pm21.mp3", "audio/monthly/pm22.mp3", "audio/monthly/pm23.mp3", "audio/monthly/pm24.mp3", "audio/monthly/pm25.mp3", "audio/monthly/pm26.mp3", "audio/monthly/pm27.mp3", "audio/monthly/pm28.mp3", "audio/monthly/pm29.mp3", "audio/monthly/pm30.mp3", "audio/monthly/pm31.mp3", "audio/monthly/pm32.mp3", "audio/monthly/pm33.mp3", "audio/monthly/pm34.mp3", "audio/monthly/pm35.mp3", "audio/monthly/pm36.mp3", "audio/monthly/pm37.mp3", "audio/monthly/pm38.mp3", "audio/monthly/pm39.mp3", "audio/monthly/pm40.mp3", "audio/monthly/pm41.mp3", "audio/monthly/pm42.mp3", "audio/monthly/pm43.mp3", "audio/monthly/pm44.mp3", "audio/monthly/pm45.mp3", "audio/monthly/pm46.mp3", "audio/monthly/pm47.mp3", "audio/monthly/pm48.mp3", "audio/monthly/pm49.mp3", "audio/monthly/pm50.mp3", "audio/monthly/pm51.mp3", "audio/monthly/pm52.mp3", "audio/monthly/pm53.mp3", "audio/monthly/pm54.mp3", "audio/monthly/pm55.mp3", "audio/monthly/pm56.mp3", "audio/pa/f11jo8l8.mp3", "audio/pa/f148gva0.mp3", "audio/pa/f14c3xcf.mp3", "audio/pa/f150xel5.mp3", "audio/pa/f15h2a8a.mp3", "audio/pa/f15w5vct.mp3", "audio/pa/f15xgwhv.mp3", "audio/pa/f16e3mk7.mp3", "audio/pa/f16efq7f.mp3", "audio/pa/f16tz88s.mp3", "audio/pa/f18neu85.mp3", "audio/pa/f18neubg.mp3", "audio/pa/f18v3kgy.mp3", "audio/pa/f19hde0b.mp3", "audio/pa/f19j5b1s.mp3", "audio/pa/f1a6u37d.mp3", "audio/pa/f1cdlssv.mp3", "audio/pa/f1croocc.mp3", "audio/pa/f1d6t85o.mp3", "audio/pa/f1dxvtmv.mp3", "audio/pa/f1ebnl1o.mp3", "audio/pa/f1eg4t0q.mp3", "audio/pa/f1fbci5l.mp3", "audio/pa/f1fvhluq.mp3", "audio/pa/f1h4htn.mp3", "audio/pa/f1i46aw0.mp3", "audio/pa/f1ic071g.mp3", "audio/pa/f1nwli3j.mp3", "audio/pa/f1oi1bel.mp3", "audio/pa/f1ojccjn.mp3", "audio/pa/f1p11yne.mp3", "audio/pa/f1p8mnfp.mp3", "audio/pa/f1pghf8u.mp3", "audio/pa/f1pjasgt.mp3", "audio/pa/f1pncgnb.mp3", "audio/pa/f1pq9fva.mp3", "audio/pa/f1q4f5g3.mp3", "audio/pa/f1q4ixdx.mp3", "audio/pa/f1q4lcgk.mp3", "audio/pa/f1q4qxif.mp3", "audio/pa/f1q4qxjy.mp3", "audio/pa/f1q4sxb5.mp3", "audio/pa/f1q4xaf5.mp3", "audio/pa/f1q4xllk.mp3", "audio/pa/f1q53jqv.mp3", "audio/pa/f1q55hc6.mp3", "audio/pa/f1q6wnjb.mp3", "audio/pa/f1q7hpic.mp3", "audio/pa/f1q83ft7.mp3", "audio/pa/f1q8bh3j.mp3", "audio/pa/f1q8e62i.mp3", "audio/pa/f1q8txnw.mp3", "audio/pa/f1q8ujy7.mp3", "audio/pa/f1q8v8jz.mp3", "audio/pa/f1q8wcbm.mp3", "audio/pa/f1q96rgj.mp3", "audio/pa/f1q9qb96.mp3", "audio/pa/f1qa40sl.mp3", "audio/pa/f1qbednv.mp3", "audio/pa/f1qboadt.mp3", "audio/pa/f1qbqipi.mp3", "audio/pa/f1qbs1gh.mp3", "audio/pa/f1qbuwqp.mp3", "audio/pa/f1qbuxf0.mp3", "audio/pa/f1qcnfau.mp3", "audio/pa/f1qcnfbj.mp3", "audio/pa/f1qcnfdf.mp3", "audio/pa/f1qcnkcb.mp3", "audio/pa/f1qcoymt.mp3", "audio/pa/f1qdmowd.mp3", "audio/pa/f1qdxnnk.mp3", "audio/pa/f1qhgd8a.mp3", "audio/pa/f1qict9k.mp3", "audio/pa/f1qictoz.mp3", "audio/pa/f1qidtq8.mp3", "audio/pa/f1qkl2gb.mp3", "audio/pa/f1qkl2he.mp3", "audio/pa/f1qlsbnt.mp3", "audio/pa/f1qm4qb1.mp3", "audio/pa/f1qm5ouq.mp3", "audio/pa/f1qmkt6z.mp3", "audio/pa/f1qmog82.mp3", "audio/pa/f1qmrkoe.mp3", "audio/pa/f1qmrva7.mp3", "audio/pa/f1qmtc73.mp3", "audio/pa/f1qmtdd5.mp3", "audio/pa/f1qnncp6.mp3", "audio/pa/f1qo5v95.mp3", "audio/pa/f1qrbydi.mp3", "audio/pa/f1qrkwrx.mp3", "audio/pa/f1qrmnf8.mp3", "audio/pa/f1qrpn9u.mp3", "audio/pa/f1qte0u2.mp3", "audio/pa/f1qu42gg.mp3", "audio/pa/f1qwyzr1.mp3", "audio/pa/f1qx0lsq.mp3", "audio/pa/f1qxl1wc.mp3", "audio/pa/f1qzmi2r.mp3", "audio/pa/f1qzorxw.mp3", "audio/pa/f1r63c8b.mp3", "audio/pa/f1r6cfdw.mp3", "audio/pa/f1r7js65.mp3", "audio/pa/f1r7us09.mp3", "audio/pa/f1r7uv1c.mp3", "audio/pa/f1r8n0x1.mp3", "audio/pa/f1r8nwup.mp3", "audio/pa/f1r8nyni.mp3", "audio/pa/f1r8o6mb.mp3", "audio/pa/f1r8p7df.mp3", "audio/pa/f1r8p7fu.mp3", "audio/pa/f1r8pb0m.mp3", "audio/pa/f1r8pb5f.mp3", "audio/pa/f1r8phu6.mp3", "audio/pa/f1r8qace.mp3", "audio/pa/f1r8qjbk.mp3", "audio/pa/f1r8uo67.mp3", "audio/pa/f1r92icl.mp3", "audio/pa/f1r9h4vn.mp3", "audio/pa/f1r9hndp.mp3", "audio/pa/f1r9ur82.mp3", "audio/pa/f1rai1u5.mp3", "audio/pa/f1rai4m8.mp3", "audio/pa/f1rajlqb.mp3", "audio/pa/f1runvx0.mp3", "audio/pa/f1ry3gkh.mp3", "audio/pa/f1rypkiw.mp3", "audio/pa/f1srd1ui.mp3", "audio/pa/f1t7yq8z.mp3", "audio/pa/f1tbzzo6.mp3", "audio/pa/f1tcsnyf.mp3", "audio/pa/f1u1xwo7.mp3", "audio/pa/f1u1xwpl.mp3", "audio/pa/f1uab007.mp3", "audio/pa/f1vl11l7.mp3", "audio/pa/f1vsm6az.mp3", "audio/pa/f1vt6m59.mp3", "audio/pa/f1vy39qf.mp3", "audio/pa/f1ws5mgu.mp3", "audio/pa/f1wudfkj.mp3", "audio/pa/f1xpumoz.mp3", "audio/pa/f1y4pru9.mp3", "audio/pa/f1ybz3pu.mp3", "audio/pa/f1yjh8s9.mp3", "audio/pa/f29ww99.mp3", "audio/pa/f2pxq8x.mp3", "audio/pa/f2pxqan.mp3", "audio/pa/f2soaom.mp3", "audio/pa/f2soatt.mp3", "audio/pa/f2soayh.mp3", "audio/pa/f2sob45.mp3", "audio/pa/f2sob5m.mp3", "audio/pa/f2sobfx.mp3", "audio/pa/f2soc7c.mp3", "audio/pa/f2sodxr.mp3", "audio/pa/f2soeks.mp3", "audio/pa/f2soel7.mp3", "audio/pa/f2soenv.mp3", "audio/pa/f2soeud.mp3", "audio/pa/f2sof4u.mp3", "audio/pa/f2sogij.mp3", "audio/pa/f2sogpo.mp3", "audio/pa/f2sogxj.mp3", "audio/pa/f2sogyk.mp3", "audio/pa/f2sogzz.mp3", "audio/pa/f2sohqt.mp3", "audio/pa/f2sohri.mp3", "audio/pa/f2sohwe.mp3", "audio/pa/f2soi0i.mp3", "audio/pa/f2soipd.mp3", "audio/pa/f2soj95.mp3", "audio/pa/f2sojbb.mp3", "audio/pa/f2sojcb.mp3", "audio/pa/f2sojp2.mp3", "audio/pa/f2sokel.mp3", "audio/pa/f2sokoh.mp3", "audio/pa/f2sokr2.mp3", "audio/pa/f2som8e.mp3", "audio/pa/f2sont0.mp3", "audio/pa/f2sopl6.mp3", "audio/pa/f2soqpw.mp3", "audio/pa/f2sorod.mp3", "audio/pa/f2sorxu.mp3", "audio/pa/f2soudm.mp3", "audio/pa/f2souey.mp3", "audio/pa/f2sov7y.mp3", "audio/pa/f2sovdr.mp3", "audio/pa/f2sovlg.mp3", "audio/pa/f2sovm1.mp3", "audio/pa/f2sovxu.mp3", "audio/pa/f2sowqz.mp3", "audio/pa/f2sowrs.mp3", "audio/pa/f2sowry.mp3", "audio/pa/f2soxj8.mp3", "audio/pa/f2soxjh.mp3", "audio/pa/f2soxu0.mp3", "audio/pa/f2soxuw.mp3", "audio/pa/f2soxv6.mp3", "audio/pa/f2soz81.mp3", "audio/pa/f2sp0hf.mp3", "audio/pa/f2sp0q4.mp3", "audio/pa/f2sp32t.mp3", "audio/pa/f2sp74b.mp3", "audio/pa/f2sp752.mp3", "audio/pa/f2sp75j.mp3", "audio/pa/f2sp75p.mp3", "audio/pa/f2sp8tr.mp3", "audio/pa/f2sp90o.mp3", "audio/pa/f2sp9i9.mp3", "audio/pa/f2spa3d.mp3", "audio/pa/f2spbwc.mp3", "audio/pa/f2spc37.mp3", "audio/pa/f2spc70.mp3", "audio/pa/f2spguz.mp3", "audio/pa/f2sphc0.mp3", "audio/pa/f2spjs2.mp3", "audio/pa/f2spkbp.mp3", "audio/pa/f2spkev.mp3", "audio/pa/f2splce.mp3", "audio/pa/f2spldq.mp3", "audio/pa/f2splhq.mp3", "audio/pa/f2splph.mp3", "audio/pa/f2splvq.mp3", "audio/pa/f2splyr.mp3", "audio/pa/f2spm4r.mp3", "audio/pa/f2spm8h.mp3", "audio/pa/f2spmuc.mp3", "audio/pa/f2spmw9.mp3", "audio/pa/f2spmxz.mp3", "audio/pa/f2spnp2.mp3", "audio/pa/f2spnq5.mp3", "audio/pa/f2spnqs.mp3", "audio/pa/f2spnwp.mp3", "audio/pa/f2spnxv.mp3", "audio/pa/f2spo05.mp3", "audio/pa/f2spoes.mp3", "audio/pa/f2spoh7.mp3", "audio/pa/f2spojc.mp3", "audio/pa/f2spoye.mp3", "audio/pa/f2spqwu.mp3", "audio/pa/f2spr0j.mp3", "audio/pa/f3337ac.mp3", "audio/pa/f34ench.mp3", "audio/pa/f375fd2.mp3", "audio/pa/f375fd3.mp3", "audio/pa/f375fd6.mp3", "audio/pa/f375fd9.mp3", "audio/pa/f375fdb.mp3", "audio/pa/f375fdc.mp3", "audio/pa/f375fdd.mp3", "audio/pa/f375fde.mp3", "audio/pa/f375fdf.mp3", "audio/pa/f375fdg.mp3", "audio/pa/f375fdh.mp3", "audio/pa/f375fdj.mp3", "audio/pa/f375fdk.mp3", "audio/pa/f375fdl.mp3", "audio/pa/f375fdm.mp3", "audio/pa/f375fdn.mp3", "audio/pa/f375fdo.mp3", "audio/pa/f375fdp.mp3", "audio/pa/f375fdq.mp3", "audio/pa/f375fdr.mp3", "audio/pa/f375fds.mp3", "audio/pa/f375fdu.mp3", "audio/pa/f375fdv.mp3", "audio/pa/f375fdw.mp3", "audio/pa/f375fdx.mp3", "audio/pa/f375fdz.mp3", "audio/pa/f375fe0.mp3", "audio/pa/f375fe1.mp3", "audio/pa/f375fe2.mp3", "audio/pa/f375ffn.mp3", "audio/pa/f4pcu7w.mp3", "audio/pa/f570myu.mp3", "audio/pa/f5knbgm.mp3", "audio/pa/f62d8zd.mp3", "audio/pa/f6p906t.mp3", "audio/pa/f6vs1fm.mp3", "audio/pa/f70mko2.mp3", "audio/pa/f73gjol.mp3", "audio/pa/f8ob275.mp3", "audio/pa/f99qq0r.mp3", "audio/pa/f9cnq9o.mp3", "audio/pa/f9sk7lp.mp3", "audio/pa/fa09b3s.mp3", "audio/pa/fag4wen.mp3", "audio/pa/fbfix08.mp3", "audio/pa/fbfix0f.mp3", "audio/pa/fd0kln4.mp3", "audio/pa/fefs2ld.mp3", "audio/pa/feq72ly.mp3", "audio/pa/ffqxvgq.mp3", "audio/pa/fgua8qa.mp3", "audio/pa/fgw1cce.mp3", "audio/pa/fj7ifhz.mp3", "audio/pa/fj98rtk.mp3", "audio/pa/fl95s2c.mp3", "audio/pa/fl95s34.mp3", "audio/pa/fl9644m.mp3", "audio/pa/fl96c6l.mp3", "audio/pa/fl96cf5.mp3", "audio/pa/fl96cin.mp3", "audio/pa/fl96d4n.mp3", "audio/pa/fl96dfc.mp3", "audio/pa/fl96h4s.mp3", "audio/pa/fl96l7j.mp3", "audio/pa/fl96o01.mp3", "audio/pa/fl96q8s.mp3", "audio/pa/fl98mor.mp3", "audio/pa/fl998m3.mp3", "audio/pa/fl999qg.mp3", "audio/pa/fl99dmp.mp3", "audio/pa/fl99duy.mp3", "audio/pa/fl99dw0.mp3", "audio/pa/fl9a3qj.mp3", "audio/pa/fl9ajjj.mp3", "audio/pa/fl9arec.mp3", "audio/pa/fl9asmc.mp3", "audio/pa/fl9assd.mp3", "audio/pa/fl9at5b.mp3", "audio/pa/fl9aua2.mp3", "audio/pa/fl9avon.mp3", "audio/pa/fl9axz5.mp3", "audio/pa/fl9ay2g.mp3", "audio/pa/fl9b1au.mp3", "audio/pa/fl9bfqa.mp3", "audio/pa/fl9bfqw.mp3", "audio/pa/fl9bi4g.mp3", "audio/pa/fl9boca.mp3", "audio/pa/fl9c0zm.mp3", "audio/pa/fl9c12z.mp3", "audio/pa/fl9c529.mp3", "audio/pa/fl9c536.mp3", "audio/pa/fl9cao9.mp3", "audio/pa/fl9d570.mp3", "audio/pa/fl9dl1a.mp3", "audio/pa/fl9dl9j.mp3", "audio/pa/fl9dly6.mp3", "audio/pa/fl9dmbz.mp3", "audio/pa/fl9dmek.mp3", "audio/pa/fl9dodd.mp3", "audio/pa/fl9dof3.mp3", "audio/pa/fl9dsl9.mp3", "audio/pa/fl9du9t.mp3", "audio/pa/fl9e1xk.mp3", "audio/pa/fl9eleb.mp3", "audio/pa/fl9elgw.mp3", "audio/pa/fl9etce.mp3", "audio/pa/fl9ezui.mp3", "audio/pa/fl9f0cj.mp3", "audio/pa/fl9f12q.mp3", "audio/pa/fl9g3am.mp3", "audio/pa/fl9g4e7.mp3", "audio/pa/fl9gj6s.mp3", "audio/pa/fl9gkd8.mp3", "audio/pa/fl9glki.mp3", "audio/pa/fl9gt7y.mp3", "audio/pa/fl9gwf6.mp3", "audio/pa/fl9keir.mp3", "audio/pa/fl9km9k.mp3", "audio/pa/fl9l4nv.mp3", "audio/pa/fl9l8hy.mp3", "audio/pa/fl9l9po.mp3", "audio/pa/fl9lboa.mp3", "audio/pa/fl9lbpr.mp3", "audio/pa/fl9lc6o.mp3", "audio/pa/fl9ns5e.mp3", "audio/pa/fl9nvf1.mp3", "audio/pa/fl9ov5m.mp3", "audio/pa/fl9ow0m.mp3", "audio/pa/fl9owhv.mp3", "audio/pa/fl9oxx1.mp3", "audio/pa/fl9p8y3.mp3", "audio/pa/fl9pbyd.mp3", "audio/pa/fl9pxgu.mp3", "audio/pa/fl9pxhz.mp3", "audio/pa/fl9q1qi.mp3", "audio/pa/fl9qnjs.mp3", "audio/pa/fl9qnk6.mp3", "audio/pa/fl9riys.mp3", "audio/pa/fl9teu0.mp3", "audio/pa/fl9usxw.mp3", "audio/pa/fl9ut3v.mp3", "audio/pa/fl9uuw9.mp3", "audio/pa/fl9uz0r.mp3", "audio/pa/fl9v7uc.mp3", "audio/pa/fl9vab8.mp3", "audio/pa/fl9vca3.mp3", "audio/pa/fl9x22t.mp3", "audio/pa/fl9zfsk.mp3", "audio/pa/fl9zfua.mp3", "audio/pa/fl9zj2m.mp3", "audio/pa/fl9zjrw.mp3", "audio/pa/fla16te.mp3", "audio/pa/fla1s81.mp3", "audio/pa/fla1s9k.mp3", "audio/pa/fla1s9r.mp3", "audio/pa/fla1vw0.mp3", "audio/pa/fla1vwu.mp3", "audio/pa/fla26my.mp3", "audio/pa/fla3vd7.mp3", "audio/pa/fla3xiy.mp3", "audio/pa/fla3yzx.mp3", "audio/pa/fla43nj.mp3", "audio/pa/fla4etc.mp3", "audio/pa/fla7e0l.mp3", "audio/pa/fla7o75.mp3", "audio/pa/fla8feo.mp3", "audio/pa/flaahaf.mp3", "audio/pa/flab0pr.mp3", "audio/pa/flab4ev.mp3", "audio/pa/flabkku.mp3", "audio/pa/flacidc.mp3", "audio/pa/flad2v0.mp3", "audio/pa/flad6oo.mp3", "audio/pa/flada4c.mp3", "audio/pa/fladau0.mp3", "audio/pa/fladb8o.mp3", "audio/pa/fladc5o.mp3", "audio/pa/fladgth.mp3", "audio/pa/flado4l.mp3", "audio/pa/fladp66.mp3", "audio/pa/fladwlf.mp3", "audio/pa/fladx86.mp3", "audio/pa/fladxmm.mp3", "audio/pa/fladxug.mp3", "audio/pa/flae0ne.mp3", "audio/pa/flaesn7.mp3", "audio/pa/flafahe.mp3", "audio/pa/flafb9v.mp3", "audio/pa/flafg7y.mp3", "audio/pa/flafo7e.mp3", "audio/pa/flafqku.mp3", "audio/pa/flafu2f.mp3", "audio/pa/flafu8x.mp3", "audio/pa/flolja4.mp3", "audio/pa/fop48st.mp3", "audio/pa/fos2chm.mp3", "audio/pa/fos2chv.mp3", "audio/pa/fos2ese.mp3", "audio/pa/fpsnje4.mp3", "audio/pa/fqayqeu.mp3", "audio/pa/fr2xh6w.mp3", "audio/pa/fr4r8ac.mp3", "audio/pa/frk71bi.mp3", "audio/pa/frxj7pk.mp3", "audio/pa/fse4m8g.mp3", "audio/pa/fse4mb2.mp3", "audio/pa/fstqpvx.mp3", "audio/pa/fu3l60i.mp3", "audio/pa/fvk2oc8.mp3", "audio/pa/fvzhe76.mp3", "audio/pa/fw2iayl.mp3", "audio/pa/fw3t5s3.mp3", "audio/pa/fwnoc2n.mp3", "audio/pa/fx7cad9.mp3", "audio/pa/fx8n56r.mp3", "audio/pa/fxvy3zb.mp3", "audio/pa/fyb0nkv.mp3", "audio/pa/fye3f8.mp3", "audio/pa/fyiv2hc.mp3", "audio/pa/fyiv2it.mp3", "audio/pa/fyiv2iv.mp3", "audio/pa/fyiv2jq.mp3", "audio/pa/fyiv2k0.mp3", "audio/pa/fyiv2kp.mp3", "audio/pa/fyiv2m9.mp3", "audio/pa/fyiv2nw.mp3", "audio/pa/fyiv2oo.mp3", "audio/pa/fyiv2pe.mp3", "audio/pa/fyiv2xz.mp3", "audio/pa/fyiv2y3.mp3", "audio/pa/fyiv2yr.mp3", "audio/pa/fyiv2yy.mp3", "audio/pa/fyiv2z3.mp3", "audio/pa/fyiv30q.mp3", "audio/pa/fyiv34y.mp3", "audio/pa/fyiv350.mp3", "audio/pa/fyiv351.mp3", "audio/pa/fyiv36t.mp3", "audio/pa/fyiv3db.mp3", "audio/pa/fyiv3eo.mp3", "audio/pa/fyiv3ep.mp3", "audio/pa/fyiv3gq.mp3", "audio/pa/fyiv3gx.mp3", "audio/pa/fyiv3pw.mp3", "audio/pa/fyiv3r8.mp3", "audio/pa/fyiv3s3.mp3", "audio/pa/fyiv3tm.mp3", "audio/pa/fyiv3ts.mp3", "audio/pa/fyiv3u2.mp3", "audio/pa/fyiv3uf.mp3", "audio/pa/fyiv3v0.mp3", "audio/pa/fyiv3ve.mp3", "audio/pa/fyte242.mp3", "audio/pa/m10r2u9w.mp3", "audio/pa/m112ud2f.mp3", "audio/pa/m11w6v2i.mp3", "audio/pa/m13tyyaz.mp3", "audio/pa/m1664r7g.mp3", "audio/pa/m16gpzct.mp3", "audio/pa/m1eefzml.mp3", "audio/pa/m1f2aokm.mp3", "audio/pa/m1fb0ud.mp3", "audio/pa/m1gap2vo.mp3", "audio/pa/m1jqi0af.mp3", "audio/pa/m1k9rw9n.mp3", "audio/pa/m1mdbvic.mp3", "audio/pa/m1mtz2o6.mp3", "audio/pa/m1oj4xdo.mp3", "audio/pa/m1ooptgu.mp3", "audio/pa/m1qjaf5y.mp3", "audio/pa/m1rfl963.mp3", "audio/pa/m1sgq8wt.mp3", "audio/pa/m1t0crc9.mp3", "audio/pa/m1vr4scu.mp3", "audio/pa/m1vvycga.mp3", "audio/pa/m1y22m70.mp3", "audio/pa/m1y3vli.mp3", "audio/pa/m231ces.mp3", "audio/pa/m23rx86.mp3", "audio/pa/m2xu4hm.mp3", "audio/pa/m4vtn4w.mp3", "audio/pa/m50zw05.mp3", "audio/pa/m5288g8.mp3", "audio/pa/m5axir4.mp3", "audio/pa/m5lkuz8.mp3", "audio/pa/m7cmeyw.mp3", "audio/pa/m7xckzb.mp3", "audio/pa/mdvqrdg.mp3", "audio/pa/meujy4m.mp3", "audio/pa/mgkrpr5.mp3", "audio/pa/mlrhl3w.mp3", "audio/pa/mlyhlw9.mp3", "audio/pa/mmwf8u.mp3", "audio/pa/mpmsjjv.mp3", "audio/pa/mpza7kd.mp3", "audio/pa/mpzcxur.mp3", "audio/pa/mpzfo2x.mp3", "audio/pa/mpzkei1.mp3", "audio/pa/mpzlx5x.mp3", "audio/pa/mpzn4h1.mp3", "audio/pa/mpzp6wk.mp3", "audio/pa/mr7sbve.mp3", "audio/pa/mrotorh.mp3", "audio/pa/mrxp75z.mp3", "audio/pa/mwfch6j.mp3", "audio/stories/st01_0.mp3", "audio/stories/st01_1.mp3", "audio/stories/st01_10.mp3", "audio/stories/st01_11.mp3", "audio/stories/st01_2.mp3", "audio/stories/st01_3.mp3", "audio/stories/st01_4.mp3", "audio/stories/st01_5.mp3", "audio/stories/st01_6.mp3", "audio/stories/st01_7.mp3", "audio/stories/st01_8.mp3", "audio/stories/st01_9.mp3", "audio/stories/st02_0.mp3", "audio/stories/st02_1.mp3", "audio/stories/st02_10.mp3", "audio/stories/st02_11.mp3", "audio/stories/st02_12.mp3", "audio/stories/st02_2.mp3", "audio/stories/st02_3.mp3", "audio/stories/st02_4.mp3", "audio/stories/st02_5.mp3", "audio/stories/st02_6.mp3", "audio/stories/st02_7.mp3", "audio/stories/st02_8.mp3", "audio/stories/st02_9.mp3", "audio/stories/st03_0.mp3", "audio/stories/st03_1.mp3", "audio/stories/st03_10.mp3", "audio/stories/st03_11.mp3", "audio/stories/st03_2.mp3", "audio/stories/st03_3.mp3", "audio/stories/st03_4.mp3", "audio/stories/st03_5.mp3", "audio/stories/st03_6.mp3", "audio/stories/st03_7.mp3", "audio/stories/st03_8.mp3", "audio/stories/st03_9.mp3", "audio/stories/st04_0.mp3", "audio/stories/st04_1.mp3", "audio/stories/st04_10.mp3", "audio/stories/st04_11.mp3", "audio/stories/st04_12.mp3", "audio/stories/st04_13.mp3", "audio/stories/st04_14.mp3", "audio/stories/st04_15.mp3", "audio/stories/st04_16.mp3", "audio/stories/st04_17.mp3", "audio/stories/st04_18.mp3", "audio/stories/st04_2.mp3", "audio/stories/st04_3.mp3", "audio/stories/st04_4.mp3", "audio/stories/st04_5.mp3", "audio/stories/st04_6.mp3", "audio/stories/st04_7.mp3", "audio/stories/st04_8.mp3", "audio/stories/st04_9.mp3", "audio/stories/st05_0.mp3", "audio/stories/st05_1.mp3", "audio/stories/st05_10.mp3", "audio/stories/st05_11.mp3", "audio/stories/st05_12.mp3", "audio/stories/st05_2.mp3", "audio/stories/st05_3.mp3", "audio/stories/st05_4.mp3", "audio/stories/st05_5.mp3", "audio/stories/st05_6.mp3", "audio/stories/st05_7.mp3", "audio/stories/st05_8.mp3", "audio/stories/st05_9.mp3", "audio/stories/st06_0.mp3", "audio/stories/st06_1.mp3", "audio/stories/st06_10.mp3", "audio/stories/st06_11.mp3", "audio/stories/st06_12.mp3", "audio/stories/st06_2.mp3", "audio/stories/st06_3.mp3", "audio/stories/st06_4.mp3", "audio/stories/st06_5.mp3", "audio/stories/st06_6.mp3", "audio/stories/st06_7.mp3", "audio/stories/st06_8.mp3", "audio/stories/st06_9.mp3", "audio/stories/st07_0.mp3", "audio/stories/st07_1.mp3", "audio/stories/st07_10.mp3", "audio/stories/st07_11.mp3", "audio/stories/st07_2.mp3", "audio/stories/st07_3.mp3", "audio/stories/st07_4.mp3", "audio/stories/st07_5.mp3", "audio/stories/st07_6.mp3", "audio/stories/st07_7.mp3", "audio/stories/st07_8.mp3", "audio/stories/st07_9.mp3", "audio/stories/st08_0.mp3", "audio/stories/st08_1.mp3", "audio/stories/st08_10.mp3", "audio/stories/st08_11.mp3", "audio/stories/st08_2.mp3", "audio/stories/st08_3.mp3", "audio/stories/st08_4.mp3", "audio/stories/st08_5.mp3", "audio/stories/st08_6.mp3", "audio/stories/st08_7.mp3", "audio/stories/st08_8.mp3", "audio/stories/st08_9.mp3", "audio/stories/st09_0.mp3", "audio/stories/st09_1.mp3", "audio/stories/st09_10.mp3", "audio/stories/st09_11.mp3", "audio/stories/st09_12.mp3", "audio/stories/st09_13.mp3", "audio/stories/st09_14.mp3", "audio/stories/st09_15.mp3", "audio/stories/st09_16.mp3", "audio/stories/st09_17.mp3", "audio/stories/st09_18.mp3", "audio/stories/st09_2.mp3", "audio/stories/st09_3.mp3", "audio/stories/st09_4.mp3", "audio/stories/st09_5.mp3", "audio/stories/st09_6.mp3", "audio/stories/st09_7.mp3", "audio/stories/st09_8.mp3", "audio/stories/st09_9.mp3", "audio/stories/st10_0.mp3", "audio/stories/st10_1.mp3", "audio/stories/st10_10.mp3", "audio/stories/st10_2.mp3", "audio/stories/st10_3.mp3", "audio/stories/st10_4.mp3", "audio/stories/st10_5.mp3", "audio/stories/st10_6.mp3", "audio/stories/st10_7.mp3", "audio/stories/st10_8.mp3", "audio/stories/st10_9.mp3", "audio/stories/st11_0.mp3", "audio/stories/st11_1.mp3", "audio/stories/st11_10.mp3", "audio/stories/st11_11.mp3", "audio/stories/st11_2.mp3", "audio/stories/st11_3.mp3", "audio/stories/st11_4.mp3", "audio/stories/st11_5.mp3", "audio/stories/st11_6.mp3", "audio/stories/st11_7.mp3", "audio/stories/st11_8.mp3", "audio/stories/st11_9.mp3", "audio/stories/st12_0.mp3", "audio/stories/st12_1.mp3", "audio/stories/st12_10.mp3", "audio/stories/st12_11.mp3", "audio/stories/st12_2.mp3", "audio/stories/st12_3.mp3", "audio/stories/st12_4.mp3", "audio/stories/st12_5.mp3", "audio/stories/st12_6.mp3", "audio/stories/st12_7.mp3", "audio/stories/st12_8.mp3", "audio/stories/st12_9.mp3", "audio/stories/st13_0.mp3", "audio/stories/st13_1.mp3", "audio/stories/st13_10.mp3", "audio/stories/st13_11.mp3", "audio/stories/st13_2.mp3", "audio/stories/st13_3.mp3", "audio/stories/st13_4.mp3", "audio/stories/st13_5.mp3", "audio/stories/st13_6.mp3", "audio/stories/st13_7.mp3", "audio/stories/st13_8.mp3", "audio/stories/st13_9.mp3", "audio/stories/st14_0.mp3", "audio/stories/st14_1.mp3", "audio/stories/st14_10.mp3", "audio/stories/st14_11.mp3", "audio/stories/st14_12.mp3", "audio/stories/st14_13.mp3", "audio/stories/st14_14.mp3", "audio/stories/st14_15.mp3", "audio/stories/st14_16.mp3", "audio/stories/st14_17.mp3", "audio/stories/st14_18.mp3", "audio/stories/st14_19.mp3", "audio/stories/st14_2.mp3", "audio/stories/st14_3.mp3", "audio/stories/st14_4.mp3", "audio/stories/st14_5.mp3", "audio/stories/st14_6.mp3", "audio/stories/st14_7.mp3", "audio/stories/st14_8.mp3", "audio/stories/st14_9.mp3", "audio/stories/st15_0.mp3", "audio/stories/st15_1.mp3", "audio/stories/st15_10.mp3", "audio/stories/st15_11.mp3", "audio/stories/st15_2.mp3", "audio/stories/st15_3.mp3", "audio/stories/st15_4.mp3", "audio/stories/st15_5.mp3", "audio/stories/st15_6.mp3", "audio/stories/st15_7.mp3", "audio/stories/st15_8.mp3", "audio/stories/st15_9.mp3", "audio/stories/st16_0.mp3", "audio/stories/st16_1.mp3", "audio/stories/st16_10.mp3", "audio/stories/st16_11.mp3", "audio/stories/st16_2.mp3", "audio/stories/st16_3.mp3", "audio/stories/st16_4.mp3", "audio/stories/st16_5.mp3", "audio/stories/st16_6.mp3", "audio/stories/st16_7.mp3", "audio/stories/st16_8.mp3", "audio/stories/st16_9.mp3", "audio/stories/st17_0.mp3", "audio/stories/st17_1.mp3", "audio/stories/st17_10.mp3", "audio/stories/st17_11.mp3", "audio/stories/st17_2.mp3", "audio/stories/st17_3.mp3", "audio/stories/st17_4.mp3", "audio/stories/st17_5.mp3", "audio/stories/st17_6.mp3", "audio/stories/st17_7.mp3", "audio/stories/st17_8.mp3", "audio/stories/st17_9.mp3", "audio/stories/st18_0.mp3", "audio/stories/st18_1.mp3", "audio/stories/st18_10.mp3", "audio/stories/st18_11.mp3", "audio/stories/st18_12.mp3", "audio/stories/st18_2.mp3", "audio/stories/st18_3.mp3", "audio/stories/st18_4.mp3", "audio/stories/st18_5.mp3", "audio/stories/st18_6.mp3", "audio/stories/st18_7.mp3", "audio/stories/st18_8.mp3", "audio/stories/st18_9.mp3", "audio/stories/st19_0.mp3", "audio/stories/st19_1.mp3", "audio/stories/st19_10.mp3", "audio/stories/st19_11.mp3", "audio/stories/st19_12.mp3", "audio/stories/st19_2.mp3", "audio/stories/st19_3.mp3", "audio/stories/st19_4.mp3", "audio/stories/st19_5.mp3", "audio/stories/st19_6.mp3", "audio/stories/st19_7.mp3", "audio/stories/st19_8.mp3", "audio/stories/st19_9.mp3", "audio/stories/st20_0.mp3", "audio/stories/st20_1.mp3", "audio/stories/st20_10.mp3", "audio/stories/st20_11.mp3", "audio/stories/st20_12.mp3", "audio/stories/st20_13.mp3", "audio/stories/st20_14.mp3", "audio/stories/st20_15.mp3", "audio/stories/st20_16.mp3", "audio/stories/st20_17.mp3", "audio/stories/st20_18.mp3", "audio/stories/st20_19.mp3", "audio/stories/st20_2.mp3", "audio/stories/st20_3.mp3", "audio/stories/st20_4.mp3", "audio/stories/st20_5.mp3", "audio/stories/st20_6.mp3", "audio/stories/st20_7.mp3", "audio/stories/st20_8.mp3", "audio/stories/st20_9.mp3"]);
// lang-app.js: the browser half of the language layer (lang.js is the data half). build.py puts it at the top of the app
// section of any course whose meta has "lang": true. It plays clips, auto-plays a listening question once, and lets anyone
// report a clip that sounds wrong (saved in S.flags, which sync, so a tutor sees it next time).
document.head.insertAdjacentHTML('beforeend',`<style>.gsay{display:inline-flex;gap:6px;margin:6px 0;flex-wrap:wrap;align-items:center}.gsay .btn{min-height:44px;padding:6px 14px}.gsay .btn.on{outline:2px solid var(--hi)}
.vtab{border-collapse:collapse;margin:10px 0;width:100%}.vtab td{padding:6px 8px;border-bottom:1px solid var(--line,#444);vertical-align:middle}.vtab td:first-child{font-size:1.25em;white-space:nowrap}.vtab td:nth-child(2){opacity:.75;white-space:nowrap}.lwords{margin:10px 0 4px;padding:10px 12px;border:1px dashed var(--line,#444);border-radius:10px}.lwords .row{gap:8px;margin:0}.lwl{display:flex;flex-wrap:wrap;gap:4px 6px}.lw{margin:2px 0}.lw .btn{min-height:36px;padding:4px 12px}
.fbsay{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:4px 0}.arep{background:none;border:0;color:var(--mut,#999);text-decoration:underline;font:inherit;font-size:.85em;cursor:pointer;padding:4px}</style>`);
let LG_A=null,LG_TM=0;
// silence: before another clip, when the question changes, and while the microphone listens
function lgStop(){clearTimeout(LG_TM);if(LG_A){LG_A.onended=null;LG_A.pause();LG_A=null}}
globalThis.EXT=globalThis.EXT||{};{const prev=EXT.leave;EXT.leave=()=>{if(prev)prev();lgStop()}}
function lgPlay(box,rate){lgStop();const fs=box.dataset.f.split(' ');let i=0;
  const next=()=>{if(i>=fs.length){box.querySelectorAll('.btn').forEach(b=>b.classList.remove('on'));return}const a=new Audio(fs[i++]);a.playbackRate=rate;a.preservesPitch=true;LG_A=a;a.onended=()=>{LG_TM=setTimeout(next,450)};
    a.onerror=()=>{if(!box.querySelector('.note'))box.insertAdjacentHTML('beforeend','<span class="note"> The audio clip failed to load.</span>')};a.play().catch(()=>{})};next();lgRepBtn(box)}
// "Sounds wrong?" appears next to a clip once it has been played
function lgRepBtn(box){if(box.querySelector('.arep')||box.closest('.lwl'))return;const fs=box.dataset.f.split(' '),fl=(S.flags||[]).some(f=>f.audio===box.dataset.f&&!f.undone);
  box.insertAdjacentHTML('beforeend',`<button type="button" class="arep" data-arep="1">${fl?'Reported ✓ (undo)':'Sounds wrong?'}</button>`)}
function lgReport(b){const box=b.closest('.gsay'),f=box.dataset.f;S.flags=S.flags||[];const ex=S.flags.find(x=>x.audio===f);
  if(ex){ex.undone=!ex.undone;ex.uat=Date.now()}else{const txt=f.split(' ').map(p=>(LG.audio.get(p)||{}).text||p).join(' / '),id=(typeof cur!=='undefined'&&cur&&cur.id)||'audio';
    S.flags.push({t:Date.now(),uat:Date.now(),ctx:'audio',id,topic:TOP[id]?TOP[id].n:'Audio',q:`Audio clip sounds wrong: ${txt}`,a:'',ans:f,steps:[],audio:f});if(S.flags.length>60)S.flags.splice(0,S.flags.length-60)}
  save();const on=S.flags.find(x=>x.audio===f&&!x.undone);b.textContent=on?'Reported ✓ (undo)':'Sounds wrong?';if(on)b.title='Thanks: it will be checked and re-recorded.'}
document.addEventListener('click',e=>{const r=e.target.closest('[data-arep]');if(r){e.preventDefault();e.stopPropagation();lgReport(r);return}
  const b=e.target.closest('.gsay [data-sp]');if(!b)return;e.preventDefault();e.stopPropagation();const box=b.closest('.gsay');box.querySelectorAll('.btn').forEach(x=>x.classList.toggle('on',x===b));lgPlay(box,+b.dataset.sp)},true);
// a listening question plays its clip once, as soon as it appears; ▶ Play / Slow replay it
const LG_AUTO=new WeakSet();
function lgAuto(){if(typeof cur==='undefined'||!cur||cur.ph==='teach')return;const q=cur.q||(cur.qs&&cur.qs[cur.i])||(cur.items&&cur.items[cur.i]&&cur.items[cur.i].q);if(!q||typeof q!=='object'||LG_AUTO.has(q))return;
  // only the current question counts: lessons and reviews keep earlier questions on the page, so never fall back to their players
  const now=document.querySelector('#run .stp.now');const qel=now?now.querySelector('.q'):[...document.querySelectorAll('#run .q')].find(e=>!e.closest('.ex,.stp.past'));if(!qel)return;
  LG_AUTO.add(q);const box=qel.querySelector('.gsay');if(!box)return;const b=box.querySelector('[data-sp="1"]');if(b)b.classList.add('on');lgPlay(box,1)}
(()=>{const r=document.getElementById('run');if(!r)return;let t=0;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(lgAuto,60)}).observe(r,{childList:true,subtree:true})})();
// P plays the current question's clip (when you're not typing)
document.addEventListener('keydown',e=>{if(e.key!=='p'&&e.key!=='P')return;if(e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;if(t.tagName==='INPUT'||t.tagName==='TEXTAREA')return;const b=document.querySelector('#run .stp.now .q .gsay [data-sp="1"], #run .stp.now .gsay [data-sp="1"], #run .card .gsay [data-sp="1"]');if(b){e.preventDefault();b.click()}});

// voice.js: speaking practice for language courses (meta "lang": true). build.py appends it after lang-app.js.
// Part A, the voice check: on speaking questions (LG.speak: topic id → time limit in ms, 0 = none) a 🎤 Speak button
//   listens with the browser's own speech recogniser (Web Speech API, LG.bcp e.g. 'gu-IN') and marks what you said.
// Part B, Talk mode: a live spoken conversation with Gemini (Live API over WebSocket, straight from the browser, with the
//   user's own free AI Studio key kept in localStorage). After each of your turns a text model marks that line, and
//   at the end a summary is saved in S.talk, which syncs.
//   Speak or pick, never both: while Speak is up the options are only there to read. "Can't speak right now" brings picking back
//   for half an hour; a blocked or missing microphone, or two answers it can't make out, does so for that question.
// Both stay hidden when the page runs inside a frame (the claude.ai artifact), when the browser lacks the API, or (Talk)
// until LG.talkAfter (default s3) is mastered. Nothing here changes how a question is marked unless the user speaks.
(()=>{
const VX_ON=window.top===window&&/^https?:$/.test(location.protocol)&&typeof LG!=='undefined';
if(!VX_ON)return;
// ---- settings (edit here when Google renames models: check https://ai.google.dev/gemini-api/docs/models) ----
const LIVE_MODEL='gemini-4-live';        // native-audio Live model (free tier on 20 Dec 2026)
const TEXT_MODEL='gemini-3.8-flash';     // text model that marks each spoken line (free tier on 20 Dec 2026)
const API='https://generativelanguage.googleapis.com';
const LIVE_URL='wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent';
const GOAL_S=5*60;             // our choice: short, focused talks after a lesson
const SLIPS=2,WORDS_N=500,AGAIN_N=8,FIX_N=2;          // slips on one lesson before its review is brought forward (one could be a mishearing); most reviews per talk
const KEYK='vx-gemini',BADK='vx-sr-bad',MUTEK='vx-mute',MUTE_MS=30*6e4;
const dev=k=>{try{return localStorage.getItem('vx-dev-'+k)}catch(e){return null}};  // test hooks: vx-dev-live, vx-dev-api, vx-dev-mic
const SPEAK=LG.speak||{s2:0,s3:3000,s4:0,s5:0},AFTER=LG.talkAfter||'s3',LOCALE=LG.bcp||'gu-IN',LNAME=LG.name;
const vesc=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const vplain=h=>{const d=document.createElement('div');d.innerHTML=String(h??'');return d.textContent.replace(/\s+/g,' ').trim()};
document.head.insertAdjacentHTML('beforeend',`<style>
.vxa{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:10px 0 2px}.vxa .btn{min-height:44px}.vxa .btn.on{outline:2px solid var(--hi);animation:vxp 1s infinite}
@keyframes vxp{50%{opacity:.6}}.vxlock .opt{pointer-events:none;border-style:dashed}.vxlock [data-a=check],.vxlock [data-a=rcheck],.vxlock [data-a=xcheck],.vxlock [data-a=dcheck],.vxlock [data-a=qnext]{display:none}.vxsaid{margin:6px 0}.vxsaid .m{font-size:1.1em}
#vxdlg{width:min(980px,96vw);max-height:94vh;border:1px solid var(--line);border-radius:12px;background:var(--bg,#15171c);color:inherit;padding:16px}
#vxdlg::backdrop{background:#000a}#vxdlg h3{margin:.2em 0 .5em}.vxtop{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.vxtopics{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 14px}.vxtopics .btn.on,#vxdlg [data-vg].on{outline:2px solid var(--hi)}
.vxgrid{display:grid;grid-template-columns:1.2fr 1fr;gap:12px;margin-top:10px}@media(max-width:720px){.vxgrid{grid-template-columns:1fr}}
.vxpane{border:1px solid var(--line);border-radius:10px;padding:10px;height:44vh;overflow:auto}@media(max-width:720px){.vxpane{height:26vh}}
.vxl{margin:6px 0;line-height:1.5}.vxl.me{text-align:right}.vxl .who{font-size:.75em;opacity:.65;display:block}
.vxc{border-bottom:1px solid var(--line);padding:6px 0}.vxc .ok{color:var(--ok,#4caf50)}.vxc ins{background:#f5b40033;text-decoration:none;border-radius:3px}
.vxbar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px}.vxptt{min-height:64px;min-width:180px;font-size:1.1em;touch-action:none;user-select:none;-webkit-user-select:none}
.vxptt.on{outline:3px solid var(--hi)}.vxclock{font:600 1.4em/1 ui-monospace,monospace}.vxclock.goal{color:var(--ok,#4caf50)}.vxmsg{margin:8px 0}
.vxsum td{padding:3px 10px 3px 0;vertical-align:top}</style>`);

// =====================================================================================================
// Part A: voice check
// =====================================================================================================
const getSR=()=>window.SpeechRecognition||window.webkitSpeechRecognition;  // looked up when used, so a test can swap it
const srBad=()=>{try{return localStorage.getItem(BADK)===LOCALE}catch(e){return false}};
const muted=()=>{try{return Date.now()<+localStorage.getItem(MUTEK)}catch(e){return false}};
globalThis.vxTell=()=>srBad()||muted()?null:getSR()||null;   // dictation for a story's retelling (stories.js)
const norm=s=>String(s??'').normalize('NFC').replace(/<[^>]*>/g,'').replace(/[\s?!.,।॥;:'"“”‘’()\-–—…​-‍]/g,'');
function edit(a,b){a=[...a];b=[...b];let p=Array.from({length:b.length+1},(_,j)=>j);for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]}
// Marking, in the recogniser's rank order: the first alternative that is decisive wins. Decisive = equal (after normalising)
// to an option, or within 15% of an option's length and strictly nearer to it than to every other option. So a recogniser slip
// elsewhere in the sentence is forgiven, but saying a wrong option (they differ by one word: ભણે for ભણું) is not.
const nasal=/[\u0A81\u0A82\u0901\u0902]/g;  // recognisers often drop the nasal dot (ં ઁ ं ँ): ignore it, unless it is all that separates two options
function vxMatch(alts,target,others=[]){const loose=!others.some(o=>norm(o).replace(nasal,'')===norm(target).replace(nasal,'')&&norm(o)!==norm(target)),N=x=>loose?norm(x).replace(nasal,''):norm(x);
  const t=N(target),O=[...new Set(others.map(N))].filter(x=>x&&x!==t),first=alts.find(a=>N(a))||'';
  for(const a of alts){const n=N(a);if(!n)continue;if(n===t)return {ok:true,d:0,s:a};if(O.includes(n))return {ok:false,d:edit(n,t),s:a,wrong:true};
    const dt=edit(n,t),dw=O.length?Math.min(...O.map(o=>edit(n,o))):1e9;
    if(dt<dw&&dt<=Math.max(1,Math.floor(t.length*VX_TOL)))return {ok:true,d:dt,s:a};
    const near=O.find(o=>edit(n,o)===dw);if(near&&dw<dt&&dw<=Math.max(1,Math.floor(near.length*VX_TOL)))return {ok:false,d:dt,s:a,wrong:true}}
  return {ok:false,d:first?edit(N(first),t):0,s:first}}
const VX_TOL=.15;
globalThis.VX={match:vxMatch,norm,edit};
function curQ(){if(typeof cur==='undefined'||!cur||cur.ph==='teach'||cur.fb)return null;const it=cur.items&&cur.items[cur.i];
  const q=cur.q||(cur.qs&&cur.qs[cur.i])||(it&&it.q);const id=(it&&it.id)||(cur.kps&&cur.kps[cur.i%cur.kps.length]&&cur.kps[cur.i%cur.kps.length].id)||cur.id;return q&&typeof q==='object'?{q,id}:null}
function speakTarget(q){if(q.kind!=='mcq')return null;const t=vplain(q.ch[q.ans]);return LG.re.test(t)?t:null}
// a produced answer: the mic writes what it heard into the box, and you check it before sending, so a mishearing costs nothing
function vxProd(){const i=document.querySelector('#run .stp.now #in0, #run #in0');if(!i||i.readOnly||document.querySelector('[data-vxp]'))return;i.insertAdjacentHTML('afterend',' <button class="btn" type="button" data-vxp="1" aria-label="Say it">🎤</button>')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-vxp]');if(!b)return;e.preventDefault();if(VXR){try{VXR.stop()}catch(_){}return}const i=document.getElementById('in0'),r=new (getSR())();VXR=r;r.lang=LOCALE;r.interimResults=true;b.classList.add('on');if(typeof lgStop==='function')lgStop();
  const end=()=>{VXR=null;b.classList.remove('on')};r.onresult=ev=>{if(!i.readOnly&&i.isConnected)i.value=[...ev.results].map(x=>x[0].transcript).join(' ').trim()};r.onend=end;r.onerror=ev=>{end();if(ev.error==='not-allowed')i.placeholder='microphone blocked: type it';if(ev.error==='language-not-supported'||ev.error==='service-not-allowed'){try{localStorage.setItem(BADK,LOCALE)}catch(_){}b.remove()}};
  setTimeout(()=>{if(VXR===r)try{r.stop()}catch(_){}},9000);try{r.start()}catch(_){end()}});
function vxInject(){document.querySelectorAll('.vxlock').forEach(e=>{if(!e.querySelector('[data-vx]'))e.classList.remove('vxlock')});   // the question it belonged to has gone
  if(VXR&&!document.querySelector('[data-vx].on,[data-vxp].on')){try{VXR.abort()}catch(e){}VXR=null}
  if(!getSR()||srBad())return;const c=curQ();if(!c)return;if(c.q.prod){vxProd();return}const {q,id}=c,top=baseId(id||'');if(!(top in SPEAK)||muted()||q._vxoff)return;const tg=speakTarget(q);if(!tg)return;
  const now=document.querySelector('#run .stp.now')||document.querySelector('#run');const qel=now&&[...now.querySelectorAll('.q')].find(e=>!e.closest('.ex,.stp.past'));if(!qel)return;
  const opts=qel.parentElement.querySelector('.opts');if(!opts||opts.parentElement.querySelector('.vxa'))return;
  const lim=SPEAK[top]||0;q._vx={tg,lim,others:q.ch.filter((_,j)=>j!==q.ans).map(vplain)};
  opts.insertAdjacentHTML('beforebegin',`<div class="vxa"><button class="btn go" type="button" data-vx="1">🎤 Speak</button><button class="btn ghost" type="button" data-vxmute="1">Can't speak right now</button><span class="note" data-vxn>${lim?`Say the right one. Start within ${lim/1000} seconds.`:'Say the right one.'}</span></div>`);
  now.classList.add('vxlock');opts.querySelectorAll('.opt').forEach(o=>{o.disabled=true})}
// back to picking: for this question, or (Can't speak right now) for the next half hour
function vxPick(btn,q,msg){if(VXR){try{VXR.abort()}catch(e){}VXR=null}q._vxoff=1;delete q.vo;const now=btn.closest('.vxlock');if(now){now.classList.remove('vxlock');now.querySelectorAll('.opts .opt').forEach(o=>{o.disabled=false})}
  const a=btn.closest('.vxa');if(a)a.innerHTML=`<span class="note" role="status">${msg}</span>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-vxmute]');if(!b)return;e.preventDefault();e.stopPropagation();const c=curQ();try{localStorage.setItem(MUTEK,Date.now()+MUTE_MS)}catch(_){}if(c)vxPick(b,c.q,'Speaking is off for 30 minutes. Pick the answer.')},true);
let VXR=null;
function vxListen(btn){const c=curQ();if(!c||!c.q._vx)return;const {q}=c,{tg,lim,others}=q._vx,note=btn.parentElement.querySelector('[data-vxn]');
  if(VXR){try{VXR.abort()}catch(e){}VXR=null}
  const SR=getSR();const r=new SR();VXR=r;r.lang=LOCALE;r.maxAlternatives=5;r.interimResults=true;r.continuous=false;
  if(typeof lgStop==='function')lgStop();let t0=performance.now(),heardAt=0,done=false,timer=0,hard=0;btn.classList.add('on');btn.textContent='🎤 Listening…';
  const stop=()=>{clearTimeout(timer);clearTimeout(hard);btn.classList.remove('on');btn.textContent='🎤 Speak again';VXR=null};
  const finish=(alts,late)=>{if(done||q._vxoff)return;done=true;stop();try{r.abort()}catch(e){}
    const m=alts.length?vxMatch(alts,tg,others):{ok:false,d:0,s:''};
    if(alts.length&&!late&&!m.ok&&!m.wrong){q._vxn=(q._vxn||0)+1;if(q._vxn>1)vxPick(btn,q,"Couldn't make that out. Pick the answer.");else note.textContent=`Heard: ${m.s||'nothing clear'}. Say it again.`;return}  // none of the options: likely a mishearing, not a miss
    const ms=Math.round((heardAt||performance.now())-t0);
    q.vo={ok:m.ok&&!late,said:m.s,late,ms,match:m.ok};
    const now=btn.closest('.stp.now')||document.querySelector('#run');
    const b=now&&now.querySelector('[data-a=check],[data-a=rcheck],[data-a=xcheck],[data-a=dcheck],[data-a=qnext]');if(b)b.click()};
  r.onspeechstart=()=>{if(!heardAt)heardAt=performance.now()};
  r.onresult=e=>{if(!heardAt)heardAt=performance.now();const res=e.results[e.results.length-1];note.textContent='Heard: '+res[0].transcript;
    if(res.isFinal)finish([...res].map(a=>a.transcript),!!(lim&&heardAt-t0>lim))};
  r.onerror=e=>{if(done||q._vxoff)return;const er=e.error;
    if(er==='no-speech'||er==='aborted'){if(lim&&!heardAt){finish([],true);return}stop();note.textContent="I didn't hear anything. Press and try again.";return}
    stop();if(er==='not-allowed'){vxPick(btn,q,'The microphone is blocked for this site. Pick the answer.');return}
    if(er==='language-not-supported'||er==='service-not-allowed'){try{localStorage.setItem(BADK,LOCALE)}catch(_){}vxPick(btn,q,'Speaking doesn\'t work in this browser. Pick the answer.');return}
    vxPick(btn,q,'Speech recognition isn\'t working right now. Pick the answer.')};
  r.onend=()=>{if(!done&&!heardAt&&lim){finish([],true)}else if(!done)stop()};
  // the clock starts once the microphone is on, not while the browser is still asking for it
  r.onstart=()=>{t0=performance.now();if(lim)timer=setTimeout(()=>{if(!heardAt)finish([],true)},lim);hard=setTimeout(()=>{try{r.stop()}catch(e){}},(lim||4000)+9000)};
  try{r.start()}catch(e){stop();vxPick(btn,q,'Could not start the microphone. Pick the answer.')}}
globalThis.EXT=globalThis.EXT||{};
{const prev=EXT.fb;EXT.fb=(q,...a)=>{const p=prev?prev(q,...a)||'':'';if(!q||!q.vo)return p;const v=q.vo;
  return p+`<div class="vxsaid">🎤 You said: <span class="m" lang="${LOCALE}">${v.said?vesc(v.said):'(nothing heard)'}</span>${v.late?` <b>· too slow</b> (over ${(q._vx&&q._vx.lim||3000)/1000} s, so it counts as a miss${v.match?' even though the words were right':''})`:v.ms?` · started after ${(v.ms/1000).toFixed(1)} s`:''}</div>`}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-vx]');if(!b)return;e.preventDefault();e.stopPropagation();vxListen(b)},true);
(()=>{const r=document.getElementById('run');if(!r)return;let t=0;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(vxInject,70)}).observe(r,{childList:true,subtree:true})})();

// =====================================================================================================
// Part B: Talk mode
// =====================================================================================================
const kcfg=()=>{try{return JSON.parse(localStorage.getItem(KEYK))||{}}catch(e){return {}}};
const setK=c=>localStorage.setItem(KEYK,JSON.stringify(c));
const unlocked=()=>typeof learned==='function'&&TOP[AFTER]&&T.filter(t=>t.id===AFTER||t.id.startsWith(AFTER+'_')).every(t=>learned(t.id));  // every piece, if the lesson was split
const canTalk=()=>!!(window.WebSocket&&window.AudioContext&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.AudioWorkletNode);
EXT.phubCount=(prev=>(k,...a)=>k==='speak'&&canTalk()&&TOP[AFTER]?1+(+(prev?prev(k,...a):0)||0):prev?prev(k,...a):'')(EXT.phubCount);
EXT.phub=(prev=>(k,...a)=>{const p=prev?prev(k,...a)||'':'';if(k!=='speak'||!canTalk()||!TOP[AFTER])return p;const ok=unlocked(),n=(S.talk||[]).length;
  return p+`<button class="task" data-vxt="1"><span class="th"><span class="tt"><span class="ic" aria-hidden="true">🗣</span>Talk</span><span class="tx">${ok?(n?n+' session'+(n>1?'s':''):'new'):(kcfg().key?'locked · key saved':'locked · set up key')}</span></span><span class="tname">${ok?`A spoken conversation in ${LNAME}, pitched at what you've mastered. About 5 minutes, using your latest lessons.`:`Unlocks when you master ${TOP[AFTER].n}. ${kcfg().key?'Your Gemini key is saved on this device.':'You can set up your Gemini key now, so it is ready.'}`}</span></button>`})(EXT.phub);
EXT.node=(prev=>(id,...a)=>{const p=prev?prev(id,...a)||'':'';if(!canTalk()||!TOP[id]||TOP[id].s!=='S'||!unlocked())return p;return p+`<div class="row" style="margin-top:6px"><button class="btn" data-vxt="1">🗣 Talk practice</button></div>`})(EXT.node);
document.addEventListener('click',e=>{const b=e.target.closest('[data-vxt]');if(!b)return;e.preventDefault();e.stopPropagation();talkOpen()},true);

const TOPICS=[['free','Free chat','anything you like'],['day','My day','what you did today and what you will do'],['uni','University','studies, lectures, exams, friends at university'],['family','Family','family members, what they do, visits'],['food','Food','favourite food, cooking, meals at home'],['plans','Plans','weekend, holidays and future plans'],
  ['elder','Role-play: greeting an elder','You are an elderly relative (a grandparent or aunt) the learner visits at home. Greet them warmly and ask the usual questions an elder asks.'],
  ['intro','Role-play: introducing myself','You are meeting the learner for the first time at a family function. Ask who they are, where they are from, what they study.'],
  ['phone','Role-play: a phone call','You are a relative phoning the learner. Start the way people answer the phone in this language, chat, then arrange when to meet.']];
let TK={topic:'free'};
const gtxt=()=>{const g=kcfg().g;return g?` The learner is ${g==='m'?'a man: use masculine forms for him, and he should use masculine forms about himself':'a woman: use feminine forms for her, and she should use feminine forms about herself'}.`:''};
function dlg(){let d=document.getElementById('vxdlg');if(!d){document.body.insertAdjacentHTML('beforeend','<dialog id="vxdlg" aria-label="Talk"></dialog>');d=document.getElementById('vxdlg');
  d.addEventListener('cancel',e=>{if(SES&&SES.live){e.preventDefault();talkEnd('ended')}});d.addEventListener('click',talkClick)}return d}
function talkOpen(){const d=dlg();if(!kcfg().key)return keyPanel();if(!d.open)d.showModal();homePanel()}
function homePanel(msg=''){if(!unlocked())return keyPanel(kcfg().key?`✅ Key saved on this device. Talk opens here once you master ${TOP[AFTER].n}.`:'');const d=dlg(),past=(S.talk||[]).slice(-5).reverse();
  d.innerHTML=`<div class="vxtop"><h3>🗣 Talk in ${LNAME}</h3><div class="row"><button class="btn ghost" data-vk="key">API key</button><button class="btn ghost" data-vk="close">Close</button></div></div>${msg?`<div class="fb no vxmsg">${msg}</div>`:''}
  <p class="note">A spoken conversation, pitched at the skills you've mastered. Speak only ${LNAME}. After a slip you get a hint: say the line again, or show the answer.</p>
  <div class="vxtopics">${TOPICS.map(t=>`<button class="btn ${TK.topic===t[0]?'on':''}" data-vtopic="${t[0]}">${t[1]}</button>`).join('')}</div>
  <div class="row" style="align-items:center"><span class="note">I'm</span>${[['m','a man'],['f','a woman']].map(([v,l])=>`<button class="btn ${kcfg().g===v?'on':''}" data-vg="${v}">${l}</button>`).join('')}<span class="note">(${LNAME} verbs agree with the speaker)</span></div><div class="row" style="margin-top:10px"><button class="btn go" data-vk="start">Start talking</button></div>
  ${past.length?`<h4 style="margin-top:16px">Recent sessions</h4><table class="vxsum note">${past.map(s=>`<tr><td>${new Date(s.t).toLocaleDateString()}</td><td>${vesc(s.topic)}</td><td>${s.min} min (you spoke ${s.spoke} min)</td><td>${s.guPct}% in ${LNAME}</td></tr>`).join('')}</table>`:''}`}
function keyPanel(msg=''){const d=dlg();if(!d.open)d.showModal();const c=kcfg();
  d.innerHTML=`<div class="vxtop"><h3>Talk mode: Gemini API key</h3><button class="btn ghost" data-vk="close">Close</button></div>${unlocked()?'':`<p class="note">Talk itself unlocks when you master ${TOP[AFTER].n}. Setting up the key now means it is ready then.</p>`}
  <p>Talk mode uses Google's Gemini Live API with your own free key. It is stored on this device only and sent only to Google.</p>
  <ol><li>Go to <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> and create a key (a new project just for this app is best).</li>
  <li>Paste it below and press <b>Save and test</b>.</li></ol>
  <p class="note"><b>Free tier: Google may use what you send to improve its products.</b> Don't say anything private.</p>
  <p class="note">Restricting the key to a website (anroh1.github.io) is not documented for the Live API, and browsers send no Referer header when they open its WebSocket, so a website-restricted key will most likely be refused. Instead keep this key in its own project, and in Google Cloud Console set that project's Gemini API quota low. <b>Save and test</b> tells you whether your key works here, so you can try a restriction and see.</p>
  <label>API key <input type="password" id="vxkey" autocomplete="off" spellcheck="false" style="width:100%" placeholder="${c.key?'saved (paste a new one to replace it)':'paste your key'}"></label>
  <div class="row" style="margin-top:10px"><button class="btn go" data-vk="savekey">Save and test</button>${c.key?'<button class="btn" data-vk="testkey">Test saved key</button><button class="btn ghost" data-vk="delkey">Remove key from this device</button>':''}${c.key&&unlocked()?'<button class="btn ghost" data-vk="home">Back</button>':''}</div>
  <div class="vxmsg note" id="vxkmsg">${msg}</div>`}
async function testKey(key){const m=document.getElementById('vxkmsg');const say=t=>{if(m)m.innerHTML=t};say('Testing…');
  try{const r=await fetch(`${dev('api')||API}/v1beta/models?pageSize=1000`,{headers:{'x-goog-api-key':key}});
    if(!r.ok){const j=await r.json().catch(()=>({}));say(`❌ Google refused the key (${r.status}): ${vesc(j.error&&j.error.message||r.statusText)}`);return false}
    const j=await r.json(),ms=(j.models||[]);const live=ms.find(x=>x.name==='models/'+LIVE_MODEL)||ms.find(x=>(x.supportedGenerationMethods||[]).includes('bidiGenerateContent')&&/live/.test(x.name));
    const txt=ms.find(x=>x.name==='models/'+TEXT_MODEL)||ms.find(x=>/flash/.test(x.name)&&(x.supportedGenerationMethods||[]).includes('generateContent'));
    const c=kcfg();c.live=live?live.name.replace('models/',''):LIVE_MODEL;c.text=txt?txt.name.replace('models/',''):TEXT_MODEL;setK(c);
    say('Key works for ordinary requests. Checking the live connection…');const ok=await liveProbe(key,c.live);
    say(ok===true?`✅ All set (voice model ${vesc(c.live)}, marking with ${vesc(c.text)}).`:`❌ The key works, but the live connection was refused: ${vesc(ok)}. If you restricted the key to a website, remove that restriction (see above).`);return ok===true}
  catch(e){say('❌ Could not reach Google: '+vesc(e.message));return false}}
function liveProbe(key,model){return new Promise(res=>{let w;try{w=new WebSocket(`${dev('live')||LIVE_URL}?key=${encodeURIComponent(key)}`)}catch(e){return res(e.message)}
  const to=setTimeout(()=>{try{w.close()}catch(e){}res('no answer in 10 s')},10000);
  w.onopen=()=>w.send(JSON.stringify({setup:{model:'models/'+model,generationConfig:{responseModalities:['AUDIO']}}}));
  w.onmessage=async ev=>{const j=await wsJSON(ev.data);if(j&&j.setupComplete){clearTimeout(to);w.close();res(true)}};
  w.onclose=ev=>{clearTimeout(to);res(ev.reason||('closed, code '+ev.code))}})}
async function wsJSON(d){try{if(typeof d==='string')return JSON.parse(d);if(d instanceof Blob)return JSON.parse(await d.text());return JSON.parse(new TextDecoder().decode(d))}catch(e){return null}}

// ---- what the learner knows → the system instruction ----
function known(){const core=[],words=new Map;
  for(const t of T){if(!learned(t.id))continue;if(t.s==='C'){const nm=t.n.replace(/^C\d+\w?\s*/,''),ps=t.kp.map(k=>k.n).filter(k=>!nm.includes(k));core.push(ps.length?`${nm} (${ps.join('; ')})`:nm)}
    for(const k of t.kp){if(typeof k.g!=='function')continue;const its=k.items||k.g.items;if(its)for(const it of its)for(const w of lgRuns(JSON.stringify(it)))for(const x of w.split(/\s+/))if(LG.re.test(x))words.set(x,(words.get(x)||0)+1);for(let i=0;i<25;i++){try{const q=k.g();for(const w of lgRuns([q.q,q.show,...(q.ch||[])].join(' ')))for(const x of w.split(/\s+/))if(LG.re.test(x))words.set(x,(words.get(x)||0)+1)}catch(e){}}}}
  return {core,words}}
// what this talk should practise: the grammar lesson finished last, and the words of the last word lessons
function focus(){const ids=[],seen=new Set;for(let i=S.log.length-1;i>=0;i--){const l=S.log[i];if(l.k==='lesson'&&!seen.has(l.id)&&TOP[l.id]&&learned(l.id)){seen.add(l.id);ids.push(l.id)}}
  const C=ids.filter(id=>TOP[id].s==='C').slice(0,2),V=ids.filter(id=>TOP[id].vocab).slice(0,3),words=[];
  for(const id of V)for(const [w,m] of kpItems(TOP[id].kp[0])||[])if(words.length<14)words.push([w,m]);return {C,words}}
const gramList=()=>T.filter(t=>t.s==='C'&&learned(t.id));
const ruleName=t=>`${t.n.replace(/^C\d+\w?\s*/,'')} (${t.kp.map(k=>k.n).join('; ')})`;
function focusText(){const {C,words}=focus();if(!C.length&&!words.length)return '';
  return `FOCUS OF THIS TALK (the learner has just learned this, so it matters more than covering the topic)\n${C.length?`- Grammar: ${C.map(id=>ruleName(TOP[id])).join('; ')}. Ask questions whose natural answer needs it, at least five times, each in a different everyday situation.\n`:''}${words.length?`- Words: ${words.map(([w,m])=>`${w} (${vplain(m)})`).join(', ')}. Work them into your questions, and ask things the learner would answer with them.\n`:''}- Keep it natural: never announce the focus or turn it into a drill.\n`}
function sysPrompt(topic){const {core,words}=known(),tp=TOPICS.find(t=>t[0]===topic)||TOPICS[0],role=['elder','intro','phone'].includes(topic);
  const sample=[...words.entries()].sort((a,b)=>b[1]-a[1]).slice(0,WORDS_N).map(x=>x[0]),again=TK.again&&TK.again.topic===topic?TK.again:null;
  return `You are a warm, patient ${LNAME} conversation partner for an adult learner whose first language is English. The whole conversation is spoken.${gtxt()}
${role?`Role-play: ${tp[2]}`:`Topic: ${tp[1]} (${tp[2]}).`} You start: open with one short greeting and one easy question.
LANGUAGE RULES
- Speak only standard modern ${LNAME}, the everyday kind families use. Never speak English, even if the learner does.
- If the learner switches to English, reply in ${LNAME}: give the ${LNAME} for what they meant in a few words, then gently invite them to say it in ${LNAME}.
- Short sentences: about 4 to 9 words. One question at a time. Speak a little slower than normal.
- Stay inside the grammar and words listed below (any form of a listed word is fine, and so are names, places and numbers). If you need a word that isn't listed, say it another way with listed words. Never use two unlisted words in one turn, and at most three in the whole talk.
- Never lecture, never explain grammar, and never say the corrected version of the learner's sentence: they get a hint on screen and try to fix it themselves. If they repeat their last sentence with a change, accept it in a word or two and carry on.
- If you can't tell what they meant, ask them to say it again in a few simple words.
- Keep your turns short so the learner talks more than you do.
${again?`SECOND GO: the learner has just had this same talk and wants to do it again, better. Ask these same questions in this order, with the same wording, then close warmly:\n${again.qs.map((q,i)=>`${i+1}. ${q}`).join('\n')}\n`:focusText()}CONVENTIONS THIS COURSE TEACHES (follow them)
${vplain(MOD.planBottom||'').slice(0,1600)}
GRAMMAR THE LEARNER HAS MASTERED
${core.length?core.map(x=>'- '+x).join('\n'):'- Only the basics: greetings, "to be", simple present.'}
WORDS THE LEARNER KNOWS
${sample.join(', ')||'(few so far: keep to very common words)'}`}

// ---- audio: mic → 16 kHz PCM16 chunks (AudioWorklet), and 24 kHz playback ----
const WORKLET=`class P extends AudioWorkletProcessor{constructor(){super();this.r=sampleRate/16000;this.acc=0;this.sum=0;this.n=0;this.buf=new Int16Array(640);this.i=0;this.e=0}
process(inp){const ch=inp[0]&&inp[0][0];if(!ch)return true;for(let k=0;k<ch.length;k++){this.sum+=ch[k];this.n++;this.acc+=1;if(this.acc>=this.r){this.acc-=this.r;const v=Math.max(-1,Math.min(1,this.sum/this.n));this.sum=0;this.n=0;this.e+=v*v;
this.buf[this.i++]=v<0?v*32768:v*32767;if(this.i===640){this.port.postMessage({pcm:this.buf.buffer,rms:Math.sqrt(this.e/640)},[this.buf.buffer]);this.buf=new Int16Array(640);this.i=0;this.e=0}}}return true}}registerProcessor('vx-pcm',P)`;
const b64=buf=>{const u=new Uint8Array(buf);let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
const unb64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer};
let SES=null;
async function audioUp(s){const ac=new AudioContext();s.ac=ac;await ac.resume();
  s.out=new AudioContext({sampleRate:24000});await s.out.resume();s.nextT=0;s.srcs=[];
  await ac.audioWorklet.addModule(URL.createObjectURL(new Blob([WORKLET],{type:'application/javascript'})));
  const node=new AudioWorkletNode(ac,'vx-pcm');s.node=node;let src;
  const fake=dev('mic');
  if(fake){const buf=await ac.decodeAudioData(await (await fetch(fake)).arrayBuffer());s.fakeBuf=buf;src=ac.createGain();s.fakeGain=src;}   // test hook: VXT.say() plays the clip into the mic path
  else{s.stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:true}});if(!s.live){s.stream.getTracks().forEach(t=>t.stop());throw Error('ended')}src=ac.createMediaStreamSource(s.stream)}
  src.connect(node);const sink=ac.createGain();sink.gain.value=0;node.connect(sink).connect(ac.destination);
  node.port.onmessage=e=>{const {pcm,rms}=e.data;if(!s.live)return;const open=s.free||s.ptt;
    if(open&&rms>0.02){s.spokeMs+=40;s.lastVoice=performance.now()}
    if(s.ws&&s.ws.readyState===1&&s.ready)s.ws.send(JSON.stringify({realtimeInput:{audio:{data:b64(open?pcm:new ArrayBuffer(1280)),mimeType:'audio/pcm;rate=16000'}}}))}}
function play(s,buf){const i16=new Int16Array(buf),f=new Float32Array(i16.length);for(let i=0;i<i16.length;i++)f[i]=i16[i]/32768;
  const ab=s.out.createBuffer(1,f.length,24000);ab.copyToChannel(f,0);const n=s.out.createBufferSource();n.buffer=ab;n.playbackRate.value=1;n.connect(s.out.destination);
  const t=Math.max(s.out.currentTime+.03,s.nextT);n.start(t);s.nextT=t+ab.duration;s.srcs.push(n);n.onended=()=>{s.srcs=s.srcs.filter(x=>x!==n)}}
function hush(s){for(const n of s.srcs)try{n.stop()}catch(e){}s.srcs=[];s.nextT=0}

// ---- session ----
async function talkStart(){const c=kcfg();if(!c.key||!unlocked())return homePanel();
  const s={topic:TK.topic,t:Date.now(),live:true,free:true,ptt:false,spokeMs:0,lines:[],marks:[],handle:null,retried:false,ready:false,secs:0,me:null,ai:null,qq:Promise.resolve(),wordsMet:new Map};
  SES=s;sessPanel();try{await audioUp(s)}catch(e){if(!s.live)return;s.live=false;SES=null;return homePanel(`Couldn't start the microphone: ${vesc(e.message)}. Allow microphone access for this site and try again.`)}
  if(!s.live)return;
  s.sys=sysPrompt(s.topic);s.again=!!(TK.again&&TK.again.topic===s.topic);s.known=known().words;s.clock=setInterval(()=>{if(s.ready){s.secs++;clock()}},1000);connect(s)}
function connect(s,withLang=true){const c=kcfg();s.ready=false;status('Connecting…');
  const w=new WebSocket(`${dev('live')||LIVE_URL}?key=${encodeURIComponent(c.key)}`);s.ws=w;s.withLang=withLang;
  const setup={model:'models/'+(c.live||LIVE_MODEL),generationConfig:{responseModalities:['AUDIO'],...(withLang?{speechConfig:{languageCode:LOCALE}}:{})},
    systemInstruction:{parts:[{text:s.sys}]},inputAudioTranscription:{},outputAudioTranscription:{},contextWindowCompression:{slidingWindow:{}},sessionResumption:s.handle?{handle:s.handle}:{}};
  w.onopen=()=>w.send(JSON.stringify({setup}));
  w.onmessage=async ev=>{const j=await wsJSON(ev.data);if(!j||SES!==s)return;onMsg(s,j)};
  w.onclose=ev=>{if(SES!==s||s.ws!==w)return;s.ready=false;if(!s.live)return;const why=(ev.reason||'')+' ';
    if(!s.everReady&&withLang&&/language|speech_config|languageCode|invalid/i.test(why)){return connect(s,false)}   // the model may not take a language code: retry without
    if(/quota|exhaust|rate|429|limit/i.test(why))return talkEnd('quota',why);
    if(/API key|api_key|permission|denied|unauth|referer|referrer/i.test(why))return talkEnd('key',why);
    if(s.goAway&&s.handle){s.goAway=false;return connect(s,s.withLang)}       // planned reconnect: resume where we were
    if(!s.retrying&&(s.drops||0)<3){s.retrying=true;s.drops=(s.drops||0)+1;status('Connection dropped. Reconnecting…');return setTimeout(()=>connect(s,s.withLang),800)}
    talkEnd('dropped',why.trim()||(ev.code!==1005?'code '+ev.code:''))}}
function onMsg(s,j){
  if(j.setupComplete){s.ready=true;s.retrying=false;const first=!s.everReady;s.everReady=true;status(s.ptt||!s.free?'Hold the button to speak.':'Listening: just talk.');
    if(first)s.ws.send(JSON.stringify({realtimeInput:{text:`(Start now: greet me in ${LNAME} and ask your first question.)`}}));return}
  if(j.sessionResumptionUpdate){if(j.sessionResumptionUpdate.resumable&&j.sessionResumptionUpdate.newHandle)s.handle=j.sessionResumptionUpdate.newHandle;return}
  if(j.goAway){s.goAway=true;status('Refreshing the connection…');try{s.ws.close()}catch(e){};return}
  const sc=j.serverContent;if(!sc)return;
  if(sc.interrupted){hush(s);if(s.ai){s.ai.cut=true;s.ai=null}}
  if(sc.inputTranscription&&sc.inputTranscription.text){if(!s.me){s.me={who:'me',text:'',t:Date.now()};s.lines.push(s.me)}s.me.text+=sc.inputTranscription.text;lines()}
  const parts=sc.modelTurn&&sc.modelTurn.parts||[];
  if(parts.length||(sc.outputTranscription&&sc.outputTranscription.text)){if(s.me){closeMe(s)}if(!s.ai){s.ai={who:'ai',text:''};s.lines.push(s.ai)}}
  for(const p of parts)if(p.inlineData&&p.inlineData.data)play(s,unb64(p.inlineData.data));
  if(sc.outputTranscription&&sc.outputTranscription.text){s.ai.text+=sc.outputTranscription.text;lines()}
  if(sc.turnComplete){if(s.ai){for(const w of s.ai.text.split(/[\s,.?!।]+/))if(LG.re.test(w)&&!s.known.has(w))s.wordsMet.set(w,(s.wordsMet.get(w)||0)+1)}s.ai=null}}
// a learner turn is over when the model starts answering: mark it (queued, one at a time, to stay inside free-tier rate limits)
function closeMe(s){const me=s.me;s.me=null;me.text=me.text.trim();if(!me.text)return;const prev=[...s.lines].reverse().find(l=>l.who==='ai'&&l!==s.ai);
  const L=me.text.replace(/\s/g,''),sc=[...L].filter(ch=>LG.re.test(ch)).length;me.gu=sc/Math.max(1,[...L].filter(ch=>/\p{L}/u.test(ch)).length)>=.6;
  for(const o of s.marks.slice(-3))if(!o.self&&fixedBy(o,me.text))o.self=1;
  const m={line:me.text,gu:me.gu,state:'…'};s.marks.push(m);marks();s.qq=s.qq.then(()=>mark(s,m,prev&&prev.text)).catch(()=>{})}
// did a later line put the slip right? Every corrected word is in it, and most of the sentence
function fixedBy(m,line){if(m.state!=='done'||m.ok||!m.corrected)return false;const w=t=>t.split(/\s+/).map(norm).filter(Boolean),A=w(m.line),C=w(m.corrected),L=w(line),ch=C.filter(x=>!A.includes(x));
  return ch.length?ch.every(x=>L.includes(x))&&C.filter(x=>L.includes(x)).length>=C.length*.5:C.join(' ')===L.join(' ')}
async function mark(s,m,ctx){const c=kcfg(),GL=gramList(),body={contents:[{role:'user',parts:[{text:
`You check one spoken line from a learner of ${LNAME} (first language English). It is an automatic speech transcript, so ignore spelling, punctuation and transcription noise; only flag real grammar or word-choice errors. Do not rewrite style or make it sound fancier.
${ctx?`The conversation partner had just said: "${ctx}"\n`:''}Learner's line: "${m.line}"${gtxt()}
Course conventions: ${vplain(MOD.planBottom||'').slice(0,700)}
Reply as JSON: ok (true if no real error), corrected (the line with only the errors fixed; same as the line if ok; if the line was in English, the natural ${LNAME} for it), note (one short English line naming the error, empty if ok), hint (a short English clue to where the slip is and what to think about, without giving the right form; empty if ok), mishear (true if the wrong word sounds close enough to the right one that the transcript, not the learner, may be wrong), errs (short error-type tags such as "verb agreement", "gender", "postposition", "past-tense subject form", "word order", "vocabulary", "English used"), lang ("${LG.bcp?LG.bcp.slice(0,2):'gu'}", "en" or "mixed"), lesson (the id of the one lesson below whose rule the line breaks; "none" if it is ok, in English, a word choice, or no lesson fits).
Lessons: ${GL.map(t=>`${t.id} = ${ruleName(t)}`).join(' | ')||'(none)'}`}]}],
  generationConfig:{responseMimeType:'application/json',responseSchema:{type:'OBJECT',properties:{ok:{type:'BOOLEAN'},corrected:{type:'STRING'},note:{type:'STRING'},hint:{type:'STRING'},mishear:{type:'BOOLEAN'},errs:{type:'ARRAY',items:{type:'STRING'}},lang:{type:'STRING'},lesson:{type:'STRING',enum:['none',...GL.map(t=>t.id)]}},required:['ok','corrected','note']}}};
  for(let k=0;k<2;k++){try{const r=await fetch(`${dev('api')||API}/v1beta/models/${c.text||TEXT_MODEL}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':c.key},body:JSON.stringify(body)});
      if(r.status===429){m.state='waiting (rate limit)';marks();await new Promise(x=>setTimeout(x,12000));continue}
      if(!r.ok){m.state='not marked ('+r.status+')';marks();return}
      const j=await r.json(),t=j.candidates&&j.candidates[0]&&j.candidates[0].content.parts.map(p=>p.text||'').join('');const o=JSON.parse(t);
      Object.assign(m,{ok:!!o.ok,corrected:o.corrected||'',note:o.note||'',hint:o.hint||'',mis:!!o.mishear,errs:o.errs||[],lesson:!o.ok&&o.lang!=='en'&&GL.some(t=>t.id===o.lesson)?o.lesson:'',state:'done'});if(o.lang)m.gu=m.gu&&o.lang!=='en';marks();return}
    catch(e){m.state='not marked';marks();return}}
  m.state='not marked (rate limit)';marks()}
// show the corrected line with changed words highlighted
function diffHTML(a,b){const A=a.split(/\s+/),B=b.split(/\s+/),n=A.length,m=B.length,L=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=norm(A[i])===norm(B[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  let i=0,j=0,o=[];while(j<m){if(i<n&&norm(A[i])===norm(B[j])){o.push(vesc(B[j]));i++;j++}else if(i<n&&L[i+1][j]>=L[i][j+1])i++;else{o.push(`<ins>${vesc(B[j])}</ins>`);j++}}return o.join(' ')}
async function talkEnd(why,detail=''){const s=SES;if(!s||!s.live)return;s.live=false;clearInterval(s.clock);if(s.me)closeMe(s);hush(s);
  try{s.ws&&s.ws.close()}catch(e){}try{s.stream&&s.stream.getTracks().forEach(t=>t.stop())}catch(e){}try{s.ac.close();s.out.close()}catch(e){}
  status('Saving…');await Promise.race([s.qq,new Promise(r=>setTimeout(r,15000))]);
  const turns=s.marks.length,gu=s.marks.filter(m=>m.gu).length,errs={};for(const m of s.marks)if(!m.ok)for(const e of (m.errs||[]))if(e&&!/^english/i.test(e))errs[e]=(errs[e]||0)+1;
  const words=[...s.wordsMet.entries()].sort((a,b)=>b[1]-a[1]).slice(0,20).map(x=>x[0]);
  const rec={t:s.t,topic:(TOPICS.find(t=>t[0]===s.topic)||[0,s.topic])[1],min:Math.round(s.secs/6)/10,spoke:Math.round(s.spokeMs/6000)/10,turns,guPct:turns?Math.round(100*gu/turns):0,
    errs,words,fixes:s.marks.filter(m=>m.state==='done'&&!m.ok).slice(-12).map(m=>({said:m.line,fix:m.corrected,note:m.note}))};
  // slips in 2 separate turns on a mastered lesson bring its review forward. A possible mishearing, a line the learner says was right, and a slip they put right themselves don't count. A talk never fails or un-learns anything itself.
  const slip={};for(const m of s.marks)if(m.lesson&&!m.ok&&!m.mis&&!m.self)slip[m.lesson]=(slip[m.lesson]||0)+1;
  if(s.secs>=20){rec.rev=Object.keys(slip).filter(id=>slip[id]>=SLIPS&&learned(id)).sort((a,b)=>slip[b]-slip[a]).slice(0,FIX_N);rec.rev.forEach(addRemed);
    S.talk=S.talk||[];S.talk.push(rec);if(S.talk.length>60)S.talk.splice(0,S.talk.length-60);save()}
  const qs=s.lines.filter(l=>l.who==='ai'&&!l.cut&&l.text.trim()).slice(0,AGAIN_N).map(l=>l.text.trim());TK.again=!s.again&&qs.length>=3?{topic:s.topic,qs}:null;
  if(SES!==s)return;SES=null;sumPanel(rec,why,detail,s.secs<20)}
function sumPanel(r,why,detail,short){const d=dlg(),top=Object.entries(r.errs).sort((a,b)=>b[1]-a[1]).slice(0,4);
  detail=String(detail).trim().replace(/\.+$/,'');const msg={quota:`The free-tier limit was reached (${vesc(detail.trim())}). Try again later or tomorrow.`,key:`Google refused the key: ${vesc(detail.trim())}. Check it under <b>API key</b>.`,dropped:`The connection to Google dropped and didn't come back${detail.trim()?` (${vesc(detail.trim())})`:''}. What you said up to then is saved below.`}[why]||'';
  d.innerHTML=`<div class="vxtop"><h3>Session summary</h3><button class="btn ghost" data-vk="close">Close</button></div>${msg?`<div class="fb no vxmsg">${msg}</div>`:''}
  <table class="vxsum"><tr><td>Time</td><td><b>${r.min} min</b>${r.min*60>=GOAL_S?' 🎉 5-minute goal reached':` of the 5-minute goal`}</td></tr><tr><td>You spoke</td><td>${r.spoke} min</td></tr><tr><td>Your turns in ${LNAME}</td><td>${r.guPct}% of ${r.turns}</td></tr>
  <tr><td>Most common slips</td><td>${top.length?top.map(([e,n])=>`${vesc(e)} (${n})`).join(', '):'none marked'}</td></tr><tr><td>New words you met</td><td lang="${LOCALE}">${r.words.length?r.words.map(vesc).join(', '):'none'}</td></tr></table>
  ${r.fixes.length?`<h4>Lines to fix</h4>${r.fixes.map(f=>`<div class="vxc"><div class="note">${vesc(f.said)}</div><div lang="${LOCALE}">${diffHTML(f.said,f.fix)}</div><div class="note">${vesc(f.note)}</div></div>`).join('')}`:''}
  ${r.rev&&r.rev.length?`<p><b>Review coming up:</b> ${r.rev.map(id=>vesc(TOP[id].n)).join(', ')}</p>`:''}<p class="note">${short?'Under 20 seconds, so this session was not saved.':'Saved to your progress (it syncs with your other devices).'}</p><div class="row">${TK.again?'<button class="btn go" data-vk="again">Same talk again</button>':''}<button class="btn ${TK.again?'':'go'}" data-vk="home">New talk</button></div>`}
function sessPanel(){const d=dlg(),s=SES;
  d.innerHTML=`<div class="vxtop"><h3>🗣 ${vesc((TOPICS.find(t=>t[0]===s.topic)||[])[1]||'Talk')}</h3><span class="vxclock" id="vxclk">0:00 / 5:00</span></div>
  <div class="note vxmsg" id="vxst" role="status">Starting…</div>
  <div class="vxgrid"><div class="vxpane" id="vxlines" aria-live="polite"></div><div class="vxpane" id="vxmarks"><p class="note">After a slip, a hint appears here.</p></div></div>
  <div class="vxbar"><button class="btn go vxptt" id="vxptt" data-vk="ptt">Hold to talk</button><label class="row" style="gap:6px"><input type="checkbox" id="vxfree" checked> Hands-free</label>
  <button class="btn" data-vk="slow">Slow down</button><button class="btn ghost" data-vk="end">End session</button></div>`;
  const b=d.querySelector('#vxptt'),dn=e=>{e.preventDefault();if(!SES)return;SES.ptt=true;b.classList.add('on');hush(SES)},up=()=>{if(!SES)return;SES.ptt=false;b.classList.remove('on')};
  b.addEventListener('pointerdown',dn);b.addEventListener('pointerup',up);b.addEventListener('pointerleave',up);b.addEventListener('pointercancel',up);
  d.querySelector('#vxfree').addEventListener('change',e=>{if(!SES)return;SES.free=e.target.checked;status(SES.free?'Listening: just talk.':'Hold the button to speak.')});b.disabled=true;b.title='Turn off hands-free to use this'}
function status(t){const e=document.getElementById('vxst');if(e)e.textContent=t;const b=document.getElementById('vxptt');if(b&&SES)b.disabled=SES.free}
function clock(){const e=document.getElementById('vxclk');if(!e||!SES)return;const s=SES.secs,f=x=>`${Math.floor(x/60)}:${String(x%60).padStart(2,'0')}`;e.textContent=`${f(s)} / 5:00`;e.classList.toggle('goal',s>=GOAL_S)}
function lines(){const e=document.getElementById('vxlines');if(!e||!SES)return;const nearEnd=e.scrollHeight-e.scrollTop-e.clientHeight<60;
  e.innerHTML=SES.lines.filter(l=>l.text.trim()).map(l=>`<div class="vxl ${l.who}"><span class="who">${l.who==='me'?'You':LNAME+' partner'}</span><span lang="${LOCALE}">${vesc(l.text)}</span>${l.cut?' <span class="note">(interrupted)</span>':''}</div>`).join('');if(nearEnd)e.scrollTop=e.scrollHeight}
function marks(){const e=document.getElementById('vxmarks');if(!e||!SES)return;
  e.innerHTML=SES.marks.map((m,i)=>[m,i]).reverse().map(([m,i])=>`<div class="vxc"><div lang="${LOCALE}">${vesc(m.line)}${m.gu?'':' <span class="note">(not '+LNAME+')</span>'}</div>${m.state!=='done'?`<div class="note">${vesc(m.state)}</div>`:m.ok?'<div class="ok">✓ No mistakes</div>':!m.show&&!m.self&&m.gu&&m.hint?`<div>💡 ${vesc(m.hint)}</div><div class="row"><button class="btn ghost" data-vk="ans" data-i="${i}">Show answer</button><button class="btn ghost" data-vk="right" data-i="${i}">I said it right</button></div>`:`${m.self?'<div class="ok">✓ You fixed it</div>':''}<div lang="${LOCALE}">→ ${diffHTML(m.line,m.corrected)}</div><div class="note">${vesc(m.note)}</div>`}</div>`).join('')}
function talkClick(e){const t=e.target.closest('[data-vk],[data-vtopic],[data-vg]');if(!t)return;
  if(t.dataset.vg){const c=kcfg();c.g=t.dataset.vg;setK(c);return homePanel()}
  if(t.dataset.vtopic){TK.topic=t.dataset.vtopic;return homePanel()}
  const k=t.dataset.vk;
  if(k==='close'){if(SES&&SES.live)return talkEnd('ended');dlg().close();if(typeof renderNext==='function'&&!cur&&location.hash.replace('#','')==='learn')renderNext();return}
  if(k==='key')return keyPanel();if(k==='home')return kcfg().key?homePanel():keyPanel();if(k==='ans'||k==='right'){const m=SES&&SES.marks[+t.dataset.i];if(m){if(k==='ans')m.show=1;else{m.ok=true;m.over=1}marks()}return}
  if(k==='start'){TK.again=null;return talkStart()}if(k==='again')return talkStart();if(k==='end')return talkEnd('ended');
  if(k==='slow'&&SES&&SES.ws&&SES.ready){SES.ws.send(JSON.stringify({realtimeInput:{text:`(Please speak more slowly, with shorter and simpler ${LNAME} sentences, from now on.)`}}));status('Asked it to slow down.');return}
  if(k==='savekey'){const v=document.getElementById('vxkey').value.trim();if(!v){document.getElementById('vxkmsg').textContent='Paste a key first.';return}document.getElementById('vxkey').value='';testKey(v).then(ok=>{if(ok){const c=kcfg();c.key=v;setK(c);setTimeout(()=>homePanel(),900)}});return}  // only a key that works is kept
  if(k==='testkey'){testKey(kcfg().key);return}
  if(k==='delkey'){localStorage.removeItem(KEYK);keyPanel('Removed from this device.');return}}
// test hooks (used by the local mock server): VXT.say() plays the fake mic clip once
globalThis.VXT={get s(){return SES},say(){const s=SES;if(!s||!s.fakeBuf)return false;const n=s.ac.createBufferSource();n.buffer=s.fakeBuf;n.connect(s.fakeGain);n.start();return true},sysPrompt,known,focus};
})();

// read/scripts.js: the script layer of the reading-speed trainer (Practice hub → Reading → Reading speed).
// Pure data + functions, no DOM: build.py appends it to every language course, and scripts/read_test.js loads it in node.
// Three scripts in parallel Unicode blocks: Devanagari U+0900 (Hindi), Gurmukhi U+0A00 (Punjabi), Gujarati U+0A80.
// Everything is NFC. In NFC every nukta letter (क़ ज़ ड़ ਸ਼ ਖ਼ ਜ਼ ਫ਼ ਲ਼ …) is base + nukta, because the precomposed forms are
// composition exclusions; only ੜ (U+0A5C) is a letter of its own.
// Names start with RD/rd so they never clash with the engine, lib.js or a course.
const RD_SC={
  deva:{id:'deva',name:'Devanagari',lang:'Hindi',code:'hi',bcp:'hi-IN',base:0x900,font:'Noto Sans Devanagari'},
  guru:{id:'guru',name:'Gurmukhi',lang:'Punjabi',code:'pa',bcp:'pa-IN',base:0xA00,font:'Noto Sans Gurmukhi'},
  gujr:{id:'gujr',name:'Gujarati',lang:'Gujarati',code:'gu',bcp:'gu-IN',base:0xA80,font:'Noto Sans Gujarati'}};
const RD_IDS=['deva','guru','gujr'];
const rdC=(sc,o)=>String.fromCodePoint(RD_SC[sc].base+o);
const rdOff=(ch,sc)=>{const c=ch.codePointAt(0)-RD_SC[sc].base;return c>=0&&c<0x80?c:-1};

// ---------- offsets shared by all three blocks ----------
const RD_O={cand:0x01,anu:0x02,vis:0x03,nukta:0x3C,vir:0x4D,
  vow:{0x05:'a',0x06:'ā',0x07:'i',0x08:'ī',0x09:'u',0x0A:'ū',0x0B:'ṛ',0x0D:'ê',0x0F:'e',0x10:'ai',0x11:'ô',0x13:'o',0x14:'au'},
  mat:{0x3E:'ā',0x3F:'i',0x40:'ī',0x41:'u',0x42:'ū',0x43:'ṛ',0x45:'ê',0x47:'e',0x48:'ai',0x49:'ô',0x4B:'o',0x4C:'au'},
  con:{0x15:'k',0x16:'kh',0x17:'g',0x18:'gh',0x19:'ṅ',0x1A:'ch',0x1B:'chh',0x1C:'j',0x1D:'jh',0x1E:'ñ',0x1F:'ṭ',0x20:'ṭh',0x21:'ḍ',0x22:'ḍh',0x23:'ṇ',
    0x24:'t',0x25:'th',0x26:'d',0x27:'dh',0x28:'n',0x2A:'p',0x2B:'ph',0x2C:'b',0x2D:'bh',0x2E:'m',0x2F:'y',0x30:'r',0x32:'l',0x33:'ḷ',0x35:'v',0x36:'sh',0x37:'sh',0x38:'s',0x39:'h'}};
// which offsets each script really has (checked against the Unicode charts)
const RD_HAS={
  deva:{vow:[0x05,0x06,0x07,0x08,0x09,0x0A,0x0B,0x0D,0x0F,0x10,0x11,0x13,0x14],mat:[0x3E,0x3F,0x40,0x41,0x42,0x43,0x45,0x47,0x48,0x49,0x4B,0x4C],
    con:[0x15,0x16,0x17,0x18,0x19,0x1A,0x1B,0x1C,0x1D,0x1E,0x1F,0x20,0x21,0x22,0x23,0x24,0x25,0x26,0x27,0x28,0x2A,0x2B,0x2C,0x2D,0x2E,0x2F,0x30,0x32,0x33,0x35,0x36,0x37,0x38,0x39],
    nuk:{0x15:'q',0x16:'ḵh',0x17:'ġ',0x1C:'z',0x2B:'f',0x21:'ṛ',0x22:'ṛh',0x2F:'y'},sign:[0x01,0x02,0x03]},
  // Gurmukhi: no ऋ/ृ, no candra vowels, no ष (written ਸ਼), no ळ except ਲ਼ (= ਲ + nukta); sign set is bindi ਂ, tippi ੰ, addak ੱ
  guru:{vow:[0x05,0x06,0x07,0x08,0x09,0x0A,0x0F,0x10,0x13,0x14],mat:[0x3E,0x3F,0x40,0x41,0x42,0x47,0x48,0x4B,0x4C],
    con:[0x15,0x16,0x17,0x18,0x19,0x1A,0x1B,0x1C,0x1D,0x1E,0x1F,0x20,0x21,0x22,0x23,0x24,0x25,0x26,0x27,0x28,0x2A,0x2B,0x2C,0x2D,0x2E,0x2F,0x30,0x32,0x35,0x38,0x39],
    nuk:{0x38:'sh',0x16:'ḵh',0x17:'ġ',0x1C:'z',0x2B:'f',0x32:'ḷ'},sign:[0x02]},
  // Gujarati: no ऩ ऱ ऴ, no short ॆ ॊ, no nukta letters in normal spelling
  gujr:{vow:[0x05,0x06,0x07,0x08,0x09,0x0A,0x0B,0x0D,0x0F,0x10,0x11,0x13,0x14],mat:[0x3E,0x3F,0x40,0x41,0x42,0x43,0x45,0x47,0x48,0x49,0x4B,0x4C],
    con:[0x15,0x16,0x17,0x18,0x19,0x1A,0x1B,0x1C,0x1D,0x1E,0x1F,0x20,0x21,0x22,0x23,0x24,0x25,0x26,0x27,0x28,0x2A,0x2B,0x2C,0x2D,0x2E,0x2F,0x30,0x32,0x33,0x35,0x36,0x37,0x38,0x39],
    nuk:{},sign:[0x01,0x02,0x03]}};
const GU_TIPPI='ੰ',GU_ADDAK='ੱ',GU_RRA='ੜ',GU_YAK='ੵ';
const rdNorm=s=>String(s).normalize('NFC');
const RD_PUNCT=/[\s,?!.;:'"()\-–—।॥]/;  // । and ॥ live in the Devanagari block but are punctuation in all three scripts

// ---------- romanisation (one scheme everywhere, the apps' own: kh = puff of air, ṭ ḍ ṇ = tongue curled back,
// ā ī ū = long, ã = nasal vowel, sh, chh; the silent a is dropped as it's said) ----------
const RD_ROMKEY=[['ā ī ū','long vowels (ā as in "father")'],['ê ô','the open vowels of loanwords ("cat", "doctor")'],['kh gh chh jh ṭh ḍh th dh ph bh','a puff of air after the sound'],
  ['ṭ ḍ ṇ ṛ ḷ','tongue curled back'],['t d','tongue on the teeth'],['ã ĩ ũ','nasal vowel (said through the nose)'],['ṅ ñ','nasal before k/g and ch/j'],['q ḵh ġ z f','Persian and English sounds (dotted letters)']];
const RD_SAY={deva:{},guru:{},gujr:{}};   // spoken exceptions. Empty on purpose: this trains reading, so यह is yah and वह is vah, by the letters; how they're said goes in the word's gloss
// one written word → tokens {c:consonant, v:vowel, s:1 if the vowel is the inherent a, n:nasal, g:geminate}
function rdTok(w,sc){const H=RD_HAS[sc],t=[];const lang=RD_SC[sc].code;let gem=0;
  w=rdNorm(w);if(sc==='deva')w=w.replace(/ज्ञ/g,'ग्य');if(sc==='gujr')w=w.replace(/જ્ઞ/g,'ગ્ન');if(sc==='guru')w=w.replace(/੍ਹ/g,'\uE000');  // subscript ਹ (ਨ੍ਹ, ੜ੍ਹ) breathes the letter before it: one sound, nh / ṛh

  for(const ch of w){const o=rdOff(ch,sc),L=t[t.length-1];
    if(ch==='\uE000'){if(L&&L.c&&!/h$/.test(L.c))L.c+='h';continue}
    if(o<0){t.push({c:'',v:ch,s:0,raw:1});continue}
    if(RD_O.con[o]!==undefined||(sc==='guru'&&ch===GU_RRA)){const c=ch===GU_RRA?'ṛ':RD_O.con[o];t.push({c,o,v:'a',s:1,g:gem});gem=0}
    else if(o===RD_O.nukta){if(L&&L.c){const n=H.nuk[L.o];if(n)L.c=n}}
    else if(o===RD_O.vir){if(L){L.v='';L.s=0}}
    else if(RD_O.mat[o]!==undefined){if(L){L.v=RD_O.mat[o];L.s=0;if(o===0x43)L.v=lang==='gu'?'ru':'ri'}}
    else if(RD_O.vow[o]!==undefined){let v=RD_O.vow[o];if(o===0x0B)v=lang==='gu'?'ru':'ri';t.push({c:'',v,s:0,g:gem});gem=0}
    else if(o===RD_O.anu||(sc==='guru'&&ch===GU_TIPPI)){if(L)L.n=L.n||1}
    else if(o===RD_O.cand){if(L)L.n=2}
    else if(o===RD_O.vis)t.push({c:'h',v:'',s:0});
    else if(sc==='guru'&&ch===GU_ADDAK)gem=1;
    else if(sc==='guru'&&ch===GU_YAK){if(L){t.push({c:'y',v:L.v,s:L.s});L.v='';L.s=0}}
    else t.push({c:'',v:ch,s:0,raw:1})}
  return t}
const rdUnasp=c=>({kh:'k',gh:'g',chh:'ch',jh:'j','ṭh':'ṭ','ḍh':'ḍ',th:'t',dh:'d',ph:'p',bh:'b'})[c]||c;
function rdRom1(w,sc){const say=RD_SAY[sc][rdNorm(w)];if(say)return say;const t=rdTok(w,sc),lang=RD_SC[sc].code;
  const isV=x=>x&&x.v&&!x.raw,sy=t.filter(isV).length;let li=t.length-1;while(li>=0&&t[li].raw)li--;
  // final a is silent (ghar, dost), except after a joined pair ending in r / y / v (mitra, sūrya)
  if(li>0&&t[li].s&&!t[li].n&&sy>1){const p=t[li-1];if(p.v||!['r','y','v'].includes(t[li].c))t[li].v=''}
  // medial a between two vowelled syllables is silent too (samajhnā, not samajhanā)
  for(let i=li-1;i>0;i--){const x=t[i],p=t[i-1],n=t[i+1];if(x.s&&!x.n&&!x.g&&x.c&&isV(p)&&n&&n.c&&isV(n)&&!n.g)x.v=''}
  return t.map((x,i)=>{let s=(x.g&&x.c?rdUnasp(x.c):'')+x.c+x.v;
    if(x.n){const n=t[i+1],before=n&&n.c;
      if(lang==='hi'){if(x.n===2)s+='̃';else s+=before&&/^[aiu]$/.test(x.v)?(/^[pbm]/.test(n.c)?'m':'n'):'̃'}
      else s+=before?(/^[pbm]/.test(n.c)?'m':'n'):'̃'}
    return s}).join('').normalize('NFC')}
const rdRom=(s,sc)=>rdNorm(s).split(/([\s,।॥?!.;:"'()\-–—]+)/).map(x=>!x||/^[\s,।॥?!.;:"'()\-–—]*$/.test(x)?x:rdRom1(x,sc)).join('');

// ---------- L1–L3 inventories (generated from the tables above, then checked by hand: see read_test.js) ----------
// item: {id, sc, lv, s (text), r (romanisation), k (kind: vow/con/syl/nas/gem/conj)}
const rdItem=(sc,lv,s,k,r)=>({id:sc+':'+lv+':'+s,sc,lv,s,k,r:r||rdRom1(s,sc)});
const RD_L1_EXTRA={deva:['ड़','ढ़','ज़','फ़'],guru:['ੜ','ਸ਼','ਖ਼','ਗ਼','ਜ਼','ਫ਼','ਲ਼'],gujr:[]};
function rdL1(sc){const H=RD_HAS[sc];
  return [...H.vow.filter(o=>!(sc!=='guru'&&(o===0x0D||o===0x11))).map(o=>rdItem(sc,1,rdC(sc,o),'vow',RD_O.vow[o]==='ṛ'?(sc==='gujr'?'ru':'ri'):RD_O.vow[o])),
    ...H.con.filter(o=>!(sc==='deva'&&o===0x33)).map(o=>rdItem(sc,1,rdC(sc,o),'con',RD_O.con[o]+'a')),
    ...RD_L1_EXTRA[sc].map(s=>rdItem(sc,1,rdNorm(s),'con',rdRom1(s,sc)))]}
// the consonants used for L2 syllables: the everyday ones (no ङ ञ, which never start a syllable)
const rdBaseCons=sc=>RD_HAS[sc].con.filter(o=>o!==0x19&&o!==0x1E&&o!==0x33&&o!==0x37);
const RD_L2_MAT={deva:[0x3E,0x3F,0x40,0x41,0x42,0x43,0x47,0x48,0x4B,0x4C],guru:[0x3E,0x3F,0x40,0x41,0x42,0x47,0x48,0x4B,0x4C],gujr:[0x3E,0x3F,0x40,0x41,0x42,0x43,0x47,0x48,0x4B,0x4C]};
function rdNasal(sc,syl){// the right nasal mark for a syllable: Gurmukhi tippi after a/i/u/ū, bindi after the long vowels
  if(sc!=='guru')return syl+rdC(sc,RD_O.anu);const last=[...syl].pop(),o=rdOff(last,'guru');
  return syl+([0x3F,0x41,0x42].includes(o)||RD_O.con[o]!==undefined||last===GU_RRA?GU_TIPPI:rdC('guru',RD_O.anu))}
function rdL2(sc){const out=[],C=rdBaseCons(sc);
  for(const c of C)for(const m of RD_L2_MAT[sc]){if(m===0x43&&![0x15,0x17,0x24,0x26,0x2A,0x2E,0x35,0x36,0x39].includes(c))continue;out.push(rdItem(sc,2,rdC(sc,c)+rdC(sc,m),'syl'))}
  // nasal syllables: बं, बां, बीं…, and Hindi candrabindu (माँ, हूँ)
  for(const c of C)for(const m of [null,0x3E,0x3F,0x40,0x42,0x47,0x4B]){const syl=rdC(sc,c)+(m?rdC(sc,m):'');out.push(rdItem(sc,2,rdNasal(sc,syl),'nas'))}
  if(sc==='deva')for(const c of [0x2E,0x39,0x1A,0x2A,0x2C,0x26])for(const m of [0x3E,0x42,0x47])out.push(rdItem(sc,2,rdC(sc,c)+rdC(sc,m)+rdC(sc,RD_O.cand),'nas'));
  // Gurmukhi addak: a doubled consonant, as in ਪੱਕਾ pakkā, ਅੱਛਾ achchhā
  if(sc==='guru'){const A=[0x2A,0x2C,0x2E,0x38,0x1A,0x24,0x15,0x26,0x32,0x28],B=[0x15,0x1B,0x24,0x1F,0x26,0x27,0x2C,0x2E,0x32,0x28,0x1A,0x17];
    for(const a of A)for(const b of B)if((a*7+b)%3===0)out.push(rdItem(sc,2,rdC(sc,a)+GU_ADDAK+rdC(sc,b)+rdC(sc,0x3E),'gem'))}
  return out}
// the 60 commonest conjuncts in each script's word list (data/words-*.json, weighted by 1/rank), commonest first: about 85–90% of the ones you meet
const RD_CONJ_DEVA=["क्य", "म्ह", "प्र", "स्त", "क्ष", "च्छ", "न्ह", "त्र", "न्य", "च्च", "म्म", "स्व", "प्य", "क्त", "प्त", "क्र", "व्य", "र्फ", "र्य", "र्ट", "र्म", "ध्य", "श्र", "स्थ", "स्ट", "स्क", "श्व", "ग्र", "ष्ट", "ल्ल", "ल्द", "द्ध", "स्प", "श्च", "त्म", "र्क", "ज्य", "ट्र", "स्य", "त्य", "त्त", "ब्र", "द्व", "र्व", "र्ष", "त्व", "ड्र", "र्द", "द्र", "र्ड", "क्ल", "ख्य", "ल्क", "र्त", "र्थ", "र्ण", "क्स", "ज्ञ", "श्य", "ग्य"];
const RD_CONJ_GURU=['ਪ੍ਰ','ਕ੍ਰ','ਗ੍ਰ','ਤ੍ਰ','ਦ੍ਰ','ਭ੍ਰ','ਬ੍ਰ','ਸ੍ਰ','ਫ੍ਰ','ਟ੍ਰ','ਡ੍ਰ','ਖ੍ਰ','ਨ੍ਹ','ਮ੍ਹ','ਲ੍ਹ','ਰ੍ਹ','ਵ੍ਹ','ੜ੍ਹ','ਣ੍ਹ','ਸ੍ਵ','ਦ੍ਵ','ਪ੍ਰੇ','ਕ੍ਰਿ','ਪ੍ਰਾ','ਨ੍ਹਾ','ਤ੍ਰੈ','ਬ੍ਰਾ','ਮ੍ਹਾ','ਗ੍ਰੰ'];
// Gujarati conjuncts: written out in Gujarati (the most common clusters; each script keeps its own list)
const RD_CONJ_GUJR=["પ્ર", "વ્ય", "ખ્ય", "દ્વ", "ન્ય", "ત્ર", "ર્ય", "ત્ય", "જ્ય", "ક્ષ", "સ્થ", "સ્ત", "લ્લ", "ર્ષ", "ગ્ર", "શ્ચ", "ત્ત", "ક્ર", "દ્ધ", "ક્ત", "સ્ટ", "ષ્ટ્ર", "ર્મ", "હ્ય", "ત્વ", "ન્ડ", "સ્વ", "ર્વ", "શ્ર", "ચ્ચ", "સ્ક", "ર્ણ", "ધ્ય", "શ્વ", "લ્મ", "ર્થ", "મ્બ", "બ્ર", "ર્શ", "પ્ય", "ન્મ", "ભ્ય", "ન્ટ", "ર્ગ", "ગ્ય", "મ્ય", "ર્ચ", "ન્દ્ર", "દ્ય", "ક્ક", "ર્ત", "ત્પ", "ર્ક", "પ્ત", "બ્દ", "ર્ડ", "ળ્ય", "ષ્ટ", "ક્ય", "ર્ટ"];
function rdL3(sc){const src=sc==='guru'?RD_CONJ_GURU:sc==='deva'?RD_CONJ_DEVA:RD_CONJ_GUJR;
  return [...new Set(src.map(rdNorm))].map(s=>rdItem(sc,3,s,'conj'))}
const rdInventory=sc=>({1:rdL1(sc),2:rdL2(sc),3:rdL3(sc)});

// ---------- look-alikes: hand-seeded groups (the trainer adds pairs from your own mistakes, per script) ----------
const RD_LOOK={
  deva:[['घ','ध'],['भ','म'],['ब','व'],['ङ','ड'],['ख','र'],['प','ष'],['य','थ'],['ट','ठ'],['ड','ड़'],['ढ','ढ़'],['क','फ'],['उ','ड'],['ण','न'],['श','स'],['द','ड'],['ज','ज़'],['ञ','ज'],['इ','ई'],['उ','ऊ'],['ए','ऐ'],['ओ','औ']],
  guru:[['ਘ','ਧ'],['ਪ','ਧ'],['ਘ','ਪ'],['ਮ','ਸ'],['ਬ','ਥ'],['ਤ','ਭ'],['ਡ','ੜ'],['ਙ','ਞ'],['ਯ','ਖ'],['ਟ','ਠ'],['ਸ','ਸ਼'],['ਜ','ਜ਼'],['ਲ','ਲ਼'],['ਖ','ਖ਼'],['ਗ','ਗ਼'],['ਫ','ਫ਼'],['ਇ','ਈ'],['ਉ','ਊ'],['ਏ','ਐ'],['ਓ','ਔ']],
  gujr:[['ઘ','ધ'],['ભ','મ'],['પ','ષ'],['ટ','ઠ'],['ડ','ઢ'],['ક','ફ'],['ળ','લ'],['બ','વ'],['દ','ડ'],['ય','થ'],['ત','ભ'],['ગ','ર'],['ણ','ન'],['શ','સ'],['ચ','છ'],['જ','ઝ'],['ઇ','ઈ'],['ઉ','ઊ'],['એ','ઐ'],['ઓ','ઔ']]};
// matra look-alikes (for L2 distractors: same consonant, a near vowel sign)
function rdLookOf(s,sc){const n=rdNorm(s),o=new Set;for(const [a,b] of RD_LOOK[sc].map(p=>p.map(rdNorm))){if(a===n)o.add(b);if(b===n)o.add(a)}return [...o]}


// ---------- validation: every code point allowed in the script, every sign attached to something it can sit on ----------
function rdValid(s,sc){const H=RD_HAS[sc],a=[...rdNorm(s)];if(!a.length)return false;let prev='start',any=0;
  for(let i=0;i<a.length;i++){const ch=a[i];if(RD_PUNCT.test(ch)){prev='start';continue}const o=rdOff(ch,sc);
    if(o<0)return false;
    let k;
    if(H.con.includes(o)||(sc==='guru'&&ch===GU_RRA))k='con';
    else if(H.vow.includes(o))k='vow';
    else if(H.mat.includes(o))k='mat';
    else if(o===RD_O.nukta)k='nuk';
    else if(o===RD_O.vir)k='vir';
    else if(H.sign.includes(o)||(sc==='guru'&&(ch===GU_TIPPI)))k='nas';
    else if(sc==='guru'&&ch===GU_ADDAK)k='add';
    else if(sc==='guru'&&ch===GU_YAK)k='yak';
    else return false;
    if(k==='mat'&&!['con','nuk','yak'].includes(prev))return false;
    if(k==='nuk'){const b=rdOff(a[i-1]||'',sc);if(prev!=='con'||!(b in H.nuk))return false}
    if(k==='vir'){if(!['con','nuk'].includes(prev))return false;if(sc==='guru'){const n=a[i+1];if(!n||![0x30,0x39,0x35,0x2F].includes(rdOff(n,sc)))return false}}
    if(k==='nas'&&!['con','nuk','vow','mat','yak'].includes(prev))return false;
    if(k==='add'&&!['con','vow','mat','nuk'].includes(prev))return false;
    if(prev==='add'&&k!=='con')return false;
    if(prev==='vir'&&k!=='con')return false;
    if(k==='yak'&&!['con'].includes(prev))return false;
    prev=k;any=1}
  return !!any&&prev!=='vir'&&prev!=='add'}

// read/store.js: storage for the reading-speed trainer. build.py appends it (after read/scripts.js) to every language course.
// Two layers:
//  1. S.read: small, per-item state, part of the course state S, so it syncs between devices like everything else
//     (GitHub Gist in the phone/laptop apps). The engine's merge() calls rdMerge(a.read, b.read).
//       items  {id → {d: due time, i: interval ms, n: attempts, c: right, f: fluent run, m: recent latencies (ms, last 5), at}}
//       dev    {deviceId → {at, conf {script → {"shown>picked": n}}, day {"YYYY-MM-DD|script|level" → {n, ok, ms:[…≤40]}}}}
//              additive stats are kept per device and summed when read, so two devices never double-count or overwrite
//       unl    {script → highest open level 1–5}   (merged as the max: a level never re-locks)
//       pace   {script → {wpm, at, h:[[day, wpm]…≤90]}}  (L5 reading pace and its history; the newer one wins)
//       diag   {script → {at, lv {level → {n, ok, med}}}}  (the latest placement check per script; the newer one wins)
//       rb     {script → {at, unl, stage}}  (a removed placement check: copies older than it are capped at these, so sync can't bring the jump back)
//       set    {fluent: 1.0 (× your rolling median), sess: 7 (minutes), at}
//       at     last change anywhere in S.read
//  2. The full attempt log, one record per answer {t, id, sc, lv, mode, ok, ms, out}, in IndexedDB on this device only
//     (it grows too big to sync). Export/import moves it, plus S.read, between devices as one JSON file.
// Latencies over RD_MAX_MS, or taken while the page was hidden or unfocused, are logged with out:1 and never used in stats.
const RD_MAX_MS=10000,RD_V=1;
const rdNow=()=>Date.now();
const rdDay=t=>{const d=new Date(t);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
function rdFresh(){return {v:RD_V,items:{},dev:{},unl:{deva:1,guru:1,gujr:1},stage:{},pace:{},diag:{},rb:{},set:{fluent:1,sess:7,unlock:.6,at:0},at:0}}
function rdState(){if(typeof S==='undefined')return rdFresh();if(!S.read||S.read.v!==RD_V)S.read=Object.assign(rdFresh(),S.read||{},{v:RD_V});
  const f=rdFresh();for(const k of Object.keys(f))if(!(k in S.read))S.read[k]=f[k];return S.read}  // fields added later (diag) appear on old states
function rdDevId(){try{let d=localStorage.getItem('rd-dev');if(!d){d=Math.random().toString(36).slice(2,10);localStorage.setItem('rd-dev',d)}return d}catch(e){return 'x'}}
function rdMine(R){const d=rdDevId();return R.dev[d]||(R.dev[d]={at:0,conf:{},day:{}})}

// ---- merge two copies of S.read (from two devices); pure, so it's tested in node ----
function rdMerge(a,b){if(!a)return b?JSON.parse(JSON.stringify(b)):undefined;if(!b)return JSON.parse(JSON.stringify(a));
  const o=rdFresh();o.at=Math.max(a.at||0,b.at||0);
  for(const src of [a,b])for(const [id,x] of Object.entries(src.items||{})){const y=o.items[id];if(!y||(x.at||0)>(y.at||0))o.items[id]=JSON.parse(JSON.stringify(x))}
  for(const src of [a,b])for(const [d,x] of Object.entries(src.dev||{})){const y=o.dev[d];if(!y||(x.at||0)>(y.at||0))o.dev[d]=JSON.parse(JSON.stringify(x))}
  for(const src of [a,b])for(const [sc,x] of Object.entries(src.rb||{}))if(!o.rb[sc]||(x.at||0)>(o.rb[sc].at||0))o.rb[sc]={...x};
  const cap=(src,sc,k,v)=>{const x=o.rb[sc];return x&&!((src.rb?.[sc]?.at||0)>=x.at)?Math.min(v,x[k]):v};  // a copy that hasn't seen the removal is capped
  for(const sc of Object.keys(o.unl))o.unl[sc]=Math.max(cap(a,sc,'unl',a.unl?.[sc]||1),cap(b,sc,'unl',b.unl?.[sc]||1));
  const pv=Math.max(a.pv||0,b.pv||0),sg=x=>(x.pv||0)===pv?x.stage||{}:{};if(pv)o.pv=pv;  // stage numbers only mean something within one path version
  for(const sc of new Set([...Object.keys(sg(a)),...Object.keys(sg(b))]))o.stage[sc]=Math.max(cap(a,sc,'stage',sg(a)[sc]||0),cap(b,sc,'stage',sg(b)[sc]||0));
  for(const src of [a,b])for(const [sc,p] of Object.entries(src.pace||{}))if(!o.pace[sc]||(p.at||0)>(o.pace[sc].at||0))o.pace[sc]=JSON.parse(JSON.stringify(p));
  for(const src of [a,b])for(const [sc,p] of Object.entries(src.diag||{}))if(!o.diag[sc]||(p.at||0)>(o.diag[sc].at||0))o.diag[sc]=JSON.parse(JSON.stringify(p));
  const st=(a.set?.at||0)>=(b.set?.at||0)?a.set:b.set;if(st)o.set={...st};return o}

// ---- summed views over all devices ----
function rdConf(R,sc){const out={};for(const d of Object.values(R.dev))for(const [k,n] of Object.entries(d.conf?.[sc]||{}))out[k]=(out[k]||0)+n;return out}
function rdDayStats(R){const out={};for(const d of Object.values(R.dev))for(const [k,x] of Object.entries(d.day||{})){const y=out[k]||(out[k]={n:0,ok:0,ms:[]});y.n+=x.n;y.ok+=x.ok;y.ms.push(...x.ms)}return out}
const rdMedian=a=>{if(!a.length)return null;const s=[...a].sort((x,y)=>x-y),h=s.length>>1;return s.length%2?s[h]:(s[h-1]+s[h])/2};
// rolling median latency for one script + level: the last 60 good answers across days

// ---- recording one answer (phase 2's scheduler fills in d/i/f; this records the facts) ----
// focus tracking: an answer that started while the page was hidden or lost focus is an outlier
let RD_AWAY=0;
if(typeof document!=='undefined'){document.addEventListener('visibilitychange',()=>{if(document.hidden)RD_AWAY=rdNow()});addEventListener('blur',()=>{RD_AWAY=rdNow()})}
const rdOutlier=(ms,shownAt)=>ms>RD_MAX_MS||ms<120||RD_AWAY>=shownAt;
function rdRecord({id,sc,lv,mode,ok,ms,shownAt,picked,shown,t:t0}){const R=rdState(),t=t0||rdNow(),out=rdOutlier(ms,shownAt||t-ms);
  const it=R.items[id]||(R.items[id]={d:0,i:0,n:0,c:0,f:0,m:[],at:0});it.n++;if(ok)it.c++;it.lo=ok?1:0;if(!out){it.m.push(Math.round(ms));if(it.m.length>5)it.m.shift()}it.at=t;
  const me=rdMine(R);me.at=t;
  if(!ok&&picked&&shown&&picked!==shown){const c=me.conf[sc]||(me.conf[sc]={}),k=shown+'>'+picked;c[k]=(c[k]||0)+1}
  if(!out){const k=`${rdDay(t)}|${sc}|${lv}`,d=me.day[k]||(me.day[k]={n:0,ok:0,ms:[]});d.n++;if(ok)d.ok++;d.ms.push(Math.round(ms));if(d.ms.length>40)d.ms.shift()}
  R.at=t;rdLogAdd({t,id,sc,lv,mode,ok:ok?1:0,ms:Math.round(ms),out:out?1:0});if(typeof save==='function')save();return {out,it}}

// ---- IndexedDB attempt log (this device) ----
const rdDbName=()=>'rd-log-'+(typeof MOD!=='undefined'?MOD.key:'x');
let RD_DB=null;
function rdDb(){if(RD_DB)return RD_DB;RD_DB=new Promise((ok,no)=>{if(typeof indexedDB==='undefined')return no(new Error('no IndexedDB'));
  const r=indexedDB.open(rdDbName(),1);r.onupgradeneeded=()=>{const s=r.result.createObjectStore('a',{keyPath:['t','id']});s.createIndex('sc','sc')};
  r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});return RD_DB}
const rdTx=(mode,f)=>rdDb().then(db=>new Promise((ok,no)=>{const tx=db.transaction('a',mode),st=tx.objectStore('a');const res=f(st);tx.oncomplete=()=>ok(res&&res.result!==undefined?res.result:res);tx.onerror=()=>no(tx.error)}));
function rdLogAdd(rec){return rdTx('readwrite',st=>st.put(rec)).catch(()=>{})}
function rdLogAll(){return rdTx('readonly',st=>st.getAll())}
function rdLogDel(recs){return rdTx('readwrite',st=>{for(const r of recs)st.delete([r.t,r.id])}).catch(()=>{})}

// ---- placement checks: list them (from this device's log) and remove one ----
// A check is a run of placement answers in one script with no gap over 15 minutes.
function rdDiagChecks(log,sc){const a=log.filter(r=>r.sc===sc&&r.mode==='diag').sort((x,y)=>x.t-y.t),out=[];
  for(const r of a){let c=out[out.length-1];if(!c||r.t-c.end>9e5)out.push(c={sc,start:r.t,end:r.t,recs:[]});c.recs.push(r);c.end=r.t}
  for(const c of out){c.n=c.recs.length;c.ok=c.recs.filter(r=>r.ok).length}return out}
// Before 21 Dec 2026 placement phrases were paced and moved the phrase pace; from then on they're timed reads and don't.
const RD_DIAG_PACE_UNTIL=1797858658843;
// Undo a check as if it never happened: each item it touched is rebuilt from the rest of the log, this device's day
// stats lose its answers, the phrase pace loses its steps, and the level/stage it opened falls back to what the remaining
// checks give (level 1 if none). Returns the level to jump to (the caller sets the stage, as it knows the path).
function rdUndoDiag(R,log,check,t=rdNow()){const sc=check.sc,gone=new Set(check.recs.map(r=>r.t+'|'+r.id)),keep=log.filter(r=>!gone.has(r.t+'|'+r.id));
  for(const id of new Set(check.recs.map(r=>r.id))){const it={d:0,i:0,n:0,c:0,f:0,m:[],at:t};
    for(const r of keep.filter(r=>r.id===id).sort((a,b)=>a.t-b.t)){it.n++;if(r.ok)it.c++;it.lo=r.ok?1:0;if(!r.out){it.m.push(r.ms);if(it.m.length>5)it.m.shift()}
      rdGrade(it,r.mode==='pace'?{ok:!!r.ok,ms:0,out:false,thr:1,t:r.t}:{ok:!!r.ok,ms:r.ms,out:!!r.out,thr:rdThreshold(R,sc,r.lv,r.id.split(':')[2]),t:r.t})}
    it.at=t;R.items[id]=it}
  const me=rdMine(R);me.at=t;
  for(const r of check.recs){if(r.out)continue;const d=me.day[`${rdDay(r.t)}|${sc}|${r.lv}`];if(!d)continue;d.n=Math.max(0,d.n-1);if(r.ok)d.ok=Math.max(0,d.ok-1);const j=d.ms.indexOf(r.ms);if(j>=0)d.ms.splice(j,1)}
  const p=R.pace[sc],steps=check.recs.filter(r=>r.lv===5&&r.t<RD_DIAG_PACE_UNTIL);
  if(p&&steps.length){if(!keep.some(r=>r.sc===sc&&r.lv===5&&r.mode==='pace'))R.pace[sc]={wpm:RD_PACE0,at:t,h:[]};
    else{let w=p.wpm;for(const r of steps.reverse())w=w/(r.ok?1.08:0.9);p.wpm=Math.round(Math.min(300,Math.max(15,w)));delete p.a;p.at=t}}
  const rest=rdDiagChecks(keep,sc),last=rest[rest.length-1];let open=1;
  if(last){const lv={};for(const r of last.recs){const l=lv[r.lv]||(lv[r.lv]={n:0,ok:0,ms:[]});l.n++;if(r.ok)l.ok++;if(r.ok&&!r.out){l.ms.push(r.ms);(l.q=l.q||[]).push(r.ms/rdThreshold(null,sc,r.lv,r.id.split(':')[2]))}}
    const o={};for(const [k,v] of Object.entries(lv))o[k]={n:v.n,ok:v.ok,med:rdMedian(v.ms),q:v.q?+rdMedian(v.q).toFixed(2):null};for(const l of [1,2,3,4]){const v=o[l];if(rdDiagPass(v))open=l+1;else break}
    R.diag[sc]={at:t,lv:o}}else R.diag[sc]={at:t,none:1};
  R.unl[sc]=open;R.stage[sc]=0;R.rb[sc]={at:t,unl:open,stage:0};R.at=t;return open}

// ---- export / import (one JSON file: S.read + this device's log) ----
async function rdExport(){const log=await rdLogAll().catch(()=>[]);return {kind:'reading-speed',v:RD_V,app:typeof MOD!=='undefined'?MOD.key:'',exported:new Date().toISOString(),read:rdState(),log}}
function rdDownload(obj){const b=new Blob([JSON.stringify(obj)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`reading-speed-${rdDay(rdNow())}.json`;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
async function rdImport(obj){if(!obj||obj.kind!=='reading-speed'||!obj.read||!Array.isArray(obj.log))throw new Error('This file is not a reading-speed export.');
  S.read=rdMerge(rdState(),obj.read);S.read.at=rdNow();let added=0;
  const have=new Set((await rdLogAll().catch(()=>[])).map(r=>r.t+'|'+r.id));
  for(const r of obj.log)if(r&&r.t&&r.id&&!have.has(r.t+'|'+r.id)){await rdLogAdd(r);added++}
  if(typeof save==='function')save();return {added,items:Object.keys(S.read.items).length}}

// ---- bundled data (read/ next to index.html; build.py copies it and writes read/index.json) ----
const RD_CACHE={};
function rdFetch(f){return RD_CACHE[f]||(RD_CACHE[f]=fetch('read/'+f).then(r=>{if(!r.ok)throw new Error(f+' '+r.status);return f.endsWith('.json')?r.json():r.text()}))}
async function rdWords(sc){return (await rdFetch(`words-${RD_SC[sc].code}.json`)).words.map(([w,r,rank,g])=>({id:`${sc}:4:${w}`,sc,lv:4,s:w,r,rank,g}))}
async function rdPhrases(sc){const ix=await rdFetch('index.json'),code=RD_SC[sc].code,out=[];
  for(const f of ix.phrases.filter(f=>f.startsWith(`phrases-${code}`)))for(const l of (await rdFetch(f)).split('\n')){if(!l.trim()||l.startsWith('#'))continue;const k=l.indexOf('|'),t=(k<0?l:l.slice(0,k)).trim(),g=k<0?'':l.slice(k+1).trim();if(t&&rdValid(t,sc))out.push({id:`${sc}:5:${rdNorm(t)}`,sc,lv:5,s:rdNorm(t),r:rdRom(t,sc),...rdSlots(g)})}
  return out}

// read/sched.js: the reading-speed scheduler and the multiple-choice options. Pure functions on S.read (tested in node).
//
// Why this scheduler: a small Leitner-style ladder that looks at speed as well as right/wrong.
//  - fluent (right AND inside a fixed time target): the gap grows: 1 day the first time, then × 2.5 each time (capped at 90 days)
//  - right but slow: the gap stays where it is (at least 10 minutes), so it keeps coming back until it's quick
//  - wrong: back in 1 minute (it comes back later in the same session)
// The target is fixed (our choice of numbers), so an item that has become automatic can leave. It used to be your own median, which
// by definition called about half of all answers slow, however good you got.
const RD_MIN=60e3,RD_DAYMS=864e5;
const RD_TARGET={1:1800,2:2200,3:2800,4:3000,5:6000};
const RD_GAP={wrong:RD_MIN,slow:10*RD_MIN,first:RD_DAYMS,grow:2.5,max:90*RD_DAYMS};
const RD_LV={1:'Letters',2:'Vowel signs',3:'Conjuncts',4:'Words',5:'Sentences'};

// akshara (written syllables) in a text: letters, less the ones a virama joins to the next
const rdAks=s=>Math.max(1,(String(s).match(/\p{L}/gu)||[]).length-(String(s).match(/[\u094D\u0A4D\u0ACD]/g)||[]).length);
// words: time to compare four options, plus time per akshara
function rdThreshold(R,sc,lv,s){return lv===4&&s?1500+500*Math.min(6,rdAks(s)):RD_TARGET[lv]}

// grade one answer: updates the item's due time, gap and fluent run. Returns 'fluent' | 'slow' | 'wrong'.
// a right answer whose time can't be trusted (page hidden, or over RD_MAX_MS) keeps its gap and fluent run: it neither earns nor loses anything
function rdGrade(it,{ok,ms,out,thr,t}){if(ok&&out){it.i=Math.max(it.i||0,RD_GAP.slow);it.d=t+it.i;return 'slow'}
  let g=!ok?'wrong':(!out&&ms<thr)?'fluent':'slow';
  if(g==='wrong'){it.i=RD_GAP.wrong;it.f=0}
  else if(g==='slow'){it.i=Math.max(it.i||0,RD_GAP.slow);it.f=0}
  else{it.i=it.i>=RD_GAP.first?Math.min(RD_GAP.max,Math.round(it.i*RD_GAP.grow)):RD_GAP.first;it.f=(it.f||0)+1}
  it.d=t+it.i;return g}
// (a right answer never shortens a gap)

// pick the next item. pool: inventory items; ctx: {t, recent:[ids], k: answers so far, nNew, maxNew}
// mostly items that are due (oldest first), with a new item every 4th pick while under maxNew;
// nothing due and no new allowed → the item due soonest (practice ahead). The last 3 shown are skipped when possible.
function rdNext(R,pool,ctx){const t=ctx.t,rec=new Set((ctx.recent||[]).slice(-3)),st=id=>R.items[id];
  const ok=x=>!rec.has(x.id)||pool.length<=rec.size+1;
  const due=pool.filter(x=>st(x.id)?.n&&st(x.id).d<=t&&ok(x)).sort((a,b)=>st(a.id).d-st(b.id).d);
  const canNew=(ctx.nNew||0)<(ctx.maxNew??15),fresh=canNew?pool.find(x=>!st(x.id)?.n&&ok(x)):null;
  if(fresh&&(!due.length||(ctx.k||0)%4===3))return {x:fresh,why:'new'};
  if(due.length)return {x:due[0],why:'due'};
  const ahead=pool.filter(x=>st(x.id)?.n&&ok(x)).sort((a,b)=>st(a.id).d-st(b.id).d);
  return ahead.length?{x:ahead[0],why:'ahead'}:fresh?{x:fresh,why:'new'}:{x:pool[0],why:'ahead'}}

// four options (romanisations) for item x, picked from: your own past confusions, the hand-made look-alike pairs,
// items that share a part with x (same consonant with another vowel sign, or the same sign on a look-alike consonant),
// then anything else at the same level. Options never repeat a sound, and none sounds the same as the answer.
// The order is shuffled every time, so the position carries no information.
function rdOptions(R,x,pool,rnd=Math.random){const sc=x.sc,byS=new Map(pool.map(p=>[p.s,p])),out=[x],rs=new Set([x.r]);
  const add=p=>{if(p&&out.length<4&&!rs.has(p.r)){out.push(p);rs.add(p.r)}};
  const conf=Object.entries(rdConf(R,sc)).filter(([k])=>k.startsWith(x.s+'>')).sort((a,b)=>b[1]-a[1]);
  for(const [k] of conf)add(byS.get(k.slice(x.s.length+1)));
  const look=rdLookOf(x.s,sc);for(const l of look)add(byS.get(l));
  if(x.lv===4)for(const p of rdNearWords(x,pool,rnd))add(p);  // words: lookalikes one or two marks away, so a glance at the first letter can't settle it
  const cps=[...x.s],head=cps[0],tail=cps.slice(1).join('');
  if(x.lv>1){const L1=new Set(look.concat(...[...x.s].map(c=>rdLookOf(c,sc))));
    const near=pool.filter(p=>p.lv===x.lv&&p.id!==x.id&&([...p.s][0]===head||(tail&&p.s.endsWith(tail)&&L1.has([...p.s][0]))||[...p.s].some(c=>L1.has(c))));
    for(const p of rdShuffle(near,rnd))add(p)}
  for(const p of rdShuffle(pool.filter(p=>p.lv===x.lv&&p.k===x.k),rnd))add(p);  // same kind first: a vowel gets other vowels
  for(const p of rdShuffle(pool.filter(p=>p.lv===x.lv),rnd))add(p);
  for(const p of rdShuffle(pool,rnd))add(p);
  return rdShuffle(out,rnd)}
// codepoint edit distance, capped: 3 means "3 or more"
function rdEdit(a,b,cap=3){a=[...a];b=[...b];if(Math.abs(a.length-b.length)>=cap)return cap;let pr=b.map((_,j)=>j+1);pr.unshift(0);
  for(let i=1;i<=a.length;i++){const cu=[i];let lo=i;for(let j=1;j<=b.length;j++){cu[j]=Math.min(pr[j]+1,cu[j-1]+1,pr[j-1]+(a[i-1]===b[j-1]?0:1));lo=Math.min(lo,cu[j])}if(lo>=cap)return cap;pr=cu}
  return Math.min(cap,pr[b.length])}
// the words that look most like x: fewest changed marks first, ties shuffled
function rdNearWords(x,pool,rnd=Math.random){const by=[[],[],[]];
  for(const p of pool)if(p.lv===4&&p.id!==x.id&&p.r!==x.r){const d=rdEdit(x.s,p.s);if(d<3)by[d].push(p)}
  return by.flatMap(a=>rdShuffle(a,rnd))}
function rdShuffle(a,rnd=Math.random){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

// per-level summary for the home screen: seen / total, fluent now, median time
function rdLevelSum(R,sc,lv,inv){const items=inv[lv]||[];let seen=0,fl=0,due=0;const t=rdNow();
  for(const x of items){const s=R.items[x.id];if(s?.n){seen++;if(s.f>0)fl++;if(s.d<=t)due++}}
  const D=rdDayStats(R),ms=[];for(const [k,v] of Object.entries(D))if(k.endsWith(`|${sc}|${lv}`))ms.push(...v.ms);
  return {total:items.length,seen,fl,due,med:rdMedian(ms.slice(-200))}}

// ---------- phase 3: level unlocking ----------
// A level opens when the level below is far enough along: enough of it seen, and a set share (default 60%) of what you've
// seen is fluent right now. Big levels only need a core sample seen (all 45–48 letters; 100 syllables; 25 conjuncts; 150 words).
// You can also open a level by hand, and the placement check opens every level you already read well. Levels never re-lock.
const RD_SEEN={1:Infinity,2:100,3:25,4:150};
function rdUnlockReady(R,sc,lv,items){if(lv>=5)return false;let seen=0,fl=0;
  for(const x of items){const s=R.items[x.id];if(s?.n){seen++;if(s.f>0)fl++}}
  const need=Math.min(items.length,RD_SEEN[lv]);return seen>=need&&seen>0&&fl/seen>=(R.set?.unlock??.6)}
// open the next level if the current top one is ready; returns the level opened, or 0
function rdUnlockCheck(R,sc,itemsOf){const top=R.unl[sc]||1;if(top>=5)return 0;
  if(!rdUnlockReady(R,sc,top,itemsOf(top)))return 0;R.unl[sc]=top+1;R.at=rdNow();return top+1}
function rdOpenLevel(R,sc,lv){R.unl[sc]=Math.max(R.unl[sc]||1,Math.min(5,lv));R.at=rdNow()}

// ---------- phase 3: placement check ----------
// About 3–4 minutes: 8 letters, 8 syllables, 6 conjuncts, 8 words and 3 phrases, spread across each level
// (words are spread across the frequency ranks). Levels read at 85%+ are opened up to the first one below that.
const RD_DIAG_N={1:8,2:8,3:6,4:8,5:3};
function rdDiagSample(itemsOf,rnd=Math.random){const out=[];
  for(const lv of [1,2,3,4,5]){const a=itemsOf(lv)||[],n=Math.min(RD_DIAG_N[lv],a.length);if(!n)continue;
    const step=a.length/n;for(let i=0;i<n;i++)out.push(a[Math.min(a.length-1,Math.floor(i*step+rnd()*step))])}
  return out}
// a level is skipped only if it was right (85%) and quick (the middle answer within RD_DIAG_SLACK of the target)
const RD_DIAG_SLACK=1.15,rdDiagPass=v=>!!(v&&v.n&&v.ok/v.n>=.85&&(v.q==null||v.q<=RD_DIAG_SLACK));
// one miss too many on a level: a second small sample settles it
function rdDiagMore(res,lv,items,rnd=Math.random){const a=res.filter(r=>r.x.lv===lv),ok=a.filter(r=>r.ok).length/a.length;if(!a.length||ok>=.85||ok<.6)return [];const had=new Set(a.map(r=>r.x.id));return rdShuffle(items.filter(x=>!had.has(x.id)),rnd).slice(0,a.length)}
function rdDiagResult(res){const lv={};for(const r of res){const l=lv[r.x.lv]||(lv[r.x.lv]={n:0,ok:0,ms:[]});l.n++;if(r.ok)l.ok++;if(r.ok&&!r.out){l.ms.push(r.ms);(l.q=l.q||[]).push(r.ms/rdThreshold(null,r.x.sc,r.x.lv,r.x.s))}}
  const out={};for(const [k,v] of Object.entries(lv))out[k]={n:v.n,ok:v.ok,med:rdMedian(v.ms),q:v.q?+rdMedian(v.q).toFixed(2):null};
  let open=1;for(const l of [1,2,3,4]){const v=out[l];if(rdDiagPass(v))open=l+1;else break}
  return {lv:out,open}}

// ---------- phase 4: paced reading pace (L5) ----------
// Pace is time per akshara (long words get longer), shown as words a minute. Right meaning → 6% less time; wrong → 28% more, which
// settles near 80% right. All four numbers are our choice. History keeps the last pace of each day.
const RD_PACE0=40,RD_AKW=2.6,RD_AMIN=80,RD_AMAX=1500;
const rdA2W=a=>Math.round(60000/(a*RD_AKW));
const rdPaceA=(R,sc)=>{const p=R.pace[sc];return p?.a||60000/((p?.wpm||RD_PACE0)*RD_AKW)};
function rdPaceOf(R,sc){return rdA2W(rdPaceA(R,sc))}
function rdPaceStep(R,sc,ok,t=rdNow()){const a=rdPaceA(R,sc),p=R.pace[sc]||(R.pace[sc]={wpm:RD_PACE0,at:0,h:[]});
  p.a=Math.round(Math.min(RD_AMAX,Math.max(RD_AMIN,a*(ok?.94:1.28)))*10)/10;p.wpm=rdA2W(p.a);p.at=t;p.h=p.h||[];const d=rdDay(t);
  if(p.h.length&&p.h[p.h.length-1][0]===d)p.h[p.h.length-1][1]=p.wpm;else p.h.push([d,p.wpm]);if(p.h.length>90)p.h.shift();R.at=t;return p.wpm}
const rdShowMs=(s,R,sc)=>Math.round(Math.max(700,rdAks(s)*rdPaceA(R,sc)));
// the meaning question: the right English and three near misses. A sentence file writes the near misses as {right|wrong|wrong} slots.
function rdSlots(en){const P=String(en||'').split(/\{([^}]*)\}/),S=P.map((x,i)=>i%2?x.split('|'):[x]),mk=f=>{const s=S.map((a,i)=>a[f[i]||0]).join('').replace(/\s+/g,' ').trim();return s[0]?s[0].toUpperCase()+s.slice(1):s};
  const g=mk({}),w=[];S.forEach((a,i)=>{if(i%2)for(let k=1;k<a.length;k++){w.push(mk({[i]:k}));S.forEach((b,j)=>{if(j%2&&j>i)w.push(mk({[i]:k,[j]:1+(k%(b.length-1||1))}))})}});return {g,w:[...new Set(w)].filter(x=>x!==g)}}
function rdMeanOpts(x,pool,rnd=Math.random){const w=rdShuffle(x.w||[],rnd).slice(0,3);if(w.length<3){const L=x.g.length;for(const p of rdShuffle(pool.filter(p=>p.g&&p.g!==x.g&&!w.includes(p.g)),rnd).sort((a,b)=>Math.abs(a.g.length-L)-Math.abs(b.g.length-L)).slice(0,8)){if(w.length<3&&!w.includes(p.g))w.push(p.g)}}
  return rdShuffle([x.g,...w],rnd)}
const rdWordsIn=s=>s.split(/\s+/).filter(w=>[...w].some(c=>!RD_PUNCT.test(c))).length;  // a word counts if it has any letter (है। is one word)

// ---------- phase 4: stats ----------
// per day for one script + level: [day, answers, accuracy, median time], oldest first
function rdDaily(R,sc,lv){const D=rdDayStats(R),out=[];for(const [k,v] of Object.entries(D)){const [d,s,l]=k.split('|');if(s===sc&&+l===lv)out.push([d,v.n,v.n?v.ok/v.n:0,rdMedian(v.ms)])}
  return out.sort((a,b)=>a[0]<b[0]?-1:1)}
function rdSlowest(R,items,n=10){return items.map(x=>({x,s:R.items[x.id]})).filter(o=>o.s?.m?.length>=2).map(o=>({x:o.x,ms:rdMedian(o.s.m),acc:o.s.c/o.s.n})).sort((a,b)=>b.ms-a.ms).slice(0,n)}
function rdTopConf(R,sc,n=10){return Object.entries(rdConf(R,sc)).sort((a,b)=>b[1]-a[1]).slice(0,n).map(([k,c])=>{const [a,b]=k.split('>');return {a,b,c}})}

// ---------- the path: every item in one fixed order of small stages (Skycak: a strict sequence of small steps, each mastered before the next) ----------
// L1 letters in groups of about 5 (vowels, then the consonant rows), L2 one vowel sign (or a short/long pair) on a spread of consonants,
// then the nasal mark and two mixed stages, L3 conjuncts in sixes, L4 words in eights by frequency, L5 phrases in fours.
// A stage is passed when every item in it is mastered (right at least twice, the latest answer right) and at least half are fluent.
// Earlier stages come back inside sets as reviews (every third question, when one is due), so practice stays mixed.
const RD_SET_N={1:15,2:15,3:15,4:10,5:9};
const rdEven=(a,max)=>{const k=Math.ceil(a.length/max),o=[];let i=0;for(let j=0;j<k;j++){const n=Math.round((a.length-i)/(k-j));o.push(a.slice(i,i+n));i+=n}return o.filter(x=>x.length)};
const rdSpread=(a,n,off=0)=>{if(a.length<=n)return a.slice();const o=[],st=a.length/n;for(let i=0;i<n;i++)o.push(a[(Math.floor(i*st)+off)%a.length]);return [...new Set(o)]};
// everyday consonants first (k g ch j t d n p b m y r l v s h, then the rest), so vowel signs are learnt on letters you'll meet
const RD_COMMON_CON=[0x15,0x17,0x1A,0x1C,0x24,0x26,0x28,0x2A,0x2C,0x2E,0x2F,0x30,0x32,0x35,0x38,0x39,0x16,0x2D,0x27,0x36,0x1B,0x25,0x1F,0x21,0x18,0x2B,0x1D,0x20,0x22,0x23,0x37];
const RD_PAIR2={0x3F:0x40,0x41:0x42,0x47:0x48,0x4B:0x4C};
function rdL2Stages(sc,items){const syl=items.filter(x=>x.k==='syl'),by=new Map(),used=new Set(),st=[];
  for(const x of syl){const m=[...x.s][1];if(!by.has(m))by.set(m,[]);by.get(m).push(x)}
  const rk=c=>{const j=RD_COMMON_CON.indexOf(rdOff(c,sc));return j<0?99:j};
  const C=[...new Set(syl.map(x=>[...x.s][0]))].sort((a,b)=>rk(a)-rk(b)),CC=C.slice(0,16),seconds=new Set(Object.values(RD_PAIR2));let g=0;
  for(const mo of RD_L2_MAT[sc]){if(seconds.has(mo))continue;
    const ms=[mo,RD_PAIR2[mo]].filter(m=>m&&RD_L2_MAT[sc].includes(m)).map(m=>rdC(sc,m));
    const n=ms.length>1?5:10,cs=Array.from({length:n},(_,i)=>CC[(g*5+i)%CC.length]);g++;let it=[];
    for(const c of cs)for(const m of ms){const x=(by.get(m)||[]).find(y=>y.s===c+m);if(x)it.push(x)}
    for(const m of ms)for(const x of by.get(m)||[])if(it.length<10&&!it.includes(x))it.push(x);
    it.forEach(x=>used.add(x.id));st.push({lv:2,name:'Vowel sign'+(ms.length>1?'s ':' ')+ms.map(m=>'◌'+m).join(' '),items:it})}
  const nas=items.filter(x=>x.k==='nas');if(nas.length){const it=rdSpread(nas.slice().sort((a,b)=>rk([...a.s][0])-rk([...b.s][0])).slice(0,64),10);it.forEach(x=>used.add(x.id));st.push({lv:2,name:'Nasal mark',items:it})}
  const gem=items.filter(x=>x.k==='gem');if(gem.length)st.push({lv:2,name:'Addak (doubled consonant)',items:rdSpread(gem,8)});
  const rest=syl.filter(x=>!used.has(x.id));for(let j=0;j<2&&rest.length;j++){const it=rdSpread(rest,12,j*5).filter(x=>!used.has(x.id));it.forEach(x=>used.add(x.id));if(it.length)st.push({lv:2,name:'Mixed vowel signs',items:it})}
  return st}
const RD_PATH_WORDS=200;  // then sentences and further words take turns (our choice of number)
function rdPath(sc,itemsOf){const st=[],L1=itemsOf(1)||[];
  for(const it of rdEven(L1.filter(x=>x.k==='vow'),6))st.push({lv:1,name:'Vowels '+it.map(x=>x.s).join(' '),items:it});
  const cons=L1.filter(x=>x.k==='con'),rows=[];for(let i=0;i<25&&i<cons.length;i+=5)rows.push(cons.slice(i,i+5));  // the five rows of five (k, ch, ṭ, t, p)
  for(const it of rows.concat(rdEven(cons.slice(25),5)))st.push({lv:1,name:'Consonants '+it.map(x=>x.s).join(' '),items:it});
  st.push(...rdL2Stages(sc,itemsOf(2)||[]));
  for(const it of rdEven(itemsOf(3)||[],6))st.push({lv:3,name:'Conjuncts '+it.map(x=>x.s).join(' '),items:it});
  const W=(itemsOf(4)||[]).slice().sort((a,b)=>(a.rank||0)-(b.rank||0));const ws=[],fs=[];for(let i=0;i<W.length;i+=8)ws.push({lv:4,name:`Words ${i+1}–${Math.min(W.length,i+8)} (most common first)`,items:W.slice(i,i+8)});
  const F=itemsOf(5)||[];for(let i=0;i<F.length;i+=6)fs.push({lv:5,name:`Sentences ${i+1}–${Math.min(F.length,i+6)}`,items:F.slice(i,i+6)});
  const n0=Math.ceil(RD_PATH_WORDS/8);st.push(...ws.slice(0,n0));const w2=ws.slice(n0);while(fs.length||w2.length){if(fs.length)st.push(fs.shift());if(w2.length)st.push(w2.shift())}
  return st.map((s,i)=>({...s,i}))}
const rdLastOk=s=>!!s&&(s.lo!=null?!!s.lo:(s.i||0)>RD_MIN);
const rdMastered=s=>!!s&&s.c>=2&&rdLastOk(s);
function rdStageProg(R,stage){let m=0,fl=0,seen=0;for(const x of stage.items){const s=R.items[x.id];if(s?.n)seen++;if(rdMastered(s))m++;if(s?.f>0)fl++}
  const n=stage.items.length;if(stage.lv===5)return {n,m:seen,fl,seen,done:n>0&&seen===n};  // every sentence is read once, unseen
  return {n,m,fl,seen,done:n>0&&m===n&&fl/n>=.5}}
// move the pointer past every passed stage; on first use start at the level already open (placement or the old level system)
const RD_PV=2;  // path version: when the stages change, everyone restarts at their level and walks past what is already passed
function rdAdvance(R,sc,path){if(R.pv!==RD_PV){R.pv=RD_PV;R.stage={};for(const k of Object.keys(R.rb||{}))R.rb[k].stage=0}let i=R.stage[sc];if(i==null){const l=R.unl[sc]||1;i=Math.max(0,path.findIndex(s=>s.lv>=l))}
  const i0=R.stage[sc];while(i<path.length&&rdStageProg(R,path[i]).done)i++;
  if(i!==i0){R.stage[sc]=i;if(path[i])R.unl[sc]=Math.max(R.unl[sc]||1,path[i].lv);R.at=rdNow()}return i}
function rdJumpTo(R,sc,path,lv){const i=path.findIndex(s=>s.lv>=lv);if(i>(R.stage[sc]||0)){R.stage[sc]=i;R.unl[sc]=Math.max(R.unl[sc]||1,lv);R.at=rdNow()}}
// the next question of a set: every third one is the most overdue review from a passed stage (if any is due);
// otherwise the current stage: a just-missed item once it's not among the last two, then unseen items in order,
// then the least practised unmastered ones, then mastered-but-slow ones
function rdPick(R,stage,prev,ctx){const t=ctx.t,rec=new Set((ctx.recent||[]).slice(-2)),st=id=>R.items[id];
  const due=()=>{const old=prev.filter(x=>x.lv<5&&!rec.has(x.id)),d=old.filter(x=>st(x.id)?.n&&st(x.id).d<=t).sort((a,b)=>st(a.id).d-st(b.id).d);if(d.length)return d;const f=old.find(x=>x.lv>=3&&!st(x.id)?.n);return f?[f]:[]};  // an item placement skipped comes back once, as a light check
  if(!stage||(ctx.k||0)%3===2){const d=due();if(d.length)return {x:d[0],why:'review'};if(!stage){const s=prev.filter(x=>x.lv===5&&!rec.has(x.id)).sort((a,b)=>(st(a.id)?.at||0)-(st(b.id)?.at||0))[0];return s?{x:s,why:'stage'}:null}}
  if(stage.lv===5){const x=stage.items.find(x=>!st(x.id)?.n);if(x)return {x,why:'new'}}
  const its=stage.items.filter(x=>!rec.has(x.id));const pool=its.length?its:stage.items;
  const sc=x=>{const s=st(x.id);if(!s?.n)return 1;if(!rdLastOk(s))return 0;if(!rdMastered(s))return 2+s.c;if(!(s.f>0))return 10;return 20};
  const b=pool.map((x,j)=>({x,j,v:sc(x),a:st(x.id)?.at||0})).sort((p,q)=>p.v-q.v||p.a-q.a||p.j-q.j)[0];
  return {x:b.x,why:st(b.x.id)?.n?'stage':'new'}}

// read/ui.js: the Reading speed screen (Practice hub → Reading). A full-screen dialog like Talk's, so the lesson engine never sees it.
// One fixed path of small stages (sched.js rdPath): letters → vowel signs → conjuncts (timed multiple choice) → words (all timed multiple choice) → sentences (shown at your pace, hidden, then what did it mean), with more words in between. The placement check reads sentences tap-when-read, then asks the meaning; the speed test (60 s, a level ladder) records nothing.
// Each stage opens with a card showing what's new (sentences don't: they have to be unseen); a set is a short run of questions (RD_SET_N); a stage passes when every item is mastered.
// Each script is drilled on its own: a session uses one script only, and nothing ever shows the same item in two scripts.
// Keys: 1–4 pick · Space/Enter: show / read / next / start · Esc: close. Tap targets are at least 56px high.
(()=>{
const resc=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const HOME=(()=>{const b=(typeof LG!=='undefined'&&LG.bcp||'').slice(0,2);return RD_IDS.find(sc=>RD_SC[sc].code===b)||'gujr'})();
const FONT='"Noto Sans Gujarati","Noto Sans Devanagari","Noto Sans Gurmukhi","Gujarati Sangam MN","Kohinoor Devanagari","Gurmukhi MN",system-ui,sans-serif';
const P=(()=>{try{return JSON.parse(localStorage.getItem('rd-ui')||'{}')}catch(e){return {}}})();
const putP=()=>{try{localStorage.setItem('rd-ui',JSON.stringify(P))}catch(e){}};
P.sc=RD_IDS.includes(P.sc)?P.sc:HOME;P.fs=P.fs||1;
const INV={},LOAD={};
const inv=sc=>INV[sc]||(INV[sc]=rdInventory(sc));
async function ensure(sc){if(LOAD[sc])return LOAD[sc];const [w,p]=await Promise.all([rdWords(sc).catch(()=>[]),rdPhrases(sc).catch(()=>[])]);return LOAD[sc]={4:w,5:p}}
const itemsOf=sc=>lv=>lv<=3?inv(sc)[lv]:(LOAD[sc]?.[lv]||[]);
const PATH={};const path=sc=>PATH[sc]||(PATH[sc]=rdPath(sc,itemsOf(sc)));  // call after ensure(sc)
const sav=()=>{if(typeof save==='function')save()};
const sec=ms=>ms==null?'–':(ms/1000).toFixed(2)+' s';
const say=(x,cls='')=>`<span class="${cls}" style="font-family:${FONT}" lang="${RD_SC[x.sc].bcp}">${resc(x.s)}</span>`;

document.head.insertAdjacentHTML('beforeend',`<style>
#rddlg{width:min(760px,100vw);max-width:100vw;height:min(100dvh,900px);max-height:100dvh;border:1px solid var(--line);border-radius:12px;background:var(--bg,#15171c);color:inherit;padding:14px;box-sizing:border-box}
@media(max-width:600px){#rddlg{border-radius:0;height:100dvh;width:100vw;padding:10px 12px}}
#rddlg::backdrop{background:#000b}#rddlg h3{margin:.2em 0}#rddlg h4{margin:14px 0 4px}.rdtop{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.rdseg{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0;align-items:center}.rdseg .btn{min-height:44px}.rdseg .btn.on{outline:2px solid var(--hi);font-weight:600}.rdseg .btn.lk{opacity:.6}
.rdsum{width:100%;border-collapse:collapse;margin:8px 0;font-size:.93em}.rdsum td,.rdsum th{padding:6px 4px;border-bottom:1px solid var(--line);text-align:left}
.rdgo{width:100%;min-height:56px;font-size:1.1em;margin:10px 0}
.rdglyph{font-family:${FONT};text-align:center;line-height:1.4;margin:4vh 0 3vh;user-select:none;-webkit-user-select:none;overflow-wrap:anywhere}
.rdopts{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.rdopt{min-height:64px;font-size:1.25em;border-radius:12px;border:1px solid var(--line);background:var(--plane);color:inherit;display:flex;align-items:center;justify-content:center;gap:10px;touch-action:manipulation;cursor:pointer}
.rdopts.one{grid-template-columns:1fr}.rdopts.one .rdopt{min-height:56px;font-size:1.05em;justify-content:flex-start;text-align:left;padding:8px 14px}
.rdopt kbd{font-size:.6em;opacity:.8;font-family:system-ui}.rdopt.ok{background:color-mix(in srgb,var(--good) 22%,var(--bg));border-color:var(--good)}.rdopt.no{background:color-mix(in srgb,var(--bad) 22%,var(--bg));border-color:var(--bad)}
.rdbar{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:.92em;opacity:.9}
.rdfb{min-height:3.2em;text-align:center;margin-top:12px}.rdfb .big{font-size:1.6em}
.rdnext{width:100%;min-height:56px;margin-top:8px}.rdsmall{font-size:.88em;opacity:.8}.rdrom{font-size:1.4em;text-align:center;margin:6px 0}
.rdkey td{padding:3px 8px 3px 0;vertical-align:top}.rdnote{border:1px solid var(--line);border-radius:10px;padding:8px 10px;margin:8px 0}
.rdst{border:1px solid var(--line);border-radius:12px;padding:12px;margin:10px 0}.rdst h4{margin:2px 0 6px;font-size:1.15em}.rdlvl{font-size:.85em;opacity:.75}
.rdchips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.rdchip{border:1px solid var(--line);border-radius:8px;padding:4px 8px;min-width:2.2em;text-align:center}.rdchip.m{border-color:#3fb36b;background:#1f5f3a55}.rdchip.s{border-style:dashed}
.rdteach{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;margin:10px 0}.rdteach>div{border:1px solid var(--line);border-radius:10px;padding:8px;text-align:center}.rdteach .g{font-size:2em;line-height:1.3}.rdteach .gl{font-size:.8em;opacity:.75}
.rdpbar{height:6px;border-radius:3px;background:var(--line);overflow:hidden;margin:6px 0}.rdpbar i{display:block;height:100%;background:var(--hi,#6cf)}
.rdchart{width:100%;height:auto;display:block}.rdchart text{fill:currentColor;font-size:10px;opacity:.7}.rdchart .ax{stroke:currentColor;opacity:.18}.rdchart .ln{fill:none;stroke:var(--hi,#6cf);stroke-width:2}
.rdchart circle{fill:var(--hi,#6cf);stroke:var(--bg,#15171c);stroke-width:2}.rdchart .hit{fill:transparent;stroke:none}.rdpill{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:4px 10px;margin:3px}
</style>`);

function dlg(){let d=document.getElementById('rddlg');if(!d){document.body.insertAdjacentHTML('beforeend','<dialog id="rddlg" aria-label="Reading speed"></dialog>');d=document.getElementById('rddlg');
  d.addEventListener('click',onClick);d.addEventListener('keydown',onKey);d.addEventListener('close',()=>{if(SES){funStop();stopTimers();SES=null}})}return d}
async function open(){const d=dlg();if(!d.open)d.showModal();await home()}

// ---------- home: where you are on the path, and one button ----------
const chip=(R,x)=>{const t=R.items[x.id],m=rdMastered(t);return `<span class="rdchip ${m?'m':t?.n?'s':''}" title="${m?'mastered':t?.n?'practising':'new'}">${say(x)}</span>`};
async function home(msg){funStop();SES=null;SUMM=false;FUNDONE=false;FUNINTRO=false;const d=dlg();if(!LOAD[P.sc]){d.innerHTML='<p>Loading…</p>';await ensure(P.sc)}
  const R=rdState(),sc=P.sc,iof=itemsOf(sc),PA=path(sc),i=rdAdvance(R,sc,PA);sav();
  const st=PA[i],dg=R.diag[sc]?.lv?R.diag[sc]:null,t=rdNow();
  const prevDue=PA.slice(0,i).reduce((a,s)=>a+s.items.filter(x=>R.items[x.id]?.n&&R.items[x.id].d<=t).length,0);
  const inLv=st?PA.filter(s=>s.lv===st.lv):[],k=st?inLv.indexOf(st)+1:0,pr=st?rdStageProg(R,st):null;
  const rows=[1,2,3,4,5].map(l=>{const S_=PA.filter(s=>s.lv===l),done=S_.filter(s=>s.i<i).length,v=rdLevelSum(R,sc,l,{[l]:iof(l)});
    return `<tr><td>${st&&l===st.lv?'▶ ':''}${l} · ${RD_LV[l]}</td><td>${done}/${S_.length}</td><td>${l===5?rdPaceOf(R,sc)+' wpm':sec(v.med)}</td></tr>`}).join('');
  d.innerHTML=`<div class="rdtop"><h3>📖 Reading speed · ${RD_SC[sc].name}</h3><div class="rdseg" style="margin:0"><button class="btn ghost" data-r="stats">Stats</button><button class="btn ghost" data-r="close">Close</button></div></div>
  ${msg?`<div class="fb">${msg}</div>`:''}
  ${st?`<div class="rdst"><div class="rdlvl">Level ${st.lv} of 5 · ${RD_LV[st.lv]} · stage ${k} of ${inLv.length}</div>
    <div class="rdpbar"><i style="width:${Math.round(100*i/PA.length)}%"></i></div>
    <h4>${resc(st.name)}</h4>${st.lv<5?`<div class="rdchips">${st.items.map(x=>chip(R,x)).join('')}</div>`:''}
    <div class="rdsmall">${st.lv===5?`${pr.m} of ${pr.n} read`:`${pr.m} of ${pr.n} mastered${pr.seen?` · ${pr.fl} quick`:''}`}${prevDue?` · ${prevDue} review${prevDue>1?'s':''} due from earlier stages, mixed in`:''}</div>
    <button class="btn go rdgo" data-r="go">${pr.seen?'Continue':'Start'}: ${RD_SET_N[st.lv]} questions, about 2 minutes</button></div>`
   :`<div class="rdst"><h4>Path complete 🎉</h4><p>Every stage is passed. Sets now bring back whatever is due.</p><button class="btn go rdgo" data-r="go"${prevDue?'':' disabled'}>${prevDue?`Review ${Math.min(prevDue,15)} due`:'Nothing due right now'}</button></div>`}
  <button class="btn ghost" data-r="fun" style="width:100%;min-height:48px">⏱ Speed test: 1 minute, just for fun</button>
  ${dg?'':`<div class="rdnote">Already read some ${RD_SC[sc].name}? The 3–4 minute placement check skips the levels you already read well.<button class="btn rdgo" data-r="diag">Placement check</button></div>`}
  <table class="rdsum"><tr><th>Level</th><th>Stages passed</th><th>Median</th></tr>${rows}</table>
  ${dg?`<button class="btn ghost" data-r="diag">Re-run placement check</button> <span class="rdsmall">last ${new Date(dg.at).toLocaleDateString()}</span>`:''}
  <details><summary>Settings</summary>
   <div class="rdseg" role="group" aria-label="Script">Script: ${RD_IDS.map(s=>`<button class="btn ${P.sc===s?'on':''}" data-r="sc" data-v="${s}">${RD_SC[s].name}</button>`).join('')}</div>
   <div class="rdseg">Letter size: <button class="btn" data-r="fs" data-v="-1">A−</button><button class="btn" data-r="fs" data-v="1">A+</button> <span style="font-family:${FONT};font-size:${1.6*P.fs}em">${resc((iof(1)[11]||iof(1)[0]||{}).s||'')}</span></div>
   <div class="rdseg"><button class="btn" data-r="exp">Export JSON</button><button class="btn" data-r="imp">Import JSON</button><input type="file" accept="application/json,.json" id="rdfile" hidden></div>
   <p class="rdsmall">Progress syncs with the rest of the app. The full answer log stays on this device: export it to move or keep it.</p>
  </details>
  <details><summary>Romanisation key</summary><table class="rdkey">${RD_ROMKEY.map(([a,b])=>`<tr><td><b>${resc(a)}</b></td><td>${resc(b)}</td></tr>`).join('')}</table></details>`}

// ---------- sessions ----------
let SES=null;
function stopTimers(){if(!SES)return;clearTimeout(SES.q?.auto);(SES.timers||[]).forEach(clearTimeout);SES.timers=[]}
function startSes(){const sc=P.sc,R=rdState(),PA=path(sc),i=rdAdvance(R,sc,PA),st=PA[i];
  const prev=PA.slice(0,i).flatMap(s=>s.items),t=rdNow();if(!st&&!prev.some(x=>R.items[x.id]?.n&&R.items[x.id].d<=t))return home();
  SES={sc,mode:'set',N:st?RD_SET_N[st.lv]:15,si:i,prev,k:0,nNew:0,recent:[],res:[],conf:{},passed:[],taught:-1,timers:[],end:Infinity};nextQ()}
function startDiag(){const sc=P.sc,queue=rdDiagSample(itemsOf(sc));SES={sc,mode:'diag',queue,i:0,k:0,nNew:0,recent:[],res:[],conf:{},opened:[],timers:[],end:Infinity};nextQ()}
// ---------- speed test: 60 s, just for fun. Nothing is recorded; the best score stays on this device. ----------
// A ladder: 3 right in a row moves up a level (letters → vowel signs → conjuncts → words), a miss moves down one. A right answer scores its level.
const FUN_MS=60000,FUN_WORDS=1000;
// the start screen: how it works, how to read the answers (with an example in this script), and 3 practice questions
const KEYS=[[/\u0303/,'~ over a vowel','said through the nose: the dot above the letter'],[/[ṭḍṇṛḷ]/,'dot underneath (ṭ ḍ ṇ ṛ ḷ)','tongue curled back'],
  [/[āīū]/,'line on top (ā ī ū)','a long vowel'],[/(kh|gh|chh|jh|ṭh|ḍh|th|dh|ph|bh)/,'h after a letter (kh, bh …)','a puff of air'],[/(^|[^h])[td]a/,'plain t, d','tongue on the teeth']];
function funEx(sc){const L1=itemsOf(sc)(1),L2=itemsOf(sc)(2),W=itemsOf(sc)(4),by=(a,r)=>a.find(x=>x.r===r);
  return {nasal:W.find(x=>/\u0303/.test(x.r)),curl:by(L1,'ṭa'),teeth:by(L1,'ta'),long:by(L1,'ā'),puff:by(L1,'kha'),ki:by(L2,'kī')}}
function funKey(sc){const e=funEx(sc),ex=x=>x?`<span style="font-size:1.6em">${say(x)}</span> <b>${resc(x.r)}</b>`:'';
  return `<table class="rdsum">
   <tr><td><b>~</b> over a vowel</td><td>said through the nose: the dot above the letter</td><td>${ex(e.nasal)}</td></tr>
   <tr><td>dot <b>underneath</b> (ṭ ḍ ṇ ṛ ḷ)</td><td>tongue curled back</td><td>${ex(e.curl)}</td></tr>
   <tr><td>plain t, d</td><td>tongue on the teeth</td><td>${ex(e.teeth)}</td></tr>
   <tr><td><b>line</b> on top (ā ī ū)</td><td>a long vowel</td><td>${ex(e.long)}</td></tr>
   <tr><td><b>h</b> after a letter (kh, bh …)</td><td>a puff of air</td><td>${ex(e.puff)}</td></tr></table>`}
function funHints(r){return KEYS.filter(k=>k[0].test(r)).map(k=>`${k[1]}: ${k[2]}`)}
async function funIntro(msg){funStop();SES=null;FUNDONE=false;const sc=P.sc;await ensure(sc);const b=P.best?.[sc];
  dlg().innerHTML=`<div class="rdtop"><h3>⏱ Speed test · ${RD_SC[sc].name}</h3><div class="rdseg" style="margin:0"><button class="btn ghost" data-r="home">Back</button><button class="btn ghost" data-r="close">Close</button></div></div>
  ${msg?`<div class="fb">${msg}</div>`:''}
  <p>60 seconds: pick how each one sounds, as fast as you can.${b?` <span class="rdsmall">Best: <b>${b.pts}</b></span>`:''}</p>
  <h4>Reading the answers</h4>${funKey(sc)}
  <button class="btn go rdgo" data-r="funstart">Start (Space)</button>
  <button class="btn ghost rdnext" data-r="funtry">Try 3 practice questions first</button>`;FUNINTRO=true}
let FUNINTRO=false;
function funTry(){const sc=P.sc,e=funEx(sc),L1=itemsOf(sc)(1),L2=itemsOf(sc)(2),by=(a,r)=>a.find(x=>x.r===r);
  const mk=(x,rs)=>x&&rdShuffle([x,...rs.map(r=>by(x.lv===1?L1:L2,r)).filter(Boolean)]).slice(0,4);
  const qs=[e.curl&&{x:e.curl,opts:mk(e.curl,['ta','ṭha','ḍa'])},e.ki&&{x:e.ki,opts:mk(e.ki,['ki','kā','ku'])}];
  if(e.nasal)qs.push({x:e.nasal,opts:rdOptions(rdState(),e.nasal,itemsOf(sc)(4))});
  SES={sc,mode:'funtry',qs:qs.filter(q=>q&&q.opts.length>=2),i:0,k:0,recent:[],res:[],timers:[],end:Infinity};nextQ()}
async function startFun(){const sc=P.sc;await ensure(sc);funStop();SES={sc,mode:'fun',L:1,run:0,top:1,pts:0,k:0,recent:[],res:[],timers:[],end:Infinity};nextQ()}
function funStop(){if(SES?.mode==='fun'){clearTimeout(SES.funT);clearInterval(SES.tick)}}
function funPool(sc,L){const a=itemsOf(sc)(L);return L===4?a.filter(x=>x.rank<=FUN_WORDS):a}
function nextQ(){if(!SES)return;stopTimers();const R=rdState();let x,why;
  if(SES.mode==='funtry'){const t=SES.qs[SES.i++];if(!t)return funIntro('That\'s how it works. Ready when you are.');SES.q={x:t.x,why:'try',kind:'mc',done:false,opts:t.opts};return draw()}
  if(SES.mode==='fun'){if(SES.end!==Infinity&&rdNow()>=SES.end)return funDone();const pool=funPool(SES.sc,SES.L);
    do{x=pool[Math.floor(Math.random()*pool.length)]}while(SES.recent.slice(-8).includes(x.id)&&pool.length>10);SES.recent.push(x.id);
    SES.q={x,why:'fun',kind:'mc',done:false,opts:rdOptions(R,x,itemsOf(x.sc)(x.lv).concat(x.lv>1?inv(x.sc)[1]:[]))};draw();
    if(SES.end===Infinity){SES.end=rdNow()+FUN_MS;SES.funT=setTimeout(funDone,FUN_MS);SES.tick=setInterval(()=>{const c=document.querySelector('#rddlg .rdclock');if(c&&SES)c.textContent=Math.max(0,Math.ceil((SES.end-rdNow())/1000))+' s'},250)}
    return}
  if(SES.mode==='diag'){if(SES.i>=SES.queue.length&&!SES.more){SES.more=1;const l=rdDiagResult(SES.res).open;if(l<5)SES.queue.push(...rdDiagMore(SES.res,l,itemsOf(SES.sc)(l)))}if(SES.i>=SES.queue.length)return diagDone();x=SES.queue[SES.i++];why='check'}
  else{if(SES.k>=SES.N)return summary();const PA=path(SES.sc),st=PA[SES.si];
    if(st&&st.lv<5&&SES.taught!==SES.si&&!st.items.some(x=>R.items[x.id]?.n))return teach(st);
    const p=rdPick(R,st,SES.prev,{t:rdNow(),recent:SES.recent,k:SES.k});if(!p)return summary();({x,why}=p)}
  const kind=x.lv<=4?'mc':SES.mode==='diag'?'rv':'pace';
  SES.q={x,why,kind,done:false,opts:kind==='mc'?rdOptions(R,x,itemsOf(x.sc)(x.lv).concat(x.lv>1?inv(x.sc)[1]:[])):null};draw()}
function bar(){const q=SES.q,left=Math.max(0,SES.end-rdNow());
  if(SES.mode==='funtry')return `<div class="rdbar"><span>Practice · not timed</span><span>${SES.i} of ${SES.qs.length}</span><button class="btn ghost" data-r="fun">Skip</button></div>`;
  if(SES.mode==='fun')return `<div class="rdbar"><span>Speed test · ${RD_LV[q.x.lv]} · <b>${SES.pts}</b> pts</span><span class="rdclock">${SES.end===Infinity?60:Math.ceil(left/1000)} s</span><button class="btn ghost" data-r="stop">Stop</button></div>`;
  const right=SES.mode==='diag'?`${SES.i}/${SES.queue.length}`:`${Math.min(SES.k+1,SES.N)} of ${SES.N}`;
  return `<div class="rdbar"><span>${SES.mode==='diag'?'Placement check · '+RD_LV[q.x.lv]:q.why==='review'?'Review · '+RD_LV[q.x.lv]:resc(path(SES.sc)[SES.si]?.name||RD_LV[q.x.lv])}${q.why==='new'?' · <b>new</b>':''}</span><span>${right}</span><button class="btn ghost" data-r="stop">Stop</button></div>`}
// the start of a stage: everything new in it, with its sound (and meaning for words), before any question
function teach(st){stopTimers();SES.taught=SES.si;SES.q=null;const d=dlg(),lv=st.lv;
  d.innerHTML=`<div class="rdbar"><span>New stage</span><span></span><button class="btn ghost" data-r="stop">Stop</button></div>
  <h3>${resc(st.name)}</h3>
  <p class="rdsmall">${lv<=3?'Look at each one and say its sound. Next you\'ll see them one at a time and pick the sound, as fast as you can.':'These are the next most common words. Read each one aloud. Next you\'ll see them one at a time and pick how it sounds from four lookalikes, as fast as you can.'}</p>
  <div class="rdteach">${st.items.map(x=>`<div><div class="g">${say(x)}</div><div>${resc(x.r)}</div>${x.g?`<div class="gl">${resc(x.g)}</div>`:''}</div>`).join('')}</div>
  <button class="btn go rdgo" data-r="taught">Start the questions (Space)</button>`}
const gsize=x=>({1:5.2,2:4.6,3:4,4:3,5:1.9})[x.lv]*P.fs;
// the clock starts once the item is painted (two frames); a fallback timer covers browsers that pause frames for a background tab
function stamp(q){const go=()=>{if(SES&&SES.q===q&&!q.shown){q.shown=performance.now();q.shownAt=rdNow()}};requestAnimationFrame(()=>requestAnimationFrame(go));setTimeout(go,120)}
function draw(){const d=dlg(),q=SES.q,x=q.x,lang=RD_SC[x.sc].bcp;
  if(q.kind==='mc'){d.innerHTML=bar()+`<div class="rdglyph" lang="${lang}" style="font-size:${gsize(x).toFixed(2)}rem">${resc(x.s)}</div>
    <div class="rdopts">${q.opts.map((o,i)=>`<button class="rdopt" data-r="pick" data-i="${i}"><kbd>${i+1}</kbd>${resc(o.r)}</button>`).join('')}</div><div class="rdfb" aria-live="polite"></div>`;stamp(q);return}
  if(q.kind==='rv'){d.innerHTML=bar()+`<div class="rdglyph" lang="${lang}" style="font-size:${gsize(x).toFixed(2)}rem">${resc(x.s)}</div>
    <div class="rdfb" aria-live="polite"><button class="btn rdnext" data-r="read">Read it (Space)</button><p class="rdsmall">Tap the moment you've read the whole sentence.</p></div>`;stamp(q);return}
  // paced: ready → shown for a set time → hidden → what did it mean?
  const wpm=rdPaceOf(rdState(),x.sc);
  d.innerHTML=bar()+`<div class="rdglyph" lang="${lang}" style="font-size:${gsize(x).toFixed(2)}rem;min-height:3em"></div>
   <div class="rdfb" aria-live="polite"><button class="btn rdnext" data-r="show">Show it (Space)</button><p class="rdsmall">${wpm} words a minute</p></div>`}
function showPaced(){const q=SES?.q;if(!q||q.kind!=='pace'||q.stage)return;q.stage='show';const d=dlg();
  d.querySelector('.rdfb').innerHTML='';q.dur=rdShowMs(q.x.s,rdState(),q.x.sc);d.querySelector('.rdglyph').textContent=q.x.s;SES.timers.push(setTimeout(ask,q.dur))}
// the sentence is hidden and you pick its meaning (paced practice and the placement check)
function ask(){const q=SES?.q;if(!q||q.stage==='ask')return;if(q.kind==='rv'){if(!q.shown)return;q.ms=performance.now()-q.shown}q.stage='ask';
  q.opts=rdMeanOpts(q.x,itemsOf(q.x.sc)(5));const d=dlg();d.querySelector('.rdglyph').innerHTML='<span class="rdsmall" style="font-size:1rem">What did it mean?</span>';
  d.querySelector('.rdfb').innerHTML=`<div class="rdopts one">${q.opts.map((o,i)=>`<button class="rdopt" data-r="pick" data-i="${i}"><kbd>${i+1}</kbd>${resc(o)}</button>`).join('')}</div><div class="rdans"></div>`}
function pickMean(i){const q=SES.q;if(q.done||!q.opts[i])return;q.done=true;const x=q.x,ok=q.opts[i]===x.g,R=rdState(),d=dlg();
  if(q.kind==='rv'){const thr=rdThreshold(R,x.sc,x.lv),{out,it}=rdRecord({id:x.id,sc:x.sc,lv:x.lv,mode:'diag',ok,ms:q.ms,shownAt:q.shownAt});after(x,ok,q.ms,out,rdGrade(it,{ok,ms:q.ms,out,thr,t:rdNow()}))}
  else{const {it}=rdRecord({id:x.id,sc:x.sc,lv:x.lv,mode:'pace',ok,ms:q.dur,shownAt:rdNow()-q.dur});rdPaceStep(R,x.sc,ok);after(x,ok,q.dur,true,rdGrade(it,{ok,ms:0,out:false,thr:1,t:rdNow()}))}
  d.querySelectorAll('.rdopt').forEach((b,j)=>{b.disabled=true;if(q.opts[j]===x.g)b.classList.add('ok');else if(j===i)b.classList.add('no')});
  d.querySelector('.rdglyph').textContent=x.s;
  if(ok)q.auto=setTimeout(()=>{if(SES&&SES.q===q)nextQ()},900);
  else d.querySelector('.rdans').innerHTML=`<div class="rdrom">${resc(x.r)}</div><button class="btn rdnext" data-r="next">Next (Space)</button>`}
function after(x,ok,ms,out,g){const R=rdState();if(SES.q.why==='new')SES.nNew++;SES.k++;SES.recent.push(x.id);SES.res.push({x,ok,ms,out,g});
  if(SES.mode==='set'){const PA=path(SES.sc),i=rdAdvance(R,SES.sc,PA);if(i>SES.si){for(let j=SES.si;j<i;j++)SES.passed.push(PA[j]);SES.prev=PA.slice(0,i).flatMap(s=>s.items);SES.si=i}}sav()}
function pick(i){const q=SES?.q;if(q&&q.stage==='ask')return pickMean(i);if(!q||q.kind!=='mc'||q.done||!q.shown)return;q.done=true;const ms=performance.now()-q.shown,o=q.opts[i],x=q.x,ok=o.r===x.r,R=rdState();
  if(SES.mode==='funtry'){const d=dlg();d.querySelectorAll('.rdopt').forEach((b,j)=>{b.disabled=true;if(q.opts[j].r===x.r)b.classList.add('ok');else if(j===i)b.classList.add('no')});
    const h=funHints(x.r);d.querySelector('.rdfb').innerHTML=`${ok?'✓ Right':`✗ ${say(x,'big')} is <b>${resc(x.r)}</b>`}${h.length?`<p class="rdsmall">${h.map(resc).join('<br>')}</p>`:''}<button class="btn rdnext" data-r="next">Next (Space)</button>`;return}
  if(SES.mode==='fun'){SES.res.push({x,ok,ms});if(ok){SES.pts+=x.lv;if(++SES.run>=3&&SES.L<4){SES.L++;SES.run=0}}else{SES.run=0;SES.L=Math.max(1,SES.L-1)}SES.top=Math.max(SES.top,SES.L);
    const d=dlg();d.querySelectorAll('.rdopt').forEach((b,j)=>{b.disabled=true;if(q.opts[j].r===x.r)b.classList.add('ok');else if(j===i)b.classList.add('no')});
    d.querySelector('.rdfb').innerHTML=ok?`✓ ${sec(ms)}`:`${say(x,'big')} is <b>${resc(x.r)}</b>`;q.auto=setTimeout(()=>{if(SES&&SES.q===q)nextQ()},ok?250:1100);return}
  const thr=rdThreshold(R,x.sc,x.lv,x.s);const {out,it}=rdRecord({id:x.id,sc:x.sc,lv:x.lv,mode:SES.mode==='diag'?'diag':'mc',ok,ms,shownAt:q.shownAt,picked:o.s,shown:x.s});
  const g=rdGrade(it,{ok,ms,out,thr,t:rdNow()});after(x,ok,ms,out,g);
  if(!ok){const k=x.s+' → '+o.s;SES.conf[k]=(SES.conf[k]||0)+1}
  const d=dlg();d.querySelectorAll('.rdopt').forEach((b,j)=>{b.disabled=true;if(q.opts[j].r===x.r)b.classList.add('ok');else if(j===i)b.classList.add('no')});
  const fb=d.querySelector('.rdfb'),t=sec(ms);
  if(ok){fb.innerHTML=g==='fluent'?`✓ ${t} · fluent`:`✓ ${t}${out?' · not timed':` · target ${sec(thr)}`}`;q.auto=setTimeout(()=>{if(SES&&SES.q===q)nextQ()},g==='fluent'?350:700)}
  else fb.innerHTML=`${say(x,'big')} is <b>${resc(x.r)}</b>${x.g?` (${resc(x.g)})`:''}; ${say({...x,s:o.s},'big')} is ${resc(o.r)}<br><button class="btn rdnext" data-r="next">Next (Space)</button>`}

// ---------- endings ----------
async function diagDone(){const s=SES,R=rdState(),r=rdDiagResult(s.res);SES=null;R.diag[s.sc]={at:rdNow(),lv:r.lv};const before=R.unl[s.sc]||1;rdOpenLevel(R,s.sc,r.open);if(r.open>1){await ensure(s.sc);rdJumpTo(R,s.sc,path(s.sc),r.open)}sav();
  const d=dlg();d.innerHTML=`<div class="rdtop"><h3>Placement check · ${RD_SC[s.sc].name}</h3><button class="btn ghost" data-r="close">Close</button></div>
  <table class="rdsum"><tr><th>Level</th><th>Right</th><th>Median time</th></tr>${[1,2,3,4,5].map(l=>{const v=r.lv[l];return v?`<tr><td>${l} · ${RD_LV[l]}</td><td>${v.ok}/${v.n}</td><td>${sec(v.med)}</td></tr>`:''}).join('')}</table>
  <p>${(R.unl[s.sc]||1)>before?`Opened up to <b>${RD_LV[R.unl[s.sc]]}</b>: you read the levels below it well and quickly.`:`Start with <b>${RD_LV[R.unl[s.sc]||1]}</b>.`} The slowest level above is where practice pays most.</p>
  <button class="btn go rdgo" data-r="home">Back</button>`}
function funDone(){if(!SES||SES.mode!=='fun')return;funStop();stopTimers();const s=SES;SES=null;const b=(P.best||(P.best={}))[s.sc],nb=s.pts>0&&(!b||s.pts>b.pts);if(nb){P.best[s.sc]={pts:s.pts,at:rdNow()};putP()}
  const right=s.res.filter(r=>r.ok).length,rows=[1,2,3,4].map(l=>{const a=s.res.filter(r=>r.x.lv===l);if(!a.length)return '';const ok=a.filter(r=>r.ok);return `<tr><td>${l} · ${RD_LV[l]}</td><td>${ok.length}/${a.length}</td><td>${sec(rdMedian(ok.map(r=>r.ms)))}</td></tr>`}).join('');
  dlg().innerHTML=`<div class="rdtop"><h3>⏱ Speed test · ${RD_SC[s.sc].name}</h3><button class="btn ghost" data-r="close">Close</button></div>
  <div class="rdst" style="text-align:center"><div style="font-size:3em;font-weight:700">${s.pts}</div><div>points · ${right} right of ${s.res.length} · reached ${RD_LV[s.top]}</div>
   <div class="rdsmall" style="margin-top:6px">${nb?'🎉 New best on this device':b?`Best on this device: ${b.pts}`:''}</div></div>
  ${rows?`<table class="rdsum"><tr><th>Level</th><th>Right</th><th>Median time</th></tr>${rows}</table>`:''}
  <button class="btn go rdgo" data-r="funstart">Again (Space)</button><button class="btn ghost rdnext" data-r="home">Back</button>`;FUNDONE=true}
let FUNDONE=false;
function summary(){const s=SES;stopTimers();SES=null;if(!s||!s.res.length)return home();
  const res=s.res,timed=res.filter(r=>!r.out),ok=res.filter(r=>r.ok).length,fl=res.filter(r=>r.g==='fluent').length,R=rdState();
  const med=rdMedian(timed.filter(r=>r.ok).map(r=>r.ms));
  const slow={};for(const r of timed.filter(r=>r.ok)){(slow[r.x.id]=slow[r.x.id]||{x:r.x,ms:[]}).ms.push(r.ms)}
  const slowest=Object.values(slow).map(v=>({x:v.x,ms:rdMedian(v.ms)})).sort((a,b)=>b.ms-a.ms).slice(0,6);
  const conf=Object.entries(s.conf).sort((a,b)=>b[1]-a[1]).slice(0,6);
  const PA=path(s.sc),st=PA[s.si],pr=st?rdStageProg(R,st):null;
  dlg().innerHTML=`<div class="rdtop"><h3>Set done</h3><button class="btn ghost" data-r="close">Close</button></div>
  ${s.passed.length?`<div class="fb">✓ Passed: ${s.passed.map(p=>resc(p.name)).join(', ')}.${st?` Next: <b>${resc(st.name)}</b>.`:' That was the last stage.'}</div>`:st?`<div class="rdnote"><b>${resc(st.name)}</b>: ${st.lv===5?`${pr.m} of ${pr.n} read.`:`${pr.m} of ${pr.n} mastered, ${pr.fl} quick. <div class="rdchips">${st.items.map(x=>chip(R,x)).join('')}</div><span class="rdsmall">Green = mastered. One or two more sets usually does it.</span>`}</div>`:''}
  <table class="rdsum"><tr><td>Answered</td><td>${res.length} (${s.nNew} new)</td></tr><tr><td>Right</td><td>${ok} · ${Math.round(100*ok/res.length)}%</td></tr>
  ${res.some(r=>r.x.lv===5)?`<tr><td>Pace now</td><td>${rdPaceOf(R,s.sc)} words a minute</td></tr>`:`<tr><td>Fluent</td><td>${fl}</td></tr><tr><td>Median time (right answers)</td><td>${sec(med)}</td></tr>${res.length>timed.length?`<tr><td>Not timed</td><td>${res.length-timed.length} (over 10 s or you switched away)</td></tr>`:''}`}</table>
  ${s.mode!=='pace'&&slowest.length?`<h4>Slowest</h4><div>${slowest.map(v=>`<span class="rdpill">${say(v.x)} ${resc(v.x.r)} · ${(v.ms/1000).toFixed(1)} s</span>`).join('')}</div>`:''}
  ${conf.length?`<h4>Mixed up (shown → what you picked)</h4><div>${conf.map(([k,n])=>`<span class="rdpill" style="font-family:${FONT}">${resc(k)}${n>1?' ×'+n:''}</span>`).join('')}</div><p class="rdsmall">Pairs you mix up are used as the wrong options from now on.</p>`:''}
  <button class="btn go rdgo" data-r="go">Next set (Space)</button><button class="btn ghost rdnext" data-r="home">Back</button>`;SUMM=true}
let SUMM=false;

// ---------- stats ----------
// one small line chart per level (a single series, so no legend); hover or tap-hold a point for its value; the numbers are in the table below
function spark(pts,fmt,label){if(pts.length<2)return `<p class="rdsmall">${label}: not enough days yet (needs 2).</p>`;
  const W=320,H=96,L=34,B=18,T=8,ys=pts.map(p=>p[1]),lo=Math.min(...ys),hi=Math.max(...ys),pad=(hi-lo)*.15||hi*.1||1,y0=Math.max(0,lo-pad),y1=hi+pad;
  const X=i=>L+(W-L-8)*(i/(pts.length-1)),Y=v=>T+(H-T-B)*(1-(v-y0)/(y1-y0));
  return `<svg class="rdchart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${resc(label)}, ${pts.length} days">
   <line class="ax" x1="${L}" x2="${W-8}" y1="${Y(y0)}" y2="${Y(y0)}"/><line class="ax" x1="${L}" x2="${W-8}" y1="${Y(y1)}" y2="${Y(y1)}"/>
   <text x="${L-4}" y="${Y(y1)+3}" text-anchor="end">${fmt(y1)}</text><text x="${L-4}" y="${Y(y0)+3}" text-anchor="end">${fmt(y0)}</text>
   <text x="${L}" y="${H-4}">${pts[0][0].slice(5)}</text><text x="${W-8}" y="${H-4}" text-anchor="end">${pts[pts.length-1][0].slice(5)}</text>
   <polyline class="ln" points="${pts.map((p,i)=>X(i)+','+Y(p[1])).join(' ')}"/>
   ${pts.map((p,i)=>`<g><circle cx="${X(i)}" cy="${Y(p[1])}" r="4"/><circle class="hit" cx="${X(i)}" cy="${Y(p[1])}" r="12"><title>${p[0]}: ${fmt(p[1])}</title></circle></g>`).join('')}</svg>`}
async function stats(){const d=dlg(),sc=P.sc;await ensure(sc);const R=rdState(),iof=itemsOf(sc),top=R.unl[sc]||1;
  const rows=[1,2,3,4,5].map(l=>{const v=rdLevelSum(R,sc,l,{[l]:iof(l)}),D=rdDaily(R,sc,l),n=D.reduce((a,x)=>a+x[1],0),okn=D.reduce((a,x)=>a+x[1]*x[2],0);
    return `<tr><td>${l>top?'🔒 ':''}${l} · ${RD_LV[l]}</td><td>${v.seen}/${v.total}</td><td>${v.seen?Math.round(100*v.fl/v.seen)+'%':'–'}</td><td>${n?Math.round(100*okn/n)+'%':'–'}</td><td>${l===5?rdPaceOf(R,sc)+' wpm':sec(v.med)}</td></tr>`}).join('');
  const charts=[1,2,3,4].map(l=>{const D=rdDaily(R,sc,l).filter(x=>x[3]!=null).slice(-30);return D.length?`<h4>${RD_LV[l]}: median time per day</h4>`+spark(D.map(x=>[x[0],x[3]]),v=>(v/1000).toFixed(1)+'s',RD_LV[l]+' median time'):''}).join('');
  const ph=R.pace[sc]?.h||[];
  const slow=rdSlowest(R,[1,2,3,4].flatMap(l=>iof(l)),10),conf=rdTopConf(R,sc,10);
  const daily=[1,2,3,4,5].flatMap(l=>rdDaily(R,sc,l).map(x=>[...x,l])).sort((a,b)=>a[0]<b[0]?1:-1).slice(0,60);
  d.innerHTML=`<div class="rdtop"><h3>📊 ${RD_SC[sc].name}: stats</h3><div class="rdseg" style="margin:0"><button class="btn ghost" data-r="home">Back</button><button class="btn ghost" data-r="close">Close</button></div></div>
  <div class="rdseg">${RD_IDS.map(s=>`<button class="btn ${sc===s?'on':''}" data-r="ssc" data-v="${s}">${RD_SC[s].name}</button>`).join('')}</div>
  <table class="rdsum"><tr><th>Level</th><th>Seen</th><th>Fluent</th><th>Right</th><th>Median</th></tr>${rows}</table>
  <p class="rdsmall">Fluent: share of the items you've seen that were right and quick last time. Right: all answers so far.</p>
  ${charts||'<p class="rdsmall">Charts appear after two days of practice.</p>'}
  ${ph.length?'<h4>Sentences: pace (words a minute)</h4>'+spark(ph,v=>Math.round(v)+'','Sentence pace'):''}
  ${R.diag[sc]?.lv?`<h4>Placement check, ${new Date(R.diag[sc].at).toLocaleDateString()}</h4><div>${Object.entries(R.diag[sc].lv).map(([l,v])=>`<span class="rdpill">${RD_LV[l]}: ${v.ok}/${v.n}${v.med?' · '+sec(v.med):''}</span>`).join('')}</div>`:''}
  <div id="rdchecks"></div>
  <h4>Mixed up most (shown → picked)</h4>${conf.length?`<div>${conf.map(c=>`<span class="rdpill" style="font-family:${FONT}">${resc(c.a)} → ${resc(c.b)}${c.c>1?' ×'+c.c:''}</span>`).join('')}</div>`:'<p class="rdsmall">Nothing yet.</p>'}
  <h4>Slowest (median of your last 5)</h4>${slow.length?`<div>${slow.map(v=>`<span class="rdpill">${say(v.x)} ${resc(v.x.r)} · ${(v.ms/1000).toFixed(1)} s</span>`).join('')}</div>`:'<p class="rdsmall">Needs a few answers per item first.</p>'}
  ${daily.length?`<details><summary>Daily numbers</summary><table class="rdsum"><tr><th>Day</th><th>Level</th><th>Answers</th><th>Right</th><th>Median</th></tr>${daily.map(x=>`<tr><td>${x[0]}</td><td>${RD_LV[x[4]]}</td><td>${x[1]}</td><td>${Math.round(100*x[2])}%</td><td>${x[4]===5?'–':sec(x[3])}</td></tr>`).join('')}</table></details>`:''}`;checksList(sc)}
async function checksList(sc,ask){const el=document.getElementById('rdchecks');if(!el)return;const cs=rdDiagChecks(await rdLogAll().catch(()=>[]),sc);if(!cs.length){el.innerHTML='';return}
  const when=t=>new Date(t).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  el.innerHTML=`<h4>Placement checks on this device</h4>${cs.map(c=>`<div class="rdseg">${when(c.start)} · ${c.ok}/${c.n} right ${ask===c.start?`<button class="btn" data-r="undiag" data-v="${c.start}">Yes, remove it</button><button class="btn ghost" data-r="stats">Keep</button>`:`<button class="btn ghost" data-r="undiag?" data-v="${c.start}">Remove</button>`}</div>`).join('')}
  <p class="rdsmall">Removing a check takes its answers out of your stats and practice, and undoes the levels it skipped, as if you'd never taken it.</p>`}
async function undoCheck(sc,start){const log=await rdLogAll().catch(()=>[]),c=rdDiagChecks(log,sc).find(c=>c.start===start);if(!c)return stats();
  await ensure(sc);const R=rdState(),open=rdUndoDiag(R,log,c);if(open>1){rdJumpTo(R,sc,path(sc),open);R.rb[sc].stage=R.stage[sc]||0}
  await rdLogDel(c.recs);sav();return home(`Placement check of ${new Date(c.start).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})} removed.`)}

// ---------- events ----------
async function onClick(e){const b=e.target.closest('[data-r]');if(!b)return;const r=b.dataset.r,v=b.dataset.v,R=rdState();
  if(r==='close'){dlg().close();return}
  if(r==='sc'&&RD_IDS.includes(v)){P.sc=v;putP();return home()}if(r==='ssc'&&RD_IDS.includes(v)){P.sc=v;putP();return stats()}
  if(r==='fs'){P.fs=Math.min(1.8,Math.max(.6,Math.round((P.fs+(+v)*.1)*10)/10));putP();return home()}
  SUMM=false;FUNDONE=false;FUNINTRO=false;if(r==='taught')return nextQ();if(r==='go')return startSes();if(r==='diag')return startDiag();if(r==='home')return home();if(r==='stats')return stats();
  if(r==='stop'){stopTimers();if(!SES)return home();if(SES.mode==='fun'||SES.mode==='funtry'){funStop();SES=null;return home()}if(SES.mode==='diag'){SES=null;return home('Placement check stopped. Answers so far still count for practice; no levels were changed.')}return SES.res.length?summary():home()}
  if(r==='undiag?')return checksList(P.sc,+v);if(r==='undiag')return undoCheck(P.sc,+v);
  if(r==='fun')return funIntro();if(r==='funstart')return startFun();if(r==='funtry')return funTry();
  if(r==='pick')return pick(+b.dataset.i);if(r==='read')return ask();if(r==='show')return showPaced();
  if(r==='next'){clearTimeout(SES?.q?.auto);return nextQ()}
  if(r==='exp'){rdDownload(await rdExport());return}
  if(r==='imp'){const f=document.getElementById('rdfile');f.onchange=async()=>{try{const x=await rdImport(JSON.parse(await f.files[0].text()));home(`Imported: ${x.added} answers added, ${x.items} items now tracked.`)}catch(err){home('Import failed: '+resc(err.message))}};f.click()}}
function onKey(e){if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key!=='Escape')e.stopPropagation();const k=e.key,sp0=k===' '||k==='Enter';
  if(sp0&&SES&&!SES.q&&SES.taught===SES.si){e.preventDefault();return nextQ()}
  if(sp0&&!SES&&FUNINTRO){e.preventDefault();FUNINTRO=false;return startFun()}
  if(sp0&&!SES&&FUNDONE){e.preventDefault();FUNDONE=false;return startFun()}
  if(sp0&&!SES&&SUMM){e.preventDefault();SUMM=false;return startSes()}
  if(!SES||!SES.q)return;const q=SES.q;
  if(e.target.tagName==='BUTTON'&&(k===' '||k==='Enter'))e.preventDefault();  // Space must never also click a focused button
  const sp=k===' '||k==='Enter';
  if(q.kind==='mc'||q.stage==='ask'){if(/^[1-4]$/.test(k)&&!q.done){e.preventDefault();pick(+k-1)}else if(sp&&q.done){e.preventDefault();clearTimeout(q.auto);nextQ()}return}
  if(sp){e.preventDefault();if(q.kind==='rv')return ask();if(!q.stage)return showPaced()}}

// ---------- Practice hub → Reading ----------
EXT.phubCount=(prev=>(k,...a)=>k==='read'?1+(+(prev?prev(k,...a):0)||0):prev?prev(k,...a):'')(EXT.phubCount);
EXT.phub=(prev=>(k,...a)=>{const p=prev?prev(k,...a)||'':'';if(k!=='read')return p;const R=rdState(),n=Object.values(R.items).filter(x=>x.n).length;
  return `<button class="task" data-rdx="1"><span class="th"><span class="tt"><span class="ic" aria-hidden="true">⚡</span>Reading speed</span><span class="tx">${n?n+' items seen':'new'}</span></span><span class="tname">One step-by-step path from letters to whole phrases, in 2-minute sets against the clock. Keeps its own stats.</span></button>`+p})(EXT.phub);
document.addEventListener('click',e=>{const b=e.target.closest('[data-rdx]');if(!b)return;e.preventDefault();e.stopPropagation();open()},true);
globalThis.rdOpen=open;
})();

const STORY_GLOSS={"ਤਿਆਰ": "ready", "ਖ਼ੁਸ਼": "happy", "ਇੱਥੇ": "here", "ਉੱਥੇ": "there", "ਠੀਕ": "fine, OK", "ਭਰਾ": "brother", "ਨਾਂ": "name", "ਦੋਸਤ": "friend", "ਅਮਨ": "Aman (a name)", "ਕਿੱਥੇ": "where", "ਕੁੱਤਾ": "dog", "ਕੁੱਤੇ": "dog (before a postposition); dogs", "ਦਰਵਾਜ਼ੇ": "door (before a postposition); doors", "ਬੱਚੇ": "child (before a postposition); children", "ਕਮਰੇ": "room (before a postposition); rooms", "ਦੁਕਾਨ": "shop", "ਦੁਕਾਨਾਂ": "shops", "ਗੱਡੀ": "car; train", "ਗੱਡੀਆਂ": "cars", "ਮੇਰਾ": "my", "ਮੇਰੇ": "my (plural, or before a postposition)", "ਮੇਰੀ": "my (with a feminine noun)", "ਤੇਰਾ": "your (to a friend)", "ਤੇਰੀ": "your (with a feminine noun)", "ਤੇਰੇ": "your (plural, or before a postposition)", "ਤੇਰੀਆਂ": "your (feminine plural)", "ਸਾਡਾ": "our", "ਸਾਡੀ": "our (with a feminine noun)", "ਸਾਡੇ": "our (plural, or before a postposition)", "ਤੁਹਾਡਾ": "your (polite)", "ਤੁਹਾਡੀ": "your (polite, with a feminine noun)", "ਤੁਹਾਡੇ": "your (polite; plural, or before a postposition)", "ਮੇਜ਼": "table", "ਦਿੱਲੀ": "Delhi", "ਲੰਡਨ": "London", "ਪੰਜਾਬ": "Punjab", "ਪੰਜਾਬੀ": "Punjabi", "ਚਾਹ": "tea", "ਵਜੇ": "o'clock", "ਖੁੱਲ੍ਹਾ": "open", "ਚਾਬੀ": "key", "ਦਰਵਾਜ਼ਾ": "door", "ਬਿੱਲੀ": "cat", "ਬਾਰੀ": "window", "ਪੱਖਾ": "fan", "ਕੇਲਾ": "banana", "ਟੋਪੀ": "hat", "ਕੱਪੜੇ": "clothes", "ਕੁਰਸੀ": "chair", "ਪੁਰਾਣਾ": "old (of things)", "ਪੁਰਾਣੀ": "old (feminine)", "ਪੁਰਾਣੀਆਂ": "old (feminine plural)", "ਕਾਲੀ": "black (feminine)", "ਛੋਟਾ": "small", "ਛੋਟੀ": "small (feminine)", "ਛੋਟੇ": "small (plural)", "ਛੋਟੀਆਂ": "small (feminine plural)", "ਵੱਡਾ": "big", "ਵੱਡੀ": "big (feminine)", "ਵੱਡੇ": "big (plural)", "ਵੱਡੀਆਂ": "big (feminine plural)", "ਧੀ": "daughter", "ਹੱਥ": "hand", "ਰੋਟੀ": "roti; a meal", "ਰੋਟੀਆਂ": "rotis", "ਅੱਖ": "eye", "ਅੱਖਾਂ": "eyes", "ਗੱਲ": "talk, matter", "ਗੱਲਾਂ": "things said, talk", "ਖਾਣਾ": "food; to eat", "ਟੀਵੀ": "TV", "ਚਿੱਠੀ": "letter", "ਗਾਣੇ": "songs", "ਅਖ਼ਬਾਰ": "newspaper", "ਹਾਕੀ": "hockey", "ਦਾਲ": "dal, lentils", "ਸਮਾਂ": "time", "ਇੱਕ": "one, a", "ਦੋ": "two", "ਤਿੰਨ": "three", "ਛੇ": "six", "ਅੱਠ": "eight", "ਦਸ": "ten", "ਸੌ": "hundred", "ਦੁੱਧ": "milk", "ਬਾਹਰ": "outside", "ਬਹੁਤ": "very, a lot", "ਦੇਰ": "delay (ਦੇਰ ਨਾਲ: late)", "ਛੇਤੀ": "quickly, early", "ਚੌਲ": "rice (plural)", "ਲੈ": "take", "ਥੱਕ": "to tire (ਥੱਕ ਗਿਆ: is tired)", "ਸੌਂ": "sleep (ਸੌਂ ਜਾ: go to sleep)", "ਰੋ": "cry", "ਤੁਹਾਨੂੰ": "to you (polite)", "ਮੈਨੂੰ": "to me", "ਕੁਝ": "something, some", "ਚਾਹੀਦਾ": "needed, wanted", "ਹੋਇਆ": "happened, was", "ਹੋਵਾਂਗਾ": "I will be (a man)", "ਠੰਢ": "the cold", "ਸਮਝ": "understanding", "ਔਖਾ": "difficult", "ਜਨਮ": "birth (ਜਨਮ ਦਿਨ: birthday)", "ਦਿਨ": "day", "ਪਿਆ": "fell (ਮੀਂਹ ਪਿਆ: it rained)", "ਹੋਰ": "more, other", "ਲੱਗੀ": "struck, felt (ਭੁੱਖ ਲੱਗੀ: hungry)", "ਮਾਮਾ": "uncle (mother's brother)", "ਨਾਨਾ": "grandfather (mother's father)", "ਨਾਨੀ": "grandmother (mother's mother)", "ਦਾਦਾ": "grandfather (father's father)", "ਦਾਦੀ": "grandmother (father's mother)", "ਚਾਚਾ": "uncle (father's younger brother)", "ਤਾਇਆ": "uncle (father's elder brother)", "ਮਾਸੀ": "aunt (mother's sister)", "ਭੂਆ": "aunt (father's sister)", "ਭਾਬੀ": "sister-in-law (brother's wife)", "ਰੋਜ਼": "every day", "ਸਵੇਰੇ": "in the morning", "ਐਤਵਾਰ": "Sunday", "ਸਕੂਲ": "school", "ਨੇ": "marks who did it (past)", "ਵਿਆਹ": "wedding", "ਅਗਲੇ": "next (before a postposition)", "ਅਗਲੀ": "next (feminine)", "ਮਹੀਨੇ": "month (ਅਗਲੇ ਮਹੀਨੇ: next month); months", "ਬੰਦ": "closed, off", "ਵਾਲੀ": "the one (feminine)", "ਹਸਪਤਾਲ": "hospital", "ਧਿਆਨ": "care, attention", "ਆਪਣੀ": "one's own (feminine)", "ਲੋਕ": "people", "ਕਹਾਣੀ": "story", "ਕਹਾਣੀਆਂ": "stories", "ਕੋਈ": "some, any; someone", "ਉਮਰ": "age", "ਕਿੰਨੇ": "how many", "ਡਾਕਟਰ": "doctor", "ਭੁੱਖ": "hunger", "ਥੋੜ੍ਹੀ": "a little (feminine)", "ਪਾਣੀ": "water", "ਬੱਸ": "bus; just, enough", "ਕੋਲ": "near, with", "ਧੁੱਪ": "sunshine", "ਸੀ": "was", "ਸਨ": "were", "ਤੇ": "on; and", "ਚੰਗਾ": "good; all right", "ਲਈ": "for", "ਚੱਲ": "come on, let's go", "ਸਾਗ": "saag (cooked greens)", "ਹਫ਼ਤੇ": "week (ਅਗਲੇ ਹਫ਼ਤੇ: next week); weeks", "ਕੁੜਤਾ": "kurta, long shirt", "ਰੁਪਏ": "rupees", "ਮਹਿੰਗਾ": "expensive", "ਤੋਂ": "from", "ਫਿਰ": "then, again", "ਨੂੰ": "to (a person)", "ਮੀਂਹ": "rain", "ਨਾ": "don't, not", "ਬਣ": "to be made (ਬਣ ਰਹੇ ਹਨ: are being built)", "ਸਾਲ": "year", "ਇਸ": "this (before a postposition)", "ਰਾਤ": "night", "ਬਿਜਲੀ": "electricity", "ਚਲੀ": "gone (ਚਲੀ ਗਈ: went away)", "ਸਾਰਾ": "whole, all", "ਸਾਰੇ": "all, everyone", "ਦੋਸਤਾਂ": "friends (before a postposition)", "ਵਾਰ": "time, occasion", "ਪਾਇਆ": "put in", "ਓਹੋ": "oh no", "ਪਰ": "but", "ਖੰਡ": "sugar", "ਗੋਡੇ": "knees", "ਮਾਫ਼": "forgiven (ਮਾਫ਼ ਕਰੋ: sorry)", "ਪਰਿਵਾਰ": "family", "ਹੁਣੇ": "right now", "ਅੱਛਾ": "I see; really?", "ਵਾਹ": "wow", "ਸ਼ਾਬਾਸ਼": "well done", "ਪੁੱਤ": "dear (to any child)", "ਨਵਾਂ": "new", "ਨਵੀਂ": "new (feminine)", "ਗਰਮ": "hot", "ਕਿਹੜੇ": "which (before a postposition)", "ਸਸਤੀ": "cheap (feminine)", "ਮਹਿੰਗੀਆਂ": "expensive (feminine plural)", "ਬਾਰੀਆਂ": "windows", "ਸਾਰੀ": "whole, all (feminine)", "ਸਾਰੀਆਂ": "all (feminine plural)", "ਮਿੱਠਾ": "sweet", "ਮਿੱਠੀ": "sweet (feminine)", "ਡੱਬੇ": "box (before a postposition)", "ਘੰਟੇ": "hours", "ਸੜਕਾਂ": "roads", "ਦਿਨਾਂ": "days (before a postposition)", "ਕਿਸੇ": "someone (before a postposition)", "ਅੱਡੇ": "station (before a postposition)", "ਥੱਕੀ": "tired (a woman)", "ਪੜ੍ਹਨੀ": "to read (feminine object)", "ਕਰਾਂ": "shall I do", "ਪਾਵਾਂ": "shall I put", "ਕਰੀਏ": "shall we do", "ਲਵਾਂਗੇ": "we will take", "ਸੌਵਾਂਗਾ": "I will sleep", "ਰਹੇਂਗਾ": "you will stay", "ਕੰਨਾਂ": "ears (before a postposition)", "ਅੰਕਲ": "uncle (to a stranger)", "ਸ਼ੁਕਰੀਆ": "thank you", "ਕਰ": "do", "ਕਰਦਾ": "do (a man)", "ਕੀਤਾ": "did", "ਕਰੇਂਗਾ": "you will do (a man)", "ਕਰੋ": "do (polite)", "ਬੋਲ": "speak", "ਬੋਲਦਾ": "speak (a man)", "ਬੋਲੇ": "spoke (plural)", "ਲਿਖ": "write", "ਲਿਖਿਆ": "wrote", "ਲਿਖੀ": "wrote (feminine)", "ਖੇਡ": "play", "ਖੇਡਦਾ": "play (a man)", "ਖੇਡਦੇ": "play (plural, or respect)", "ਪੜ੍ਹ": "read", "ਪੜ੍ਹਦਾ": "read (a man)", "ਸੁਣ": "listen, hear", "ਸੁਣੀ": "heard (feminine)", "ਸੁਣੀਆਂ": "heard (feminine plural)", "ਸਿੱਖ": "learn", "ਸਿੱਖੀ": "learnt (feminine)", "ਦੇਖ": "look, watch", "ਦੇਖਿਆ": "saw, watched", "ਦੇਖੀ": "saw, watched (feminine)", "ਦੇਖੇ": "saw, watched (plural)", "ਦੇਖੋ": "look, watch (polite)", "ਬਣਾ": "make", "ਬਣਾਉਂਦਾ": "make (a man)", "ਬਣਾਇਆ": "made", "ਬਣਾਈ": "made (feminine)", "ਬਣਾਏ": "made (plural)", "ਬਣਾਉਣਗੇ": "they will make", "ਬਣਾਵਾਂਗਾ": "I will make (a man)", "ਜਾ": "go", "ਜਾਂਦਾ": "go (a man)", "ਜਾਂਦੀ": "go (a woman)", "ਜਾਂਦੇ": "go (plural, or respect)", "ਗਿਆ": "went", "ਗਈ": "went (feminine)", "ਗਏ": "went (plural)", "ਗਈਆਂ": "went (feminine plural)", "ਜਾਵੇਂਗਾ": "you will go (a man)", "ਜਾਵੇਗੀ": "she will go", "ਜਾਵਾਂਗੇ": "we will go", "ਖਾ": "eat", "ਖਾਂਦੇ": "eat (plural, or respect)", "ਖਾਧਾ": "ate", "ਖਾਧੀ": "ate (feminine)", "ਪੀ": "drink", "ਪੀਂਦਾ": "drink (a man)", "ਆ": "come", "ਆਉਂਦਾ": "come (a man)", "ਆਉਂਦੀ": "comes (feminine)", "ਆਇਆ": "came", "ਆਈ": "came (feminine)", "ਆਉਣਗੇ": "they will come", "ਆਵੇਗਾ": "he will come", "ਆਵੇਗੀ": "she / it (feminine) will come", "ਆਓ": "come (polite)", "ਬੈਠ": "sit", "ਬੈਠਾ": "sat", "ਬੈਠੀ": "sat (feminine)", "ਬੈਠੇ": "sat (plural)", "ਬੈਠੋ": "sit (polite)", "ਉੱਠ": "get up", "ਉੱਠਦਾ": "get up (a man)", "ਉੱਠੀ": "got up (feminine)", "ਉੱਠੇ": "got up (plural)", "ਉੱਠੇਂਗਾ": "you will get up (a man)", "ਸੌਂਦਾ": "sleep (a man)", "ਸੌਂਦੀ": "sleep (a woman)", "ਹੱਸ": "laugh", "ਹੱਸਿਆ": "laughed", "ਹੱਸੇ": "laughed (plural)", "ਰਹਿ": "live, stay", "ਰਹਿੰਦਾ": "live, stay (a man)", "ਰਹਿੰਦੇ": "live, stay (plural, or respect)", "ਰਿਹਾ": "stayed", "ਰਹੀ": "stayed (feminine)", "ਰਹੇ": "stayed (plural)", "ਦੱਸ": "tell", "ਦੱਸਿਆ": "told", "ਦੱਸੀ": "told (feminine)", "ਦੱਸਾਂਗਾ": "I will tell (a man)", "ਦੱਸਿਓ": "tell (later, polite)", "ਦੱਸੀਂ": "tell (later)", "ਮਿਲ": "meet, find", "ਮਿਲਦੇ": "meet, find (plural, or respect)", "ਮਿਲਿਆ": "met", "ਮਿਲੇ": "met (plural)", "ਮਿਲੇਗਾ": "he will meet", "ਚੱਲੇ": "went (plural)", "ਚੱਲੇਗੀ": "she / it (feminine) will go", "ਰੁਕ": "wait, stop", "ਦੁਖ": "hurt", "ਦੁਖਦੇ": "hurt (plural, or respect)", "ਸਕ": "can", "ਸਕਦਾ": "can (a man)", "ਸਕਦੀ": "can (a woman)", "ਸਕਦੇ": "can (plural, or respect)", "ਰੱਖ": "put, keep", "ਰੱਖਦੇ": "put, keep (plural, or respect)", "ਰੱਖੀ": "kept (feminine)", "ਦੇ": "give", "ਦਿੰਦਾ": "give (a man)", "ਦਿੱਤਾ": "gave", "ਦਿੱਤੀ": "gave (feminine)", "ਲੈਂਦੇ": "take (plural, or respect)", "ਲਿਆ": "took", "ਪਾ": "put on, put in", "ਪਾਈ": "put (feminine)", "ਪਾਵਾਂਗਾ": "I will put on (a man)", "ਪਾਈਂ": "put on, put in (later)", "ਪੜ੍ਹਾ": "teach", "ਪੜ੍ਹਾਉਂਦੇ": "teach (plural, or respect)", "ਕਹਿ": "say", "ਕਹਿੰਦੇ": "say (plural, or respect)", "ਕਿਹਾ": "said", "ਰੋਈ": "cried (feminine)", "ਖੁੱਲ੍ਹ": "open", "ਪੈ": "fall", "ਪਏ": "fell (plural)", "ਹੋ": "be, happen", "ਹੁੰਦੀ": "be, happen (a woman)", "ਦਿਓ": "give (polite)"};
const STORIES=[{"id": "st01", "t": "ਮੀਂਹ ਵਿੱਚ", "en": "In the rain", "after": ["pc2", "pr3d", "pr3h"], "focus": "pc2", "who": {"S": ["Simran", "f"], "A": ["Aman", "m"]}, "new": [], "lines": [["S", "ਅਮਨ, ਤੂੰ ਘਰ ਹੈਂ?", "Aman, are you at home?"], ["A", "ਹਾਂ, ਮੈਂ ਘਰ ਹਾਂ। ਤੂੰ ਕਿੱਥੇ ਹੈਂ?", "Yes, I'm at home. Where are you?"], ["S", "ਮੈਂ ਬਾਹਰ ਹਾਂ, ਮੀਂਹ ਵਿੱਚ। ਅਤੇ ਮੇਰੀ ਚਾਬੀ ਘਰ ਵਿੱਚ ਹੈ!", "I'm outside, in the rain. And my key is in the house!"], ["A", "ਮਾਂ ਘਰ ਨਹੀਂ ਹੈ?", "Isn't Mum at home?"], ["S", "ਨਹੀਂ, ਮਾਂ ਕੰਮ ਤੇ ਹੈ। ਪਿਤਾ ਜੀ ਦੁਕਾਨ ਵਿੱਚ ਹਨ।", "No, Mum's at work. Dad's at the shop."], ["A", "ਠੀਕ ਹੈ। ਤੂੰ ਦਰਵਾਜ਼ੇ ਕੋਲ ਹੈਂ?", "OK. Are you by the door?"], ["S", "ਨਹੀਂ, ਮੈਂ ਬਾਰੀ ਕੋਲ ਹਾਂ। ਤੂੰ ਕਿਹੜੇ ਕਮਰੇ ਵਿੱਚ ਹੈਂ?", "No, I'm by the window. Which room are you in?"], ["A", "ਮੈਂ ਰਸੋਈ ਵਿੱਚ ਹਾਂ। ਇੱਥੇ ਗਰਮ ਚਾਹ ਹੈ, ਅਤੇ ਮਿਠਾਈ ਵੀ!", "I'm in the kitchen. There's hot tea here, and sweets too!"], ["S", "ਮਿਠਾਈ? ਅਮਨ, ਉਹ ਮੇਰੀ ਮਿਠਾਈ ਹੈ!", "Sweets? Aman, those are my sweets!"], ["A", "ਤੇਰੀ? ਓਹੋ… ਹੁਣ ਥੋੜ੍ਹੀ ਹੈ। ਬਹੁਤ ਥੋੜ੍ਹੀ।", "Yours? Oh dear… there's only a little now. Very little."], ["S", "ਅਮਨ! ਦਰਵਾਜ਼ਾ!", "Aman! The door!"], ["A", "ਹਾਂ, ਹਾਂ, ਠੀਕ ਹੈ!", "Yes, yes, OK!"]], "gist": {"q": "What is Simran's problem?", "a": "She can't get into the house", "w": ["She can't find her brother", "She is late for work", "She has lost her phone"], "why": "ਮੇਰੀ ਚਾਬੀ ਘਰ ਵਿੱਚ ਹੈ: my key is in the house, and she is outside."}, "qs": [{"q": "Where is Simran's key?", "a": "In the house", "w": ["At the shop", "In her hand", "At work"], "at": 2, "why": "ਮੇਰੀ ਚਾਬੀ ਘਰ ਵਿੱਚ ਹੈ: my key is in the house."}, {"q": "Where is Dad?", "a": "At the shop", "w": ["At work", "At home", "In the village"], "at": 4, "why": "ਪਿਤਾ ਜੀ ਦੁਕਾਨ ਵਿੱਚ ਹਨ: Dad is at the shop."}, {"q": "Where is Simran standing?", "a": "By the window", "w": ["By the door", "By the car", "By the shop"], "at": 6, "why": "ਮੈਂ ਬਾਰੀ ਕੋਲ ਹਾਂ: I'm by the window."}, {"q": "What has Aman probably been doing?", "a": "Eating Simran's sweets", "w": ["Sleeping in his room", "Looking for the key", "Cooking rice for Mum"], "at": 9, "why": "ਹੁਣ ਥੋੜ੍ਹੀ ਹੈ: there's only a little left now."}], "keys": ["ਮੀਂਹ ਵਿੱਚ", "ਮੇਰੀ ਚਾਬੀ", "ਗਰਮ ਚਾਹ", "ਮੇਰੀ ਮਿਠਾਈ", "ਬਹੁਤ ਥੋੜ੍ਹੀ", "ਦਰਵਾਜ਼ਾ"]}, {"id": "st02", "t": "ਦਾਦੀ ਜੀ ਦਾ ਫ਼ੋਨ", "en": "A call from Grandma", "after": ["pc2", "pr3d", "pr3h", "pr3k"], "focus": "pc2", "who": {"D": ["Grandma", "f"], "K": ["Karan", "m"]}, "new": [], "lines": [["D", "ਕਰਨ, ਮੇਰਾ ਫ਼ੋਨ ਕਿੱਥੇ ਹੈ?", "Karan, where's my phone?"], ["K", "ਮੇਜ਼ ਉੱਤੇ ਹੈ, ਦਾਦੀ ਜੀ।", "It's on the table, Dadi ji."], ["D", "ਨਹੀਂ, ਮੇਜ਼ ਉੱਤੇ ਕਿਤਾਬ ਹੈ।", "No, there's a book on the table."], ["K", "ਰਸੋਈ ਵਿੱਚ ਹੈ? ਖੰਡ ਕੋਲ?", "Is it in the kitchen? By the sugar?"], ["D", "ਰਸੋਈ ਵਿੱਚ ਵੀ ਨਹੀਂ ਹੈ।", "It isn't in the kitchen either."], ["K", "ਅਤੇ ਤੁਹਾਡੇ ਕਮਰੇ ਵਿੱਚ?", "And in your room?"], ["D", "ਨਹੀਂ ਪੁੱਤ, ਮੇਰੇ ਕਮਰੇ ਵਿੱਚ ਬਿੱਲੀ ਹੈ, ਫ਼ੋਨ ਨਹੀਂ।", "No dear, there's a cat in my room, not a phone."], ["K", "ਠੀਕ ਹੈ। ਹੁਣ ਤੁਸੀਂ ਕਿੱਥੇ ਹੋ?", "OK. Where are you now?"], ["D", "ਮੈਂ ਬਾਹਰ ਹਾਂ, ਧੁੱਪ ਵਿੱਚ। ਤੂੰ ਕਿੱਥੇ ਹੈਂ?", "I'm outside, in the sun. Where are you?"], ["K", "ਮੈਂ ਸਕੂਲ ਵਿੱਚ ਹਾਂ, ਦਾਦੀ ਜੀ।", "I'm at school, Dadi ji."], ["D", "ਸਕੂਲ ਵਿੱਚ? ਅੱਜ?", "At school? Today?"], ["K", "ਹਾਂ ਜੀ। ਅਤੇ ਤੁਹਾਡਾ ਫ਼ੋਨ… ਤੁਹਾਡੇ ਹੱਥ ਵਿੱਚ ਹੈ!", "Yes. And your phone… is in your hand!"], ["D", "ਓਹੋ! ਹਾਂ ਪੁੱਤ, ਠੀਕ ਹੈ। ਸ਼ੁਕਰੀਆ!", "Oh! Yes dear, right. Thank you!"]], "gist": {"q": "Why does Grandma call Karan?", "a": "She is looking for something", "w": ["She wants him to come home", "She is ill and needs him", "She wants to know the time"], "why": "ਮੇਰਾ ਫ਼ੋਨ ਕਿੱਥੇ ਹੈ: where is my phone?"}, "qs": [{"q": "What is on the table?", "a": "A book", "w": ["A phone", "The sugar", "The cat"], "at": 2, "why": "ਮੇਜ਼ ਉੱਤੇ ਕਿਤਾਬ ਹੈ: there's a book on the table."}, {"q": "What is in Grandma's room?", "a": "A cat", "w": ["A book", "Her phone", "Karan's bag"], "at": 6, "why": "ਮੇਰੇ ਕਮਰੇ ਵਿੱਚ ਬਿੱਲੀ ਹੈ: there's a cat in my room."}, {"q": "Where is Karan?", "a": "At school", "w": ["At home", "At the shop", "In the garden"], "at": 9, "why": "ਮੈਂ ਸਕੂਲ ਵਿੱਚ ਹਾਂ: I'm at school."}, {"q": "How does Karan know where the phone is?", "a": "She is talking to him on it", "w": ["He can see it on the table", "He left it there himself", "His mother has told him"], "at": 11, "why": "She is outside, he is at school, so she must be holding the phone."}], "keys": ["ਮੇਰਾ ਫ਼ੋਨ", "ਮੇਜ਼ ਉੱਤੇ ਕਿਤਾਬ", "ਮੇਰੇ ਕਮਰੇ ਵਿੱਚ ਬਿੱਲੀ", "ਧੁੱਪ ਵਿੱਚ", "ਸਕੂਲ ਵਿੱਚ", "ਤੁਹਾਡੇ ਹੱਥ ਵਿੱਚ"]}, {"id": "st03", "t": "ਦੋ ਗੱਡੀਆਂ", "en": "The new car", "after": ["pc3c", "pr3f", "pr3h", "pr3k"], "focus": "pc3", "who": {"C": ["Uncle", "m"], "J": ["Jasmine", "f"]}, "new": [["ਕਿਸ ਦਾ", "whose"]], "lines": [["C", "ਜੈਸਮੀਨ, ਇਹ ਮੇਰੀ ਨਵੀਂ ਗੱਡੀ ਹੈ!", "Jasmine, this is my new car!"], ["J", "ਵਾਹ, ਚਾਚਾ ਜੀ! ਇਹ ਵੱਡੀ ਲਾਲ ਗੱਡੀ?", "Wow, Chacha ji! This big red car?"], ["C", "ਨਹੀਂ, ਨਹੀਂ। ਉਹ ਛੋਟੀ ਕਾਲੀ ਗੱਡੀ।", "No, no. That little black car."], ["J", "ਅੱਛਾ… ਚੰਗੀ ਹੈ। ਪਰ ਇਹ ਬਹੁਤ ਛੋਟੀ ਹੈ।", "Oh… it's nice. But it's very small."], ["C", "ਛੋਟੀ ਹੈ, ਪਰ ਸਸਤੀ ਹੈ। ਵੱਡੀਆਂ ਗੱਡੀਆਂ ਮਹਿੰਗੀਆਂ ਹਨ।", "It's small, but it's cheap. Big cars are expensive."], ["J", "ਇਹ ਨਵੀਂ ਹੈ? ਦਰਵਾਜ਼ਾ ਪੁਰਾਣਾ ਹੈ!", "Is it new? The door is old!"], ["C", "ਦਰਵਾਜ਼ਾ ਪੁਰਾਣਾ ਹੈ, ਬਾਰੀਆਂ ਪੁਰਾਣੀਆਂ ਹਨ…", "The door is old, the windows are old…"], ["J", "ਚਾਚਾ ਜੀ, ਸਾਰੀ ਗੱਡੀ ਪੁਰਾਣੀ ਹੈ!", "Chacha ji, the whole car is old!"], ["C", "ਹਾਂ, ਪਰ ਮੇਰੇ ਲਈ ਨਵੀਂ ਹੈ!", "Yes, but it's new to me!"], ["J", "ਠੀਕ ਹੈ। ਅਤੇ ਗੱਡੀ ਵਿੱਚ ਇਹ ਕਿਸ ਦਾ ਕੁੱਤਾ ਹੈ?", "OK. And whose dog is this in the car?"], ["C", "ਕੁੱਤਾ? ਕਿਹੜਾ ਕੁੱਤਾ? ਮੇਰੇ ਕੋਲ ਕੁੱਤਾ ਨਹੀਂ ਹੈ!", "A dog? What dog? I don't have a dog!"], ["J", "ਹੁਣ ਹੈ, ਚਾਚਾ ਜੀ!", "You do now, Chacha ji!"]], "gist": {"q": "What does Jasmine find out about the car?", "a": "It isn't really new", "w": ["It isn't really his", "It is far too expensive", "It has been in an accident"], "why": "ਸਾਰੀ ਗੱਡੀ ਪੁਰਾਣੀ ਹੈ: the whole car is old."}, "qs": [{"q": "Which car is Uncle's?", "a": "The small black one", "w": ["The big red one", "The small red one", "The big black one"], "at": 2, "why": "ਉਹ ਛੋਟੀ ਕਾਲੀ ਗੱਡੀ: that little black car."}, {"q": "Why did he choose it?", "a": "It was cheap", "w": ["It was fast", "It was big", "It was red"], "at": 4, "why": "ਛੋਟੀ ਹੈ, ਪਰ ਸਸਤੀ ਹੈ: small, but cheap."}, {"q": "What does Uncle admit is old?", "a": "The door and the windows", "w": ["Only the door of the car", "The keys and the door", "Nothing at all, it is new"], "at": 6, "why": "ਦਰਵਾਜ਼ਾ ਪੁਰਾਣਾ ਹੈ, ਬਾਰੀਆਂ ਪੁਰਾਣੀਆਂ ਹਨ."}, {"q": "What does Jasmine mean at the end?", "a": "The dog came with the car", "w": ["She will give him a dog", "The dog is really hers", "The dog should go home"], "at": 11, "why": "ਹੁਣ ਹੈ: you have one now."}], "keys": ["ਮੇਰੀ ਨਵੀਂ ਗੱਡੀ", "ਵੱਡੀ ਲਾਲ ਗੱਡੀ", "ਛੋਟੀ ਕਾਲੀ ਗੱਡੀ", "ਦਰਵਾਜ਼ਾ ਪੁਰਾਣਾ ਹੈ", "ਮੇਰੇ ਲਈ ਨਵੀਂ ਹੈ", "ਕਿਸ ਦਾ ਕੁੱਤਾ"]}, {"id": "st04", "t": "ਬਿੱਲੀ ਅਤੇ ਦੁੱਧ", "en": "The empty glass", "after": ["pc4b", "pc3c", "pr3f", "pr3h", "pr3k"], "focus": "pc4", "long": true, "who": {"N": ["Narrator", "f"], "D": ["Grandma", "f"], "G": ["Gurpreet", "m"]}, "new": [["ਗਲਾਸ", "glass"], ["ਖ਼ਾਲੀ", "empty"], ["ਸੋਚਦਾ", "thinks"], ["ਚੋਰ", "thief"]], "lines": [["N", "ਗੁਰਪ੍ਰੀਤ ਪਿੰਡ ਵਿੱਚ ਰਹਿੰਦਾ ਹੈ, ਆਪਣੀ ਦਾਦੀ ਜੀ ਨਾਲ।", "Gurpreet lives in a village, with his grandmother."], ["N", "ਘਰ ਛੋਟਾ ਹੈ, ਪਰ ਰਸੋਈ ਬਹੁਤ ਵੱਡੀ ਹੈ।", "The house is small, but the kitchen is very big."], ["N", "ਦਾਦੀ ਜੀ ਰੋਜ਼ ਰਾਤ ਨੂੰ ਇੱਕ ਗਲਾਸ ਦੁੱਧ ਮੇਜ਼ ਉੱਤੇ ਰੱਖਦੇ ਹਨ।", "Every night Grandma puts a glass of milk on the table."], ["D", "ਗੁਰਪ੍ਰੀਤ, ਇਹ ਦੁੱਧ ਤੇਰੇ ਲਈ ਹੈ।", "Gurpreet, this milk is for you."], ["N", "ਪਰ ਗੁਰਪ੍ਰੀਤ ਨੂੰ ਦੁੱਧ ਪਸੰਦ ਨਹੀਂ ਹੈ। ਉਹ ਦੁੱਧ ਨਹੀਂ ਪੀਂਦਾ।", "But Gurpreet doesn't like milk. He doesn't drink it."], ["N", "ਸਵੇਰੇ ਗਲਾਸ ਖ਼ਾਲੀ ਹੈ!", "In the morning the glass is empty!"], ["D", "ਸ਼ਾਬਾਸ਼ ਪੁੱਤ! ਤੂੰ ਬਹੁਤ ਚੰਗਾ ਮੁੰਡਾ ਹੈਂ।", "Well done, dear! You're a very good boy."], ["N", "ਗੁਰਪ੍ਰੀਤ ਕੁਝ ਨਹੀਂ ਬੋਲਦਾ। ਪਰ ਉਹ ਸੋਚਦਾ ਹੈ: ਦੁੱਧ ਕੌਣ ਪੀਂਦਾ ਹੈ?", "Gurpreet says nothing. But he thinks: who drinks the milk?"], ["N", "ਅਗਲੀ ਰਾਤ ਉਹ ਨਹੀਂ ਸੌਂਦਾ। ਉਹ ਦਰਵਾਜ਼ੇ ਕੋਲ ਬੈਠਾ ਹੈ।", "The next night he doesn't sleep. He is sitting by the door."], ["N", "ਘਰ ਵਿੱਚ ਸਾਰੇ ਸੌਂ ਰਹੇ ਹਨ।", "Everyone in the house is sleeping."], ["N", "ਹੁਣ ਰਸੋਈ ਵਿੱਚ ਕੋਈ ਹੈ!", "Now there's someone in the kitchen!"], ["G", "ਕੌਣ ਹੈ? ਚੋਰ ਹੈ?", "Who is it? Is it a thief?"], ["N", "ਨਹੀਂ, ਚੋਰ ਨਹੀਂ। ਇੱਕ ਛੋਟੀ ਕਾਲੀ ਬਿੱਲੀ ਦੁੱਧ ਪੀ ਰਹੀ ਹੈ।", "No, not a thief. A little black cat is drinking the milk."], ["G", "ਅੱਛਾ, ਤੂੰ ਹੈਂ! ਪੀ, ਪੀ। ਦੁੱਧ ਤੇਰਾ ਹੈ।", "Ah, it's you! Drink, drink. The milk is yours."], ["N", "ਹੁਣ ਬਿੱਲੀ ਰੋਜ਼ ਰਾਤ ਨੂੰ ਆਉਂਦੀ ਹੈ, ਅਤੇ ਦਾਦੀ ਜੀ ਬਹੁਤ ਖ਼ੁਸ਼ ਹਨ।", "Now the cat comes every night, and Grandma is very happy."], ["N", "ਪਰ ਅੱਜ ਸਵੇਰੇ ਮੇਜ਼ ਉੱਤੇ ਦੋ ਗਲਾਸ ਹਨ।", "But this morning there are two glasses on the table."], ["G", "ਦਾਦੀ ਜੀ, ਦੋ ਗਲਾਸ ਕਿਉਂ?", "Dadi ji, why two glasses?"], ["D", "ਇੱਕ ਬਿੱਲੀ ਲਈ ਹੈ, ਅਤੇ ਇੱਕ ਤੇਰੇ ਲਈ।", "One is for the cat, and one is for you."], ["N", "ਦਾਦੀ ਜੀ ਹੱਸ ਰਹੇ ਹਨ। ਗੁਰਪ੍ਰੀਤ ਹੁਣ ਦੁੱਧ ਪੀ ਰਿਹਾ ਹੈ।", "Grandma is laughing. Gurpreet is drinking milk now."]], "gist": {"q": "What is Gurpreet trying to find out?", "a": "Who drinks his milk at night", "w": ["Why Grandma can't sleep", "Where the cat really lives", "Who makes the milk so sweet"], "why": "ਦੁੱਧ ਕੌਣ ਪੀਂਦਾ ਹੈ: who drinks the milk?"}, "qs": [{"q": "What is the kitchen like?", "a": "Very big", "w": ["Very small", "Very old", "Very cold"], "at": 1, "why": "ਰਸੋਈ ਬਹੁਤ ਵੱਡੀ ਹੈ: the kitchen is very big."}, {"q": "Why doesn't Gurpreet drink the milk?", "a": "He doesn't like it", "w": ["It is always cold", "He falls asleep", "It is for Grandma"], "at": 4, "why": "ਗੁਰਪ੍ਰੀਤ ਨੂੰ ਦੁੱਧ ਪਸੰਦ ਨਹੀਂ ਹੈ: he doesn't like milk."}, {"q": "Why does Grandma praise him?", "a": "She thinks he drank the milk", "w": ["She knows he made the milk", "She sees him wash the glass", "She knows he feeds the cat"], "at": 6, "why": "The glass is empty, and she says ਸ਼ਾਬਾਸ਼, well done."}, {"q": "What does he do the next night?", "a": "He stays awake by the door", "w": ["He hides the glass of milk", "He sleeps in the kitchen", "He drinks it all himself"], "at": 8, "why": "ਉਹ ਨਹੀਂ ਸੌਂਦਾ। ਉਹ ਦਰਵਾਜ਼ੇ ਕੋਲ ਬੈਠਾ ਹੈ."}, {"q": "What does the cat look like?", "a": "Small and black", "w": ["Big and black", "Small and red", "Big and old"], "at": 12, "why": "ਇੱਕ ਛੋਟੀ ਕਾਲੀ ਬਿੱਲੀ: a little black cat."}, {"q": "What do the two glasses show?", "a": "Grandma knows about the cat", "w": ["Grandma has bought two cats", "Grandma wants some milk too", "Grandma forgot the first one"], "at": 17, "why": "ਇੱਕ ਬਿੱਲੀ ਲਈ ਹੈ, ਅਤੇ ਇੱਕ ਤੇਰੇ ਲਈ: one is for the cat, one is for you."}], "keys": ["ਇੱਕ ਗਲਾਸ ਦੁੱਧ", "ਦੁੱਧ ਪਸੰਦ ਨਹੀਂ ਹੈ", "ਗਲਾਸ ਖ਼ਾਲੀ ਹੈ", "ਦਰਵਾਜ਼ੇ ਕੋਲ", "ਛੋਟੀ ਕਾਲੀ ਬਿੱਲੀ", "ਦੋ ਗਲਾਸ"]}, {"id": "st05", "t": "ਛੇ ਵਜੇ", "en": "Early every day", "after": ["pc4", "pr3f", "pr3h", "pr3c"], "focus": "pc4", "who": {"M": ["Meena", "f"], "R": ["Raj", "m"]}, "new": [["ਹਸਪਤਾਲ", "hospital"], ["ਉੱਠਦਾ", "gets up"], ["ਵਜੇ", "o'clock"]], "lines": [["M", "ਰਾਜ, ਤੂੰ ਰੋਜ਼ ਕਿੰਨੇ ਵਜੇ ਉੱਠਦਾ ਹੈਂ?", "Raj, what time do you get up every day?"], ["R", "ਮੈਂ? ਮੈਂ ਰੋਜ਼ ਛੇ ਵਜੇ ਉੱਠਦਾ ਹਾਂ।", "Me? I get up at six every day."], ["M", "ਛੇ ਵਜੇ? ਵਾਹ! ਫਿਰ ਤੂੰ ਕੀ ਕਰਦਾ ਹੈਂ?", "At six? Wow! Then what do you do?"], ["R", "ਮੈਂ ਪਾਣੀ ਪੀਂਦਾ ਹਾਂ, ਅਖ਼ਬਾਰ ਪੜ੍ਹਦਾ ਹਾਂ ਅਤੇ ਬਾਹਰ ਜਾਂਦਾ ਹਾਂ।", "I drink water, read the newspaper and go outside."], ["M", "ਅਤੇ ਚਾਹ ਕੌਣ ਬਣਾਉਂਦਾ ਹੈ?", "And who makes the tea?"], ["R", "ਚਾਹ ਵੀ ਮੈਂ ਬਣਾਉਂਦਾ ਹਾਂ।", "I make the tea too."], ["M", "ਬਹੁਤ ਚੰਗਾ! ਮੇਰਾ ਭਰਾ ਕੁਝ ਨਹੀਂ ਕਰਦਾ। ਉਹ ਦੇਰ ਨਾਲ ਉੱਠਦਾ ਹੈ।", "Very good! My brother doesn't do anything. He gets up late."], ["R", "ਤੇਰਾ ਭਰਾ ਕੀ ਕੰਮ ਕਰਦਾ ਹੈ?", "What work does your brother do?"], ["M", "ਉਹ ਰਾਤ ਨੂੰ ਹਸਪਤਾਲ ਵਿੱਚ ਕੰਮ ਕਰਦਾ ਹੈ।", "He works at a hospital at night."], ["R", "ਓਹੋ! ਫਿਰ ਠੀਕ ਹੈ। ਉਹ ਦਿਨ ਵਿੱਚ ਸੌਂਦਾ ਹੈ।", "Oh! Then that's fine. He sleeps in the day."], ["M", "ਹਾਂ… ਅਤੇ ਤੂੰ ਰਾਤ ਨੂੰ ਕਦੋਂ ਸੌਂਦਾ ਹੈਂ?", "Yes… and when do you go to sleep at night?"], ["R", "ਮੈਂ? ਮੈਂ ਅੱਠ ਵਜੇ ਸੌਂਦਾ ਹਾਂ।", "Me? I go to sleep at eight."], ["M", "ਅੱਠ ਵਜੇ? ਮੇਰੀ ਦਾਦੀ ਵੀ ਦਸ ਵਜੇ ਸੌਂਦੀ ਹੈ!", "At eight? Even my grandmother goes to sleep at ten!"]], "gist": {"q": "What are they mainly talking about?", "a": "What they do each day", "w": ["What Meena's job is like", "Where Raj wants to work", "Who is ill in hospital"], "why": "Getting up, tea, work and sleep."}, "qs": [{"q": "What does Raj do after getting up?", "a": "He reads the newspaper", "w": ["He calls his brother", "He goes to work by bus", "He has a big meal"], "at": 3, "why": "ਅਖ਼ਬਾਰ ਪੜ੍ਹਦਾ ਹਾਂ: I read the newspaper."}, {"q": "Who makes the tea at Raj's house?", "a": "Raj himself", "w": ["His mother", "His brother", "Nobody at all"], "at": 5, "why": "ਚਾਹ ਵੀ ਮੈਂ ਬਣਾਉਂਦਾ ਹਾਂ: I make the tea too."}, {"q": "Why does Meena's brother get up late?", "a": "He works at night", "w": ["He is often ill", "He has no job", "He watches TV late"], "at": 8, "why": "ਉਹ ਰਾਤ ਨੂੰ ਹਸਪਤਾਲ ਵਿੱਚ ਕੰਮ ਕਰਦਾ ਹੈ."}, {"q": "What does Meena think of Raj's bedtime?", "a": "It is very early", "w": ["It is far too late", "It is just like hers", "It is good for him"], "at": 12, "why": "Even her grandmother goes to bed two hours later."}], "keys": ["ਛੇ ਵਜੇ", "ਅਖ਼ਬਾਰ ਪੜ੍ਹਦਾ ਹਾਂ", "ਮੇਰਾ ਭਰਾ", "ਹਸਪਤਾਲ ਵਿੱਚ ਕੰਮ", "ਅੱਠ ਵਜੇ", "ਮੇਰੀ ਦਾਦੀ"]}, {"id": "st06", "t": "ਕੀ ਕਰ ਰਿਹਾ ਹੈਂ?", "en": "A quick call to a son", "after": ["pc4b", "pr3f", "pr3h", "pr3k"], "focus": "pc4b", "who": {"M": ["Mum", "f"], "V": ["Vikram", "m"]}, "new": [], "lines": [["M", "ਵਿਕਰਮ, ਪੁੱਤ, ਕੀ ਕਰ ਰਿਹਾ ਹੈਂ?", "Vikram, dear, what are you doing?"], ["V", "ਕੁਝ ਨਹੀਂ, ਮਾਂ। ਮੈਂ ਪੜ੍ਹ ਰਿਹਾ ਹਾਂ।", "Nothing, Mum. I'm studying."], ["M", "ਸ਼ਾਬਾਸ਼! ਕੀ ਪੜ੍ਹ ਰਿਹਾ ਹੈਂ?", "Well done! What are you reading?"], ["V", "ਮੈਂ… ਮੈਂ ਇੱਕ ਕਿਤਾਬ ਪੜ੍ਹ ਰਿਹਾ ਹਾਂ।", "I'm… I'm reading a book."], ["M", "ਅੱਛਾ। ਅਤੇ ਉੱਥੇ ਗਾਣੇ ਕੌਣ ਸੁਣ ਰਿਹਾ ਹੈ?", "I see. And who's listening to songs there?"], ["V", "ਗਾਣੇ? ਉਹ… ਉਹ ਟੀਵੀ ਹੈ, ਮਾਂ।", "Songs? That's… that's the TV, Mum."], ["M", "ਤੂੰ ਟੀਵੀ ਦੇਖ ਰਿਹਾ ਹੈਂ?", "You're watching TV?"], ["V", "ਨਹੀਂ, ਨਹੀਂ! ਮੇਰੇ ਦੋਸਤ ਦੇਖ ਰਹੇ ਹਨ।", "No, no! My friends are watching it."], ["M", "ਦੋਸਤ? ਕਿੰਨੇ ਦੋਸਤ ਹਨ?", "Friends? How many friends are there?"], ["V", "ਬੱਸ ਅੱਠ, ਮਾਂ।", "Only eight, Mum."], ["M", "ਅੱਠ! ਅਤੇ ਉਹ ਕੀ ਖਾ ਰਹੇ ਹਨ?", "Eight! And what are they eating?"], ["V", "ਤੁਹਾਡੀ ਮਿਠਾਈ। ਪਰ ਅਸੀਂ ਥੋੜ੍ਹੀ ਖਾ ਰਹੇ ਹਾਂ!", "Your sweets. But we're only eating a little!"], ["M", "ਠੀਕ ਹੈ ਪੁੱਤ। ਮੈਂ ਹੁਣ ਘਰ ਆ ਰਹੀ ਹਾਂ।", "All right, dear. I'm coming home now."]], "gist": {"q": "What is really happening at the house?", "a": "Vikram has friends round", "w": ["Vikram is ill in bed", "Vikram is cleaning up", "Vikram is studying hard"], "why": "ਮੇਰੇ ਦੋਸਤ ਦੇਖ ਰਹੇ ਹਨ: my friends are watching."}, "qs": [{"q": "What does Vikram first say he is doing?", "a": "Reading a book", "w": ["Watching TV", "Listening to songs", "Making some food"], "at": 3, "why": "ਮੈਂ ਇੱਕ ਕਿਤਾਬ ਪੜ੍ਹ ਰਿਹਾ ਹਾਂ: I'm reading a book."}, {"q": "What makes Mum suspicious?", "a": "She can hear music", "w": ["She can hear his friends", "He sounds tired", "He is slow to answer"], "at": 4, "why": "ਉੱਥੇ ਗਾਣੇ ਕੌਣ ਸੁਣ ਰਿਹਾ ਹੈ: who's listening to songs there?"}, {"q": "How many friends are there?", "a": "Eight", "w": ["Two", "Five", "Six"], "at": 9, "why": "ਬੱਸ ਅੱਠ: only eight."}, {"q": "How does Vikram probably feel at the end?", "a": "Worried about Mum arriving", "w": ["Glad that he has finished", "Bored and very hungry", "Angry with his friends"], "at": 12, "why": "ਮੈਂ ਹੁਣ ਘਰ ਆ ਰਹੀ ਹਾਂ: she is on her way."}], "keys": ["ਇੱਕ ਕਿਤਾਬ", "ਗਾਣੇ", "ਮੇਰੇ ਦੋਸਤ", "ਬੱਸ ਅੱਠ", "ਤੁਹਾਡੀ ਮਿਠਾਈ", "ਘਰ ਆ ਰਹੀ ਹਾਂ"]}, {"id": "st07", "t": "ਮਹਿਮਾਨ", "en": "A guest for dinner", "after": ["pc4c", "pc4b", "pr3f", "pr3h", "pr3k"], "focus": "pc4c", "who": {"B": ["Aunt", "f"], "H": ["Harry", "m"]}, "new": [["ਛੇਵੀਂ", "sixth"]], "lines": [["B", "ਹੈਰੀ, ਤੈਨੂੰ ਦਾਲ ਪਸੰਦ ਹੈ?", "Harry, do you like dal?"], ["H", "ਹਾਂ ਜੀ, ਮੈਨੂੰ ਦਾਲ ਬਹੁਤ ਪਸੰਦ ਹੈ।", "Yes, I like dal a lot."], ["B", "ਬਹੁਤ ਚੰਗਾ। ਹੋਰ ਰੋਟੀ?", "Very good. More roti?"], ["H", "ਨਹੀਂ ਜੀ, ਸ਼ੁਕਰੀਆ। ਮੈਨੂੰ ਭੁੱਖ ਨਹੀਂ ਹੈ।", "No thank you. I'm not hungry."], ["B", "ਭੁੱਖ ਨਹੀਂ ਹੈ? ਤੈਨੂੰ ਬੁਖ਼ਾਰ ਹੈ?", "Not hungry? Do you have a fever?"], ["H", "ਨਹੀਂ, ਮੈਂ ਠੀਕ ਹਾਂ। ਪਰ ਇਹ ਮੇਰੀ ਛੇਵੀਂ ਰੋਟੀ ਹੈ!", "No, I'm fine. But this is my sixth roti!"], ["B", "ਬੱਸ ਛੇ? ਮੇਰੇ ਬੱਚੇ ਅੱਠ ਖਾਂਦੇ ਹਨ।", "Only six? My children eat eight."], ["H", "ਮੈਨੂੰ ਪਤਾ ਹੈ, ਪਰ ਉਹ ਰੋਜ਼ ਹਾਕੀ ਖੇਡਦੇ ਹਨ।", "I know, but they play hockey every day."], ["B", "ਅਤੇ ਤੂੰ ਕੀ ਖੇਡਦਾ ਹੈਂ?", "And what do you play?"], ["H", "ਮੇਰੇ ਕੋਲ ਸਮਾਂ ਨਹੀਂ ਹੈ, ਭੂਆ ਜੀ।", "I don't have time, Bhua ji."], ["B", "ਠੀਕ ਹੈ, ਰੋਟੀ ਨਹੀਂ। ਮੇਰੇ ਕੋਲ ਗਰਮ ਮਿਠਾਈ ਹੈ।", "All right, no roti. I have hot sweets."], ["H", "ਮਿਠਾਈ? ਹਾਂ ਜੀ! ਮਿਠਾਈ ਲਈ ਮੈਨੂੰ ਬਹੁਤ ਭੁੱਖ ਹੈ!", "Sweets? Yes please! For sweets I'm very hungry!"]], "gist": {"q": "What is Harry's aunt trying to do?", "a": "Make him eat more", "w": ["Teach him to cook", "Send him home early", "Find out what he plays"], "why": "ਹੋਰ ਰੋਟੀ: more roti? She keeps offering."}, "qs": [{"q": "Why does Harry say no to more roti?", "a": "He isn't hungry", "w": ["He doesn't like it", "He has a fever", "He has no time"], "at": 3, "why": "ਮੈਨੂੰ ਭੁੱਖ ਨਹੀਂ ਹੈ: I'm not hungry."}, {"q": "How many rotis has Harry had?", "a": "Six", "w": ["Two", "Eight", "Ten"], "at": 5, "why": "ਇਹ ਮੇਰੀ ਛੇਵੀਂ ਰੋਟੀ ਹੈ: this is my sixth roti."}, {"q": "How does Harry explain what her children eat?", "a": "They play hockey every day", "w": ["They don't like any sweets", "They are older than he is", "They work outside all day"], "at": 7, "why": "ਉਹ ਰੋਜ਼ ਹਾਕੀ ਖੇਡਦੇ ਹਨ."}, {"q": "What does the ending show about Harry?", "a": "He still has room for sweets", "w": ["He really was ill after all", "He never liked the dal at all", "He wants to learn to cook"], "at": 11, "why": "ਮਿਠਾਈ ਲਈ ਮੈਨੂੰ ਬਹੁਤ ਭੁੱਖ ਹੈ."}], "keys": ["ਦਾਲ ਬਹੁਤ ਪਸੰਦ ਹੈ", "ਮੈਨੂੰ ਭੁੱਖ ਨਹੀਂ ਹੈ", "ਮੇਰੀ ਛੇਵੀਂ ਰੋਟੀ", "ਰੋਜ਼ ਹਾਕੀ", "ਗਰਮ ਮਿਠਾਈ", "ਬਹੁਤ ਭੁੱਖ"]}, {"id": "st08", "t": "ਕੱਪੜੇ ਦੀ ਦੁਕਾਨ", "en": "At the clothes shop", "after": ["pc4d", "pr3f", "pr3h", "pr3k"], "focus": "pc4d", "who": {"S": ["Shopkeeper", "m"], "N": ["Neha", "f"]}, "new": [["ਨੀਲਾ", "blue"], ["ਸਾਹਮਣੇ", "opposite, in front"], ["ਕੁੜਤਾ", "kurta, long shirt"], ["ਰੁਪਏ", "rupees"]], "lines": [["S", "ਆਓ ਜੀ! ਤੁਹਾਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ?", "Come in! What do you need?"], ["N", "ਮੈਨੂੰ ਇੱਕ ਕੁੜਤਾ ਚਾਹੀਦਾ ਹੈ, ਮੇਰੇ ਭਰਾ ਲਈ।", "I need a kurta, for my brother."], ["S", "ਇਹ ਲਾਲ ਕੁੜਤਾ ਦੇਖੋ। ਬਹੁਤ ਸੁੰਦਰ ਹੈ।", "Look at this red kurta. It's very beautiful."], ["N", "ਉਸ ਨੂੰ ਲਾਲ ਪਸੰਦ ਨਹੀਂ ਹੈ। ਨੀਲਾ ਹੈ?", "He doesn't like red. Is there a blue one?"], ["S", "ਹਾਂ ਜੀ, ਇਹ ਨੀਲਾ ਕੁੜਤਾ ਅੱਠ ਸੌ ਰੁਪਏ ਦਾ ਹੈ।", "Yes, this blue kurta is eight hundred rupees."], ["N", "ਬਹੁਤ ਮਹਿੰਗਾ ਹੈ! ਮੇਰੇ ਕੋਲ ਪੰਜ ਸੌ ਰੁਪਏ ਹਨ।", "It's very expensive! I have five hundred rupees."], ["S", "ਠੀਕ ਹੈ, ਤੁਹਾਡੇ ਲਈ ਛੇ ਸੌ।", "All right, six hundred for you."], ["N", "ਪੰਜ ਸੌ, ਭਾਈ ਜੀ। ਅੱਜ ਉਸ ਦਾ ਜਨਮ ਦਿਨ ਹੈ!", "Five hundred, brother. It's his birthday today!"], ["S", "ਅੱਛਾ? ਫਿਰ ਤੁਹਾਨੂੰ ਮਿਠਾਈ ਵੀ ਚਾਹੀਦੀ ਹੈ!", "Really? Then you need sweets too!"], ["N", "ਮਿਠਾਈ? ਤੁਹਾਡੇ ਕੋਲ ਮਿਠਾਈ ਵੀ ਹੈ?", "Sweets? Do you have sweets as well?"], ["S", "ਨਹੀਂ, ਉਹ ਸਾਹਮਣੇ ਮੇਰੇ ਭਰਾ ਦੀ ਦੁਕਾਨ ਹੈ।", "No, that's my brother's shop, opposite."], ["N", "ਠੀਕ ਹੈ, ਕੁੜਤਾ ਪੰਜ ਸੌ ਦਾ, ਅਤੇ ਮਿਠਾਈ ਤੁਹਾਡੇ ਭਰਾ ਤੋਂ!", "OK, the kurta for five hundred, and the sweets from your brother!"]], "gist": {"q": "What do they spend most of the time discussing?", "a": "The price of a kurta", "w": ["The size of a kurta", "A birthday party", "Where to eat sweets"], "why": "Eight hundred, six hundred, five hundred."}, "qs": [{"q": "Who is the kurta for?", "a": "Her brother", "w": ["Her father", "Her friend", "Her uncle"], "at": 1, "why": "ਮੇਰੇ ਭਰਾ ਲਈ: for my brother."}, {"q": "What is wrong with the first kurta?", "a": "The colour", "w": ["The size", "The price", "The cloth"], "at": 3, "why": "ਉਸ ਨੂੰ ਲਾਲ ਪਸੰਦ ਨਹੀਂ ਹੈ: he doesn't like red."}, {"q": "What price does the shopkeeper come down to first?", "a": "Six hundred", "w": ["Five hundred", "Eight hundred", "Four hundred"], "at": 6, "why": "ਤੁਹਾਡੇ ਲਈ ਛੇ ਸੌ: six hundred for you."}, {"q": "Why does he say she needs sweets?", "a": "His brother sells them", "w": ["He has too many of them", "His wife has made some", "They are free this week"], "at": 10, "why": "ਉਹ ਸਾਹਮਣੇ ਮੇਰੇ ਭਰਾ ਦੀ ਦੁਕਾਨ ਹੈ: that's my brother's shop, opposite."}], "keys": ["ਇੱਕ ਕੁੜਤਾ", "ਲਾਲ ਪਸੰਦ ਨਹੀਂ ਹੈ", "ਨੀਲਾ ਕੁੜਤਾ", "ਪੰਜ ਸੌ ਰੁਪਏ", "ਜਨਮ ਦਿਨ", "ਮੇਰੇ ਭਰਾ ਦੀ ਦੁਕਾਨ"]}, {"id": "st09", "t": "ਗ਼ਲਤ ਬੱਸ", "en": "The bus ride", "after": ["pc5", "pc4c", "pr3f", "pr3h", "pr3k"], "focus": "pc5", "long": true, "who": {"N": ["Narrator", "m"], "R": ["Roop", "f"], "D": ["Driver", "m"]}, "new": [["ਗ਼ਲਤ", "wrong"], ["ਸੋਹਣਾ", "beautiful"], ["ਖੇਤ", "field, fields"], ["ਡਰਾਈਵਰ", "driver"], ["ਬੰਦ", "closed, off"], ["ਅੱਡਾ", "station"]], "lines": [["N", "ਰੂਪ ਲੰਡਨ ਤੋਂ ਪੰਜਾਬ ਆਈ ਸੀ।", "Roop had come to Punjab from London."], ["N", "ਇੱਕ ਦਿਨ ਉਹ ਆਪਣੀ ਮਾਸੀ ਜੀ ਦੇ ਘਰ ਗਈ।", "One day she went to her aunt's house."], ["N", "ਬੱਸ ਅੱਡੇ ਉੱਤੇ ਬਹੁਤ ਲੋਕ ਸਨ।", "There were a lot of people at the bus station."], ["N", "ਰੂਪ ਇੱਕ ਲਾਲ ਬੱਸ ਵਿੱਚ ਬੈਠ ਗਈ।", "Roop got on a red bus."], ["N", "ਉਹ ਬਹੁਤ ਥੱਕੀ ਸੀ, ਅਤੇ ਬੱਸ ਵਿੱਚ ਸੌਂ ਗਈ।", "She was very tired, and fell asleep on the bus."], ["N", "ਉਹ ਦੋ ਘੰਟੇ ਬਾਅਦ ਉੱਠੀ। ਬੱਸ ਖ਼ਾਲੀ ਸੀ!", "She woke up two hours later. The bus was empty!"], ["R", "ਭਾਈ ਜੀ, ਮੇਰੀ ਮਾਸੀ ਜੀ ਦਾ ਪਿੰਡ ਕਿੱਥੇ ਹੈ? ਰਾਮਪੁਰ?", "Brother, where's my aunt's village? Rampur?"], ["D", "ਰਾਮਪੁਰ? ਇਹ ਬੱਸ ਰਾਮਪੁਰ ਨਹੀਂ ਜਾਂਦੀ, ਬੀਬੀ ਜੀ।", "Rampur? This bus doesn't go to Rampur, miss."], ["R", "ਓਹੋ! ਮੈਂ ਗ਼ਲਤ ਬੱਸ ਵਿੱਚ ਹਾਂ!", "Oh no! I'm on the wrong bus!"], ["N", "ਬਾਹਰ ਰਾਤ ਸੀ। ਰੂਪ ਕੋਲ ਫ਼ੋਨ ਸੀ, ਪਰ ਫ਼ੋਨ ਬੰਦ ਸੀ।", "It was night outside. Roop had a phone, but it was off."], ["D", "ਤੁਹਾਡੀ ਮਾਸੀ ਜੀ ਦਾ ਨਾਂ ਕੀ ਹੈ?", "What's your aunt's name?"], ["R", "ਹਰਜੀਤ। ਉਹ ਸਕੂਲ ਵਿੱਚ ਪੜ੍ਹਾਉਂਦੇ ਹਨ।", "Harjit. She teaches at a school."], ["N", "ਡਰਾਈਵਰ ਬਹੁਤ ਹੱਸਿਆ।", "The driver laughed a lot."], ["D", "ਹਰਜੀਤ ਜੀ? ਮੈਂ ਉਨ੍ਹਾਂ ਦੇ ਸਕੂਲ ਵਿੱਚ ਸੀ!", "Harjit ji? I was at her school!"], ["D", "ਬੈਠੋ ਜੀ। ਮੇਰਾ ਘਰ ਵੀ ਰਾਮਪੁਰ ਵਿੱਚ ਹੈ।", "Sit down. My home is in Rampur too."], ["N", "ਬੱਸ ਛੋਟੀਆਂ ਸੜਕਾਂ ਤੋਂ ਗਈ। ਬਾਹਰ ਸਾਰੇ ਖੇਤ ਸਨ।", "The bus went by small roads. Outside it was all fields."], ["N", "ਮਾਸੀ ਜੀ ਘਰ ਦੇ ਬਾਹਰ ਸਨ। ਉਹ ਬਹੁਤ ਖ਼ੁਸ਼ ਸਨ।", "Her aunt was outside the house. She was very happy."], ["R", "ਮਾਸੀ ਜੀ, ਮੈਨੂੰ ਦੇਰ ਹੋ ਗਈ। ਪਰ ਪੰਜਾਬ ਬਹੁਤ ਸੋਹਣਾ ਹੈ!", "Masi ji, I'm late. But Punjab is very beautiful!"], ["N", "ਅਤੇ ਡਰਾਈਵਰ? ਉਹ ਰੋਟੀ ਲਈ ਬੈਠ ਗਿਆ।", "And the driver? He sat down for a meal."]], "gist": {"q": "How does Roop reach her aunt?", "a": "The driver takes her there", "w": ["Her aunt comes in a car", "She walks through the fields", "She phones for a taxi"], "why": "ਮੇਰਾ ਘਰ ਵੀ ਰਾਮਪੁਰ ਵਿੱਚ ਹੈ: his home is there too, so he drives her."}, "qs": [{"q": "Where was Roop going?", "a": "To her aunt's house", "w": ["To her school", "To the airport", "To her own village"], "at": 1, "why": "ਮਾਸੀ ਜੀ ਦੇ ਘਰ ਗਈ: she went to her aunt's house."}, {"q": "Why did she fall asleep?", "a": "She was very tired", "w": ["She was feeling ill", "The bus was very slow", "It was already night"], "at": 4, "why": "ਉਹ ਬਹੁਤ ਥੱਕੀ ਸੀ: she was very tired."}, {"q": "What was wrong?", "a": "The bus didn't go to Rampur", "w": ["The bus had no more fuel", "The driver had lost his way", "She had no money for a ticket"], "at": 7, "why": "ਇਹ ਬੱਸ ਰਾਮਪੁਰ ਨਹੀਂ ਜਾਂਦੀ."}, {"q": "Why couldn't she call her aunt?", "a": "Her phone was off", "w": ["She had lost her phone", "She didn't know the number", "Her aunt was asleep"], "at": 9, "why": "ਫ਼ੋਨ ਬੰਦ ਸੀ: the phone was off."}, {"q": "How did the driver know her aunt?", "a": "He had been at her school", "w": ["He was her aunt's brother", "He drove her to work", "He had met her on a bus"], "at": 13, "why": "ਮੈਂ ਉਨ੍ਹਾਂ ਦੇ ਸਕੂਲ ਵਿੱਚ ਸੀ."}, {"q": "What was outside the window?", "a": "Fields", "w": ["Shops", "Houses", "Trees"], "at": 15, "why": "ਬਾਹਰ ਸਾਰੇ ਖੇਤ ਸਨ: outside it was all fields."}, {"q": "How did Roop's aunt probably thank the driver?", "a": "With dinner", "w": ["With money", "With a letter", "With a bus ticket"], "at": 18, "why": "ਉਹ ਰੋਟੀ ਲਈ ਬੈਠ ਗਿਆ: he sat down for a meal."}], "keys": ["ਲੰਡਨ ਤੋਂ ਪੰਜਾਬ", "ਮਾਸੀ ਜੀ ਦੇ ਘਰ", "ਬੱਸ ਵਿੱਚ ਸੌਂ ਗਈ", "ਗ਼ਲਤ ਬੱਸ ਵਿੱਚ", "ਉਨ੍ਹਾਂ ਦੇ ਸਕੂਲ ਵਿੱਚ", "ਰੋਟੀ ਲਈ ਬੈਠ ਗਿਆ"]}, {"id": "st10", "t": "ਮਿਠਾਈ ਕਿਸ ਨੇ ਖਾਧੀ?", "en": "The box in the kitchen", "after": ["pc5b", "pc4c", "pr3f", "pr3h", "pr3k"], "focus": "pc5b", "who": {"M": ["Mum", "f"], "T": ["Tara", "f"], "J": ["Jeet", "m"]}, "new": [["ਡੱਬਾ", "box"], ["ਕਿਸ ਨੇ", "who (did it)"], ["ਖ਼ਾਲੀ", "empty"]], "lines": [["M", "ਤਾਰਾ! ਜੀਤ! ਇੱਥੇ ਆਓ!", "Tara! Jeet! Come here!"], ["T", "ਕੀ ਹੋਇਆ, ਮਾਂ?", "What happened, Mum?"], ["M", "ਮੇਜ਼ ਉੱਤੇ ਮਿਠਾਈ ਦਾ ਡੱਬਾ ਸੀ। ਹੁਣ ਖ਼ਾਲੀ ਹੈ। ਮਿਠਾਈ ਕਿਸ ਨੇ ਖਾਧੀ?", "There was a box of sweets on the table. Now it's empty. Who ate the sweets?"], ["J", "ਮੈਂ ਨਹੀਂ ਖਾਧੀ! ਮੈਂ ਸਾਰਾ ਦਿਨ ਸਕੂਲ ਵਿੱਚ ਸੀ।", "I didn't eat them! I was at school all day."], ["T", "ਮੈਂ ਵੀ ਨਹੀਂ ਖਾਧੀ। ਮੈਂ ਬੱਸ ਇੱਕ ਕੇਲਾ ਖਾਧਾ।", "I didn't eat them either. I only ate a banana."], ["M", "ਫਿਰ ਕਿਸ ਨੇ ਖਾਧੀ? ਕੁੱਤੇ ਨੇ?", "Then who ate them? The dog?"], ["J", "ਮਾਂ, ਕੁੱਤਾ ਬਾਹਰ ਸੀ। ਪਰ ਪਿਤਾ ਜੀ ਘਰ ਸਨ!", "Mum, the dog was outside. But Dad was at home!"], ["M", "ਪਿਤਾ ਜੀ? ਡਾਕਟਰ ਨੇ ਕਿਹਾ ਸੀ, ਮਿਠਾਈ ਨਹੀਂ!", "Dad? The doctor said, no sweets!"], ["T", "ਮੈਂ ਪਿਤਾ ਜੀ ਨੂੰ ਰਸੋਈ ਵਿੱਚ ਦੇਖਿਆ ਸੀ।", "I saw Dad in the kitchen."], ["M", "ਅੱਛਾ! ਅਤੇ ਹੁਣ ਉਹ ਕਿੱਥੇ ਹਨ?", "I see! And where is he now?"], ["J", "ਉਹ ਦੁਕਾਨ ਗਏ ਹਨ… ਨਵੀਂ ਮਿਠਾਈ ਲਈ!", "He's gone to the shop… for new sweets!"]], "gist": {"q": "What is Mum trying to find out?", "a": "Who ate the sweets", "w": ["Where the dog has gone", "Who broke the box", "Why Dad went to the doctor"], "why": "ਮਿਠਾਈ ਕਿਸ ਨੇ ਖਾਧੀ: who ate the sweets?"}, "qs": [{"q": "Where does Jeet say he was?", "a": "At school", "w": ["Outside with the dog", "At the shop", "In his room"], "at": 3, "why": "ਮੈਂ ਸਾਰਾ ਦਿਨ ਸਕੂਲ ਵਿੱਚ ਸੀ."}, {"q": "What did Tara eat?", "a": "A banana", "w": ["A mango", "Some sweets", "A roti"], "at": 4, "why": "ਮੈਂ ਬੱਸ ਇੱਕ ਕੇਲਾ ਖਾਧਾ: I only ate a banana."}, {"q": "Why is it bad if Dad ate them?", "a": "His doctor said no sweets", "w": ["They were for a wedding", "They were very expensive", "He had promised Mum"], "at": 7, "why": "ਡਾਕਟਰ ਨੇ ਕਿਹਾ ਸੀ, ਮਿਠਾਈ ਨਹੀਂ."}, {"q": "Why has Dad gone to the shop?", "a": "To hide what he did", "w": ["To buy his medicine", "To get milk for the tea", "To look for the dog"], "at": 10, "why": "He is replacing the sweets before Mum notices."}], "keys": ["ਮਿਠਾਈ ਦਾ ਡੱਬਾ", "ਸਾਰਾ ਦਿਨ ਸਕੂਲ ਵਿੱਚ", "ਇੱਕ ਕੇਲਾ", "ਪਿਤਾ ਜੀ ਘਰ ਸਨ", "ਡਾਕਟਰ ਨੇ ਕਿਹਾ ਸੀ", "ਨਵੀਂ ਮਿਠਾਈ ਲਈ"]}, {"id": "st11", "t": "ਪਹਿਲੀ ਵਾਰ", "en": "First time cooking", "after": ["pc5b", "pc4d", "pr3f", "pr3h", "pr3k"], "focus": "pc5b", "who": {"S": ["Sam", "m"], "L": ["Leela", "f"]}, "new": [["ਜਾਂ", "or"], ["ਡੱਬਾ", "box"]], "lines": [["S", "ਲੀਲਾ, ਅੱਜ ਮੈਂ ਖਾਣਾ ਬਣਾਇਆ!", "Leela, I cooked today!"], ["L", "ਤੂੰ? ਵਾਹ! ਤੂੰ ਕੀ ਬਣਾਇਆ?", "You? Wow! What did you make?"], ["S", "ਮੈਂ ਦਾਲ ਬਣਾਈ, ਅਤੇ ਚੌਲ ਵੀ ਬਣਾਏ।", "I made dal, and I made rice too."], ["L", "ਬਹੁਤ ਚੰਗਾ! ਮੈਨੂੰ ਬਹੁਤ ਭੁੱਖ ਲੱਗੀ ਹੈ।", "Very good! I'm very hungry."], ["S", "ਇਹ ਲੈ। ਕਿਵੇਂ ਹੈ?", "Here you are. How is it?"], ["L", "ਦਾਲ… ਦਾਲ ਮਿੱਠੀ ਹੈ!", "The dal… the dal is sweet!"], ["S", "ਮਿੱਠੀ? ਪਰ ਮੈਂ ਲੂਣ ਪਾਇਆ ਸੀ।", "Sweet? But I put salt in."], ["L", "ਤੂੰ ਕਿਹੜਾ ਡੱਬਾ ਲਿਆ? ਛੋਟਾ ਜਾਂ ਵੱਡਾ?", "Which box did you take? The small one or the big one?"], ["S", "ਛੋਟਾ ਡੱਬਾ, ਬਾਰੀ ਕੋਲ।", "The small box, by the window."], ["L", "ਉਸ ਵਿੱਚ ਖੰਡ ਹੈ! ਲੂਣ ਵੱਡੇ ਡੱਬੇ ਵਿੱਚ ਹੈ।", "That one has sugar in it! The salt is in the big box."], ["S", "ਓਹੋ… ਮੈਂ ਚਾਹ ਵੀ ਬਣਾਈ, ਵੱਡੇ ਡੱਬੇ ਤੋਂ…", "Oh no… I made tea too, from the big box…"], ["L", "ਠੀਕ ਹੈ, ਚਾਹ ਤੂੰ ਪੀ!", "Fine, you drink the tea!"]], "gist": {"q": "What went wrong with the food?", "a": "Two things were mixed up", "w": ["It was cooked too long", "It was left to get cold", "There wasn't enough of it"], "why": "He took the sugar box for the salt box."}, "qs": [{"q": "What did Sam cook?", "a": "Dal and rice", "w": ["Dal and roti", "Rice and saag", "Roti and tea"], "at": 2, "why": "ਮੈਂ ਦਾਲ ਬਣਾਈ, ਅਤੇ ਚੌਲ ਵੀ ਬਣਾਏ."}, {"q": "What is strange about the dal?", "a": "It is sweet", "w": ["It is cold", "It is too salty", "It is black"], "at": 5, "why": "ਦਾਲ ਮਿੱਠੀ ਹੈ: the dal is sweet."}, {"q": "Where is the salt?", "a": "In the big box", "w": ["By the window", "In the small box", "On the table"], "at": 9, "why": "ਲੂਣ ਵੱਡੇ ਡੱਬੇ ਵਿੱਚ ਹੈ: the salt is in the big box."}, {"q": "Why won't Leela drink the tea?", "a": "It must have salt in it", "w": ["It has gone completely cold", "She never drinks any tea", "Sam has used all the milk"], "at": 11, "why": "He made it from the big box, and that is the salt."}], "keys": ["ਖਾਣਾ ਬਣਾਇਆ", "ਦਾਲ ਮਿੱਠੀ ਹੈ", "ਛੋਟਾ ਡੱਬਾ", "ਲੂਣ ਵੱਡੇ ਡੱਬੇ ਵਿੱਚ", "ਚਾਹ ਵੀ ਬਣਾਈ"]}, {"id": "st12", "t": "ਐਤਵਾਰ", "en": "Plans for Sunday", "after": ["pc6", "pc4c", "pr3f", "pr3h", "pr3k"], "focus": "pc6", "who": {"P": ["Pooja", "f"], "A": ["Arjun", "m"]}, "new": [["ਮੱਕੀ", "maize, corn"], ["ਸਾਗ", "saag (cooked greens)"], ["ਐਤਵਾਰ", "Sunday"]], "lines": [["P", "ਅਰਜੁਨ, ਐਤਵਾਰ ਨੂੰ ਤੂੰ ਕੀ ਕਰੇਂਗਾ?", "Arjun, what will you do on Sunday?"], ["A", "ਐਤਵਾਰ ਨੂੰ? ਮੈਂ ਸਾਰਾ ਦਿਨ ਸੌਵਾਂਗਾ!", "On Sunday? I'll sleep all day!"], ["P", "ਨਹੀਂ! ਅਸੀਂ ਨਾਨਾ ਜੀ ਦੇ ਪਿੰਡ ਜਾਵਾਂਗੇ।", "No! We'll go to Nana ji's village."], ["A", "ਪਿੰਡ? ਅਸੀਂ ਕਿਵੇਂ ਜਾਵਾਂਗੇ? ਬੱਸ ਵਿੱਚ?", "The village? How will we go? By bus?"], ["P", "ਨਹੀਂ, ਮਾਮਾ ਜੀ ਗੱਡੀ ਵਿੱਚ ਆਉਣਗੇ, ਅੱਠ ਵਜੇ।", "No, Mama ji will come by car, at eight."], ["A", "ਅੱਠ ਵਜੇ? ਸਵੇਰੇ?", "At eight? In the morning?"], ["P", "ਹਾਂ, ਸਵੇਰੇ। ਤੂੰ ਉੱਠੇਂਗਾ?", "Yes, in the morning. Will you get up?"], ["A", "ਮੈਨੂੰ ਨਹੀਂ ਪਤਾ… ਨਾਨੀ ਜੀ ਸਾਗ ਬਣਾਉਣਗੇ?", "I don't know… will Nani ji make saag?"], ["P", "ਹਾਂ, ਸਾਗ ਅਤੇ ਮੱਕੀ ਦੀ ਰੋਟੀ।", "Yes, saag and corn roti."], ["A", "ਫਿਰ ਮੈਂ ਸੱਤ ਵਜੇ ਤਿਆਰ ਹੋਵਾਂਗਾ!", "Then I'll be ready at seven!"], ["P", "ਵਾਹ! ਸਾਗ ਲਈ ਤੂੰ ਸਕੂਲ ਵੀ ਛੇਤੀ ਜਾਵੇਂਗਾ?", "Wow! Would you go to school early for saag too?"], ["A", "ਜੇ ਸਕੂਲ ਵਿੱਚ ਸਾਗ ਮਿਲੇਗਾ, ਹਾਂ!", "If there's saag at school, yes!"]], "gist": {"q": "What changes Arjun's mind?", "a": "What there will be to eat", "w": ["Who will drive the car", "How far the village is", "What the weather will be"], "why": "Saag and corn roti, and he'll be ready at seven."}, "qs": [{"q": "What did Arjun want to do on Sunday?", "a": "Sleep all day", "w": ["Play hockey", "Watch television", "See his friends"], "at": 1, "why": "ਮੈਂ ਸਾਰਾ ਦਿਨ ਸੌਵਾਂਗਾ: I'll sleep all day."}, {"q": "How will they get to the village?", "a": "In their uncle's car", "w": ["On the morning bus", "By train and then bus", "In their father's car"], "at": 4, "why": "ਮਾਮਾ ਜੀ ਗੱਡੀ ਵਿੱਚ ਆਉਣਗੇ."}, {"q": "What surprises Arjun?", "a": "How early they are leaving", "w": ["That his uncle is coming", "How far they have to go", "That Pooja is going too"], "at": 5, "why": "ਅੱਠ ਵਜੇ? ਸਵੇਰੇ: at eight, in the morning?"}, {"q": "When will Arjun be ready?", "a": "At seven", "w": ["At six", "At eight", "At nine"], "at": 9, "why": "ਮੈਂ ਸੱਤ ਵਜੇ ਤਿਆਰ ਹੋਵਾਂਗਾ."}], "keys": ["ਸਾਰਾ ਦਿਨ ਸੌਵਾਂਗਾ", "ਨਾਨਾ ਜੀ ਦੇ ਪਿੰਡ", "ਮਾਮਾ ਜੀ ਗੱਡੀ ਵਿੱਚ", "ਮੱਕੀ ਦੀ ਰੋਟੀ", "ਸੱਤ ਵਜੇ ਤਿਆਰ", "ਸਕੂਲ ਵਿੱਚ ਸਾਗ"]}, {"id": "st13", "t": "ਚਾਹ ਕਿਵੇਂ ਬਣਾਉਣੀ ਹੈ", "en": "Grandma's lesson", "after": ["pc6b", "pc4d", "pr3f", "pr3h", "pr3k"], "focus": "pc6b", "who": {"D": ["Grandma", "f"], "A": ["Amar", "m"]}, "new": [["ਕੱਪ", "cup"], ["ਪੱਤੀ", "(tea) leaves"], ["ਇੰਨੀ", "this much"]], "lines": [["D", "ਅਮਰ, ਰਸੋਈ ਵਿੱਚ ਆ। ਅੱਜ ਤੂੰ ਚਾਹ ਬਣਾ।", "Amar, come into the kitchen. Today you make the tea."], ["A", "ਮੈਂ? ਠੀਕ ਹੈ, ਦਾਦੀ ਜੀ। ਪਹਿਲਾਂ ਕੀ ਕਰਾਂ?", "Me? OK, Dadi ji. What do I do first?"], ["D", "ਪਹਿਲਾਂ ਪਾਣੀ ਗਰਮ ਕਰ। ਦੋ ਕੱਪ।", "First heat the water. Two cups."], ["A", "ਠੀਕ ਹੈ। ਹੁਣ ਦੁੱਧ ਪਾਵਾਂ?", "OK. Shall I add the milk now?"], ["D", "ਨਾ, ਨਾ! ਦੁੱਧ ਬਾਅਦ ਵਿੱਚ ਪਾਈਂ। ਹੁਣ ਚਾਹ ਪੱਤੀ ਪਾ।", "No, no! Add the milk later. Put the tea leaves in now."], ["A", "ਇੰਨੀ?", "This much?"], ["D", "ਬੱਸ, ਬੱਸ! ਹੋਰ ਨਾ ਪਾ। ਹੁਣ ਦੁੱਧ ਪਾ, ਅਤੇ ਇੱਥੇ ਰੁਕ।", "Enough, enough! Don't add more. Now add the milk, and wait here."], ["A", "ਦਾਦੀ ਜੀ, ਮੇਰਾ ਫ਼ੋਨ… ਮੈਂ ਹੁਣੇ ਆਇਆ!", "Dadi ji, my phone… I'll be right back!"], ["D", "ਅਮਰ! ਨਾ ਜਾ! ਦੁੱਧ ਦੇਖ!", "Amar! Don't go! Watch the milk!"], ["A", "ਓਹੋ! ਸਾਰਾ ਦੁੱਧ ਬਾਹਰ ਆ ਗਿਆ!", "Oh no! All the milk has come out!"], ["D", "ਦੇਖਿਆ? ਚਾਹ ਨੂੰ ਫ਼ੋਨ ਪਸੰਦ ਨਹੀਂ!", "You see? Tea doesn't like phones!"], ["A", "ਮਾਫ਼ ਕਰੋ, ਦਾਦੀ ਜੀ। ਤੁਸੀਂ ਬੈਠੋ, ਮੈਂ ਫਿਰ ਬਣਾਵਾਂਗਾ।", "Sorry, Dadi ji. You sit down, I'll make it again."]], "gist": {"q": "What goes wrong?", "a": "The milk boils over", "w": ["The tea is far too sweet", "The water isn't hot enough", "Grandma burns her hand"], "why": "ਸਾਰਾ ਦੁੱਧ ਬਾਹਰ ਆ ਗਿਆ: all the milk came out."}, "qs": [{"q": "What does Amar do first?", "a": "Heats the water", "w": ["Adds the milk", "Washes the cups", "Adds the sugar"], "at": 2, "why": "ਪਹਿਲਾਂ ਪਾਣੀ ਗਰਮ ਕਰ: first heat the water."}, {"q": "What should go in before the milk?", "a": "The tea leaves", "w": ["The sugar", "More water", "Nothing"], "at": 4, "why": "ਹੁਣ ਚਾਹ ਪੱਤੀ ਪਾ: put the tea leaves in now."}, {"q": "Why does Amar leave the kitchen?", "a": "For his phone", "w": ["For more milk", "To open the door", "To call Grandpa"], "at": 7, "why": "ਮੇਰਾ ਫ਼ੋਨ: my phone."}, {"q": "What will happen next?", "a": "Amar will make the tea again", "w": ["Grandma will make it herself", "They will go out for some tea", "Amar will drink cold milk"], "at": 11, "why": "ਮੈਂ ਫਿਰ ਬਣਾਵਾਂਗਾ: I'll make it again."}], "keys": ["ਅੱਜ ਤੂੰ ਚਾਹ ਬਣਾ", "ਪਾਣੀ ਗਰਮ ਕਰ", "ਚਾਹ ਪੱਤੀ", "ਮੇਰਾ ਫ਼ੋਨ", "ਸਾਰਾ ਦੁੱਧ ਬਾਹਰ", "ਮੈਂ ਫਿਰ ਬਣਾਵਾਂਗਾ"]}, {"id": "st14", "t": "ਗੁਆਚਿਆ ਕੁੱਤਾ", "en": "Moti", "after": ["pc7", "pc4d", "pr3", "pr3k"], "focus": "pc7", "long": true, "who": {"N": ["Narrator", "f"], "K": ["Kiran", "f"], "M": ["Uncle", "m"]}, "new": [["ਗੁਆਚ", "lost (ਗੁਆਚ ਗਿਆ: got lost)"], ["ਤਸਵੀਰ", "picture"], ["ਗਲੀ", "lane, street"], ["ਬੁੱਢਾ", "old (of a person)"], ["ਮੋਟਾ", "fat"], ["ਅੰਕਲ", "uncle (to a stranger)"]], "lines": [["N", "ਕਿਰਨ ਕੋਲ ਇੱਕ ਛੋਟਾ ਕੁੱਤਾ ਸੀ। ਉਸ ਦਾ ਨਾਂ ਮੋਤੀ ਸੀ।", "Kiran had a little dog. His name was Moti."], ["N", "ਮੋਤੀ ਬੁੱਢਾ ਸੀ, ਪਰ ਉਸ ਨੂੰ ਰੋਟੀ ਬਹੁਤ ਪਸੰਦ ਸੀ।", "Moti was old, but he loved roti."], ["N", "ਇੱਕ ਦਿਨ ਬਹੁਤ ਮੀਂਹ ਪਿਆ, ਅਤੇ ਦਰਵਾਜ਼ਾ ਖੁੱਲ੍ਹਾ ਸੀ।", "One day it rained a lot, and the door was open."], ["N", "ਜਦੋਂ ਕਿਰਨ ਸਕੂਲ ਤੋਂ ਆਈ, ਮੋਤੀ ਘਰ ਵਿੱਚ ਨਹੀਂ ਸੀ।", "When Kiran came from school, Moti wasn't in the house."], ["K", "ਮੋਤੀ! ਮੋਤੀ! ਤੂੰ ਕਿੱਥੇ ਹੈਂ?", "Moti! Moti! Where are you?"], ["N", "ਕਿਰਨ ਨੇ ਸਾਰੇ ਕਮਰੇ ਦੇਖੇ। ਫਿਰ ਉਹ ਬਾਹਰ ਗਈ।", "Kiran looked in all the rooms. Then she went outside."], ["N", "ਉਸ ਨੇ ਸਾਰੀ ਗਲੀ ਦੇਖੀ, ਪਰ ਮੋਤੀ ਨਹੀਂ ਮਿਲਿਆ।", "She looked all along the lane, but didn't find Moti."], ["N", "ਉਹ ਘਰ ਆਈ ਅਤੇ ਮੋਤੀ ਦੀ ਇੱਕ ਤਸਵੀਰ ਬਣਾਈ।", "She came home and drew a picture of Moti."], ["N", "ਤਸਵੀਰ ਉੱਤੇ ਉਸ ਨੇ ਲਿਖਿਆ: ਮੇਰਾ ਕੁੱਤਾ ਗੁਆਚ ਗਿਆ ਹੈ।", "On the picture she wrote: my dog is lost."], ["N", "ਉਹ ਤਸਵੀਰ ਲੈ ਕੇ ਸਾਰੀਆਂ ਦੁਕਾਨਾਂ ਵਿੱਚ ਗਈ।", "She took the picture to all the shops."], ["N", "ਅਖ਼ੀਰ ਵਿੱਚ ਇੱਕ ਦੁਕਾਨ ਰਹਿ ਗਈ। ਉਹ ਰੋਟੀ ਦੀ ਦੁਕਾਨ ਸੀ।", "In the end one shop was left. It was the roti shop."], ["K", "ਅੰਕਲ ਜੀ, ਕੀ ਤੁਸੀਂ ਇਹ ਕੁੱਤਾ ਦੇਖਿਆ ਹੈ?", "Uncle, have you seen this dog?"], ["M", "ਇਹ ਕੁੱਤਾ? ਹਾਂ! ਪਰ ਇਸ ਦਾ ਨਾਂ ਮੋਤੀ ਨਹੀਂ, ਰਾਜਾ ਹੈ।", "This dog? Yes! But his name isn't Moti, it's Raja."], ["K", "ਰਾਜਾ? ਨਹੀਂ, ਇਹ ਮੇਰਾ ਮੋਤੀ ਹੈ!", "Raja? No, this is my Moti!"], ["M", "ਅੱਛਾ? ਉਹ ਰੋਜ਼ ਇੱਥੇ ਆਉਂਦਾ ਹੈ, ਜਦੋਂ ਤੂੰ ਸਕੂਲ ਵਿੱਚ ਹੁੰਦੀ ਹੈਂ।", "Really? He comes here every day, when you're at school."], ["M", "ਮੈਂ ਉਸ ਨੂੰ ਰੋਜ਼ ਦੋ ਰੋਟੀਆਂ ਦਿੰਦਾ ਹਾਂ।", "I give him two rotis every day."], ["N", "ਦੁਕਾਨ ਦੇ ਪਿੱਛੇ, ਇੱਕ ਗਰਮ ਕੋਨੇ ਵਿੱਚ, ਮੋਤੀ ਸੌਂ ਰਿਹਾ ਸੀ।", "Behind the shop, in a warm corner, Moti was sleeping."], ["N", "ਕਿਰਨ ਹੱਸ ਰਹੀ ਸੀ ਅਤੇ ਰੋ ਵੀ ਰਹੀ ਸੀ।", "Kiran was laughing, and crying too."], ["K", "ਮੋਤੀ, ਹੁਣ ਮੈਨੂੰ ਪਤਾ ਹੈ ਕਿ ਤੂੰ ਇੰਨਾ ਮੋਟਾ ਕਿਉਂ ਹੈਂ!", "Moti, now I know why you're so fat!"], ["N", "ਉਸ ਦਿਨ ਤੋਂ ਬਾਅਦ ਕਿਰਨ ਅਤੇ ਮੋਤੀ ਇਕੱਠੇ ਦੁਕਾਨ ਤੇ ਜਾਂਦੇ ਹਨ।", "Since that day Kiran and Moti go to the shop together."]], "gist": {"q": "What does Kiran discover about her dog?", "a": "He has a second life at a shop", "w": ["He has gone to live in a village", "He belongs to another girl", "He is afraid of the rain"], "why": "The shopkeeper feeds him every day and has his own name for him."}, "qs": [{"q": "What do we learn about Moti at the start?", "a": "He is old and loves roti", "w": ["He is young and loves milk", "He is big and very loud", "He is new to the family"], "at": 1, "why": "ਮੋਤੀ ਬੁੱਢਾ ਸੀ, ਪਰ ਉਸ ਨੂੰ ਰੋਟੀ ਬਹੁਤ ਪਸੰਦ ਸੀ."}, {"q": "When did Kiran notice he was gone?", "a": "When she came from school", "w": ["When it started to rain", "When she woke up", "When she sat down to eat"], "at": 3, "why": "ਜਦੋਂ ਕਿਰਨ ਸਕੂਲ ਤੋਂ ਆਈ."}, {"q": "What did she write on the picture?", "a": "My dog is lost", "w": ["Please feed my dog", "Have you seen Moti?", "Bring my dog home"], "at": 8, "why": "ਮੇਰਾ ਕੁੱਤਾ ਗੁਆਚ ਗਿਆ ਹੈ."}, {"q": "Which shop did she try last?", "a": "The roti shop", "w": ["The sweet shop", "The clothes shop", "The tea shop"], "at": 10, "why": "ਉਹ ਰੋਟੀ ਦੀ ਦੁਕਾਨ ਸੀ."}, {"q": "When does the dog visit the shopkeeper?", "a": "While Kiran is at school", "w": ["Whenever it is raining", "Late in the evening", "On Sunday mornings"], "at": 14, "why": "ਉਹ ਰੋਜ਼ ਇੱਥੇ ਆਉਂਦਾ ਹੈ, ਜਦੋਂ ਤੂੰ ਸਕੂਲ ਵਿੱਚ ਹੁੰਦੀ ਹੈਂ."}, {"q": "Where did she find him?", "a": "In a warm corner behind the shop", "w": ["Out in the lane, in the rain", "Under a table inside the shop", "Asleep beside her own front door"], "at": 16, "why": "ਦੁਕਾਨ ਦੇ ਪਿੱਛੇ, ਇੱਕ ਗਰਮ ਕੋਨੇ ਵਿੱਚ."}, {"q": "Why is Moti fat?", "a": "He is fed in two places", "w": ["He is too old to walk", "He steals from the kitchen", "He sleeps the whole day"], "at": 18, "why": "Two rotis a day at the shop, as well as his food at home."}], "keys": ["ਇੱਕ ਛੋਟਾ ਕੁੱਤਾ", "ਦਰਵਾਜ਼ਾ ਖੁੱਲ੍ਹਾ ਸੀ", "ਮੋਤੀ ਦੀ ਇੱਕ ਤਸਵੀਰ", "ਰੋਟੀ ਦੀ ਦੁਕਾਨ", "ਰੋਜ਼ ਦੋ ਰੋਟੀਆਂ", "ਇਕੱਠੇ ਦੁਕਾਨ ਤੇ"]}, {"id": "st15", "t": "ਵਿਆਹ", "en": "The wedding clothes", "after": ["pc7", "pc4d", "pr3", "pr3k"], "focus": "pc7", "who": {"B": ["Bhabhi", "f"], "R": ["Ravi", "m"]}, "new": [["ਪਾਇਆ", "put on, wore; put in"], ["ਕੁੜਤਾ", "kurta, long shirt"]], "lines": [["B", "ਰਵੀ, ਤੂੰ ਤਿਆਰ ਹੈਂ? ਵਿਆਹ ਛੇ ਵਜੇ ਹੈ!", "Ravi, are you ready? The wedding is at six!"], ["R", "ਨਹੀਂ, ਭਾਬੀ ਜੀ, ਕਿਉਂਕਿ ਮੇਰੇ ਕੱਪੜੇ ਨਹੀਂ ਮਿਲ ਰਹੇ।", "No, Bhabhi ji, because I can't find my clothes."], ["B", "ਜਦੋਂ ਮੈਂ ਸਵੇਰੇ ਦੇਖੇ, ਕੱਪੜੇ ਕੁਰਸੀ ਉੱਤੇ ਸਨ।", "When I saw them this morning, the clothes were on the chair."], ["R", "ਹਾਂ, ਪਰ ਹੁਣ ਕੁਰਸੀ ਉੱਤੇ ਬੱਸ ਇੱਕ ਟੋਪੀ ਹੈ।", "Yes, but now there's only a hat on the chair."], ["B", "ਤੇਰਾ ਛੋਟਾ ਭਰਾ ਕਿੱਥੇ ਹੈ?", "Where's your little brother?"], ["R", "ਉਹ ਬਾਹਰ ਹੈ। ਉਹ ਦੋਸਤਾਂ ਨਾਲ ਖੇਡ ਰਿਹਾ ਹੈ।", "He's outside. He's playing with his friends."], ["B", "ਜੇ ਤੇਰੇ ਕੱਪੜੇ ਇੱਥੇ ਨਹੀਂ ਹਨ, ਤਾਂ ਬਾਰੀ ਤੋਂ ਦੇਖ।", "If your clothes aren't here, then look out of the window."], ["R", "ਓਏ! ਉਸ ਨੇ ਮੇਰਾ ਨਵਾਂ ਕੁੜਤਾ ਪਾਇਆ ਹੈ!", "Hey! He's wearing my new kurta!"], ["B", "ਅਤੇ ਬਾਹਰ ਮੀਂਹ ਪੈ ਰਿਹਾ ਹੈ…", "And it's raining outside…"], ["R", "ਹੁਣ ਮੈਂ ਕੀ ਪਾਵਾਂਗਾ?", "What will I wear now?"], ["B", "ਤੇਰੇ ਭਰਾ ਦਾ ਕੁੜਤਾ ਸਾਫ਼ ਹੈ।", "Your brother's kurta is clean."], ["R", "ਭਾਬੀ ਜੀ, ਉਹ ਦਸ ਸਾਲ ਦਾ ਹੈ!", "Bhabhi ji, he's ten years old!"]], "gist": {"q": "Why isn't Ravi ready?", "a": "Someone has taken his clothes", "w": ["He has torn his new kurta", "He doesn't want to go", "He got the time wrong"], "why": "ਉਸ ਨੇ ਮੇਰਾ ਨਵਾਂ ਕੁੜਤਾ ਪਾਇਆ ਹੈ: he's wearing my new kurta."}, "qs": [{"q": "Where were the clothes this morning?", "a": "On the chair", "w": ["By the window", "In the kitchen", "On the bed"], "at": 2, "why": "ਕੱਪੜੇ ਕੁਰਸੀ ਉੱਤੇ ਸਨ."}, {"q": "What is his little brother doing?", "a": "Playing with friends", "w": ["Getting dressed", "Sleeping in his room", "Eating in the kitchen"], "at": 5, "why": "ਉਹ ਦੋਸਤਾਂ ਨਾਲ ਖੇਡ ਰਿਹਾ ਹੈ."}, {"q": "What makes it even worse?", "a": "It is raining outside", "w": ["The wedding has started", "The kurta is very old", "His shoes are missing too"], "at": 8, "why": "ਬਾਹਰ ਮੀਂਹ ਪੈ ਰਿਹਾ ਹੈ: the kurta is getting wet."}, {"q": "Why can't Ravi wear his brother's kurta?", "a": "It is far too small", "w": ["It is also dirty", "It is the wrong colour", "It is at the shop"], "at": 11, "why": "ਉਹ ਦਸ ਸਾਲ ਦਾ ਹੈ: he's ten years old."}], "keys": ["ਵਿਆਹ ਛੇ ਵਜੇ ਹੈ", "ਕੱਪੜੇ ਨਹੀਂ ਮਿਲ ਰਹੇ", "ਤੇਰਾ ਛੋਟਾ ਭਰਾ", "ਮੇਰਾ ਨਵਾਂ ਕੁੜਤਾ", "ਬਾਹਰ ਮੀਂਹ", "ਦਸ ਸਾਲ ਦਾ ਹੈ"]}, {"id": "st16", "t": "ਔਖੀ ਚੀਜ਼", "en": "A small repair", "after": ["pc7b", "pc7", "pr3", "pr3k"], "focus": "pc7b", "who": {"N": ["Nana ji", "m"], "S": ["Sonia", "f"]}, "new": [["ਬੱਤੀ", "light, lamp"], ["ਗਲੀ", "lane, street"], ["ਬਿਜਲੀ", "electricity"], ["ਬੰਦ", "closed, off"]], "lines": [["S", "ਨਾਨਾ ਜੀ, ਪੱਖਾ ਬੰਦ ਹੋ ਗਿਆ ਹੈ।", "Nana ji, the fan has stopped."], ["N", "ਕੋਈ ਗੱਲ ਨਹੀਂ, ਪੁੱਤ। ਮੈਂ ਠੀਕ ਕਰ ਸਕਦਾ ਹਾਂ।", "No problem, dear. I can fix it."], ["S", "ਤੁਸੀਂ? ਅਸੀਂ ਕਿਸੇ ਨੂੰ ਫ਼ੋਨ ਕਰ ਸਕਦੇ ਹਾਂ…", "You? We could phone someone…"], ["N", "ਨਾ, ਨਾ। ਮੈਨੂੰ ਉਹ ਕੁਰਸੀ ਦੇ ਦੇ।", "No, no. Give me that chair."], ["S", "ਨਾਨਾ ਜੀ, ਤੁਸੀਂ ਡਿੱਗ ਸਕਦੇ ਹੋ!", "Nana ji, you could fall!"], ["N", "ਮੈਂ ਨਹੀਂ ਡਿੱਗਾਂਗਾ। ਦੇਖ, ਇਹ ਖੁੱਲ੍ਹ ਗਿਆ।", "I won't fall. Look, it's come open."], ["S", "ਹੁਣ ਕੀ ਹੋਇਆ?", "What happened now?"], ["N", "ਹੁਣ… ਹੁਣ ਬੱਤੀ ਵੀ ਚਲੀ ਗਈ।", "Now… now the light has gone too."], ["S", "ਨਾਨਾ ਜੀ, ਬਾਹਰ ਦੇਖੋ। ਸਾਰੀ ਗਲੀ ਵਿੱਚ ਬਿਜਲੀ ਨਹੀਂ ਹੈ!", "Nana ji, look outside. There's no power in the whole street!"], ["N", "ਅੱਛਾ! ਪੱਖਾ ਠੀਕ ਸੀ?", "Oh! So the fan was fine?"], ["S", "ਹਾਂ ਜੀ। ਪਰ ਹੁਣ ਤੁਸੀਂ ਪੱਖਾ ਖੋਲ੍ਹ ਦਿੱਤਾ ਹੈ।", "Yes. But now you've taken the fan apart."], ["N", "ਚੱਲ, ਫ਼ੋਨ ਕਰ ਦੇ। ਪਰ ਨਾਨੀ ਜੀ ਨੂੰ ਨਾ ਦੱਸੀਂ!", "All right, make the call. But don't tell Nani ji!"]], "gist": {"q": "What was the real problem?", "a": "There was no electricity", "w": ["The fan was very old", "Someone broke the fan", "The chair wasn't safe"], "why": "ਸਾਰੀ ਗਲੀ ਵਿੱਚ ਬਿਜਲੀ ਨਹੀਂ ਹੈ."}, "qs": [{"q": "What does Sonia suggest?", "a": "Calling someone", "w": ["Buying a new fan", "Opening a window", "Waiting for Nani ji"], "at": 2, "why": "ਅਸੀਂ ਕਿਸੇ ਨੂੰ ਫ਼ੋਨ ਕਰ ਸਕਦੇ ਹਾਂ."}, {"q": "What is Sonia afraid of?", "a": "That he will fall", "w": ["That it will cost a lot", "That the fan will break", "That it will get dark"], "at": 4, "why": "ਤੁਸੀਂ ਡਿੱਗ ਸਕਦੇ ਹੋ: you could fall."}, {"q": "What stops working next?", "a": "The light", "w": ["The phone", "The television", "The kitchen tap"], "at": 7, "why": "ਹੁਣ ਬੱਤੀ ਵੀ ਚਲੀ ਗਈ: now the light has gone too."}, {"q": "Why does he want it kept from Nani ji?", "a": "He broke a fan that was fine", "w": ["He fell off the kitchen chair", "He spent too much money on it", "He forgot to call her earlier"], "at": 11, "why": "ਤੁਸੀਂ ਪੱਖਾ ਖੋਲ੍ਹ ਦਿੱਤਾ ਹੈ: he took apart a working fan."}], "keys": ["ਪੱਖਾ ਬੰਦ ਹੋ ਗਿਆ", "ਉਹ ਕੁਰਸੀ", "ਤੁਸੀਂ ਡਿੱਗ ਸਕਦੇ ਹੋ", "ਬੱਤੀ ਵੀ ਚਲੀ ਗਈ", "ਗਲੀ ਵਿੱਚ ਬਿਜਲੀ ਨਹੀਂ", "ਫ਼ੋਨ ਕਰ ਦੇ"]}, {"id": "st17", "t": "ਬੱਸ ਅੱਡੇ ਤੇ", "en": "At the bus station", "after": ["pl4", "pc7", "pr3", "pr3k"], "focus": "pl4", "who": {"E": ["Announcer", "f"], "J": ["Jas", "m"], "P": ["Preet", "f"]}, "new": [["ਨੰਬਰ", "number"], ["ਛੱਡ", "leave (it)!"], ["ਬੈਗ", "bag"]], "lines": [["E", "ਧਿਆਨ ਦਿਓ ਜੀ। ਛੇ ਵਜੇ ਵਾਲੀ ਦਿੱਲੀ ਦੀ ਬੱਸ ਅੱਜ ਦੇਰ ਨਾਲ ਆਵੇਗੀ।", "Attention please. The six o'clock Delhi bus will be late today."], ["J", "ਓਹੋ, ਇਹ ਸਾਡੀ ਬੱਸ ਹੈ! ਹੁਣ ਕੀ ਕਰੀਏ?", "Oh no, that's our bus! What shall we do now?"], ["P", "ਕੋਈ ਗੱਲ ਨਹੀਂ। ਅਸੀਂ ਚਾਹ ਪੀ ਲੈਂਦੇ ਹਾਂ।", "Never mind. Let's have some tea."], ["J", "ਪਰ ਜੇ ਬੱਸ ਆ ਗਈ, ਤਾਂ?", "But what if the bus comes?"], ["P", "ਦੁਕਾਨ ਇੱਥੇ ਹੀ ਹੈ। ਅਸੀਂ ਸੁਣ ਲਵਾਂਗੇ।", "The shop is right here. We'll hear it."], ["E", "ਧਿਆਨ ਦਿਓ ਜੀ। ਦਿੱਲੀ ਦੀ ਬੱਸ ਹੁਣ ਤਿੰਨ ਨੰਬਰ ਤੋਂ ਚੱਲੇਗੀ।", "Attention please. The Delhi bus will now leave from number three."], ["J", "ਕੀ ਕਿਹਾ? ਮੈਨੂੰ ਸਮਝ ਨਹੀਂ ਆਈ।", "What did it say? I didn't understand."], ["P", "ਬੱਸ ਤਿੰਨ ਨੰਬਰ ਤੋਂ ਜਾਵੇਗੀ। ਚੱਲ, ਚੱਲ!", "The bus will go from number three. Come on, come on!"], ["J", "ਪਰ ਮੇਰੀ ਚਾਹ ਬਹੁਤ ਗਰਮ ਹੈ!", "But my tea is very hot!"], ["P", "ਚਾਹ ਛੱਡ! ਬੱਸ ਜਾ ਰਹੀ ਹੈ!", "Leave the tea! The bus is going!"], ["J", "ਅੱਛਾ, ਬੈਠ ਗਏ। ਪ੍ਰੀਤ… ਸਾਡਾ ਬੈਗ ਕਿੱਥੇ ਹੈ?", "Right, we're on. Preet… where's our bag?"], ["P", "ਬੈਗ? ਬੈਗ ਤਾਂ ਚਾਹ ਕੋਲ ਹੈ!", "The bag? The bag is by the tea!"]], "gist": {"q": "What are they doing?", "a": "Waiting for a bus that is late", "w": ["Meeting a friend off a bus", "Looking for the right town", "Selling tea to passengers"], "why": "ਇਹ ਸਾਡੀ ਬੱਸ ਹੈ: that's our bus, and it's late."}, "qs": [{"q": "What is the first announcement?", "a": "The Delhi bus is late", "w": ["The Delhi bus is full", "The Delhi bus has left", "The Delhi bus is cancelled"], "at": 0, "why": "ਦੇਰ ਨਾਲ ਆਵੇਗੀ: it will come late."}, {"q": "What does Preet suggest?", "a": "Having some tea", "w": ["Taking a taxi", "Going back home", "Calling someone"], "at": 2, "why": "ਅਸੀਂ ਚਾਹ ਪੀ ਲੈਂਦੇ ਹਾਂ."}, {"q": "Where will the bus leave from?", "a": "Number three", "w": ["Number two", "Number six", "Number ten"], "at": 5, "why": "ਤਿੰਨ ਨੰਬਰ ਤੋਂ ਚੱਲੇਗੀ."}, {"q": "What is the problem at the end?", "a": "Their bag is still at the tea shop", "w": ["They are sitting on the wrong bus", "They have lost their tickets", "The bus has gone without them"], "at": 11, "why": "ਬੈਗ ਤਾਂ ਚਾਹ ਕੋਲ ਹੈ: the bag is by the tea."}], "keys": ["ਦਿੱਲੀ ਦੀ ਬੱਸ", "ਚਾਹ ਪੀ ਲੈਂਦੇ ਹਾਂ", "ਤਿੰਨ ਨੰਬਰ ਤੋਂ", "ਮੇਰੀ ਚਾਹ ਬਹੁਤ ਗਰਮ", "ਬੱਸ ਜਾ ਰਹੀ ਹੈ", "ਸਾਡਾ ਬੈਗ"]}, {"id": "st18", "t": "ਪੁਰਾਣੀ ਤਸਵੀਰ", "en": "An old photo", "after": ["ps2b", "pc7", "pr3"], "focus": "ps2b", "who": {"L": ["Lucy", "f"], "D": ["Grandpa", "m"]}, "new": [["ਲੰਮੀ", "tall, long"], ["ਕੰਨ", "ear, ears"], ["ਵਰਗੇ", "like"]], "lines": [["L", "ਦਾਦਾ ਜੀ, ਇਹ ਪੁਰਾਣੀ ਤਸਵੀਰ ਕਿਸ ਦੀ ਹੈ?", "Dada ji, whose is this old photo?"], ["D", "ਇਹ ਸਾਡੇ ਪਰਿਵਾਰ ਦੀ ਹੈ, ਪੁੱਤ। ਇਹ ਮੁੰਡਾ ਦੇਖ।", "It's of our family, dear. Look at this boy."], ["L", "ਇਹ ਛੋਟਾ ਮੁੰਡਾ? ਇਹ ਚਾਚਾ ਜੀ ਹਨ?", "This little boy? Is it Chacha ji?"], ["D", "ਨਹੀਂ। ਚਾਚਾ ਜੀ ਇੱਥੇ ਹਨ, ਦਾਦੀ ਜੀ ਦੇ ਕੋਲ।", "No. Chacha ji is here, next to Dadi ji."], ["L", "ਅਤੇ ਇਹ ਲੰਮੀ ਕੁੜੀ? ਇਹ ਭੂਆ ਜੀ ਹਨ!", "And this tall girl? It's Bhua ji!"], ["D", "ਹਾਂ ਪੁੱਤ, ਠੀਕ। ਉਹ ਉਸ ਦਿਨ ਬਹੁਤ ਰੋਈ ਸੀ।", "Yes, quite right. She cried a lot that day."], ["L", "ਕਿਉਂ? ਕੀ ਹੋਇਆ ਸੀ?", "Why? What had happened?"], ["D", "ਤੇਰੇ ਤਾਇਆ ਜੀ ਨੇ ਉਸ ਦੀ ਸਾਰੀ ਮਿਠਾਈ ਖਾ ਲਈ ਸੀ!", "Your Taya ji had eaten all her sweets!"], ["L", "ਫਿਰ ਇਹ ਛੋਟਾ ਮੁੰਡਾ ਕੌਣ ਹੈ? ਉਹ ਬਹੁਤ ਹੱਸ ਰਿਹਾ ਹੈ।", "Then who is this little boy? He's laughing a lot."], ["D", "ਧਿਆਨ ਨਾਲ ਦੇਖ। ਉਸ ਦੇ ਕੰਨ ਦੇਖ।", "Look carefully. Look at his ears."], ["L", "ਉਸ ਦੇ ਕੰਨ ਮੇਰੇ ਕੰਨਾਂ ਵਰਗੇ ਹਨ… ਇਹ ਮੇਰੇ ਪਿਤਾ ਜੀ ਹਨ!", "His ears are like my ears… it's my dad!"], ["D", "ਹਾਂ! ਅਤੇ ਇਹ ਕੁੱਤਾ ਵੀ ਉਨ੍ਹਾਂ ਦਾ ਸੀ।", "Yes! And this dog was his too."], ["L", "ਪਰ ਪਿਤਾ ਜੀ ਕਹਿੰਦੇ ਹਨ ਕਿ ਘਰ ਵਿੱਚ ਕੁੱਤਾ ਨਹੀਂ ਆਵੇਗਾ!", "But Dad says that no dog is coming into the house!"]], "gist": {"q": "What is Lucy trying to work out?", "a": "Who one boy in the photo is", "w": ["Where the photo was taken", "Who took the family photo", "How old her grandfather is"], "why": "ਇਹ ਛੋਟਾ ਮੁੰਡਾ ਕੌਣ ਹੈ: who is this little boy?"}, "qs": [{"q": "Who is standing next to Grandma?", "a": "Dad's younger brother", "w": ["Dad's elder brother", "Dad's sister", "Dad himself"], "at": 3, "why": "ਚਾਚਾ ਜੀ ਇੱਥੇ ਹਨ, ਦਾਦੀ ਜੀ ਦੇ ਕੋਲ: Chacha ji, the father's younger brother."}, {"q": "Why had Lucy's aunt cried that day?", "a": "Her brother ate her sweets", "w": ["Her brother broke her toy", "The dog ran away from her", "She didn't like the photo"], "at": 7, "why": "ਤਾਇਆ ਜੀ ਨੇ ਉਸ ਦੀ ਸਾਰੀ ਮਿਠਾਈ ਖਾ ਲਈ ਸੀ."}, {"q": "How does Lucy recognise the boy?", "a": "By his ears", "w": ["By his clothes", "By his eyes", "By his dog"], "at": 10, "why": "ਉਸ ਦੇ ਕੰਨ ਮੇਰੇ ਕੰਨਾਂ ਵਰਗੇ ਹਨ."}, {"q": "What will Lucy probably say to her dad?", "a": "You had a dog, so why can't I?", "w": ["You ate all of Bhua ji's sweets!", "You cried a lot in that photo!", "You never told me I had an uncle!"], "at": 12, "why": "ਪਿਤਾ ਜੀ ਕਹਿੰਦੇ ਹਨ ਕਿ ਘਰ ਵਿੱਚ ਕੁੱਤਾ ਨਹੀਂ ਆਵੇਗਾ."}], "keys": ["ਇਹ ਪੁਰਾਣੀ ਤਸਵੀਰ", "ਇਹ ਲੰਮੀ ਕੁੜੀ", "ਸਾਰੀ ਮਿਠਾਈ", "ਇਹ ਛੋਟਾ ਮੁੰਡਾ", "ਮੇਰੇ ਕੰਨਾਂ ਵਰਗੇ", "ਘਰ ਵਿੱਚ ਕੁੱਤਾ ਨਹੀਂ"]}, {"id": "st19", "t": "ਨਾਨੀ ਜੀ ਨਾਲ ਗੱਲ", "en": "A weekly phone call", "after": ["ps5", "pc7b", "pr3", "pr3k"], "focus": "ps5", "who": {"N": ["Nani ji", "f"], "D": ["Dev", "m"]}, "new": [["ਆਪ", "oneself"], ["ਸਪੀਕਰ", "speaker"], ["ਗੋਡੇ", "knees"]], "lines": [["N", "ਦੇਵ ਪੁੱਤ, ਬਹੁਤ ਦਿਨਾਂ ਬਾਅਦ ਫ਼ੋਨ ਕੀਤਾ!", "Dev dear, you've called after so many days!"], ["D", "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ, ਨਾਨੀ ਜੀ। ਮਾਫ਼ ਕਰੋ, ਬਹੁਤ ਕੰਮ ਸੀ।", "Sat sri akal, Nani ji. Sorry, I had a lot of work."], ["N", "ਕੋਈ ਗੱਲ ਨਹੀਂ। ਰੋਟੀ ਖਾ ਲਈ?", "Never mind. Have you eaten?"], ["D", "ਹਾਂ ਜੀ, ਮੈਂ ਆਪ ਬਣਾਈ ਸੀ।", "Yes, I made it myself."], ["N", "ਤੂੰ ਆਪ? ਵਾਹ! ਅਤੇ ਤੇਰੀ ਪੰਜਾਬੀ ਵੀ ਬਹੁਤ ਚੰਗੀ ਹੋ ਗਈ ਹੈ!", "You yourself? Wow! And your Punjabi has got very good too!"], ["D", "ਮੈਂ ਰੋਜ਼ ਸਿੱਖ ਰਿਹਾ ਹਾਂ। ਤੁਹਾਡੇ ਗੋਡੇ ਹੁਣ ਕਿਵੇਂ ਹਨ?", "I'm learning every day. How are your knees now?"], ["N", "ਬੱਸ, ਠੰਢ ਵਿੱਚ ਦੁਖਦੇ ਹਨ। ਪਰ ਮੈਂ ਰੋਜ਼ ਬਾਹਰ ਜਾਂਦੀ ਹਾਂ।", "Well, they hurt in the cold. But I go out every day."], ["D", "ਚੰਗੀ ਗੱਲ ਹੈ। ਨਾਨੀ ਜੀ, ਮੈਂ ਅਗਲੇ ਮਹੀਨੇ ਪੰਜਾਬ ਆ ਰਿਹਾ ਹਾਂ।", "That's good. Nani ji, I'm coming to Punjab next month."], ["N", "ਸੱਚ? ਕਿੰਨੇ ਦਿਨ ਰਹੇਂਗਾ?", "Really? How many days will you stay?"], ["D", "ਦੋ ਹਫ਼ਤੇ। ਪਰ ਮਾਂ ਨੂੰ ਨਾ ਦੱਸਿਓ। ਉਨ੍ਹਾਂ ਨੂੰ ਨਹੀਂ ਪਤਾ।", "Two weeks. But don't tell Mum. She doesn't know."], ["N", "ਕਿਉਂ? ਤੇਰੀ ਮਾਂ ਤਾਂ ਇੱਥੇ ਹੀ ਬੈਠੀ ਹੈ!", "Why? Your mum is sitting right here!"], ["D", "ਓਹੋ, ਨਾਨੀ ਜੀ! ਫ਼ੋਨ ਸਪੀਕਰ ਤੇ ਹੈ?", "Oh no, Nani ji! Is the phone on speaker?"], ["N", "ਹਾਂ ਪੁੱਤ। ਉਹ ਹੁਣ ਹੱਸ ਵੀ ਰਹੀ ਹੈ ਅਤੇ ਰੋ ਵੀ ਰਹੀ ਹੈ।", "Yes dear. Now she's laughing and crying too."]], "gist": {"q": "What happens in this call?", "a": "A surprise is given away", "w": ["A visit has to be cancelled", "An argument is settled", "A birthday is forgotten"], "why": "Mum hears his secret plan."}, "qs": [{"q": "Why hasn't Dev called lately?", "a": "He had a lot of work", "w": ["He was ill at home", "He lost his phone", "He was in Punjab"], "at": 1, "why": "ਬਹੁਤ ਕੰਮ ਸੀ: there was a lot of work."}, {"q": "What does Nani ji praise?", "a": "His Punjabi", "w": ["His new job", "His new house", "His voice"], "at": 4, "why": "ਤੇਰੀ ਪੰਜਾਬੀ ਵੀ ਬਹੁਤ ਚੰਗੀ ਹੋ ਗਈ ਹੈ."}, {"q": "When do her knees hurt?", "a": "In the cold", "w": ["In the morning", "When she walks", "When she sits"], "at": 6, "why": "ਠੰਢ ਵਿੱਚ ਦੁਖਦੇ ਹਨ."}, {"q": "How long will Dev stay?", "a": "Two weeks", "w": ["Two days", "One week", "A month"], "at": 9, "why": "ਦੋ ਹਫ਼ਤੇ: two weeks."}, {"q": "How does his mother feel?", "a": "Moved and happy", "w": ["Angry and hurt", "Worried and tired", "Bored and sleepy"], "at": 12, "why": "ਹੱਸ ਵੀ ਰਹੀ ਹੈ ਅਤੇ ਰੋ ਵੀ ਰਹੀ ਹੈ: laughing and crying."}], "keys": ["ਬਹੁਤ ਦਿਨਾਂ ਬਾਅਦ ਫ਼ੋਨ", "ਮੈਂ ਆਪ ਬਣਾਈ ਸੀ", "ਤੁਹਾਡੇ ਗੋਡੇ", "ਅਗਲੇ ਮਹੀਨੇ ਪੰਜਾਬ", "ਮਾਂ ਨੂੰ ਨਾ ਦੱਸਿਓ", "ਫ਼ੋਨ ਸਪੀਕਰ ਤੇ ਹੈ"]}, {"id": "st20", "t": "ਦਾਦਾ ਜੀ ਦੀ ਚਿੱਠੀ", "en": "A letter in a book", "after": ["ps6", "pl5", "pc7b", "pr3", "pr3k"], "focus": "ps6", "long": true, "who": {"N": ["Narrator", "m"], "A": ["Anu", "f"], "B": ["Mr Bains", "m"]}, "new": [["ਰੁੱਖ", "tree"], ["ਸ਼ਬਦ", "word, words"], ["ਬਾਬਾ", "old man (respectful)"], ["ਹੇਠਾਂ", "under"], ["ਵਰਗੀਆਂ", "like"]], "lines": [["N", "ਅਨੂ ਦੇ ਦਾਦਾ ਜੀ ਨੂੰ ਕਿਤਾਬਾਂ ਬਹੁਤ ਪਸੰਦ ਸਨ।", "Anu's grandfather loved books."], ["N", "ਜਦੋਂ ਦਾਦਾ ਜੀ ਨਹੀਂ ਰਹੇ, ਉਨ੍ਹਾਂ ਦੀਆਂ ਕਿਤਾਬਾਂ ਅਨੂ ਨੂੰ ਮਿਲ ਗਈਆਂ।", "When he passed away, Anu got his books."], ["N", "ਇੱਕ ਪੁਰਾਣੀ ਕਿਤਾਬ ਵਿੱਚ ਇੱਕ ਚਿੱਠੀ ਸੀ।", "In one old book there was a letter."], ["N", "ਚਿੱਠੀ ਪੰਜਾਬੀ ਵਿੱਚ ਸੀ, ਅਤੇ ਅਨੂ ਨੂੰ ਪੰਜਾਬੀ ਪੜ੍ਹਨੀ ਨਹੀਂ ਆਉਂਦੀ ਸੀ।", "The letter was in Punjabi, and Anu couldn't read Punjabi."], ["N", "ਉਸ ਨੇ ਮਾਂ ਨੂੰ ਨਹੀਂ ਦੱਸਿਆ। ਉਸ ਨੇ ਆਪ ਪੰਜਾਬੀ ਸਿੱਖੀ।", "She didn't tell her mother. She learnt Punjabi herself."], ["N", "ਪਹਿਲਾਂ ਬਹੁਤ ਔਖਾ ਸੀ, ਪਰ ਛੇ ਮਹੀਨੇ ਬਾਅਦ ਉਹ ਚਿੱਠੀ ਪੜ੍ਹ ਸਕਦੀ ਸੀ।", "At first it was very hard, but after six months she could read the letter."], ["N", "ਚਿੱਠੀ ਵਿੱਚ ਬੱਸ ਤਿੰਨ ਸ਼ਬਦ ਸਨ: ਅੰਬ ਦੇ ਹੇਠਾਂ।", "There were only three words in the letter: under the mango tree."], ["A", "ਅੰਬ ਦੇ ਹੇਠਾਂ? ਇਸ ਦਾ ਕੀ ਮਤਲਬ ਹੈ?", "Under the mango tree? What does that mean?"], ["N", "ਅਗਲੇ ਸਾਲ ਅਨੂ ਦਾਦਾ ਜੀ ਦੇ ਪਿੰਡ ਗਈ।", "The next year Anu went to her grandfather's village."], ["N", "ਪੁਰਾਣਾ ਘਰ ਬੰਦ ਸੀ, ਪਰ ਘਰ ਦੇ ਪਿੱਛੇ ਅੰਬ ਦਾ ਇੱਕ ਵੱਡਾ ਰੁੱਖ ਸੀ।", "The old house was shut, but behind it was a big mango tree."], ["N", "ਰੁੱਖ ਦੇ ਹੇਠਾਂ ਇੱਕ ਬਾਬਾ ਜੀ ਬੈਠੇ ਸਨ।", "Under the tree sat an old man."], ["B", "ਪੁੱਤ, ਤੂੰ ਕੌਣ ਹੈਂ? ਤੇਰੀਆਂ ਅੱਖਾਂ ਮੇਰੇ ਦੋਸਤ ਵਰਗੀਆਂ ਹਨ।", "Who are you, dear? Your eyes are like my friend's."], ["A", "ਮੇਰੇ ਦਾਦਾ ਜੀ ਇੱਥੇ ਰਹਿੰਦੇ ਸਨ। ਕੀ ਇਹ ਚਿੱਠੀ ਤੁਸੀਂ ਲਿਖੀ ਸੀ?", "My grandfather used to live here. Did you write this letter?"], ["N", "ਬਾਬਾ ਜੀ ਨੇ ਚਿੱਠੀ ਦੇਖੀ ਅਤੇ ਬਹੁਤ ਹੱਸੇ।", "The old man looked at the letter and laughed a lot."], ["B", "ਹਾਂ! ਜਦੋਂ ਅਸੀਂ ਛੋਟੇ ਸੀ, ਅਸੀਂ ਰੋਜ਼ ਸਕੂਲ ਤੋਂ ਬਾਅਦ ਇੱਥੇ ਮਿਲਦੇ ਸੀ।", "Yes! When we were small, we used to meet here every day after school."], ["B", "ਇਹ ਚਿੱਠੀ ਮੈਂ ਉਸ ਨੂੰ ਸਕੂਲ ਵਿੱਚ ਦਿੱਤੀ ਸੀ।", "I gave him this letter at school."], ["A", "ਅਤੇ ਉਨ੍ਹਾਂ ਨੇ ਸਾਰੀ ਉਮਰ ਰੱਖੀ!", "And he kept it all his life!"], ["N", "ਬਾਬਾ ਜੀ ਕੁਝ ਨਹੀਂ ਬੋਲੇ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਅੱਖਾਂ ਵਿੱਚ ਪਾਣੀ ਸੀ।", "The old man said nothing. There were tears in his eyes."], ["B", "ਬੈਠ ਜਾ, ਪੁੱਤ। ਮੈਂ ਤੈਨੂੰ ਤੇਰੇ ਦਾਦਾ ਜੀ ਦੀਆਂ ਗੱਲਾਂ ਦੱਸਾਂਗਾ।", "Sit down, dear. I'll tell you about your grandfather."], ["N", "ਉਸ ਦਿਨ ਅਨੂ ਨੇ ਬਹੁਤ ਕਹਾਣੀਆਂ ਸੁਣੀਆਂ, ਅਤੇ ਇੱਕ ਮਿੱਠਾ ਅੰਬ ਵੀ ਖਾਧਾ।", "That day Anu heard many stories, and ate a sweet mango too."]], "gist": {"q": "What did the letter lead Anu to?", "a": "Her grandfather's old friend", "w": ["A box of family money", "Her grandfather's first house key", "A cousin she had never met"], "why": "The old man under the tree had written it as a boy."}, "qs": [{"q": "What was Anu's problem with the letter?", "a": "She couldn't read Punjabi", "w": ["It was torn in two pieces", "Her mother had hidden it", "The ink was too old to see"], "at": 3, "why": "ਅਨੂ ਨੂੰ ਪੰਜਾਬੀ ਪੜ੍ਹਨੀ ਨਹੀਂ ਆਉਂਦੀ ਸੀ."}, {"q": "How long did she study before she could read it?", "a": "Six months", "w": ["Three months", "One month", "One year"], "at": 5, "why": "ਛੇ ਮਹੀਨੇ ਬਾਅਦ: after six months."}, {"q": "How long was the letter?", "a": "Three words", "w": ["Three lines", "One page", "Six words"], "at": 6, "why": "ਬੱਸ ਤਿੰਨ ਸ਼ਬਦ ਸਨ: there were only three words."}, {"q": "Where was the mango tree?", "a": "Behind the old house", "w": ["In front of the school", "Out in the fields", "Next to the road"], "at": 9, "why": "ਘਰ ਦੇ ਪਿੱਛੇ: behind the house."}, {"q": "What did the old man notice about Anu?", "a": "Her eyes", "w": ["Her voice", "Her name", "Her clothes"], "at": 11, "why": "ਤੇਰੀਆਂ ਅੱਖਾਂ ਮੇਰੇ ਦੋਸਤ ਵਰਗੀਆਂ ਹਨ."}, {"q": "What did the letter really mean?", "a": "Meet me here after school", "w": ["Something is buried here", "Don't forget your village", "Look after this old tree"], "at": 14, "why": "ਅਸੀਂ ਰੋਜ਼ ਸਕੂਲ ਤੋਂ ਬਾਅਦ ਇੱਥੇ ਮਿਲਦੇ ਸੀ."}, {"q": "Why was there water in his eyes?", "a": "His friend had kept the letter", "w": ["The sun was in his eyes", "He had lost the letter", "Anu was going home so soon"], "at": 17, "why": "ਉਨ੍ਹਾਂ ਨੇ ਸਾਰੀ ਉਮਰ ਰੱਖੀ: he kept it all his life."}], "keys": ["ਇੱਕ ਚਿੱਠੀ", "ਆਪ ਪੰਜਾਬੀ ਸਿੱਖੀ", "ਅੰਬ ਦੇ ਹੇਠਾਂ", "ਦਾਦਾ ਜੀ ਦੇ ਪਿੰਡ", "ਇੱਕ ਬਾਬਾ ਜੀ", "ਬਹੁਤ ਕਹਾਣੀਆਂ ਸੁਣੀਆਂ"]}];
// stories.js: listening stories (references/stories.md). build.py puts STORIES (the course's stories.json) in front of this file.
// Two ways to listen, the learner's pick each time: 'end' = the whole story, then what it was about and the questions;
// 'go' = it pauses after each deciding line, asks, and carries on, with what it was about last. No text until the end, then read along. A story opens once its
// lessons are learned; the Learn page offers the unheard one closest to what was learned last. Results live in S.st, which syncs.
const ST_XP=3;   // our choice: a first listen with its questions takes about four minutes; hearing it again pays nothing
const stLast=id=>[id,...((typeof TSPLIT!=='undefined'&&TSPLIT[id])||[])].filter(x=>TOP[x]);
const stOpen=s=>(s.after||[]).every(id=>{const p=stLast(id);return p.length&&p.every(learned)});
const stClip=(s,i)=>`audio/stories/${s.id}_${i}.mp3`;
const stHas=s=>typeof STORY_SRC==='function'||s.lines.every((_,i)=>LG_HAVE.has(stClip(s,i)));
const stAll=()=>(typeof STORIES!=='undefined'?STORIES:[]).filter(stHas);
const stFresh=s=>Math.max(0,...stLast(s.focus).map(id=>S.t[id]?.last||0));
// Retelling: from the day after a story was heard, it can be heard (or read) again and told in the learner's own words, spoken or typed, then compared with the original.
// Nothing is marked and it pays nothing. S.st[id].rt = when it was last retold. The least recently retold comes first.
const stDay=t=>new Date(t).toLocaleDateString('sv');
function stTell(){const st=S.st||{};return stAll().filter(s=>st[s.id]&&stDay(st[s.id].t)<stDay(Date.now())&&(!st[s.id].rt||stDay(st[s.id].rt)<stDay(Date.now()))).sort((a,b)=>(st[a.id].rt||0)-(st[b.id].rt||0)||st[b.id].t-st[a.id].t)[0]||null}
// prompts for it, in story order: a short piece (four words at most, our choice) of each line a question turned on, unless the story brings its own (keys)
function stKeys(s){if(s.keys)return s.keys;const cut=t=>{const p=t.split(/[,.?!।॥;:、。！？…"“”]+/).map(x=>x.trim()).filter(Boolean).map(x=>x.split(/\s+/)).sort((a,b)=>b.length-a.length)[0]||[];let w=p.slice(-4);while(p.length>4&&w.length>2&&[...w[0]].length<3)w=w.slice(1);return w.length>1?w.join(' '):''};   // a cut never starts on a stray particle
  return [...new Set([...new Set(s.qs.map(q=>q.at))].filter(i=>i>=0).sort((a,b)=>a-b).map(i=>cut(s.lines[i][1])).filter(Boolean))].slice(0,6)}
// the next story to offer: open, not heard yet, its focus learned or reviewed most recently
function stNext(){const st=S.st||{};return stAll().filter(s=>!st[s.id]&&stOpen(s)).sort((a,b)=>stFresh(b)-stFresh(a))[0]||null}
(()=>{
if(typeof document==='undefined'||!document.head)return;
const esc=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
document.head.insertAdjacentHTML('beforeend',`<style>
#stdlg{width:min(720px,100vw);max-width:100vw;height:min(100dvh,860px);max-height:100dvh;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);padding:16px;box-sizing:border-box;overflow-y:auto}
#stdlg::backdrop{background:#000b}#stdlg h3{margin:.3em 0;font-size:24px}#stdlg .sttop{display:flex;justify-content:space-between;align-items:center;gap:8px}
@media(max-width:600px){#stdlg{border:0;border-radius:0;height:100dvh;width:100vw;padding:calc(12px + env(safe-area-inset-top)) 14px calc(14px + env(safe-area-inset-bottom))}}
.stplay{text-align:center;margin:9vh 0 4vh}.stwho{font-size:22px;min-height:1.6em;font-weight:700}.stdots{display:flex;gap:5px;justify-content:center;flex-wrap:wrap;margin:18px 0}.stdots i{width:9px;height:9px;border-radius:50%;background:var(--line)}.stdots i.on{background:var(--acc)}
.stgo{width:100%;min-height:56px;font-size:1.05em;margin-top:14px}.stln{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-top:1px solid var(--line)}.stln .btn{min-width:48px;min-height:48px;padding:4px}.stln .sx{flex:1;font-size:1.15em;line-height:1.6;min-width:0;overflow-wrap:anywhere}.stln .note{display:block;font-size:14px}.stln.key{border-left:3px solid var(--acc);padding-left:10px}.stln.now .sx{color:var(--acc)}
.stwd{cursor:pointer;border-bottom:1px dotted var(--mut)}#stdlg .stg{color:var(--acc);font-size:16px}#stdlg .stg:empty{display:none}
#stdlg .opts{display:grid;gap:10px;margin:12px 0}#stdlg .opt{min-height:52px}#stdlg .opt.ok{border-color:var(--good)}#stdlg .opt.no{border-color:var(--bad)}
.stkey{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.stkey>span{border:1px solid var(--line);border-radius:8px;padding:6px 10px;font-size:1.1em}#stdlg textarea{width:100%;min-height:9em;box-sizing:border-box;font:inherit;font-size:1.15em;line-height:1.6}#stdlg [data-st=mic].on{border-color:var(--acc);color:var(--acc)}.stme{font-size:1.15em;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}
.stw td{padding:8px;border-bottom:1px solid var(--line)}.stw{width:100%;border-collapse:collapse}
</style>`);
let D=null,c=null,MR=null;
const md=()=>{try{return localStorage.getItem('st-mode')==='go'?'go':'end'}catch(e){return 'end'}};
const A=new Audio();A.preload='auto';let run=0,tm=0;   // one player for the whole story: iOS only lets an element play that a tap has started
const src=(s,i)=>typeof STORY_SRC==='function'?STORY_SRC(s,i):stClip(s,i);
const micOff=()=>{const r=MR;MR=null;if(r)try{r.stop()}catch(e){}};
function stop(){micOff();run++;clearTimeout(tm);A.onended=A.onerror=null;A.pause()}
// play lines from..to; step(i) as each starts, end() after the last; bad() if a clip can't be played
function play(from,to,step,end,bad){stop();const me=run;let i=from;
  const one=()=>{if(me!==run)return;if(i>to){end&&end();return}step&&step(i);A.src=src(c.s,i);A.playbackRate=A.defaultPlaybackRate=c.rate;A.preservesPitch=true;
    A.onended=()=>{if(me!==run)return;i++;tm=setTimeout(one,i>to?150:450)};const no=e=>{if(me!==run||e&&e.name==='AbortError')return;stop();bad&&bad()};A.onerror=()=>no();A.play().catch(no)};one()}
// tap a word in the read-along for its meaning: the story's own new words, the glossary (build.py), then the word lists
const wd=w=>{const k=w.normalize('NFC'),n=(c.s.new||[]).find(x=>x[0].normalize('NFC')===k);if(n)return n[1];if(typeof STORY_GLOSS!=='undefined'&&STORY_GLOSS[k])return STORY_GLOSS[k];try{const x=(lgSources().get(k)||[])[0];return x?x[1]:''}catch(e){return ''}};
const words=t=>esc(t).replace(/[\p{L}\p{M}\u200c\u200d]+/gu,w=>wd(w)?`<span class="stwd" data-st="word" data-w="${w}">${w}</span>`:w);
const who=i=>{const w=c.s.who[c.s.lines[i][0]];return w?w[0]:''};
const line=(i,o={})=>{const [,t,en]=c.s.lines[i];return `<div class="stln${o.key?' key':''}" data-l="${i}"><button type="button" class="btn ghost" data-st="line" data-i="${i}" aria-label="Play line ${i+1}">▶</button><div class="sx"><span class="note">${esc(who(i))}</span>${LG.sc(c.ph==='text'?words(t):esc(t))}<span class="note stg" role="status"></span><span class="note" ${o.en||c.en?'':'hidden'}>${esc(en)}</span></div></div>`};
function open(id,tell){const s=stAll().find(x=>x.id===id);if(!s)return;if(typeof lgStop==='function')lgStop();
  if(!D){D=document.createElement('dialog');D.id='stdlg';D.setAttribute('aria-label','Listening story');document.body.append(D);D.addEventListener('click',click);D.addEventListener('close',()=>{stop();c=null;if(typeof render==='function'&&!cur)render()});
    D.addEventListener('keydown',e=>{if(!c||e.ctrlKey||e.metaKey||e.altKey)return;if(/^[1-4]$/.test(e.key)&&c.q&&!c.done){const b=D.querySelectorAll('.opt')[+e.key-1];if(b){e.preventDefault();b.click()}}})}
  c={s,ph:tell?'again':'intro',mode:'end',rate:1,k:-1,ok:0,res:[],en:false,pos:-1,qs:[],tell:!!tell,tx:''};draw();if(!D.open)D.showModal()}
// question order: the gist first when everything was heard, last when the questions come along the way
const order=()=>{const g={...c.s.gist,at:-1},q=[...c.s.qs].sort((a,b)=>a.at-b.at);return c.mode==='go'?[...q,g]:[g,...q]};
const Q=()=>c.qs[c.k];
function ask(){const q=Q();c.ph='ask';c.done=false;c.pick=null;c.w1=null;c.q=q;c.ch=shuf([q.a,...q.w]);draw()}
function draw(foc='.stgo'){const s=c.s,top=`<div class="sttop"><span class="note">${c.ph==='ask'?`${c.k+1} of ${c.qs.length}`:'Story'}</span><button type="button" class="btn ghost" data-st="close">Close</button></div>`;let h='';
  if(c.ph==='intro')h=`<h3>${LG.sc(esc(s.t))}</h3><p>${esc(s.en)}</p>${s.new&&s.new.length?`<table class="stw">${s.new.map(([w,m])=>`<tr><td style="font-size:1.25em">${LG.sc(esc(w))}</td><td class="note">${esc(LG.rom?LG.rom(w):'')}</td><td>${esc(m)}</td></tr>`).join('')}</table>`:''}${['end','go'].sort((a,b)=>(a===md())?-1:(b===md())?1:0).map((m,i)=>`<button type="button" class="btn ${i?'ghost':'go'} stgo" data-st="mode" data-m="${m}">▶ ${m==='end'?'Questions at the end':'Questions as you go'}</button>`).join('')}`;
  else if(c.ph==='again')h=`<h3>${LG.sc(esc(s.t))}</h3><p>${esc(s.en)}</p><button type="button" class="btn go stgo" data-st="listen">▶ Listen</button><button type="button" class="btn ghost stgo" data-st="read">Read</button>`;
  else if(c.ph==='tell')h=`<h3>Retell it in your own words</h3><div class="stkey">${stKeys(s).map(k=>`<span>${LG.sc(esc(k))}</span>`).join('')}</div><textarea id="sttx" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" writingsuggestions="false" lang="${LG.bcp}" aria-label="Your version">${esc(c.tx)}</textarea><div class="row">${globalThis.vxTell&&vxTell()?'<button type="button" class="btn" data-st="mic" aria-label="Say it" aria-pressed="false">🎤</button>':''}<button type="button" class="btn ghost" data-st="listen">▶ Listen again</button></div><button type="button" class="btn go stgo" data-st="compare">Compare</button>`;
  else if(c.ph==='listen')h=`<div class="stplay"><div class="stwho" aria-live="off"></div><div class="stdots" aria-hidden="true">${s.lines.map(()=>'<i></i>').join('')}</div><div class="row" style="justify-content:center"><button type="button" class="btn ghost" data-st="back">Back a line</button><button type="button" class="btn" data-st="pause">Pause</button><button type="button" class="btn ghost" data-st="slow" aria-pressed="${c.rate<1}">${c.rate<1?'Normal speed':'Slower'}</button></div><p class="note" id="stbad" role="status"></p></div>`;
  else if(c.ph==='ready')h=`<div class="stplay"><button type="button" class="btn go stgo" data-st="${c.tell?'tell':'ask'}">${c.tell?'Retell':'Answer'}</button><button type="button" class="btn ghost stgo" data-st="listen">Listen again</button></div>`;
  else if(c.ph==='ask'){const q=c.q;h=`<h3 tabindex="-1">${esc(q.q)}</h3><div class="opts">${c.ch.map((x,j)=>`<button type="button" class="opt${c.done?x===q.a?' ok':x===c.pick||x===c.w1?' no':'':x===c.w1?' no':''}" data-st="opt" data-j="${j}" ${c.done||x===c.w1?'disabled':''}><kbd>${j+1}</kbd>${esc(x)}</button>`).join('')}</div>`+
    (c.done?`<div class="fb ${c.pick===q.a&&!c.w1?'ok':'no'}" role="status"><h4>${c.pick!==q.a?'Not quite':c.w1?'Right, second try':'Right'}</h4>${q.at>=0?line(q.at,{en:1}):''}<div>${esc(q.why)}</div></div><button type="button" class="btn go stgo" data-st="next">${c.k+1>=c.qs.length?'Read along':c.mode==='go'&&c.qs[c.k+1].at>c.pos||c.mode==='go'&&c.pos<s.lines.length-1&&c.qs[c.k+1].at<0?'Carry on':'Next'}</button>`:`<button type="button" class="btn ghost" data-st="listen">▶ Listen again</button>`)}
  else if(c.ph==='text'){const miss=new Set(c.res.filter(r=>!r.ok&&r.at>=0).map(r=>r.at));h=`${c.tell?c.told?`<h3>Your version</h3><p class="stme">${esc(c.tx)||'🗣'}</p><h3>The story</h3>`:`<h3>${LG.sc(esc(s.t))}</h3>`:`<h3>${c.ok} of ${s.qs.length+1} right</h3>`}<div class="row"><button type="button" class="btn" data-st="all">▶ Play all</button><button type="button" class="btn ghost" data-st="en" aria-pressed="${c.en}">${c.en?'Hide English':'Show English'}</button></div><div style="margin-top:12px">${s.lines.map((_,i)=>line(i,{key:miss.has(i)})).join('')}</div><button type="button" class="btn go stgo" data-st="${c.tell&&!c.told?'tell':'close'}">${c.tell&&!c.told?'Retell':'Done'}</button>`}
  D.innerHTML=top+h;D.scrollTop=0;const f=D.querySelector(c.ph==='ask'&&!c.done?'h3':foc);if(f)f.focus({preventScroll:true})}
function listen(from=0){if(c.ph!=='listen'){c.ph='listen';draw('[data-st=pause]')}const bt=D.querySelector('[data-st=pause]');bt.textContent='Pause';c.on=true;
  const last=c.s.lines.length-1,nx=c.mode==='go'?c.qs[c.k+1]:null,to=c.back!=null?c.back:nx&&nx.at>=0?Math.max(from,nx.at):last;
  play(from,to,i=>{c.pos=i;D.querySelector('.stwho').textContent=who(i);D.querySelectorAll('.stdots i').forEach((x,j)=>x.classList.toggle('on',j<=i))},
    ()=>{c.on=false;c.back=null;if(c.q&&!c.done){c.ph='ask';draw()}else if(c.mode==='go'){c.k++;ask()}else{c.ph='ready';draw()}},
    ()=>{c.on=false;bt.textContent='Play';D.querySelector('#stbad').textContent="This clip didn't play. Check your connection, then press Play."})}
function finish(){const t=S.st=S.st||{},o=t[c.s.id],tot=c.s.qs.length+1;t[c.s.id]={t:Date.now(),n:(o?.n||0)+1,ok:Math.max(o?.ok||0,c.ok),tot,m:c.mode,...(o?.rt?{rt:o.rt}:{})};
  if(!o)addLog('story',c.s.id,c.ok,ST_XP);save();if(typeof header==='function')header();c.q=null;c.ph='text';draw()}
// speak into the box: the device's own recognition, one phrase after another until the button is tapped again or nothing more is said. The text can be edited
function mic(b){if(MR){micOff();return}const SR=globalThis.vxTell&&vxTell(),t=D.querySelector('#sttx');if(!SR||!t)return;stop();
  const off=()=>{b.classList.remove('on');b.setAttribute('aria-pressed','false')},go=()=>{const r=new SR(),was=t.value.trim();let got=0;MR=r;r.lang=LG.bcp;r.interimResults=true;
    r.onresult=e=>{if(!t.isConnected)return;got=1;t.value=(was?was+' ':'')+[...e.results].map(x=>x[0].transcript).join(' ').trim()};
    r.onerror=e=>{if(e.error==='not-allowed')t.placeholder='microphone blocked: type it';got=0};
    r.onend=()=>{if(MR===r&&got&&t.isConnected){go();return}if(MR===r)MR=null;off()};
    b.classList.add('on');b.setAttribute('aria-pressed','true');try{r.start()}catch(x){MR=null;off()}};go()}
function click(e){const b=e.target.closest('[data-st]');if(!b||!c)return;const a=b.dataset.st;{const t=D.querySelector('#sttx');if(t)c.tx=t.value}
  if(a==='mic'){mic(b);return}
  if(a==='read'){stop();c.ph='text';draw();return}
  if(a==='tell'){stop();c.on=false;c.ph='tell';draw('#sttx');return}
  if(a==='compare'){stop();c.tx=c.tx.trim();c.told=true;c.en=false;c.ph='text';const o=(S.st||{})[c.s.id];if(o){o.rt=Date.now();save()}draw('h3');return}
  if(a==='close'){D.close();return}
  if(a==='mode'){c.mode=b.dataset.m;try{localStorage.setItem('st-mode',c.mode)}catch(e){}c.qs=order();c.k=-1;listen(0);return}
  if(a==='listen'){if(c.q&&!c.done&&c.mode==='go')c.back=c.pos;listen(0);return}   // hear it again: only as far as it had got
  if(a==='pause'){if(c.on){stop();c.on=false;b.textContent='Play'}else listen(Math.max(0,c.pos));return}
  if(a==='back'){listen(Math.max(0,c.pos-1));return}
  if(a==='slow'){c.rate=c.rate<1?1:.8;A.playbackRate=c.rate;b.textContent=c.rate<1?'Normal speed':'Slower';b.setAttribute('aria-pressed',c.rate<1);return}
  if(a==='ask'){stop();c.k++;ask();return}
  if(a==='opt'){if(c.done)return;stop();const x=c.ch[+b.dataset.j];if(x===c.w1)return;if(x!==c.q.a&&!c.w1&&c.q.at>=0){c.w1=x;draw();play(c.q.at,c.q.at);return}   // a miss: hear the line that settles it, then one more go (only the first answer counts)
    c.pick=x;c.done=true;const ok=x===c.q.a&&!c.w1;if(ok)c.ok++;c.res.push({ok,at:c.q.at});draw();return}
  if(a==='next'){stop();if(c.k+1>=c.qs.length){finish();return}const n=c.qs[c.k+1];if(c.mode==='go'&&c.pos<c.s.lines.length-1&&(n.at>c.pos||n.at<0)){c.q=null;listen(c.pos+1)}else{c.k++;ask()}return}
  if(a==='word'){const g=b.closest('.sx').querySelector('.stg');D.querySelectorAll('.stg').forEach(x=>{if(x!==g)x.textContent=''});const h=`${b.dataset.w} · ${wd(b.dataset.w)}`;g.textContent=g.textContent===h?'':h;return}
  if(a==='line'){const i=+b.dataset.i;mark(i);play(i,i,null,()=>mark(-1),()=>mark(-1));return}
  if(a==='all'){if(c.on){stop();c.on=false;mark(-1);b.textContent='▶ Play all';return}c.on=true;b.textContent='Stop';const off=()=>{c.on=false;mark(-1);b.textContent='▶ Play all'};play(0,c.s.lines.length-1,mark,off,off);return}
  if(a==='en'){c.en=!c.en;b.textContent=c.en?'Hide English':'Show English';b.setAttribute('aria-pressed',c.en);D.querySelectorAll('.stln .sx>.note:last-child').forEach(x=>x.hidden=!c.en)}}
function mark(i){if(D)D.querySelectorAll('.stln').forEach(x=>x.classList.toggle('now',+x.dataset.l===i))}
const card=(s,n)=>{const r=(S.st||{})[s.id];return `<button class="task" data-story="${s.id}"><span class="th"><span class="tt"><span class="ic" aria-hidden="true">👂</span>Story</span><span class="tx">${r?`${r.ok}/${r.tot}`:n?ST_XP+' XP':'new'}</span></span><span class="tname">${esc(s.en)}${s.long?' · full story':''}</span></button>`};
EXT.optional=(prev=>(...a)=>{const s=typeof NT!=='undefined'&&NT&&NT.type==='quiz'?null:stNext();const r=s||typeof NT!=='undefined'&&NT&&NT.type==='quiz'?null:stTell();return (s?card(s,1):r?tellCard(r):'')+(prev?prev(...a)||'':'')})(EXT.optional);
const tellCard=s=>`<button class="task" data-story="${s.id}" data-tell="1"><span class="th"><span class="tt"><span class="ic" aria-hidden="true">🗣</span>Retell</span></span><span class="tname">${esc(s.en)}</span></button>`;
// the next closed story and the lessons it waits for, so stories can be found before the first one opens
function locked(){const st=S.st||{},L=stAll().filter(s=>!st[s.id]&&!stOpen(s)).map(s=>[s,[...new Set((s.after||[]).flatMap(stLast))].filter(i=>!learned(i))])[0];if(!L)return '';
  const n=[...new Set(L[1].map(i=>TOP[i].n.split(' · ')[0].replace(/( \(\d+\/\d+\))+$/,'')))],any=shown().length;return `<div class="task" style="cursor:default"><span class="th"><span class="tt"><span class="ic" aria-hidden="true">👂</span>${any?'Next story':'Stories'}</span></span><span class="note">${any?'Opens':'The first one opens'} after ${n.slice(0,3).join(', ')}${n.length>3?` and ${n.length-3} more`:''}</span></div>`}
const shown=()=>{const st=S.st||{};return stAll().filter(s=>st[s.id]||stOpen(s))};
EXT.phubCount=(prev=>(k,...a)=>(+(prev?prev(k,...a):0)||0)+(k==='listen'?shown().length:0))(EXT.phubCount);
EXT.phub=(prev=>(k,...a)=>{const p=prev?prev(k,...a)||'':'';return k!=='listen'?p:p+shown().sort((a,b)=>((S.st||{})[a.id]?1:0)-((S.st||{})[b.id]?1:0)).map(s=>card(s,1)).join('')+locked()})(EXT.phub);
document.addEventListener('click',e=>{const b=e.target.closest('[data-story]');if(!b)return;e.preventDefault();e.stopPropagation();open(b.dataset.story,b.dataset.tell)},true);
EXT.phubCount=(prev=>(k,...a)=>(+(prev?prev(k,...a):0)||0)+(k==='speak'&&stTell()?1:0))(EXT.phubCount);
EXT.phub=(prev=>(k,...a)=>{const p=prev?prev(k,...a)||'':'',s=k==='speak'?stTell():null;return s?p+tellCard(s):p})(EXT.phub);
globalThis.stOpenStory=open;
// ---------- Hands-free: hear the English, say it, hear the answer (Practice hub → Speaking) ----------
// Lines of stories already heard, nine words at most. The English is spoken by the device; nothing is recorded or marked.
const HF_SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';   // iOS: the player must be started by the tap, and the first clip comes later
const HF_N=15,hfLines=()=>stAll().filter(s=>(S.st||{})[s.id]).flatMap(s=>s.lines.map((l,i)=>({s,i,t:l[1],en:l[2]}))).filter(x=>x.t.split(/\s+/).length<=9&&x.t.length<=50&&x.en.split(/\s+/).length>=2);
let H=null,wl=null;const synth=globalThis.speechSynthesis;
function hfStop(){if(!H)return;H.run++;clearTimeout(H.tm);stop();if(synth)synth.cancel();if(wl){wl.release().catch(()=>{});wl=null}}
function hfSay(t,end){const me=H.run;let did=0;const go=()=>{if(H&&me===H.run&&!did++){clearTimeout(H.tm);end()}};H.tm=setTimeout(go,1500+t.length*110);   // carry on even if the device can't speak
  if(!synth)return;const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.onend=go;synth.speak(u)}
function hfDraw(a){const x=H.L[H.i];H.D.innerHTML=`<div class="sttop"><span class="note">${H.i+1} of ${H.L.length}</span><button type="button" class="btn ghost" data-hf="close">Close</button></div><div class="stplay" style="font-size:1.4em;line-height:1.6"><p>${esc(x.en)}</p><p style="min-height:2em">${a?LG.sc(esc(x.t)):''}</p></div><div class="row" style="justify-content:center"><button type="button" class="btn" data-hf="pause">${H.on?'Pause':'Play'}</button><button type="button" class="btn ghost" data-hf="skip">Next</button></div>`}
function hfOne(){const x=H.L[H.i],me=H.run;H.on=true;hfDraw();hfSay(x.en,()=>{H.tm=setTimeout(()=>{if(me!==H.run)return;hfDraw(1);c={s:x.s,rate:1};
    const nx=()=>{H.tm=setTimeout(()=>{if(me!==H.run)return;c={s:x.s,rate:1};play(x.i,x.i,null,()=>{H.tm=setTimeout(()=>me===H.run&&hfNext(),1200)},()=>hfNext())},1800)};play(x.i,x.i,null,nx,nx)},2500+x.t.length*70)})}   // time to say it, the answer, time to repeat, the answer again
function hfNext(){H.run++;clearTimeout(H.tm);stop();if(synth)synth.cancel();if(H.i+1>=H.L.length){H.D.close();return}H.i++;hfOne()}
function hfOpen(){const L=shuf(hfLines()).slice(0,HF_N);if(!L.length)return;if(typeof lgStop==='function')lgStop();A.onended=A.onerror=null;A.src=HF_SIL;A.play().catch(()=>{});const d=document.createElement('dialog');d.id='stdlg';d.setAttribute('aria-label','Hands-free speaking');document.body.append(d);H={D:d,L,i:0,run:0,tm:0,on:true};
  d.addEventListener('close',()=>{hfStop();c=null;H=null;d.remove()});
  d.addEventListener('click',e=>{const b=e.target.closest('[data-hf]');if(!b)return;const a=b.dataset.hf;if(a==='close')d.close();else if(a==='skip')hfNext();else if(H.on){hfStop();H.on=false;b.textContent='Play'}else hfOne()});
  d.showModal();if(navigator.wakeLock)navigator.wakeLock.request('screen').then(w=>{if(H)wl=w;else w.release()}).catch(()=>{});hfOne()}
const hfOn=()=>hfLines().length>=5;
EXT.phubCount=(prev=>(k,...a)=>(+(prev?prev(k,...a):0)||0)+(k==='speak'&&hfOn()?1:0))(EXT.phubCount);
EXT.phub=(prev=>(k,...a)=>{const p=prev?prev(k,...a)||'':'';return k!=='speak'||!hfOn()?p:p+`<button class="task" data-hfo="1"><span class="th"><span class="tt"><span class="ic" aria-hidden="true">🎧</span>Hands-free</span></span><span class="tname">Hear it in English, say it, then hear the answer.</span></button>`})(EXT.phub);
document.addEventListener('click',e=>{if(!e.target.closest('[data-hfo]'))return;e.preventDefault();e.stopPropagation();hfOpen()},true);
globalThis.hfOpen=hfOpen;
})();

const MONTHLY=[{"id": "pm01", "t": "ਕੀ ਤੁਹਾਡਾ ਭਰਾ ਤਿਆਰ ਹੈ?", "en": "Is your brother ready? (to an elder)", "x": ["Is your brother ill? (to an elder)", "Is his brother ready?", "Is your friend ready? (to an elder)"], "need": ["pc1_4", "pr3a/pc1_4", "pc1_3", "pr3c/vpc12", "vpc1", "pc1"], "f": "pc1_4", "c": [["^ਕੀ", "ਤੁਹਾਡਾ ਭਰਾ", "ਤਿਆਰ ਹੈ?"]], "g": "ਤੁਹਾਡਾ", "w": ["ਤੇਰਾ", "ਸਾਡਾ"]}, {"id": "pm02", "t": "ਸਾਡਾ ਘਰ ਇੱਥੇ ਨਹੀਂ ਹੈ, ਉੱਥੇ ਹੈ।", "en": "Our house isn't here, it's over there.", "x": ["Our house is here, it isn't over there.", "Their house isn't here, it's over there.", "Our shop isn't here, it's over there."], "need": ["pc1_4", "pc1_3", "pr3d", "pr3a_4/vpc1", "pr3b_2/pc1", "pc1"], "f": "pc1_4", "c": [["ਸਾਡਾ ਘਰ", "ਇੱਥੇ", "ਨਹੀਂ ਹੈ,"], ["ਉੱਥੇ ਹੈ।"]], "g": "ਸਾਡਾ", "w": ["ਤੇਰਾ", "ਮੇਰਾ"]}, {"id": "pm03", "t": "ਅਸੀਂ ਤਿਆਰ ਹਾਂ, ਪਰ ਅਮਨ ਬਿਮਾਰ ਹੈ।", "en": "We're ready, but Aman is ill.", "x": ["They're ready, but Aman is ill.", "We're ill, but Aman is ready.", "We're ready, but Aman isn't here."], "need": ["pc1_4", "pc1a", "vpc1", "pc1", "pr3b_3/vpl5p2", "vpc13"], "f": "pc1_4", "c": [["ਅਸੀਂ", "ਤਿਆਰ ਹਾਂ,"], ["^ਪਰ", "ਅਮਨ", "ਬਿਮਾਰ ਹੈ।"]], "g": "ਹਾਂ", "w": ["ਹੈਂ", "ਹੋ"]}, {"id": "pm04", "t": "ਦਾਦਾ ਜੀ ਅੱਜ ਘਰ ਵਿੱਚ ਨਹੀਂ ਹਨ।", "en": "Grandpa isn't at home today.", "x": ["Grandpa is at home today.", "Grandma isn't at home today.", "Grandpa wasn't at home yesterday."], "need": ["pc1_4", "pc2", "pr3k/vpr32_2", "pc1", "pr3a_3", "pr3d", "pr3b_2/pc1"], "f": "pc1_4", "c": [["ਦਾਦਾ ਜੀ", "ਅੱਜ", "ਘਰ ਵਿੱਚ", "ਨਹੀਂ ਹਨ।"]], "g": "ਹਨ", "w": ["ਹਾਂ", "ਹੋ"]}, {"id": "pm05", "t": "ਉਹ ਕੁੜੀ ਕੌਣ ਹੈ?", "en": "Who is that girl?", "x": ["Where is that girl?", "Who is that boy?", "How is that girl?"], "need": ["pc1_4", "pc1a", "pr3c_4", "pr3a_2", "pc1"], "f": "pc1_4", "c": [["^ਉਹ ਕੁੜੀ", "ਕੌਣ ਹੈ?"]], "g": "ਕੌਣ", "w": ["ਕੀ", "ਕਿੱਥੇ"]}, {"id": "pm06", "t": "ਅੱਜ ਮੇਰਾ ਦੋਸਤ ਬਹੁਤ ਖ਼ੁਸ਼ ਹੈ।", "en": "My friend is very happy today.", "x": ["My friend is very ill today.", "My brother is very happy today.", "My friend is always very happy."], "need": ["pc1_4", "pr3a_3", "pc1_3", "pr3c_3/vpc12", "pr3b/vpc5/vpl2p2_3", "vpc1", "pc1"], "f": "pc1_4", "c": [["ਅੱਜ", "ਮੇਰਾ ਦੋਸਤ", "ਬਹੁਤ ਖ਼ੁਸ਼ ਹੈ।"]], "g": "ਮੇਰਾ", "w": ["ਮੈਂ", "ਤੇਰਾ"]}, {"id": "pm07", "t": "ਅਮਨ ਦੀ ਚਾਬੀ ਮੇਜ਼ ਉੱਤੇ ਹੈ।", "en": "Aman's key is on the table.", "x": ["Aman's key isn't on the table.", "Aman's key is in the car.", "Aman's book is on the table."], "need": ["pc2_3", "vpc13", "vpc3_2", "vpc23", "pc2", "pc1"], "f": "pc2_3", "c": [["ਅਮਨ ਦੀ ਚਾਬੀ", "ਮੇਜ਼ ਉੱਤੇ", "ਹੈ।"]], "g": "ਦੀ", "w": ["ਦਾ", "ਦੇ"]}, {"id": "pm08", "t": "ਸਿਮਰਨ ਦੀ ਬਿੱਲੀ ਰਸੋਈ ਵਿੱਚ ਨਹੀਂ ਹੈ।", "en": "Simran's cat isn't in the kitchen.", "x": ["Simran's cat is in the kitchen.", "Simran's dog isn't in the kitchen.", "Simran's cat isn't on the chair."], "need": ["pc2_3", "vpc22", "vpc3_2", "pr3d", "pc2", "pr3b_2/pc1", "pc1"], "f": "pc2_3", "c": [["ਸਿਮਰਨ ਦੀ ਬਿੱਲੀ", "ਰਸੋਈ ਵਿੱਚ", "ਨਹੀਂ ਹੈ।"]], "g": "ਵਿੱਚ", "w": ["ਨੂੰ", "ਲਈ"], "ok": ["ਅੰਦਰ"]}, {"id": "pm09", "t": "ਕੁੱਤਾ ਕਮਰੇ ਵਿੱਚ ਨਹੀਂ ਹੈ, ਬਾਹਰ ਹੈ।", "en": "The dog isn't in the room, it's outside.", "x": ["The dog isn't outside, it's in the room.", "The cat isn't in the room, it's outside.", "The dog isn't in the kitchen, it's outside."], "need": ["pc2_3", "vpc22", "pr3d+pc2_3/vpc12+pc2_3", "pc2", "pr3b_2/pc1", "pc1", "vpc5"], "f": "pc2_3", "c": [["ਕੁੱਤਾ", "ਕਮਰੇ ਵਿੱਚ", "ਨਹੀਂ ਹੈ,"], ["ਬਾਹਰ ਹੈ।"]], "g": "ਕਮਰੇ", "w": ["ਕਮਰਾ", "ਕਮਰੀ"]}, {"id": "pm10", "t": "ਇਹ ਮਿਠਾਈ ਦਾਦੀ ਜੀ ਲਈ ਹੈ।", "en": "These sweets are for Grandma.", "x": ["These sweets are from Grandma.", "These sweets are for Grandpa.", "This tea is for Grandma."], "need": ["pc2_3", "pc1a", "pr3d_4", "pr3k", "pc1", "vpl3/pc2_2"], "f": "pc2_3", "c": [["ਇਹ ਮਿਠਾਈ", "ਦਾਦੀ ਜੀ ਲਈ", "ਹੈ।"]], "g": "ਲਈ", "w": ["ਨੂੰ", "ਤੋਂ"], "ok": ["ਵਾਸਤੇ"]}, {"id": "pm11", "t": "ਸਿਮਰਨ ਦੀ ਦੁਕਾਨ ਸਕੂਲ ਕੋਲ ਹੈ।", "en": "Simran's shop is near the school.", "x": ["Simran's house is near the school.", "Simran's shop isn't near the school.", "Simran's shop is in the village."], "need": ["pc2_3", "vpc22", "pr3g_5/vpc22/vpl3", "pr3h_3/vpr4p2/vpl4_3", "vpl2p2/pc2_2", "pc1"], "f": "pc2_3", "c": [["ਸਿਮਰਨ ਦੀ ਦੁਕਾਨ", "ਸਕੂਲ ਕੋਲ", "ਹੈ।"]], "g": "ਕੋਲ", "w": ["ਤੋਂ", "ਨੂੰ"], "ok": ["ਨੇੜੇ"]}, {"id": "pm12", "t": "ਮੁੰਡੇ ਦਾ ਨਾਂ ਕੀ ਹੈ?", "en": "What is the boy's name?", "x": ["What is the girl's name?", "Where is the boy's house?", "What is the boy doing?"], "need": ["pc2_3", "pr3c_3+pc2_3", "pr3g_3/vpc12", "pr3a/pc1_4", "pc1"], "f": "pc2_3", "c": [["^ਮੁੰਡੇ ਦਾ ਨਾਂ", "ਕੀ ਹੈ?"]], "g": "ਮੁੰਡੇ", "w": ["ਮੁੰਡਾ", "ਮੁੰਡੀ"]}, {"id": "pm13", "t": "ਪੈਸੇ ਮੇਜ਼ ਉੱਤੇ ਨਹੀਂ ਹਨ।", "en": "The money isn't on the table.", "x": ["The money is on the table.", "The keys aren't on the table.", "The money isn't in the house."], "need": ["pc2_3", "pr3g_6", "vpc23", "pc2", "pr3b_2/pc1", "pc1"], "f": "pc2_3", "c": [["ਪੈਸੇ", "ਮੇਜ਼ ਉੱਤੇ", "ਨਹੀਂ ਹਨ।"]], "g": "ਹਨ", "w": ["ਹੈ", "ਹਾਂ"]}, {"id": "pm14", "t": "ਮੇਰੀ ਪੁਰਾਣੀ ਟੋਪੀ ਕਾਲੀ ਹੈ, ਪਰ ਨਵੀਂ ਟੋਪੀ ਲਾਲ ਹੈ।", "en": "My old hat is black, but the new hat is red.", "x": ["My old hat is red, but the new hat is black.", "My old chair is black, but the new chair is red.", "My old hat is big, but the new hat is small."], "need": ["pc3_2", "vpc32+pc3_2", "vpc3", "pc1", "pr3b_3/vpl5p2", "pr3f_4+pc3_2"], "f": "pc3_2", "c": [["^ਮੇਰੀ ਪੁਰਾਣੀ ਟੋਪੀ", "ਕਾਲੀ ਹੈ,"], ["^ਪਰ", "ਨਵੀਂ ਟੋਪੀ", "ਲਾਲ ਹੈ।"]], "g": "ਪੁਰਾਣੀ", "w": ["ਪੁਰਾਣਾ", "ਪੁਰਾਣੇ"]}, {"id": "pm15", "t": "ਸਾਡੀ ਰਸੋਈ ਵਿੱਚ ਇੱਕ ਵੱਡੀ ਬਾਰੀ ਹੈ।", "en": "There's a big window in our kitchen.", "x": ["There's a small window in our kitchen.", "There's a big table in our kitchen.", "There's a big window in their kitchen."], "need": ["pc3_2", "pr3d", "pc2", "vpc4c3/vpr4p3", "pr3f+pc3_2/vpc32+pc3_2", "pr3d/vpc3", "pc1"], "f": "pc3_2", "c": [["ਸਾਡੀ ਰਸੋਈ ਵਿੱਚ", "ਇੱਕ ਵੱਡੀ ਬਾਰੀ", "ਹੈ।"]], "g": "ਵੱਡੀ", "w": ["ਵੱਡਾ", "ਵੱਡੇ"]}, {"id": "pm16", "t": "ਪਿੰਡ ਦੀ ਸੜਕ ਚੰਗੀ ਨਹੀਂ ਹੈ।", "en": "The village road isn't good.", "x": ["The village road is good.", "The city road isn't good.", "The village shop isn't good."], "need": ["pc3_2", "pc3b_4", "pr3g_5", "pc2_3", "pr3f+pc3_2/vpl3+pc3_2", "pr3b_2/pc1", "pc1"], "f": "pc3_2", "c": [["^ਪਿੰਡ ਦੀ ਸੜਕ", "ਚੰਗੀ", "ਨਹੀਂ ਹੈ।"]], "g": "ਚੰਗੀ", "w": ["ਚੰਗਾ", "ਚੰਗੇ"], "ok": ["ਵਧੀਆ"]}, {"id": "pm17", "t": "ਮੇਰੇ ਕਮਰੇ ਦਾ ਪੱਖਾ ਬਹੁਤ ਪੁਰਾਣਾ ਹੈ।", "en": "The fan in my room is very old.", "x": ["The fan in my room is very big.", "The fan in our room is very old.", "The door of my room is very old."], "need": ["pc3_2", "vpl2p2/pc3_2", "pr3d+pc2_3/vpc12+pc2_3", "pc2_3", "vpc3", "pr3b/vpc5/vpl2p2_3", "vpc32", "pc1"], "f": "pc3_2", "c": [["^ਮੇਰੇ ਕਮਰੇ ਦਾ ਪੱਖਾ", "ਬਹੁਤ ਪੁਰਾਣਾ ਹੈ।"]], "g": "ਮੇਰੇ", "w": ["ਮੇਰਾ", "ਮੇਰੀ"]}, {"id": "pm18", "t": "ਉਹ ਛੋਟੀ ਕੁੜੀ ਮੇਰੀ ਭੈਣ ਨਹੀਂ ਹੈ।", "en": "That little girl isn't my sister.", "x": ["That little girl is my sister.", "That little girl isn't my daughter.", "That big girl isn't my sister."], "need": ["pc3_2", "pc1a", "pr3f+pc3_2/vpc32+pc3_2", "pr3c_4", "pr3c_2/vpc22", "pr3b_2/pc1", "pc1"], "f": "pc3_2", "c": [["^ਉਹ ਛੋਟੀ ਕੁੜੀ", "ਮੇਰੀ ਭੈਣ ਨਹੀਂ ਹੈ।"]], "g": "ਛੋਟੀ", "w": ["ਛੋਟਾ", "ਛੋਟੇ"], "ok": ["ਨਿੱਕੀ"]}, {"id": "pm19", "t": "ਬੱਚੇ ਦੀਆਂ ਅੱਖਾਂ ਬਹੁਤ ਵੱਡੀਆਂ ਹਨ।", "en": "The child's eyes are very big.", "x": ["The child's hands are very big.", "The child's eyes are very small.", "The girl's eyes are very big."], "need": ["pc3_4", "pr3c_3+pc2_3", "pc2_3", "pr3g+pc3_4/vpc33+pc3_4", "pr3b/vpc5/vpl2p2_3", "pr3f+pc3_2/vpc32+pc3_2", "pc1"], "f": "pc3_4", "c": [["^ਬੱਚੇ ਦੀਆਂ ਅੱਖਾਂ", "ਬਹੁਤ ਵੱਡੀਆਂ ਹਨ।"]], "g": "ਵੱਡੀਆਂ", "w": ["ਵੱਡੀ", "ਵੱਡੇ"]}, {"id": "pm20", "t": "ਇਹ ਕਿਤਾਬਾਂ ਮੇਰੀਆਂ ਨਹੀਂ ਹਨ, ਅਮਨ ਦੀਆਂ ਹਨ।", "en": "These books aren't mine, they're Aman's.", "x": ["These books aren't Aman's, they're mine.", "This book isn't mine, it's Aman's.", "These books aren't mine, they're Simran's."], "need": ["pc3_4", "pc1a", "pc2_3", "pc3_2", "pr3b_2/pc1", "pc1", "vpc13"], "f": "pc3_4", "c": [["^ਇਹ ਕਿਤਾਬਾਂ", "ਮੇਰੀਆਂ ਨਹੀਂ ਹਨ,"], ["ਅਮਨ ਦੀਆਂ ਹਨ।"]], "g": "ਮੇਰੀਆਂ", "w": ["ਮੇਰੀ", "ਮੇਰੇ"]}, {"id": "pm21", "t": "ਮੇਰੀ ਭੈਣ ਰੋਜ਼ ਸਵੇਰੇ ਦੁੱਧ ਪੀਂਦੀ ਹੈ।", "en": "My sister drinks milk every morning.", "x": ["My sister drinks tea every morning.", "My brother drinks milk every morning.", "My sister drank milk this morning."], "need": ["pc4_3", "pc3_2", "pr3c_2/vpc22", "pr3h_3/vpr4", "pr3h_3/vpr4/vpl5p2_2", "pr3d_2/vpc4d/vpc5b2", "pr3e+pc4/vpc4b+pc4", "pc1"], "f": "pc4_3", "c": [["ਮੇਰੀ ਭੈਣ", "ਰੋਜ਼ ਸਵੇਰੇ", "ਦੁੱਧ", "ਪੀਂਦੀ ਹੈ।"]], "g": "ਪੀਂਦੀ", "w": ["ਪੀਂਦਾ", "ਪੀਂਦੇ"]}, {"id": "pm22", "t": "ਮੇਰੇ ਪਿਤਾ ਜੀ ਦੁਕਾਨ ਵਿੱਚ ਕੰਮ ਕਰਦੇ ਹਨ।", "en": "My dad works in a shop.", "x": ["My dad works at home.", "My mum works in a shop.", "My dad is going to a shop."], "need": ["pc4_3", "pc3_2", "vpl2p2/pc3_2", "pr3c", "pc1", "pr3g_5/vpc22/vpl3", "pc2", "pr3g_3", "pr3e_3+pc4/vpc4_3+pc4"], "f": "pc4_3", "c": [["ਮੇਰੇ ਪਿਤਾ ਜੀ", "ਦੁਕਾਨ ਵਿੱਚ", "ਕੰਮ ਕਰਦੇ ਹਨ।"]], "g": "ਕਰਦੇ", "w": ["ਕਰਦਾ", "ਕਰਦੀ"]}, {"id": "pm23", "t": "ਦਾਦੀ ਜੀ ਰੋਜ਼ ਅਖ਼ਬਾਰ ਪੜ੍ਹਦੇ ਹਨ।", "en": "Grandma reads the newspaper every day.", "x": ["Grandma sometimes reads the newspaper.", "Grandpa reads the newspaper every day.", "Grandma reads a book every day."], "need": ["pc4_3", "pr3k", "pc1", "pr3h_3/vpr4", "vpc4", "vpc4_2+pc4"], "f": "pc4_3", "c": [["ਦਾਦੀ ਜੀ", "ਰੋਜ਼", "ਅਖ਼ਬਾਰ", "ਪੜ੍ਹਦੇ ਹਨ।"]], "g": "ਪੜ੍ਹਦੇ", "w": ["ਪੜ੍ਹਦਾ", "ਪੜ੍ਹਦੀ"]}, {"id": "pm24", "t": "ਕੀ ਤੁਸੀਂ ਘਰ ਵਿੱਚ ਪੰਜਾਬੀ ਬੋਲਦੇ ਹੋ?", "en": "Do you speak Punjabi at home? (to an elder)", "x": ["Do you read Punjabi at home? (to an elder)", "Do they speak Punjabi at home?", "Do you learn Punjabi at school? (to an elder)"], "need": ["pc4_3", "pr3a/pc1_4", "pc1a", "pr3d", "pc2", "vpc4", "pr3e_4+pc4", "pc1"], "f": "pc4_3", "c": [["^ਕੀ", "ਤੁਸੀਂ", "ਘਰ ਵਿੱਚ", "ਪੰਜਾਬੀ", "ਬੋਲਦੇ ਹੋ?"]], "g": "ਬੋਲਦੇ", "w": ["ਬੋਲਦਾ", "ਬੋਲਦੀ"]}, {"id": "pm25", "t": "ਮੇਰੀ ਧੀ ਕਦੇ-ਕਦੇ ਖਾਣਾ ਬਣਾਉਂਦੀ ਹੈ।", "en": "My daughter sometimes cooks.", "x": ["My daughter always cooks.", "My son sometimes cooks.", "My daughter sometimes eats late."], "need": ["pc4_3", "pc3_2", "pr3c_2/vpc32", "pr3a_4", "pr3d_3", "vpc4_2+pc4", "pc1"], "f": "pc4_3", "c": [["ਮੇਰੀ ਧੀ", "ਕਦੇ-ਕਦੇ", "ਖਾਣਾ", "ਬਣਾਉਂਦੀ ਹੈ।"]], "g": "ਬਣਾਉਂਦੀ", "w": ["ਬਣਾਉਂਦਾ", "ਬਣਾਉਂਦੇ"], "ok": ["ਪਕਾਉਂਦੀ"]}, {"id": "pm26", "t": "ਮੁੰਡੇ ਬਾਹਰ ਹਾਕੀ ਖੇਡਦੇ ਹਨ।", "en": "The boys play hockey outside.", "x": ["The boys watch hockey at home.", "The girls play hockey outside.", "The boy plays hockey outside."], "need": ["pc4_3", "pc3_4", "pr3c_3+pc2_3", "vpc5", "vpc4", "vpc4+pc4", "pc1"], "f": "pc4_3", "c": [["ਮੁੰਡੇ", "ਬਾਹਰ", "ਹਾਕੀ", "ਖੇਡਦੇ ਹਨ।"]], "g": "ਖੇਡਦੇ", "w": ["ਖੇਡਦਾ", "ਖੇਡਦੀ"]}, {"id": "pm27", "t": "ਮੇਰਾ ਭਰਾ ਇੱਕ ਨਵਾਂ ਗਾਣਾ ਸੁਣ ਰਿਹਾ ਹੈ।", "en": "My brother is listening to a new song.", "x": ["My brother is learning a new song.", "My brother is listening to an old song.", "My sister is listening to a new song."], "need": ["pc4b_2", "pc3_4", "pc1_3", "pr3c/vpc12", "vpc4c3/vpr4p3", "pr3f_4", "vpc4_2+pc3_3", "vpc4_2+pc4b", "pc4b", "pc1"], "f": "pc4b_2", "c": [["ਮੇਰਾ ਭਰਾ", "ਇੱਕ ਨਵਾਂ ਗਾਣਾ", "ਸੁਣ ਰਿਹਾ ਹੈ।"]], "g": "ਰਿਹਾ", "w": ["ਰਹੀ", "ਰਹੇ"]}, {"id": "pm28", "t": "ਮਾਂ ਰਸੋਈ ਵਿੱਚ ਦਾਲ ਬਣਾ ਰਹੀ ਹੈ।", "en": "Mum is making dal in the kitchen.", "x": ["Mum is eating dal in the kitchen.", "Mum made dal in the kitchen.", "Dad is making dal in the kitchen."], "need": ["pc4b_2", "pr3c", "pr3d", "pc2", "pr3d_4/vpc4c2", "vpc4_2+pc4b", "pc4b", "pc1"], "f": "pc4b_2", "c": [["ਮਾਂ", "ਰਸੋਈ ਵਿੱਚ", "ਦਾਲ", "ਬਣਾ ਰਹੀ ਹੈ।"]], "g": "ਰਹੀ", "w": ["ਰਿਹਾ", "ਰਹੇ"]}, {"id": "pm29", "t": "ਅਸੀਂ ਦਾਦੀ ਜੀ ਲਈ ਚਾਹ ਬਣਾ ਰਹੇ ਹਾਂ।", "en": "We're making tea for Grandma.", "x": ["Grandma is making tea for us.", "We're drinking tea with Grandma.", "We made tea for Grandma."], "need": ["pc4b_2", "pc2_4", "pc1a", "pr3k", "pc1", "vpl3/pc2_2", "pr3d_2/vpc23/vpc4", "vpc4_2+pc4b", "pc4b"], "f": "pc4b_2", "c": [["ਅਸੀਂ", "ਦਾਦੀ ਜੀ ਲਈ", "ਚਾਹ", "ਬਣਾ ਰਹੇ ਹਾਂ।"]], "g": "ਰਹੇ", "w": ["ਰਿਹਾ", "ਰਹੀ"], "ok": ["ਰਹੀਆਂ"]}, {"id": "pm30", "t": "ਮੇਰੀ ਧੀ ਚੌਲ ਨਹੀਂ ਖਾਂਦੀ।", "en": "My daughter doesn't eat rice.", "x": ["My daughter eats rice.", "My son doesn't eat rice.", "My daughter didn't eat the rice."], "need": ["pc4b_3", "pc3_2", "pr3c_2/vpc32", "pr3d_3/vpc5b2", "pr3b_2/pc1", "pr3d_3+pc4"], "f": "pc4b_3", "c": [["ਮੇਰੀ ਧੀ", "ਚੌਲ", "ਨਹੀਂ ਖਾਂਦੀ।"]], "g": "ਖਾਂਦੀ", "w": ["ਖਾਂਦਾ", "ਖਾਂਦੇ"]}, {"id": "pm31", "t": "ਮੇਰੇ ਦਾਦਾ ਜੀ ਟੀਵੀ ਨਹੀਂ ਦੇਖਦੇ।", "en": "My grandpa doesn't watch TV.", "x": ["My grandpa watches TV.", "My grandma doesn't watch TV.", "My grandpa isn't at home."], "need": ["pc4b_3", "pc3_2", "vpl2p2/pc3_2", "pr3k/vpr32_2", "pc1", "vpc4_2", "pr3b_2/pc1", "vpc4_2+pc4"], "f": "pc4b_3", "c": [["ਮੇਰੇ ਦਾਦਾ ਜੀ", "ਟੀਵੀ", "ਨਹੀਂ ਦੇਖਦੇ।"]], "g": "ਦੇਖਦੇ", "w": ["ਦੇਖਦਾ", "ਦੇਖਦੀ"], "ok": ["ਵੇਖਦੇ"]}, {"id": "pm32", "t": "ਮੇਰੀ ਭੈਣ ਨੂੰ ਅੰਬ ਬਹੁਤ ਪਸੰਦ ਹਨ।", "en": "My sister likes mangoes a lot.", "x": ["My sister doesn't like mangoes.", "My brother likes mangoes a lot.", "My sister eats a lot of mangoes."], "need": ["pc4c_3", "pc3_2", "pr3c_2/vpc22", "vpl4/pc2", "pr2b", "pr3b/vpc5/vpl2p2_3", "pr3e_5", "pc1"], "f": "pc4c_3", "c": [["ਮੇਰੀ ਭੈਣ ਨੂੰ", "ਅੰਬ", "ਬਹੁਤ ਪਸੰਦ ਹਨ।"]], "g": "ਨੂੰ", "w": ["ਦੀ", "ਨਾਲ"]}, {"id": "pm33", "t": "ਕੀ ਤੈਨੂੰ ਉਸ ਦਾ ਨਾਂ ਯਾਦ ਹੈ?", "en": "Do you remember his name? (to a friend)", "x": ["Do you remember my name? (to a friend)", "Do you remember his house? (to a friend)", "Does he remember your name? (to a friend)"], "need": ["pc4c_3", "pr3a/pc1_4", "pc4c", "pc1_3", "pc2_3", "pr3g_3/vpc12", "pr3e_5/vpw42", "pc1"], "f": "pc4c_3", "c": [["^ਕੀ", "ਤੈਨੂੰ", "ਉਸ ਦਾ ਨਾਂ", "ਯਾਦ ਹੈ?"]], "g": "ਤੈਨੂੰ", "w": ["ਤੂੰ", "ਤੇਰਾ"]}, {"id": "pm34", "t": "ਮੇਰੇ ਚਾਚਾ ਜੀ ਕੋਲ ਦੋ ਕੁੱਤੇ ਹਨ।", "en": "My uncle has two dogs.", "x": ["My uncle has two cats.", "My uncle wants two dogs.", "My brother has two dogs."], "need": ["pc4c_4", "pc3_4", "vpl2p2/pc3_2", "pr3k_2/vpr32/vps4p2", "pc1", "vpl2p2/pc2_2", "vpr4p3/vpl4_2/pc4c_4", "vpc22+pc3_3"], "f": "pc4c_4", "c": [["ਮੇਰੇ ਚਾਚਾ ਜੀ ਕੋਲ", "ਦੋ ਕੁੱਤੇ", "ਹਨ।"]], "g": "ਕੋਲ", "w": ["ਨੂੰ", "ਤੋਂ"]}, {"id": "pm35", "t": "ਸਿਮਰਨ ਨੂੰ ਬੁਖ਼ਾਰ ਹੈ, ਪਰ ਉਸ ਨੂੰ ਦਵਾਈ ਨਹੀਂ ਚਾਹੀਦੀ।", "en": "Simran has a fever but doesn't need medicine.", "x": ["Simran has a fever and needs medicine.", "Simran has a headache but doesn't need medicine.", "Simran has a fever but doesn't have medicine."], "need": ["pc4d", "pc4c_4", "pc4b_3", "vpc22", "vpl4/pc2", "pr3g_2", "pc1", "pr3b_3/vpl5p2", "pc1_3", "pr3g_2/vpc4d", "pr3b_2/pc1"], "f": "pc4d", "c": [["ਸਿਮਰਨ ਨੂੰ", "ਬੁਖ਼ਾਰ ਹੈ,"], ["^ਪਰ", "ਉਸ ਨੂੰ", "ਦਵਾਈ", "ਨਹੀਂ ਚਾਹੀਦੀ।"]], "g": "ਚਾਹੀਦੀ", "w": ["ਚਾਹੀਦਾ", "ਚਾਹੀਦੇ"]}, {"id": "pm36", "t": "ਸਾਨੂੰ ਦੋ ਕੁਰਸੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ।", "en": "We need two chairs.", "x": ["We have two chairs.", "They need two chairs.", "We need two tables."], "need": ["pc4d", "pc4c_4", "pc3_4", "pc4c", "vpr4p3/vpl4_2/pc4c_4", "vpc3_2+pc3_4", "pc1"], "f": "pc4d", "c": [["ਸਾਨੂੰ", "ਦੋ ਕੁਰਸੀਆਂ", "ਚਾਹੀਦੀਆਂ ਹਨ।"]], "g": "ਚਾਹੀਦੀਆਂ", "w": ["ਚਾਹੀਦੀ", "ਚਾਹੀਦੇ"]}, {"id": "pm37", "t": "ਤੁਹਾਨੂੰ ਅੱਜ ਕੰਮ ਨਹੀਂ ਕਰਨਾ ਚਾਹੀਦਾ।", "en": "You shouldn't work today. (to an elder)", "x": ["You should work today. (to an elder)", "You shouldn't go today. (to an elder)", "They shouldn't work today."], "need": ["pc4d_2", "pc3c_3", "vpc7", "pr3a_3", "pr3g_3", "pr3b_2/pc1", "pr3e_3/vpc4_3", "pr3e_5/vpc7/pc4d"], "f": "pc4d_2", "c": [["ਤੁਹਾਨੂੰ", "ਅੱਜ", "ਕੰਮ", "ਨਹੀਂ ਕਰਨਾ ਚਾਹੀਦਾ।"]], "g": "ਕਰਨਾ", "w": ["ਕਰਨੀ", "ਕਰਨੇ"]}, {"id": "pm38", "t": "ਕੱਲ੍ਹ ਦੁਕਾਨ ਵਿੱਚ ਕੋਈ ਨਹੀਂ ਸੀ।", "en": "There was nobody in the shop yesterday.", "x": ["There were a lot of people in the shop yesterday.", "There was nobody at school yesterday.", "There's nobody in the shop today."], "need": ["pc5", "pr3a_3", "pr3g_5/vpc22/vpl3", "pc2", "pr3h_2/vpw42/vps2", "pr3b_2/pc1", "vpl2p2_3/pc5"], "f": "pc5", "c": [["ਕੱਲ੍ਹ", "ਦੁਕਾਨ ਵਿੱਚ", "ਕੋਈ ਨਹੀਂ ਸੀ।"]], "g": "ਸੀ", "w": ["ਹੈ", "ਸਨ"]}, {"id": "pm39", "t": "ਮੇਰੀ ਭੈਣ ਕੱਲ੍ਹ ਦਿੱਲੀ ਤੋਂ ਆਈ।", "en": "My sister came from Delhi yesterday.", "x": ["My sister went to Delhi yesterday.", "My sister will come from Delhi tomorrow.", "My brother came from Delhi yesterday."], "need": ["pc5", "pc3_2", "pr3c_2/vpc22", "pr3a_3", "vpc23", "vpl3p2_3/pc2", "vpl2p2_2/pc5"], "f": "pc5", "c": [["ਮੇਰੀ ਭੈਣ", "ਕੱਲ੍ਹ", "ਦਿੱਲੀ ਤੋਂ", "ਆਈ।"]], "g": "ਆਈ", "w": ["ਆਇਆ", "ਆਏ"]}, {"id": "pm40", "t": "ਕੁੜੀਆਂ ਅੱਜ ਦੇਰ ਨਾਲ ਉੱਠੀਆਂ।", "en": "The girls got up late today.", "x": ["The girls got up early today.", "The boys got up late today.", "The girls came late today."], "need": ["pc5", "pr3c_4+pc3_3", "pr3a_3", "pr3f_4/vpc5/vps1b", "pc2_2", "vpc5+pc5"], "f": "pc5", "c": [["ਕੁੜੀਆਂ", "ਅੱਜ", "ਦੇਰ ਨਾਲ", "ਉੱਠੀਆਂ।"]], "g": "ਉੱਠੀਆਂ", "w": ["ਉੱਠੀ", "ਉੱਠੇ"]}, {"id": "pm41", "t": "ਮਾਂ ਨੇ ਸਾਡੇ ਲਈ ਮਿਠਾਈ ਬਣਾਈ।", "en": "Mum made sweets for us.", "x": ["We made sweets for Mum.", "Mum ate our sweets.", "Mum is making sweets for us."], "need": ["pc5b_3", "pc3_2", "pr3c", "vpr4p2/pc5b_3", "vpl3/pc2_2", "pr3d_4", "vpc4_2+pc5b_3"], "f": "pc5b_3", "c": [["ਮਾਂ ਨੇ", "ਸਾਡੇ ਲਈ", "ਮਿਠਾਈ", "ਬਣਾਈ।"]], "g": "ਬਣਾਈ", "w": ["ਬਣਾਇਆ", "ਬਣਾਏ"]}, {"id": "pm42", "t": "ਮੈਂ ਕੱਲ੍ਹ ਇੱਕ ਪੁਰਾਣੀ ਫ਼ਿਲਮ ਦੇਖੀ।", "en": "I watched an old film yesterday.", "x": ["I'll watch an old film tomorrow.", "I watched a new film yesterday.", "She watched an old film yesterday."], "need": ["pc5b_3", "pc3_2", "pc1a", "pr3a_3", "vpc4c3/vpr4p3", "vpc32+pc3_2", "vpc5b2", "vpc4_2+pc5b_3"], "f": "pc5b_3", "c": [["ਮੈਂ", "ਕੱਲ੍ਹ", "ਇੱਕ ਪੁਰਾਣੀ ਫ਼ਿਲਮ", "ਦੇਖੀ।"]], "g": "ਦੇਖੀ", "w": ["ਦੇਖਿਆ", "ਦੇਖੇ"], "ok": ["ਵੇਖੀ"]}, {"id": "pm43", "t": "ਅਸੀਂ ਸਵੇਰੇ ਦੋ ਕੇਲੇ ਖਾਧੇ।", "en": "We ate two bananas in the morning.", "x": ["We ate two mangoes in the morning.", "We eat two bananas every morning.", "They ate two bananas in the morning."], "need": ["pc5b_3", "pc3_4", "pc1a", "pr3h_3/vpr4/vpl5p2_2", "vpr4p3/vpl4_2/pc4c_4", "vpc3_2+pc3_3"], "f": "pc5b_3", "c": [["ਅਸੀਂ", "ਸਵੇਰੇ", "ਦੋ ਕੇਲੇ", "ਖਾਧੇ।"]], "g": "ਖਾਧੇ", "w": ["ਖਾਧਾ", "ਖਾਧੀ"]}, {"id": "pm44", "t": "ਸਿਮਰਨ ਨੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ।", "en": "Simran didn't say anything.", "x": ["Simran didn't hear anything.", "Simran didn't eat anything.", "I didn't say anything to Simran."], "need": ["pc5b_4", "vpc22", "vpr4p2/pc5b_3", "pr3b/vpc7/vpl3p2", "pr3b_2/pc1", "pc5b_2"], "f": "pc5b_4", "c": [["ਸਿਮਰਨ ਨੇ", "ਕੁਝ ਨਹੀਂ", "ਕਿਹਾ।"]], "g": "ਨੇ", "w": ["ਦਾ", "ਤੋਂ"]}, {"id": "pm45", "t": "ਮੇਰੇ ਮਾਮਾ ਜੀ ਕੱਲ੍ਹ ਪਿੰਡ ਜਾਣਗੇ।", "en": "My uncle will go to the village tomorrow.", "x": ["My uncle went to the village yesterday.", "My uncle will come from the village tomorrow.", "My aunt will go to the village tomorrow."], "need": ["pc6_2", "pc3_2", "vpl2p2/pc3_2", "pr3k_3/vpr32_2", "pc1", "pr3a_3", "pr3g_5", "pc6"], "f": "pc6_2", "c": [["ਮੇਰੇ ਮਾਮਾ ਜੀ", "ਕੱਲ੍ਹ", "ਪਿੰਡ", "ਜਾਣਗੇ।"]], "g": "ਜਾਣਗੇ", "w": ["ਜਾਵਾਂਗੇ", "ਜਾਵੇਗਾ"]}, {"id": "pm46", "t": "ਤੁਸੀਂ ਕਦੋਂ ਘਰ ਆਓਗੇ?", "en": "When will you come home? (to an elder)", "x": ["When did you come home? (to an elder)", "When will he come home?", "Why will you go home? (to an elder)"], "need": ["pc6_2", "pc1a", "pr3a", "pr3d", "vps5p2/pr3e+pc6"], "f": "pc6_2", "c": [["ਤੁਸੀਂ", "ਕਦੋਂ", "ਘਰ", "ਆਓਗੇ?"]], "g": "ਆਓਗੇ", "w": ["ਆਵੇਗਾ", "ਆਵਾਂਗੇ"], "ok": ["ਆਵੋਗੇ"]}, {"id": "pm47", "t": "ਦਾਦਾ ਜੀ, ਇੱਥੇ ਬੈਠੋ ਅਤੇ ਚਾਹ ਪੀਓ।", "en": "Grandpa, sit here and have some tea.", "x": ["Grandpa, come here and make some tea.", "Grandpa is sitting here and drinking tea.", "Grandpa, sit there and have some tea."], "need": ["pc6b", "pr3k/vpr32_2", "pc1", "pr3a_4/vpc1", "pr3b_3", "pr3d_2/vpc23/vpc4", "pr3e+pc6b/vpc4b+pc6b"], "f": "pc6b", "c": [["^ਦਾਦਾ ਜੀ,", "ਇੱਥੇ ਬੈਠੋ"], ["^ਅਤੇ", "ਚਾਹ ਪੀਓ।"]], "g": "ਬੈਠੋ", "w": ["ਬੈਠ", "ਬੈਠਾ"]}, {"id": "pm48", "t": "ਉੱਥੇ ਨਾ ਜਾ, ਬੱਚਾ ਸੌਂ ਰਿਹਾ ਹੈ।", "en": "Don't go there, the child is sleeping. (to a friend)", "x": ["Don't go there, the child is crying. (to a friend)", "Go there, the child isn't sleeping. (to a friend)", "Don't sit there, the child is eating. (to a friend)"], "need": ["pc6b_2", "pc4b_2", "pr3a_4/vpc1", "vpl4/pc6b_2", "pr3e+pc6b/vpc4b+pc6b", "pr3c_3", "vpc7", "pc4b", "pc1"], "f": "pc6b_2", "c": [["ਉੱਥੇ", "ਨਾ ਜਾ,"], ["ਬੱਚਾ", "ਸੌਂ ਰਿਹਾ ਹੈ।"]], "g": "ਜਾ", "w": ["ਜਾਓ", "ਜਾਂਦਾ"], "ok": ["ਜਾਈਂ"]}, {"id": "pm49", "t": "ਜੇ ਤੂੰ ਛੇਤੀ ਆਵੇਂਗਾ, ਤਾਂ ਅਸੀਂ ਫ਼ਿਲਮ ਦੇਖਾਂਗੇ।", "en": "If you come early, we'll watch a film. (to a friend, a man)", "x": ["If you come early, we'll eat. (to a friend, a man)", "If you come late, we'll watch a film. (to a friend, a man)", "You came early, so we watched a film. (to a friend, a man)"], "need": ["pc7", "pr3b_4", "pc1a", "pr3f_4/vpc5/vpl4p2_2", "pr3e+pc6", "vpc5b2", "vpc4_2+pc6"], "f": "pc7", "c": [["^ਜੇ", "ਤੂੰ", "ਛੇਤੀ ਆਵੇਂਗਾ,"], ["^ਤਾਂ", "ਅਸੀਂ", "ਫ਼ਿਲਮ", "ਦੇਖਾਂਗੇ।"]], "g": "ਦੇਖਾਂਗੇ", "w": ["ਦੇਖਾਂਗਾ", "ਦੇਖੇਗਾ"], "ok": ["ਵੇਖਾਂਗੇ"]}, {"id": "pm50", "t": "ਮੈਂ ਸਕੂਲ ਨਹੀਂ ਗਈ ਕਿਉਂਕਿ ਮੈਨੂੰ ਬੁਖ਼ਾਰ ਸੀ।", "en": "I didn't go to school because I had a fever. (a woman speaking)", "x": ["I won't go to school because I have a fever. (a woman speaking)", "I went to school, but I had a fever. (a woman speaking)", "I didn't go to school because it was raining. (a woman speaking)"], "need": ["pc7_2", "pc5", "pc1a", "pr3h_3/vpr4p2/vpl4_3", "pr3b_2/pc1", "vpl2p2_3/pc5", "pr3b_4", "vpc7_2/vpl2", "pr3g_2"], "f": "pc7_2", "c": [["^ਮੈਂ", "ਸਕੂਲ", "ਨਹੀਂ ਗਈ"], ["^ਕਿਉਂਕਿ", "ਮੈਨੂੰ", "ਬੁਖ਼ਾਰ ਸੀ।"]], "g": "ਕਿਉਂਕਿ", "w": ["ਪਰ", "ਜੇ"]}, {"id": "pm51", "t": "ਮੇਰੀ ਧੀ ਅੱਜ ਛੇਤੀ ਸੌਂ ਗਈ।", "en": "My daughter fell asleep early today.", "x": ["My daughter got up early today.", "My daughter fell asleep late today.", "My son fell asleep early today."], "need": ["pc7b", "pc3_2", "pr3c_2/vpc32", "pr3a_3", "pr3f_4/vpc5/vpl4p2_2", "vpc7", "vpl2p2_3/pc5"], "f": "pc7b", "c": [["ਮੇਰੀ ਧੀ", "ਅੱਜ", "ਛੇਤੀ", "ਸੌਂ ਗਈ।"]], "g": "ਗਈ", "w": ["ਗਿਆ", "ਗਏ"]}, {"id": "pm52", "t": "ਮੇਰੀ ਭੈਣ ਕੱਲ੍ਹ ਨਹੀਂ ਆ ਸਕਦੀ।", "en": "My sister can't come tomorrow.", "x": ["My sister didn't come yesterday.", "My sister can come tomorrow.", "My brother can't come tomorrow."], "need": ["pc7b_2", "pc3_2", "pr3c_2/vpc22", "pr3a_3", "pr3b_2/pc1", "pr3e+pc7b_2"], "f": "pc7b_2", "c": [["ਮੇਰੀ ਭੈਣ", "ਕੱਲ੍ਹ", "ਨਹੀਂ ਆ ਸਕਦੀ।"]], "g": "ਸਕਦੀ", "w": ["ਸਕਦਾ", "ਸਕਦੇ"]}, {"id": "pm53", "t": "ਮੈਂ ਅੱਜ ਤੁਹਾਡੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ।", "en": "I can help you today. (a man speaking)", "x": ["I can't help you today. (a man speaking)", "Can you help me today? (to an elder)", "I can come with you today. (a man speaking)"], "need": ["pc7b_2", "pc3_2", "pc1a", "pr3a_3", "vpc7b2", "pr3e_3+pc7b_2/vpc4_3+pc7b_2", "pc1"], "f": "pc7b_2", "c": [["ਮੈਂ", "ਅੱਜ", "ਤੁਹਾਡੀ ਮਦਦ", "ਕਰ ਸਕਦਾ ਹਾਂ।"]], "g": "ਸਕਦਾ", "w": ["ਸਕਦੀ", "ਸਕਦੇ"]}, {"id": "pm54", "t": "ਮੇਰੀ ਭਾਬੀ ਹਸਪਤਾਲ ਵਿੱਚ ਕੰਮ ਕਰਦੀ ਹੈ।", "en": "My sister-in-law works in a hospital.", "x": ["My sister-in-law works in a school.", "My sister-in-law is ill in hospital.", "My aunt works in a hospital."], "need": ["pc4_3", "pc3_2", "pr5", "pr3k_4/vpr32", "vpr5", "pc2", "pr3g_3", "pr3e_3+pc4/vpc4_3+pc4", "pc1"], "f": "pc4_3", "c": [["ਮੇਰੀ ਭਾਬੀ", "ਹਸਪਤਾਲ ਵਿੱਚ", "ਕੰਮ ਕਰਦੀ ਹੈ।"]], "g": "ਕਰਦੀ", "w": ["ਕਰਦਾ", "ਕਰਦੇ"]}, {"id": "pm55", "t": "ਅਮਨ ਦੇ ਚਾਚਾ ਜੀ ਲੰਡਨ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ।", "en": "Aman's uncle lives in London.", "x": ["Aman's uncle is going to London.", "Aman's uncle works in Delhi.", "Aman's brother lives in London."], "need": ["pc4_3", "pc2_3", "pr6", "vpc13", "pr3k_2/vpr32/vps4p2", "pc1", "vpr6/vpl2", "pc2", "vpc72/vpr4p3"], "f": "pc4_3", "c": [["ਅਮਨ ਦੇ ਚਾਚਾ ਜੀ", "ਲੰਡਨ ਵਿੱਚ", "ਰਹਿੰਦੇ ਹਨ।"]], "g": "ਰਹਿੰਦੇ", "w": ["ਰਹਿੰਦਾ", "ਰਹਿੰਦੀ"]}, {"id": "pm56", "t": "ਅਗਲੇ ਹਫ਼ਤੇ ਮੇਰੇ ਦੋਸਤ ਦਾ ਵਿਆਹ ਹੈ।", "en": "My friend's wedding is next week.", "x": ["My friend's wedding is next month.", "My friend's wedding was last week.", "My brother's wedding is next week."], "need": ["pr4p3", "pl3p2", "pc3_2", "vpr4p3_2/vpl3p2", "vpl3p2", "vpl2p2/pc3_2", "pr3c_3/vpc12", "pc2_3", "vpr4p3_2/vps5p2", "pc1"], "f": "pr4p3", "c": [["ਅਗਲੇ ਹਫ਼ਤੇ", "ਮੇਰੇ ਦੋਸਤ ਦਾ ਵਿਆਹ", "ਹੈ।"]], "g": "ਦਾ", "w": ["ਦੀ", "ਦੇ"]}];
// monthly.js: the monthly check. New sentences made only of taught words and grammar, so it shows whether the lessons carry over to
// language the learner hasn't met. build.py puts MONTHLY (the course's monthly.json) in front of this file. Offered about every 30 days, never required.
// No XP, no answers shown until the end. Results live in S.mon (syncs): {t, l:[right,asked], r:[..], p:[..], it:[item ids used], w:[[id,skill,answer]]}.
// Item: {id, t: sentence, en, x: 3 wrong meanings, need: what must be taught, f: its main grammar lesson, c: clauses of movable parts, g: gap word, w: wrong forms, ok: other right words}
// need: each entry is a lesson id or a taught word; "a/b" = either, "a+b" = both. c: '^' = first in its clause, the last part is the verb, 'a=b' = two right orders.
const MN_DAYS=30,MN_N=6,MN_MIN=4,MN_FIX=3;   // ours: 6 a skill is about ten minutes; under 4 a skill says too little; 3 reviews as after a quiz repair round
const mnAll=()=>typeof MONTHLY!=='undefined'?MONTHLY:[];
const mnClip=i=>`audio/monthly/${i.id}.mp3`,mnHas=i=>typeof LG_HAVE!=='undefined'&&LG_HAVE.has(mnClip(i));
const mnOne=x=>TOP[x]?learned(x):/[a-z]\d/.test(x)?false:lgTaught(x,true);   // a lesson id this course doesn't have: the item is not offered
const mnOpen=i=>i.need.every(n=>n.split('/').some(a=>a.split('+').every(mnOne)));
const mnPos=i=>Math.max(0,...i.need.flatMap(n=>n.split(/[\/+]/)).filter(x=>TOP[x]).map(x=>T.indexOf(TOP[x])));
const mnUsed=()=>{const m=new Map;for(const r of S.mon||[])for(const id of r.it||[])m.set(id,Math.max(m.get(id)||0,r.t));return m};
const mnLast=()=>(S.mon||[]).reduce((a,r)=>!a||r.t>a.t?r:a,null);
// the sentences for a new check: unused ones; used ones come back (longest ago first) only when the whole bank has been used up
function mnPool(){const u=mnUsed(),open=()=>mnAll().filter(mnOpen),O=typeof lgHold==='function'?lgHold(open):open(),F=O.filter(i=>!u.has(i.id));if(F.length>=3*MN_MIN||mnAll().some(i=>!u.has(i.id)&&!O.includes(i)))return F;
  return [...F,...O.filter(i=>u.has(i.id)).sort((a,b)=>u.get(a.id)-u.get(b.id)).slice(0,3*MN_N-F.length)]}
function mnReady(){const l=mnLast();return !(l&&Date.now()-l.t<MN_DAYS*DAY)&&mnPool().length>=3*MN_MIN}
const mnMins=()=>{const P=mnPool();return P.filter(mnHas).length>=MN_MIN?10:7};   // no listening part until enough of its clips are recorded
const mnClean=x=>x.replace(/[.,?!।]+/g,'').trim();
const mnParts=i=>i.c.map(c=>c.map(p=>({first:p[0]==='^',all:p.replace(/^\^/,'').split('=').map(mnClean)})));
// right if each clause has its own parts, '^' first and the verb last; the parts between may come in any order
function mnArrOk(i,a){let k=0;const C=mnParts(i);if(a.length!==C.reduce((s,c)=>s+c.length,0))return false;
  return C.every(c=>{const g=a.slice(k,k+=c.length),used=new Set;return g.every((x,j)=>{const n=c.findIndex((p,m)=>!used.has(m)&&p.all.includes(x));if(n<0)return false;used.add(n);return !(c[n].first&&j)&&!(n===c.length-1&&j!==n)})})}
const mnGapQ=i=>{const A=[i.g,...(i.ok||[])],q={prod:1,kind:'txt',nats:A.map(prodNat),res:A.map(x=>prodRe(LG.rom(x))),ans:i.g,rom:LG.rom(i.g),sk:A.map(x=>prodSk(LG.rom(x)))};if(i.w.some(w=>prodOk(q,LG.rom(w))))delete q.sk;return q};
const mnRight=(i,q)=>q.a==null?false:q.k!=='p'?q.a===i.en:q.y==='arr'?mnArrOk(i,q.a):prodOk(mnGapQ(i),q.a);
// a paper: the sentences in course order cut into bands, one per skill from each band, so all three skills get the same spread of levels
function mnPaper(){const P=mnPool().sort((a,b)=>mnPos(a)-mnPos(b)),n=Math.min(MN_N,Math.floor(P.length/3)),got={l:[],r:[],p:[]},clips=P.filter(mnHas).length,nl=clips>=MN_MIN?n:0;
  for(let b=0;b<n;b++){const B=shuf(P.slice(Math.floor(b*P.length/n),Math.floor((b+1)*P.length/n)));const l=nl?B.find(mnHas):null;if(l){got.l.push(l);B.splice(B.indexOf(l),1)}got.r.push(B[0]);got.p.push(B[1])}
  const gone=new Set([...got.l,...got.r,...got.p]);for(const x of P)if(got.l.length<nl&&mnHas(x)&&!gone.has(x)){got.l.push(x);gone.add(x)}
  if(got.l.length<MN_MIN)got.l=[];
  const by=got.p.slice().sort((a,b)=>b.c.flat().length-a.c.flat().length),arr=new Set(by.slice(0,Math.ceil(got.p.length/2)));   // half arranged (the longer ones), half typed
  const mc=i=>shuf([i.en,...i.x]),qs=[...got.l.map(i=>({k:'l',id:i.id,ch:mc(i)})),...got.r.map(i=>({k:'r',id:i.id,ch:mc(i)})),...got.p.map(i=>{if(!arr.has(i))return {k:'p',y:'typ',id:i.id};
    const ps=mnParts(i).flat().map(p=>p.all[0]),h=ps.find(p=>p.split(' ').includes(i.g))||'';return {k:'p',y:'arr',id:i.id,ch:shuf([...ps,...i.w.map(w=>h.split(' ').map(x=>x===i.g?w:x).join(' '))])}}).sort((a,b)=>a.y<b.y?-1:a.y>b.y?1:0)];
  return {t0:Date.now(),i:0,qs}}
// save the result. Misses bring forward the review of their main grammar lesson: at most MN_FIX, most misses first, then the most faded.
// The check itself changes no lesson's memory, speed or state; only the review does.
function mnFinish(p){const by=new Map(mnAll().map(i=>[i.id,i])),r={t:Date.now(),l:[0,0],r:[0,0],p:[0,0],it:[],w:[]},m={};
  for(const q of p.qs){const i=by.get(q.id);if(!i||q.skip)continue;r.it.push(q.id);r[q.k][1]++;if(mnRight(i,q))r[q.k][0]++;else{r.w.push([q.id,q.k,q.a==null?'':q.y==='arr'?q.a.join(' '):q.a]);if(learned(i.f))m[i.f]=(m[i.f]||0)+1}}
  S.mon=[...(S.mon||[]),r];Object.keys(m).sort((a,b)=>m[b]-m[a]||memNow(a)-memNow(b)).slice(0,MN_FIX).forEach(addRemed);save();return r}
(()=>{
if(typeof document==='undefined'||!document.head||!mnAll().length)return;
const esc=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]),PK=()=>KEY+'-mon',item=id=>mnAll().find(i=>i.id===id),day=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'});
document.head.insertAdjacentHTML('beforeend',`<style>
#mndlg{width:min(720px,100vw);max-width:100vw;height:min(100dvh,860px);max-height:100dvh;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);padding:16px;box-sizing:border-box;overflow-y:auto}
#mndlg::backdrop{background:#000b}#mndlg h3{margin:.5em 0;font-size:24px;line-height:1.5}#mndlg h3:focus{outline:none}.mntop{display:flex;justify-content:space-between;align-items:center;gap:8px}
@media(max-width:600px){#mndlg{border:0;border-radius:0;height:100dvh;width:100vw;padding:calc(12px + env(safe-area-inset-top)) 14px calc(14px + env(safe-area-inset-bottom))}}
.mngo{width:100%;min-height:56px;font-size:1.05em;margin-top:14px}#mndlg .opts{display:grid;gap:10px;margin:14px 0}#mndlg .opt{min-height:52px}
.mnline{display:flex;flex-wrap:wrap;gap:8px;min-height:60px;padding:8px 0;border-bottom:2px solid var(--line);margin:12px 0}.mntiles{display:flex;flex-wrap:wrap;gap:8px}.mnt{font-size:1.15em;min-height:48px}
#mndlg input{width:100%;box-sizing:border-box;font:inherit;font-size:1.25em;padding:12px;border:2px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink)}
.mntab{width:100%;border-collapse:collapse;margin:14px 0}.mntab th,.mntab td{padding:10px 8px;border-bottom:1px solid var(--line);text-align:left}.mntab td:last-child{font-weight:700}
.mnmiss{border-top:1px solid var(--line);padding:12px 0}.mnmiss .sx{font-size:1.15em;line-height:1.6}.mnmiss .btn{min-width:48px;min-height:48px;padding:4px}
</style>`);
let D=null,p=null,view='',plays=0,bad=false,sel=null;const A=new Audio();A.preload='auto';let run=0;
// a check in progress stays on this device; it is dropped after a reset, or once a newer check is finished
const load=()=>{try{const x=JSON.parse(localStorage.getItem(PK())||'null'),l=mnLast();if(!x||x.t0<(S.reset||0)||l&&l.t>x.t0||x.qs.some(q=>!item(q.id)||!mnOpen(item(q.id))))return null;return x}catch(e){return null}};
const keep=()=>{try{p?localStorage.setItem(PK(),JSON.stringify(p)):localStorage.removeItem(PK())}catch(e){}};
function stop(){run++;A.onerror=null;A.pause()}
function play(i,fail){stop();const me=run,no=e=>{if(me!==run||e&&e.name==='AbortError')return;stop();fail&&fail()};A.src=mnClip(i);A.onerror=()=>no();A.play().catch(no)}
function hear(){const q=p.qs[p.i],i=item(q.id);plays++;play(i,()=>{plays=Math.max(0,plays-1);bad=true;draw()});const b=D.querySelector('[data-mn=play]');if(b&&plays>1)b.disabled=true}
function step(){sel=null;plays=0;bad=false;while(p.i<p.qs.length&&!item(p.qs[p.i].id))p.i++;keep();if(p.i>=p.qs.length){const r=mnFinish(p);p=null;keep();if(typeof header==='function')header();show(r);return}
  sel=p.qs[p.i].y==='arr'?[]:null;view='q';draw();if(p.qs[p.i].k==='l')hear()}
const NAME={l:'Listening',r:'Reading',p:'Producing'};
function draw(){let h='';
  if(view==='start'){const l=mnLast();h=`<h3 tabindex="-1">Monthly check</h3><p>${p?`${p.qs.length-p.i} left`:`About ${mnMins()} minutes`}${l?` · last time ${day(l.t)}`:''}</p><button type="button" class="btn go mngo" data-mn="go">${p?'Carry on':'Start'}</button>`}
  else if(view==='q'){const q=p.qs[p.i],i=item(q.id),sc=LG.sc,opts=()=>`<div class="opts">${q.ch.map((x,j)=>`<button type="button" class="opt" data-mn="opt" data-j="${j}" aria-pressed="${sel===x}"><kbd>${j+1}</kbd>${esc(x)}</button>`).join('')}</div>`;
    h=`<p class="note">${NAME[q.k]}</p>`;
    if(q.k==='l')h+=`<h3 tabindex="-1">What did you hear?</h3><button type="button" class="btn" data-mn="play" ${plays>1?'disabled':''}>▶ Play</button>${bad?`<p class="note" role="status">This clip didn't play.</p><button type="button" class="btn ghost" data-mn="skip">Skip this one</button>`:''}${opts()}`;
    else if(q.k==='r')h+=`<h3 tabindex="-1">${sc(esc(i.t))}</h3>${opts()}`;
    else if(q.y==='arr')h+=`<h3 tabindex="-1">${esc(i.en)}</h3><div class="mnline" aria-label="Your sentence">${sel.map((j,n)=>`<button type="button" class="btn mnt" data-mn="off" data-n="${n}">${sc(esc(q.ch[j]))}</button>`).join('')}</div><div class="mntiles">${q.ch.map((x,j)=>sel.includes(j)?'':`<button type="button" class="btn ghost mnt" data-mn="on" data-j="${j}">${sc(esc(x))}</button>`).join('')}</div>`;
    else h+=`<h3 tabindex="-1">${esc(i.en)}</h3><p style="font-size:1.25em;line-height:1.8">${i.t.split(' ').map(w=>mnClean(w)===i.g?sc('____')+esc(w.replace(i.g,'')):sc(esc(w))).join(' ')}</p><input id="mnin" type="text" aria-label="The missing word" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" writingsuggestions="false">`;
    h+=`<button type="button" class="btn go mngo" data-mn="next" ${q.k!=='p'&&sel==null?'disabled':''}>${p.i+1>=p.qs.length?'Finish':'Next'}</button>`}
  const n=view==='q'?`${p.i+1} of ${p.qs.length}`:'';D.innerHTML=`<div class="mntop"><span class="note">${n}</span><button type="button" class="btn ghost" data-mn="close">Close</button></div>`+(view==='res'?res():h);if(view!=='q'||!keepTop)D.scrollTop=0}
let keepTop=false,R0=null;
function res(){const r=R0,o=(S.mon||[]).filter(x=>x.t<r.t).reduce((a,x)=>!a||x.t>a.t?x:a,null),f=x=>x&&x[1]?`${x[0]} of ${x[1]}`:'–';
  return `<h3 tabindex="-1">Monthly check</h3><table class="mntab"><tr><th></th>${o?`<th>${day(o.t)}</th>`:''}<th>${day(r.t)}</th></tr>${['l','r','p'].filter(k=>r[k][1]||o&&o[k][1]).map(k=>`<tr><td>${NAME[k]}</td>${o?`<td>${f(o[k])}</td>`:''}<td>${f(r[k])}</td></tr>`).join('')}</table>`+
    r.w.map(([id,k,a])=>{const i=item(id);if(!i)return '';const own=a?(k==='p'?LG.sc(esc(a)):esc(a)):'Left blank';return `<div class="mnmiss"><div class="sx">${mnHas(i)?`<button type="button" class="btn ghost" data-mn="say" data-id="${id}" aria-label="Play">▶</button> `:''}${LG.sc(esc(i.t))}</div><div>${esc(i.en)}</div><div class="note">You: ${own}</div></div>`}).join('')+
    `<button type="button" class="btn go mngo" data-mn="close">Done</button>`}
function show(r){R0=r;view='res';draw();foc()}
const foc=()=>{const e=D.querySelector('#mnin')||D.querySelector('h3');if(e)e.focus({preventScroll:true})};
function open(w){if(typeof lgStop==='function')lgStop();
  if(!D){D=document.createElement('dialog');D.id='mndlg';D.setAttribute('aria-label','Monthly check');document.body.append(D);D.addEventListener('click',click);
    D.addEventListener('close',()=>{stop();p=null;if(typeof render==='function'&&!cur)render()});
    D.addEventListener('keydown',e=>{if(view!=='q'||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='Enter'&&e.target.id==='mnin'){e.preventDefault();D.querySelector('[data-mn=next]').click()}else if(/^[1-4]$/.test(e.key)&&e.target.id!=='mnin'){const b=D.querySelectorAll('.opt')[+e.key-1];if(b){e.preventDefault();b.click()}}})}
  if(w==='last'){const r=mnLast();if(!r)return;R0=r;view='res'}else{p=load();if(!p&&!mnReady())return;view='start'}
  draw();if(!D.open)D.showModal();foc()}
function click(e){const b=e.target.closest('[data-mn]');if(!b)return;const a=b.dataset.mn;
  if(a==='close'){D.close();return}
  if(a==='go'){if(!p)p=mnPaper();step();foc();return}
  if(a==='say'){play(item(b.dataset.id));return}
  if(!p||view!=='q')return;const q=p.qs[p.i];
  if(a==='play'){if(plays<2){bad=false;hear()}return}
  if(a==='skip'){stop();q.skip=1;p.i++;step();foc();return}
  if(a==='opt'){sel=q.ch[+b.dataset.j];D.querySelectorAll('.opt').forEach(x=>x.setAttribute('aria-pressed',x===b));D.querySelector('[data-mn=next]').disabled=false;return}
  if(a==='on'||a==='off'){if(a==='on')sel.push(+b.dataset.j);else sel.splice(+b.dataset.n,1);keepTop=true;draw();keepTop=false;return}
  if(a==='next'){stop();if(q.k!=='p')q.a=sel;else if(q.y==='arr')q.a=sel.length?sel.map(j=>q.ch[j]):null;else{const v=D.querySelector('#mnin').value.trim();q.a=v||null}p.i++;step();foc()}}
const quiz=()=>typeof NT!=='undefined'&&NT&&NT.type==='quiz';
const card=(k,s)=>`<button class="task" data-mno="${k}"><span class="th"><span class="tt"><span class="ic" aria-hidden="true">◷</span>Monthly check</span><span class="tx">${s}</span></span></button>`;
EXT.optional=(prev=>(...a)=>{const l=mnLast(),h=quiz()?'':load()?card('go','Carry on'):mnReady()?card('go',mnMins()+' min'):l?card('last',day(l.t)):'';return (prev?prev(...a)||'':'')+h})(EXT.optional);
document.addEventListener('click',e=>{const b=e.target.closest('[data-mno]');if(!b)return;e.preventDefault();e.stopPropagation();open(b.dataset.mno)},true);
})();

document.head.insertAdjacentHTML('beforeend',`<style>.pa{font-size:1.25em;line-height:1.6}.opt .pa,.opt{font-feature-settings:normal}</style>`);
// the options and answers are plain Punjabi strings: give them the bigger script size too
(()=>{const mo=new MutationObserver(()=>{document.querySelectorAll('#run .opt:not([data-g]),#run .popt:not([data-g]),#run .m:not([data-g])').forEach(e=>{e.dataset.g=1;if(/[\u0A00-\u0A7F]/.test(e.textContent))e.style.fontSize='1.15em'})});const r=document.getElementById('run');if(r)mo.observe(r,{childList:true,subtree:true})})();
// milestones: the Plan table shows live progress
const PA_MS=[['Reading the script',['pr1f','pr2f','pr2g','pw1','pw1b','pw2','pl0'],'Read Gurmukhi aloud, with the tones, and type a message.'],['Grammar you can trust',['pc1','pc2','pc3c','pc4b','pc4d','pc5b','ps3','pw5'],'Say simple present, past and future sentences with the right endings, and ਨੇ only where it belongs.'],['Family basics',['pr3','pr5','ps2b','ps4','pl3'],'Read family messages, name every relative, and talk about your own life for a few minutes.'],['Conversational',['ps5','pl4','pr6','pc7','pc7b'],'Hold a 15-minute conversation with a relative.'],['At home in it',['ps6','pl5'],'Follow and join family talk, tell stories and give your opinion.']];
const DAYS=PA_MS.map(([n,ids0,d])=>{const ids=ids0.flatMap(PA_PARTS),row=['',`<b>${n}</b><br><span class="note">${ids0.map(x=>x.slice(1).toUpperCase()).join(', ')}</span>`,d];Object.defineProperty(row,3,{get(){const k=ids.filter(id=>typeof learned==='function'&&learned(id)).length;return k===ids.length?'✓ reached':`${k} / ${ids.length} skills`}});return row});
