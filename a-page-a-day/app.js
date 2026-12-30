'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const main=$('#main');
let S={ui:/^zh/i.test(navigator.language||'')?'zh':'en',words:'learn',days:{},ql:{stage:1,ms:900},box:{},mk:3,cw:4,talk:0};
try{const o=JSON.parse(localStorage.getItem('pageaday')||'{}');if(o&&typeof o==='object')S={...S,...o}}catch(e){}
const ql=new URLSearchParams(location.search).get('lang');if(ql==='zh'||ql==='en')S.ui=ql;
const save=()=>{try{localStorage.setItem('pageaday',JSON.stringify(S))}catch(e){}};
const t=(en,zh)=>S.ui==='zh'?zh:en;
const learn=()=>S.words==='learn';
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
const W=en=>WORDS.find(w=>w.en===en);
const dayKey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dayNum=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const played=()=>S.days[dayKey()]||[];
function done(id){const k=dayKey();S.days[k]=[...new Set([...(S.days[k]||[]),id])];save()}
const canSpeak='speechSynthesis'in window;
function speak(text,lang){if(!canSpeak)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang||(learn()?'en-US':'zh-CN');u.rate=.8;
  const v=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').startsWith(u.lang));if(v)u.voice=v;speechSynthesis.speak(u)}
const sayBtn=(text,lang)=>canSpeak?`<button class="say" data-say="${text.replace(/"/g,'&quot;')}" data-l="${lang||''}" aria-label="${t('Listen','听一听')}">🔊</button>`:'';
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)speak(b.dataset.say,b.dataset.l)});
const say=m=>{$('#live').textContent='';setTimeout(()=>$('#live').textContent=m,40)};
const label=w=>learn()?`<span lang="en">${w.en}</span>`:`<span lang="zh-CN">${w.zh}</span>`;
const name=w=>learn()?w.en:w.zh;

// Every screen change bumps `run`, so timers from a game that was left never fire.
let run=0,current=null;
const later=(f,ms)=>{const r=run;setTimeout(()=>{if(r===run)f()},ms)};
function screen(html){main.innerHTML=html;window.scrollTo(0,0);const h=$('h1',main);if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
const GAMES=[
 {id:'look',em:'👀',n:['Quick look','眼明手快'],d:['Catch two things at once','一眼看清两样东西'],f:()=>quickIntro()},
 {id:'cross',em:'✏️',n:['Crossword','填字游戏'],d:['Fill in words from clues','看提示，填词语'],f:()=>crossword()},
 {id:'keep',em:'🧠',n:['Remember it','记一记'],d:['Learn five and keep them','学五个，记住它们'],f:()=>keeper()},
 {id:'shop',em:'🧺',n:['Go shopping','去买菜'],d:['Hold a list in your head','把购物清单记在心里'],f:()=>market()},
 {id:'talk',em:'💬',n:['Talk together','聊一聊'],d:['A question to share with family','和家人聊一个话题'],f:()=>talk()}];
function go(f){run++;current=f;if(canSpeak)speechSynthesis.cancel();document.documentElement.lang=S.ui==='zh'?'zh-CN':'en';
  $('#homeBtn').textContent=t('A Page a Day','每日一页');$$('[data-ui]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ui===S.ui));f()}
$$('[data-ui]').forEach(b=>b.onclick=()=>{S.ui=b.dataset.ui;save();go(current)});
$('#homeBtn').onclick=()=>go(home);
const head=(title,right='')=>`<div class="bar"><button class="link" data-home>${t('Back to today','回到今天')}</button><span id="count">${right}</span></div><h1>${title}</h1>`;
const wireHome=()=>$$('[data-home]',main).forEach(b=>b.onclick=()=>go(home));
const gname=id=>{const g=GAMES.find(g=>g.id===id);return t(...g.n)};

function home(){
  const d=new Date(),wd=d.getDay(),en=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],zh='日一二三四五六';
  const mon=d.toLocaleString('en-US',{month:'long'}),p=played(),next=GAMES.find(g=>!p.includes(g.id));
  let week='';const off=(wd+6)%7;
  for(let i=0;i<7;i++){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate()-off+i),on=(S.days[dayKey(x)]||[]).length>0;
    week+=`<div class="${on?'on':''}">${t(en[x.getDay()].slice(0,3),zh[x.getDay()])}<i>${on?'✓':''}</i></div>`}
  screen(`<div class="home"><section class="cal" style="--c:var(${wd%6?'--green':'--red'})" aria-label="${t('Today','今天')}">
   <div class="mon"><span lang="en">${mon}</span><span>${d.getFullYear()}</span><span lang="zh-CN">${d.getMonth()+1}月</span></div>
   <div class="num">${d.getDate()}</div>
   <div class="wd"><span lang="en">${en[wd]}</span><span lang="zh-CN">星期${zh[wd]}</span></div>
   <div class="week">${week}</div></section>
  <section><h1>${next?(p.length?t('What would you like to do next?','接下来想做什么？'):t('What would you like to do today?','今天想做什么？')):t('Today\'s page is full. Well done.','今天的都做完了，真棒。')}</h1>
   <div class="words"><span id="wl">${t('Play in','游戏用语')}</span><div class="seg" role="group" aria-labelledby="wl">
    <button data-w="learn" aria-pressed="${learn()}">${t('English words','学英语')}</button><button data-w="zh" aria-pressed="${!learn()}">${t('Chinese words','纯中文')}</button></div></div>
   <ul class="rows">${GAMES.map(g=>`<li class="${g===next?'next':''}"><button data-g="${g.id}"><span class="em" aria-hidden="true">${g.em}</span><span><b>${t(...g.n)}</b><small>${t(...g.d)}</small></span><span class="st">${p.includes(g.id)?t('Done','完成'):''}</span></button></li>`).join('')}</ul>
   <div class="foot"><button class="link" id="why">${t('Why these games? See the research','为什么选这些游戏？看看研究依据')}</button></div></section></div>`);
  $$('[data-g]').forEach(b=>b.onclick=()=>go(GAMES.find(g=>g.id===b.dataset.g).f));
  $$('[data-w]').forEach(b=>b.onclick=()=>{S.words=b.dataset.w;save();go(home);$(`[data-w=${S.words}]`).focus()});
  $('#why').onclick=()=>go(why);
}
function finish(id,title,text,again){done(id);const p=played(),nx=GAMES.find(g=>!p.includes(g.id));
  screen(`<div class="stage"><h1>${title}</h1><p class="q">${text}</p><div class="acts">${nx?`<button class="big" id="nx">${t('Next: ','下一个：')}${gname(nx.id)}</button>`:''}
  <button class="plain" id="ag">${t('Play again','再玩一次')}</button><button class="plain" data-home>${t('Finish for now','先休息')}</button></div></div>`);
  if(nx)$('#nx').onclick=()=>go(nx.f);$('#ag').onclick=()=>go(again);wireHome()}

/* 1. Quick look: name the middle picture, and point to the star at the edge */
const SPOTS=[...Array(8)].map((_,i)=>{const a=i*Math.PI/4;return[50+37*Math.cos(a),50+37*Math.sin(a)]});
function quickIntro(){
  const two=S.ql.stage>1;
  screen(`<div class="stage">${head(gname('look'))}<p class="q">${two?t('A picture will flash in the middle, and a star near the edge. Say what the picture was, then tap where the star was.','中间会闪出一张图，边上会闪出一颗星。先说中间是什么，再点星星的位置。'):t('A picture will flash in the middle. Then tell me what it was.','中间会闪出一张图。看完告诉我是什么。')}</p>
  <p>${t('Keep your eyes on the plus sign. It gets faster when you do well and slower when you need time.','眼睛看着中间的加号。答得好会变快，需要时间就会变慢。')}</p>
  <div class="acts"><button class="big" id="st">${t('Start','开始')}</button></div></div>`);wireHome();$('#st').onclick=()=>go(quick);
}
function quick(){
  const N=12;let i=0,streak=0,right=0,q=S.ql;
  screen(`<div class="stage">${head(gname('look'),'')}<div class="arena" id="ar"></div><p class="msg" id="m"></p><div id="a"></div></div>`);wireHome();
  const ar=$('#ar'),a=$('#a'),m=$('#m');
  function trial(){
    if(i>=N){save();return finish('look',t('Good looking!','好眼力！'),t(`You got ${right} of ${N}. The pictures now show for ${(q.ms/1000).toFixed(2)} seconds.`,`答对 ${right} 次，共 ${N} 次。现在图片只显示 ${(q.ms/1000).toFixed(2)} 秒。`),quick)}
    i++;$('#count').textContent=`${i} / ${N}`;a.innerHTML='';m.textContent=t('Look at the plus sign','看着加号');m.className='msg';
    const pr=shuffle(pick(PAIRS)).map(W),target=pr[0],spot=Math.random()*8|0,stage=q.stage;
    ar.className='arena';ar.innerHTML='<span class="cross">+</span>';
    later(()=>{
      ar.innerHTML=`<span class="mid">${target.em}</span>`+(stage>1?SPOTS.map((s,k)=>k===spot?`<span class="spot" style="left:${s[0]}%;top:${s[1]}%">⭐</span>`:stage>2?`<span class="noise" style="left:${s[0]}%;top:${s[1]}%"></span>`:'').join(''):'');
      const r=run;requestAnimationFrame(t0=>{const tick=now=>{if(r!==run)return;if(now-t0>=q.ms-8){ar.innerHTML='';ar.className='arena mask';later(ask,350)}else requestAnimationFrame(tick)};requestAnimationFrame(tick)});
    },1000);
    function ask(){ar.className='arena';ar.innerHTML='<span class="cross">?</span>';m.textContent=t('What was in the middle?','中间是什么？');say(m.textContent);
      a.innerHTML=`<div class="opts two">${shuffle(pr).map(w=>`<button class="opt" data-e="${w.en}">${label(w)}${learn()?`<small lang="zh-CN">${w.zh}</small>`:''}</button>`).join('')}</div>`;
      $$('[data-e]',a).forEach(b=>b.onclick=()=>{const ok=b.dataset.e===target.en;a.innerHTML='';if(stage>1)where(ok);else end(ok)})}
    function where(ok1){m.textContent=t('Where was the star?','星星在哪里？');say(m.textContent);
      ar.innerHTML=SPOTS.map((s,k)=>`<button class="hit" data-k="${k}" aria-label="${t('Place','位置')} ${k+1}" style="left:${s[0]}%;top:${s[1]}%"></button>`).join('');
      $$('.hit',ar).forEach(b=>b.onclick=()=>{const ok2=+b.dataset.k===spot;$$('.hit',ar).forEach(x=>x.disabled=true);const g=$(`[data-k="${spot}"]`,ar);g.classList.add('good');g.textContent='⭐';end(ok1&&ok2)})}
    function end(ok){
      if(stage<2)ar.innerHTML='';ar.insertAdjacentHTML('beforeend',`<span class="mid">${target.em}</span>`);
      speak(name(target));
      if(ok){right++;if(++streak>=2){streak=0;q.ms=Math.max(60,Math.round(q.ms*.82))}}else{streak=0;q.ms=Math.min(1500,Math.round(q.ms*1.2))}
      if(q.ms<=280&&q.stage<3){q.stage++;q.ms=700}else if(q.ms>=1300&&q.stage>1){q.stage--;q.ms=600}
      save();m.className='msg '+(ok?'ok':'no');m.innerHTML=(ok?t('Yes! ','对了！'):t('It was ','刚才是：'))+label(target);say(m.textContent);
      a.innerHTML=`<div class="acts"><button class="big" id="n">${t('Next','下一个')}</button></div>`;$('#n').onclick=()=>stage<q.stage?levelUp():trial();$('#n').focus({preventScroll:true})}
    function levelUp(){ar.innerHTML='<span class="mid">⭐</span>';m.className='msg';m.textContent=q.stage===2?t('New challenge: now also watch for a star near the edge.','新挑战：同时留意边上的星星。'):t('New challenge: find the star among grey squares.','新挑战：在灰色方块中找出星星。');
      a.innerHTML=`<div class="acts"><button class="big" id="n">${t('Next','下一个')}</button></div>`;$('#n').onclick=trial}
  }
  trial();
}

/* 2. Crossword: built fresh each time from the word list */
function build(pool,count,max){
  let best=null;
  for(let tr=0;tr<80;tr++){
    const g=new Map(),placed=[],K=(x,y)=>x+','+y;let ws=shuffle(pool),b=[0,0,0,0];
    const put=(e,x,y,h)=>{[...e.w].forEach((c,i)=>g.set(K(x+(h?i:0),y+(h?0:i)),c));placed.push({...e,x,y,h});const n=[...e.w].length-1;b=[Math.min(b[0],x),Math.min(b[1],y),Math.max(b[2],x+(h?n:0)),Math.max(b[3],y+(h?0:n))]};
    const fits=(w,x,y,h)=>{const L=w.length,dx=h?1:0,dy=h?0:1;if(g.has(K(x-dx,y-dy))||g.has(K(x+dx*L,y+dy*L)))return 0;let cr=0;
      for(let i=0;i<L;i++){const X=x+dx*i,Y=y+dy*i,c=g.get(K(X,Y));if(c){if(c!==w[i])return 0;cr++}else if(g.has(K(X+dy,Y+dx))||g.has(K(X-dy,Y-dx)))return 0}
      if(cr===L)return 0;const x2=x+dx*(L-1),y2=y+dy*(L-1);if(Math.max(b[2],x2)-Math.min(b[0],x)>=max||Math.max(b[3],y2)-Math.min(b[1],y)>=max)return 0;return cr};
    put(ws.shift(),0,0,true);
    for(const e of ws){if(placed.length>=count)break;const w=[...e.w];let opt=null;
      for(const[k,c]of g){const[x,y]=k.split(',').map(Number);w.forEach((ch,i)=>{if(ch!==c)return;for(const h of[true,false]){const X=x-(h?i:0),Y=y-(h?0:i),s=fits(w,X,Y,h);if(s&&(!opt||s>opt.s))opt={X,Y,h,s}}})}
      if(opt)put(e,opt.X,opt.Y,opt.h)}
    if(!best||placed.length>best.placed.length)best={placed,g,b};if(best.placed.length>=count)break;
  }
  const[x0,y0,x1,y1]=best.b;return{cols:x1-x0+1,rows:y1-y0+1,words:best.placed.map(p=>({...p,x:p.x-x0,y:p.y-y0,cells:[...p.w].map((_,i)=>(p.x-x0+(p.h?i:0))+','+(p.y-y0+(p.h?0:i)))})),sol:new Map([...best.g].map(([k,c])=>{const[x,y]=k.split(',').map(Number);return[(x-x0)+','+(y-y0),c]}))};
}
function crossword(){
  const L=learn();
  const pool=L?WORDS.filter(w=>w.en.length>=3&&w.en.length<=7).map(w=>({w:w.en.toUpperCase(),r:w})):IDIOMS.map(i=>({w:i.w,r:i}));
  const P=build(pool,S.cw,8),val=new Map(),lock=new Set();let cur=0,at=0,bank=[],helped=0;
  screen(`<div class="stage">${head(gname('cross'))}<div class="clue" id="c"></div><div class="grid" id="g" style="grid-template-columns:repeat(${P.cols},minmax(34px,var(--cell)))"></div><div class="bank" id="b"></div><p class="msg" id="m"></p>
   <div class="acts"><button class="plain" id="h">${t('Give me a letter','提示一个字')}</button><button class="plain" id="e">${t('Erase','擦掉')}</button><button class="plain" id="nw">${t('Next clue','下一题')}</button></div></div>`);wireHome();
  const solved=w=>w.cells.every(k=>lock.has(k)),msg=(x,c='')=>{$('#m').textContent=x;$('#m').className='msg '+c;say(x)};
  function choose(n,cell){cur=n;const w=P.words[n];at=cell!==undefined?w.cells.indexOf(cell):w.cells.findIndex(k=>!val.has(k));if(at<0)at=0;
    const all=[...P.sol.values(),...pool.flatMap(p=>[...p.w])],need=[...new Set(w.w)],ex=shuffle([...new Set(all)].filter(c=>!need.includes(c))).slice(0,Math.max(3,8-need.length));bank=shuffle([...need,...ex]);draw()}
  function draw(){const w=P.words[cur],r=w.r;
    $('#c').innerHTML=L?`<span class="em">${r.em}</span><div><b lang="zh-CN">${r.zh}</b><span lang="en">${solved(w)?r.s:r.s.replace(new RegExp(r.en,'i'),'_____')}</span></div>`:`<div><b lang="zh-CN">${r.c}</b><span>${t('four characters','四字词语')}</span></div>`;
    let h='';for(let y=0;y<P.rows;y++)for(let x=0;x<P.cols;x++){const k=x+','+y;if(!P.sol.has(k)){h+='<span></span>';continue}
      const i=w.cells.indexOf(k);h+=`<button class="cell ${lock.has(k)?'done':i===at?'at':i>=0?'cur':''}" data-k="${k}" aria-label="${t('Row','行')} ${y+1}, ${t('column','列')} ${x+1}: ${val.get(k)||t('empty','空')}">${val.get(k)||''}</button>`}
    $('#g').innerHTML=h;$$('.cell').forEach(b=>b.onclick=()=>{const k=b.dataset.k,o=P.words.map((w,i)=>i).filter(i=>P.words[i].cells.includes(k));choose(o.length>1&&o.includes(cur)&&w.cells[at]===k?o.find(i=>i!==cur):o.includes(cur)?cur:o[0],k)});
    $('#b').innerHTML=solved(w)?'':bank.map(c=>`<button data-c="${c}">${c}</button>`).join('');$$('#b button').forEach(b=>b.onclick=()=>type(b.dataset.c));
    $('#count').textContent=`${P.words.filter(solved).length} / ${P.words.length}`}
  function type(c){const w=P.words[cur];if(solved(w))return;if(lock.has(w.cells[at]))at=w.cells.findIndex(k=>!val.has(k));if(at<0)return;val.set(w.cells[at],c);$('#m').textContent='';
    if(w.cells.every(k=>val.has(k)))check();else{let n=at;do{n=(n+1)%w.cells.length}while(val.has(w.cells[n]));at=n;draw()}}
  function check(){const w=P.words[cur];let ok=true;w.cells.forEach(k=>{if(val.get(k)!==P.sol.get(k)){ok=false;val.delete(k)}});
    if(!ok){msg(t('Almost. I kept the ones that are right.','差一点。对的我都留着了。'),'no');at=w.cells.findIndex(k=>!val.has(k));return draw()}
    w.cells.forEach(k=>lock.add(k));speak(L?w.r.en:w.w);
    draw();if(P.words.every(solved)){msg(t('You filled the whole puzzle!','整张都填好了！'),'ok');if(helped<=1)S.cw=Math.min(8,S.cw+1);else if(helped>4)S.cw=Math.max(3,S.cw-1);save();$('#nw').remove();$('#h').remove();$('#e').className='big';$('#e').textContent=t('Finish','完成');$('#e').onclick=()=>finish('cross',t('Puzzle complete!','填字完成！'),t(`You found ${P.words.length} words: `,`你填出了 ${P.words.length} 个词：`)+P.words.map(x=>L?x.r.en:x.w).join(t(', ','、')),crossword);$('#e').scrollIntoView({block:'nearest'})}
    else msg((L?w.r.en+' ':w.w+' ')+t('is right. Pick the next clue.','对了。来下一题。'),'ok')}
  $('#h').onclick=()=>{const w=P.words[cur];if(solved(w))return next();helped++;let i=at;if(val.get(w.cells[i])===P.sol.get(w.cells[i]))i=w.cells.findIndex(k=>val.get(k)!==P.sol.get(k));if(i<0)return;at=i;val.delete(w.cells[i]);type(P.sol.get(w.cells[i]))};
  $('#e').onclick=()=>{P.words[cur].cells.forEach(k=>{if(!lock.has(k))val.delete(k)});choose(cur)};
  function next(){$('#m').textContent='';for(let i=1;i<=P.words.length;i++){const n=(cur+i)%P.words.length;if(!solved(P.words[n]))return choose(n)}}
  $('#nw').onclick=next;const r=run;
  const key=e=>{if(r!==run)return document.removeEventListener('keydown',key);if(L&&/^[a-z]$/i.test(e.key)&&!e.ctrlKey&&!e.metaKey&&$('#nw'))type(e.key.toUpperCase())};document.addEventListener('keydown',key);
  choose(0);
}

/* 3. Remember it: recall at growing gaps. English words return on later days. */
function keeper(){
  const L=learn(),today=dayNum();let items;
  if(L){const due=shuffle(WORDS.filter(w=>S.box[w.en]&&S.box[w.en].due<=today)).slice(0,3),fresh=shuffle(WORDS.filter(w=>!S.box[w.en]));
    items=[...due,...fresh].slice(0,5);if(items.length<5)items=[...items,...shuffle(WORDS.filter(w=>!items.includes(w))).slice(0,5-items.length)];items=items.map(w=>({w,old:due.includes(w)}))}
  else{const lk=shuffle(LIKES);items=shuffle(PEOPLE).slice(0,5).map((p,i)=>({em:p[0],n:p[1],like:WORDS.find(w=>w.zh===lk[i])}))}
  const todo=[...items],act=[];let step=0,last=null;const need=3,gaps=[1,3,5];
  const total=items.length*need;let got=0;
  screen(`<div class="stage">${head(gname('keep'))}<div id="x"></div></div>`);wireHome();const x=$('#x');
  function advance(){step++;$('#count').textContent=`${got} / ${total}`;
    const live=act.filter(i=>i.stage<need);
    let ready=live.filter(i=>i.due<=step).sort((a,b)=>a.due-b.due)[0];
    if(ready)return test(ready);
    if(todo.length)return intro(todo.shift());
    if(live.length)return test(live.filter(i=>i!==last).concat(live).sort((a,b)=>(a===last)-(b===last)||a.due-b.due)[0]);
    if(L){items.forEach(i=>{const o=S.box[i.w.en]||{b:0},b=i.miss?1:Math.min(6,o.b+1);S.box[i.w.en]={b,due:today+[0,1,3,7,14,30,60][b]}});save()}
    finish('keep',t('All five remembered!','五个都记住了！'),L?items.map(i=>i.w.en).join(', ')+'. '+t('They will come back in a few days.','过几天它们会再来考考你。'):items.map(i=>`${i.n}喜欢${i.like.zh}`).join('、')+'。',keeper)}
  function intro(it){it.stage=0;it.due=step+1;act.push(it);last=it;
    x.innerHTML=`<p>${it.old?t('Do you still know this one?','这个还记得吗？'):t('Look, listen, and say it aloud.','看一看，听一听，大声说出来。')}</p>`+(L?`<div class="card"><div class="em">${it.w.em}</div><div class="w" lang="en">${it.w.en}</div><div class="z" lang="zh-CN">${it.w.zh}</div>${sayBtn(it.w.en+'. '+it.w.s,'en-US')}<p lang="en">${it.w.s}</p><p lang="zh-CN" style="margin-top:0">${it.w.sz}</p></div>`:
     `<div class="card" lang="zh-CN"><div class="em">${it.em}</div><div class="w">${it.n}</div>${sayBtn(`${it.n}喜欢${it.like.zh}`,'zh-CN')}<p>${it.n}喜欢${it.like.zh} ${it.like.em}</p></div>`)+`<div class="acts"><button class="big" id="n">${t('I\'ve got it','记住了')}</button></div>`;
    speak(L?it.w.en:`${it.n}喜欢${it.like.zh}`);$('#n').onclick=advance}
  function test(it){last=it;let q,opts,pic=false;const s=it.stage;
    if(L){const w=it.w,others=shuffle(WORDS.filter(o=>o!==w&&o.cat===w.cat)).slice(0,s?3:2);opts=shuffle([w,...others]).map(o=>({ok:o===w,h:s===1?o.em:o.en,a:s===1?o.zh:''}));pic=s===1;
      q=s===0?`<span class="em">${w.em}</span>${w.zh}<br>${t('What is this in English?','用英语怎么说？')}`:s===1?`${canSpeak?sayBtn(w.en,'en-US'):''} <span lang="en">${w.en}</span><br>${t('Which picture is it?','是哪张图？')}`:`<span lang="en">${w.s.replace(new RegExp(w.en,'i'),'_____')}</span><br><small lang="zh-CN">${w.sz}</small>`;
      if(s===1)speak(w.en)}
    else{const ot=shuffle(items.filter(o=>o!==it));const mk=(f,p)=>shuffle([it,...ot.slice(0,s?3:2)]).map(o=>({ok:o===it,h:f(o),a:p?p(o):''}));
      if(s===0){q=`<span class="em">${it.em}</span>这是谁？`;opts=mk(o=>o.n)}else if(s===1){q=`<span class="em">${it.em}</span>他或她喜欢什么？`;opts=mk(o=>o.like.em,o=>o.like.zh);pic=true}else{q=`谁喜欢${it.like.zh}?<span class="em">${it.like.em}</span>`;opts=mk(o=>o.n)}}
    x.innerHTML=`<p class="q">${q}</p><div class="opts ${opts.length===4||pic?'two':''}">${opts.map(o=>`<button class="opt ${pic?'pic':''}" data-ok="${+o.ok}" ${o.a?`aria-label="${o.a}"`:''}>${o.h}</button>`).join('')}</div><p class="msg" id="m"></p><div id="n0"></div>`;
    $$('.opt',x).forEach(b=>b.onclick=()=>{const ok=b.dataset.ok==='1';$$('.opt',x).forEach(o=>{o.disabled=true;o.classList.add(o.dataset.ok==='1'?'good':'dim')});
      if(ok){got++;it.due=step+gaps[it.stage];it.stage++}else{it.miss=true;it.due=step+2}
      $('#count').textContent=`${got} / ${total}`;const an=L?`${it.w.en} = ${it.w.zh}`:`${it.n}喜欢${it.like.zh}`;const m=$('#m');m.className='msg '+(ok?'ok':'no');m.textContent=(ok?t('Yes! ','对了！'):t('Here it is: ','答案在这里：'))+an;say(m.textContent);speak(L?it.w.en:an);
      $('#n0').innerHTML=`<button class="big" id="n">${t('Next','下一个')}</button>`;$('#n').onclick=advance;$('#n').focus({preventScroll:true});$('#n').scrollIntoView({block:'nearest'})})}
  advance();
}

/* 4. Go shopping: read a list, do a small sum, then shop from memory */
function market(){
  const L=learn(),food=WORDS.filter(w=>w.cat==='food'),T=3;let trip=0,good=0;
  function start(){trip++;const list=shuffle(food).slice(0,S.mk);
    screen(`<div class="stage">${head(gname('shop'),`${trip} / ${T}`)}<p>${t('Read the list aloud. Take as long as you like.','把清单大声读一遍，不用着急。')}</p><ul class="list">${list.map(w=>`<li><span>${label(w)} ${L?`<small lang="zh-CN">${w.zh}</small>`:''}</span>${sayBtn(name(w))}</li>`).join('')}</ul><div class="acts"><button class="big" id="n">${t('Go to the shop','去商店')}</button></div></div>`);wireHome();
    $('#n').onclick=()=>pay(list)}
  function pay(list){const two=shuffle(food.filter(w=>!list.includes(w))).slice(0,2),a=2+(Math.random()*7|0),b=2+(Math.random()*7|0),s=a+b,o=shuffle([s,s+1+(Math.random()*2|0),s-1]);
    const isEn=L;
    screen(`<div class="stage">${head(t('On the way, a small sum','路上算一算'),`${trip} / ${T}`)}<p class="q"><span class="em">${two[0].em} ${two[1].em}</span>${isEn?`<span lang="en">${two[0].en}: $${a}<br>${two[1].en}: $${b}<br>How much together?</span>`:`${two[0].zh}${a}元，${two[1].zh}${b}元。<br>一共多少钱？`}</p>${isEn&&S.ui==='zh'?'<p>一共多少钱？</p>':''}<div class="opts">${o.map(v=>`<button class="opt" data-v="${v}">${isEn?'$'+v:v+'元'}</button>`).join('')}</div><p class="msg" id="m"></p></div>`);wireHome();
    $$('[data-v]').forEach(x=>x.onclick=()=>{const ok=+x.dataset.v===s;$$('[data-v]').forEach(y=>{y.disabled=true;y.classList.add(+y.dataset.v===s?'good':'dim')});$('#m').className='msg '+(ok?'ok':'no');$('#m').textContent=`${a} + ${b} = ${s}`;say($('#m').textContent);$('#m').insertAdjacentHTML('afterend',`<button class="big" id="n">${t('Now shop','开始买')}</button>`);$('#n').onclick=()=>shop(list);$('#n').focus({preventScroll:true});$('#n').scrollIntoView({block:'nearest'})})}
  function shop(list){const n=S.mk<=4?9:12,shelf=shuffle([...list,...shuffle(food.filter(w=>!list.includes(w))).slice(0,n-list.length)]),sel=new Set();
    screen(`<div class="stage">${head(t(`Which ${list.length} were on your list?`,`清单上是哪 ${list.length} 样？`),`${trip} / ${T}`)}<div class="shelf">${shelf.map(w=>`<button class="opt" data-e="${w.en}" aria-pressed="false" aria-label="${name(w)}">${w.em}</button>`).join('')}</div><p class="msg" id="m"></p><div class="acts"><button class="big" id="n">${t('Check my basket','看看篮子')}</button></div></div>`);wireHome();
    const m=$('#m');$$('[data-e]').forEach(b=>b.onclick=()=>{const e=b.dataset.e;if(sel.has(e))sel.delete(e);else if(sel.size<list.length)sel.add(e);else{m.textContent=t(`Only ${list.length}. Tap one to put it back.`,`只要 ${list.length} 样。点一下可以放回去。`);return}
      b.classList.toggle('sel',sel.has(e));b.setAttribute('aria-pressed',sel.has(e));m.className='msg';m.textContent=t(`${sel.size} of ${list.length}`,`已选 ${sel.size} / ${list.length}`)});
    $('#n').onclick=()=>{if(sel.size<list.length){m.className='msg';m.textContent=t(`Choose ${list.length-sel.size} more. A guess is fine.`,`再选 ${list.length-sel.size} 样，猜一猜也可以。`);return}
      const hit=list.filter(w=>sel.has(w.en)).length,ok=hit===list.length;if(ok)good++;S.mk=ok?Math.min(8,S.mk+1):hit<list.length-1?Math.max(2,S.mk-1):S.mk;save();
      $$('[data-e]').forEach(b=>{b.disabled=true;b.classList.remove('sel');b.classList.add(list.some(w=>w.en===b.dataset.e)?'good':'dim')});
      m.className='msg '+(ok?'ok':'no');m.innerHTML=(ok?t('Everything on the list! ','清单上的都买到了！'):t(`${hit} of ${list.length}. The list was: `,`买对 ${hit} 样。清单是：`))+list.map(w=>L?`${w.en} <span lang="zh-CN">${w.zh}</span>`:w.zh).join(t(', ','、'));say(m.textContent);
      $('#n').textContent=trip<T?t('Next list','下一张清单'):t('Finish','完成');$('#n').onclick=()=>trip<T?start():finish('shop',t('Home from the shops!','买完回家啦！'),t(`${good} of ${T} lists were perfect. Next time the list will have ${S.mk} things.`,`${T} 张清单里有 ${good} 张全对。下次清单有 ${S.mk} 样东西。`),market)}}
  start();
}

/* 5. Talk together */
function talk(){const c=TALK[S.talk%TALK.length],L=learn();
  screen(`<div class="stage">${head(gname('talk'))}<p>${t('Ask each other. There is no wrong answer. If nobody is here, call someone or say it aloud.','互相问一问，没有错误答案。身边没人的话，打个电话，或者自己大声说。')}</p>
  <div class="card" style="text-align:left">${L?`<div class="w" lang="en" style="font-size:1.9rem">${c[0]}</div><p lang="zh-CN" style="margin-left:0">${c[1]}</p>${sayBtn(c[0],'en-US')}<p style="margin:14px 0 0">${t('Start like this:','可以这样开头：')}</p><p lang="en" style="margin:0"><b>${c[2]}</b></p><p lang="zh-CN" style="margin:0">${c[3]}</p>`:`<div class="w" lang="zh-CN" style="font-size:1.9rem">${c[1]}</div>${sayBtn(c[1],'zh-CN')}<p style="margin:14px 0 0">${t('Start like this:','可以这样开头：')}</p><p lang="zh-CN" style="margin:0"><b>${c[3]}</b></p>`}</div>
  <div class="acts"><button class="big" id="n">${t('We talked','聊过了')}</button><button class="plain" id="o">${t('Another question','换一个话题')}</button></div></div>`);wireHome();
  $('#o').onclick=()=>{S.talk++;save();go(talk)};$('#n').onclick=()=>{S.talk++;finish('talk',t('Good conversation!','聊得真好！'),t('There is a new question waiting tomorrow.','明天还有新话题。'),talk)}}

/* Research */
function why(){
  const a=(u,x)=>`<a href="${u}" target="_blank" rel="noopener">${x}</a>`;
  const R=[
   ['look',['ACTIVE is a US randomized trial of adults 65 and older. After 20 years, 40% of people given speed training plus later refresher sessions had a dementia diagnosis, against 49% of people given no training. That is a 25% lower rate.',
     'ACTIVE 是美国一项针对 65 岁以上老人的随机试验。20 年后，接受速度训练并参加后续巩固课的人中，40% 被诊断为痴呆；没有训练的人是 49%，发生率低了 25%。'],
    ['Speed training without the refreshers showed no clear benefit, and neither did the memory or reasoning training. This game copies the idea (a middle picture plus an edge target, getting faster). It is not the program that was tested.',
     '没有参加巩固课的人看不出明显好处，记忆训练和推理训练也一样。这个游戏借用了同样的思路（中间看图、边上找目标、逐渐加快）,但不是试验中用的那套程序。'],
    [['https://doi.org/10.1002/trc2.70197','Coe et al., 2026'],['https://www.nih.gov/news-events/news-releases/cognitive-speed-training-over-weeks-may-delay-diagnosis-dementia-over-decades','NIH'],['https://www.eurekalert.org/news-releases/1115744','Johns Hopkins']]],
   ['cross',['In the COG-IT trial, 107 people with mild cognitive impairment did web crosswords or computer brain games, and were followed for 78 weeks. The crossword group did better on thinking tests and daily tasks.',
     'COG-IT 试验中，107 位轻度认知障碍者做网上填字或电脑脑力游戏，研究者跟踪了 78 周。填字组在认知测试和日常生活能力上表现更好。'],
    ['There was no group that did neither, so it shows crosswords beat those games, not that they prevent dementia. A larger trial, COGIT-2, was set up to check. Those puzzles were also full-size and harder than these.',
     '试验没有设置“什么都不做”的对照组，所以只能说明填字比那些游戏好，不能说明它能预防痴呆。更大的 COGIT-2 试验就是为了验证这一点。另外，试验用的填字更大、更难。'],
    [['https://scholars.duke.edu/publication/1595884','Devanand et al., 2022'],['https://pmc.ncbi.nlm.nih.gov/articles/PMC12369482/','COGIT-2']]],
   ['keep',['Spaced retrieval means recalling something after longer and longer gaps. Reviews find it helps people with dementia learn new information, and one study found it beat trial and error for learning names and faces.',
     '“间隔回忆”就是隔越来越长的时间再想一遍。综述发现，它能帮助痴呆患者学会新信息；有研究发现，记人名和面孔时，它比反复试错更有效。'],
    ['It helps you keep the things you practice. It has not been shown to slow dementia.','它帮助记住练习过的内容，但没有证据说明能延缓痴呆。'],
    [['https://pubmed.ncbi.nlm.nih.gov/21229436/','PubMed 21229436'],['https://www.cambridge.org/core/journals/international-psychogeriatrics/article/abs/literature-review-of-spacedretrieval-interventions-a-direct-memory-intervention-for-people-with-dementia/084A0C287F13F06E47EBEBD8A7C3D76D','Creighton et al., 2013']]],
   ['shop',['This is an everyday memory exercise with a little arithmetic and English vocabulary.','这是贴近生活的记忆练习，加一点算术和英语词汇。'],
    ['It has the weakest support here. Memory training in ACTIVE did not lower dementia diagnoses. It is included for variety and useful words.','它的依据最弱：ACTIVE 试验中的记忆训练没有降低痴呆诊断率。放进来是为了增加变化，并学些实用词汇。'],
    [['https://doi.org/10.1002/trc2.70197','Coe et al., 2026']]],
   ['talk',['Cognitive stimulation means talking, word games and puzzles, usually in a small group. A Cochrane review of 37 studies found it probably gives small benefits to thinking in people who already have mild to moderate dementia.',
     '“认知刺激”是指聊天、文字游戏和拼图等活动，通常是小组进行。Cochrane 综述汇总了 37 项研究，认为它对轻中度痴呆患者的认知可能有小幅帮助。'],
    ['Most of those studies used groups led by a trained person. This works best with family, not alone.','多数研究是由受过训练的人带领小组进行的。所以最好和家人一起做，不要一个人做。'],
    [['https://www.cochrane.org/evidence/CD005562_can-cognitive-stimulation-benefit-people-dementia','Cochrane, 2023']]]];
  const src=l=>`<p>${t('Read: ','原文：')}${l.map(([u,x])=>a(u,x)).join(t(', ','、'))}</p>`;
  screen(`<div class="why">${head(t('Why these games?','为什么选这些游戏？'))}
  <div class="lead"><p>${t('No game is proven to prevent, treat or cure dementia. These are enjoyable practice, chosen because the research behind them is better than most.','目前没有任何游戏被证明能预防、治疗或治愈痴呆。这些是有趣的练习，选它们是因为背后的研究比大多数游戏更扎实。')}</p>
  <p>${t('If you notice memory changes, please see a doctor. Some causes can be treated.','如果发现记忆有变化，请去看医生。有些原因是可以治疗的。')}</p></div>
  ${R.map(([id,f,l,s])=>`<section><h2>${gname(id)}</h2><p>${t(...f)}</p><p><b>${t('What it doesn\'t show: ','还不能说明的：')}</b>${t(...l)}</p>${src(s)}</section>`).join('')}
  <section><h2>${t('Learning English','学英语')}</h2><p>${t('Two Hong Kong trials taught English to Cantonese speakers with mild cognitive impairment. Thinking scores rose from before to after the lessons in both.','香港有两项试验，教患有轻度认知障碍的粤语长者学英语。两项试验中，学习后的认知得分都比学习前有所提高。')}</p>
  <p><b>${t('What it doesn\'t show: ','还不能说明的：')}</b>${t('In the first trial, people doing puzzles improved too, and the groups did not differ significantly. In the second, English beat listening to music on only one attention test, and many people dropped out.','第一项试验中，做益智题的人也有进步，各组之间没有显著差别。第二项试验中，学英语只在一项注意力测试上胜过听音乐，而且很多人中途退出。')}</p>${src([['https://www.hkmj.org/system/files/hkmj1910sp7p41.pdf','HKMJ 2019'],['https://www.hkmj.org/system/files/hkmj2302sp1p22.pdf','HKMJ 2023']])}</section>
  <section><h2>${t('The evidence that disagrees','不同的声音')}</h2><p>${t('A 2019 Cochrane review of 8 trials could not tell whether computer brain training prevents dementia in people with mild cognitive impairment. None of the trials measured it.','2019 年 Cochrane 综述看了 8 项试验，无法判断电脑脑力训练能否帮助轻度认知障碍者预防痴呆，因为没有一项试验测量过这一点。')}</p>${src([['https://www.cochrane.org/evidence/CD012279/','Cochrane, 2019']])}</section>
  <section><h2>${t('What else matters','还有哪些更重要的事')}</h2><p>${t('The 2024 Lancet Commission linked about 45% of dementia cases to 14 things that can be changed. For an older adult, good ones to raise with a doctor are:','2024 年《柳叶刀》委员会认为，约 45% 的痴呆与 14 个可以改变的因素有关。对长者来说，可以和医生聊聊：')}</p>
  <ul><li>${t('hearing and eyesight','听力和视力')}</li><li>${t('blood pressure, cholesterol and diabetes','血压、胆固醇和糖尿病')}</li><li>${t('exercise, smoking and alcohol','运动、吸烟和饮酒')}</li><li>${t('low mood and loneliness','情绪低落和孤独')}</li></ul>${src([['https://doi.org/10.1016/S0140-6736(24)01296-0','Lancet, 2024']])}</section>
  <section><h2>${t('Your privacy','隐私')}</h2><p>${t('Progress stays on this device. There is no account, and nothing you play is sent anywhere.','进度只保存在这台设备上。不需要账号，游戏记录不会发送到任何地方。')}</p></section></div>`);wireHome();
}
go(home);
