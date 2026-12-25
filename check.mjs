// Offline contract checks. No DSH connection, browser or real submissions.
// In a real page every box really sends: try changes only in a throwaway conversation, never in an open one.
import assert from 'node:assert/strict';
import {readFileSync, statSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {apply} from './index.js';
import {art} from './src/ink.mjs';

const read = file => readFileSync(new URL(file,import.meta.url),'utf8');
const pkg = JSON.parse(read('package.json'));
const patch = JSON.parse(read(pkg.dsh.bundle.patch));
assert.equal(typeof apply,'function');
assert.equal(pkg.name,'dsh-hitbox');
assert.deepEqual(patch,[{insert:[{id:pkg.name+':hitbox',name:pkg.name,config:{}}]}]);
for (const lang of ['en','zh']) assert.equal(JSON.parse(read(`locale/${lang}.json`)).meta.title,'DSH-Hitbox');
assert.ok(statSync(pkg.exports['./icon']).size < 262144);

let plugin, clean, mounted, session, complete, error, time = 0;
const timers = new Map(), slots = new Map(), sends = [];
const seat='conversation.input.dock';
const event=(id,detail=1)=>({detail,currentTarget:{get isConnected(){return id===mounted;},getClientRects:()=>[{}],getAttribute:()=> 'false'}});
const storage = new Map();
const window = {innerWidth:1300, matchMedia:()=>({matches:false}),__ModuleLoader__:{load(mod){ plugin=mod; }},
  localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}};
const source = read(pkg.exports['./client']);
const labels=['OK!!!','SWARM!!!','REPORT!!!','PARDON???','HANDOFF!!!'];
assert.equal(art.length,labels.length);
for (const layers of art) {
  assert.equal(layers[0][0],'plate');
  assert.equal(layers.at(-1)[0],'accents');
  assert.equal(layers.filter(([n])=>n==='bang').length,3);
  const glyphs=layers.filter(([n])=>n==='glyph');
  assert.equal(glyphs.length,labels[art.indexOf(layers)].length-3);
  assert.equal(new Set(glyphs.map(c=>c[2].transformOrigin)).size,glyphs.length);
  assert.equal(parseInt(glyphs[0][2]['--wait'])>parseInt(glyphs[1][2]['--wait']),art.indexOf(layers)===2);
  for (const [name, svg] of layers) {
    assert(source.includes(Buffer.from(svg).toString('base64')));
    if (!['plate','accents'].includes(name)) assert(source.includes(`[data-cel=${name}]`));
  }
}
assert.doesNotMatch(source,/hb6-text|hb6-info|setHover|setFocus|moves\[preview\]/);
assert.doesNotMatch(source,/sidebarRight|openTab|sidebar\.right|IntersectionObserver/);
assert.match(source,/contain: layout paint/);
// A newly mounted session or a new container width must not animate the dot.
const css = read('src/hitbox.css');
// Folding and unfolding happen at the same point: one position for the toggle, in every state and layout.
const spots = [...css.matchAll(/([^{}]*\.hb6-toggle[^{}>]*)\{([^{}]*)\}/g)].filter(([,sel,body]) => !/svg\s*$/.test(sel) && /(?:^|[;\s])(?:left|top|right|bottom|inset|translate)\s*:/.test(body));
assert.equal(spots.length,1,'the toggle has more than one position');
assert.ok(/left: var\(--dot-x\); top: var\(--dot-y\)/.test(spots[0][2]),'the toggle is not on the dot');
assert.ok(!/data-folded[^{}]*\{[^{}]*--dot-[xy]\s*:/.test(css),'the dot moves with the folded state');
assert.ok(!/--handle-|combo-handle/.test(source),'a second anchor came back');
assert.doesNotMatch(css, /transition(?:-property)?\s*:[^;}]*\b(?:left|top|max-height|all)\b/);
const sandbox = {window, performance:{now:()=>time},
  setTimeout(f,ms) { timers.set(f,time+ms); return f; }, clearTimeout(f) { timers.delete(f); }};
runInNewContext(source, sandbox);
function tick(delta) {
  time += delta;
  for (const [f,at] of timers) if (at <= time) { timers.delete(f); f(); }
}
const react = {
  createElement(type, props, ...children) { return typeof type === 'function' ? type(props) : {type,props,children}; },
  useState:val => [val,()=>{}], useSyncExternalStore:(_,get) => get(),
};
assert.equal(plugin.id,pkg.name);
const {apply: start} = plugin.factory(name => { assert.equal(name,'react'); return react; });
let nativeBlock;
start({
  conversation:{blocks:{storeFor(id){assert.equal(id,mounted);return {getSnapshot:()=>nativeBlock};}}},
  effect(fn) { clean = fn(); }, locale:{register:()=>()=>{},bind:()=>k=>k},
  slots:{inject:(_,fn)=>fn(),register({name,id},fn) { assert.equal(name,seat);assert.equal(id,pkg.name+':hitbox');slots.set(name,fn);return ()=>slots.delete(name); }},
  sessions:{binding:id=>{ assert.equal(id,mounted); return {session}; }},
});
function choose(id) {
  mounted=id;
  session={
    getSnapshot:()=>({sessionId:id,openState:'open',removed:false,running:id==='two',subagent:null}),
    beginSubmission(req){assert.equal(req.attachments.length,0);return {requestId:`req:${id}`,abandon(){error=true;}};},
    prompt(parts,mode,signal,requestId) {
      assert.equal(requestId,`req:${id}`); assert.equal(signal,undefined); assert.equal(parts.length,1);
      assert.equal(parts[0].type,'text'); sends.push([id, mode, parts[0].text]);
      return new Promise(resolve=>{complete=resolve;});
    },
  };
  tick(40);
}
assert.equal(slots.size,1);
function stack(allowed=true){
  const body = slots.get(seat)({sessionId:mounted,useSession:fn=>fn(session.getSnapshot()),useAccess:()=>allowed,
    get inputActions(){throw new Error('must not access draft or attachments');},
  });
  return body.children[0].children[1];
}
const tray=(allowed=true)=>stack(allowed).children[2];
const buttons=(allowed=true)=>tray(allowed).children[0].map(x=>x.props).filter(p=>!p.disabled);
const control=()=>stack().children[1].props;
const fold=()=>control().onClick({stopPropagation(){}});
const unfold=()=>{ if(!control()['aria-expanded']) fold(); return buttons(); };
choose('one');tick(50);
const first = buttons();
assert.equal(control()['aria-expanded'],true);
assert.equal(control().type,'button');
fold(); assert.equal(buttons().length,0); assert.equal(control()['aria-expanded'],false);
assert.equal(tray().props['aria-hidden'],true);
assert.equal(tray().children[0].length,5); // Mounted for the return transition, never actionable.
assert.equal(storage.get('dsh-hitbox:folded'),'1');
first[0].onClick(event('one'));assert.equal(sends.length,0);
choose('two');assert.equal(buttons().length,0);
assert.equal(control()['aria-expanded'],false);
assert.equal(stack().props['data-folded'],true);
fold(); assert.equal(storage.get('dsh-hitbox:folded'),'0');
const moving=event('two');
moving.currentTarget.getAnimations=()=>[{id:'hb6-combo-flight'}];
buttons()[4].onClick(moving);assert.equal(sends.length,0);
choose('one');assert.equal(buttons().length,5);assert.equal(sends.length,0);
assert.deepEqual(Array.from(first,p=>p['aria-label']),labels);
for (const props of first) {
  assert(!props.title && !props.onPointerEnter && !props.onFocus);
  assert(props['aria-description']);
  let prevented = false;
  props.onMouseDown({button:0,preventDefault(){prevented=true;}});
  assert(prevented);
}
assert.equal(sends.length,0);
buttons(false)[0].onClick(event('one')); assert.equal(sends.length,0);
nativeBlock={reason:'select model'};
for(const p of buttons())assert.equal(p['aria-disabled'],true);
for(const old of first)old.onClick(event('one'));
assert.equal(sends.length,0);nativeBlock=undefined;
first[0].onClick(event('one'));first[0].onClick(event('one'));tick(2000);first[1].onClick(event('one'));
assert.equal(sends.length,1);
assert.equal(control()['aria-expanded'],false,'a sent box folds the row back into the dot');
complete({ok:true}); await Promise.resolve();tick(101);
unfold()[1].onClick(event('one'));complete({ok:true});await Promise.resolve();tick(901);
choose('two'); unfold(); first[0].onClick(event('one')); assert.equal(sends.length,2);
buttons()[2].onClick(event('two'));complete({ok:false,error:{code:'session/steer-unavailable'}});await Promise.resolve();
tick(500); unfold()[2].onClick(event('two'));assert.equal(sends.length,3);
tick(600);unfold()[3].onClick(event('two',0));complete({ok:true});await Promise.resolve();tick(901);
unfold()[4].onClick(event('two',0));
assert.deepEqual(sends,[
  ['one','queue','好，按你刚才推荐的方案继续。已经说定的不用再问，做完自己验，告诉我结果。遇到超出原范围、需要我另行授权的事再停下来问。'],
  ['one','queue','看看现在最耽误时间的是哪一步。能独立做的马上分给子助手并行，你自己盯住影响交付的那一步，别重复做、别互相改乱。最后由你合起来验收。'],
  ['two','steer','从我上次回复到现在，先说我们在解决什么、整体到哪了。按事情分，一共几件？每件做成了什么、怎么验证的、还差什么？有卡点或要我拍板的，给出你的建议。最后说下一步。'],
  ['two','steer','刚才那段我没跟上。换个说法，拿我眼前这个例子讲清楚：发生了什么、为什么、对我有什么影响。要我选的话，直接说你推荐哪个、代价是什么。'],
  ['two','steer','写一份交接，我要直接发给新对话接着干。先说我们在解决什么、做到什么样算完，再说现在到哪了、怎么验证的、还差什么。写清为什么这么定、试过什么不行、哪些不能动或要先问我，还有我的偏好和你的工作方式。还在跑的任务、定时和子助手逐个列出，说明谁来接，别两边重复跑。必读文件给完整路径。分清事实和猜测，没验证的直说，密码密钥别写。最后写新对话第一步做什么，务必要求通读你的【完整】交接内的文档，不能只看交接书本身。整份放进一个纯文本框，里面别再套代码框，方便我一次复制。'],
]);
window.innerWidth=390;choose('phone');assert.equal(unfold().length,5);
window.innerWidth=1300;choose('one');assert.equal(buttons().length,5);
complete({ok:true});await Promise.resolve();tick(5000);

// In flight: the prompt leaves on the click, the row folds on the hit, the bubble is never lost.
const rect={left:10,top:10,right:110,bottom:50,width:100,height:40,x:10,y:10};
let chat=[], onScreen=true;
const node=extra=>{ const o={getBoundingClientRect:()=>rect,style:{},parentElement:null,offsetWidth:100,offsetHeight:40,offsetLeft:0,offsetTop:0,
  get isConnected(){return onScreen;},ownerDocument:{activeElement:null},textContent:'',setAttribute(){},append(){},remove(){},cloneNode:()=>node(),focus(){},matches:()=>false,
  querySelectorAll:s=>s==='[data-message-bubble]'?chat:[],getAnimations:()=>[],getClientRects:()=>[{}],getAttribute:()=>'false',
  animate:()=>({cancel(){}}),querySelector:()=>node(),closest:s=>s==='.hb6-stack'?undefined:paneOf,...extra};
  return o; };
const bubble=text=>{ const seen=[]; return Object.assign(node({textContent:text,closest:()=>null,animate(frames,options){const a={frames,options,cancel(){a.gone=true;}};seen.push(a);return a;}}),{seen}); };
const hiddenBy=b=>b.seen.filter(a=>!a.gone&&a.frames.every(f=>f.opacity===0));
let mutated=()=>{}, watching=0, flying=0;
const air=node({append(e){flying++;e.remove=()=>{flying--;};}});
const paneOf=node({parentElement:node(),querySelector:s=>s==='.hb6-shot'?air:s==='.hb6-shot-box'?(flying?node({remove(){flying=0;}}):null):node()});
Object.assign(sandbox,{document:{createElement:()=>node(),createElementNS:()=>node()},getComputedStyle:()=>({borderRadius:'18px',overflowY:'auto'}),
  requestAnimationFrame:f=>{const g=()=>f(time);timers.set(g,time+16);return g;},cancelAnimationFrame:g=>timers.delete(g),
  MutationObserver:class{constructor(f){mutated=f;} observe(){watching++;} disconnect(){watching--;}}});
const frames=ms=>{ for(let n=0;n<ms;n+=16) tick(16); };
const settle=async()=>{ complete({ok:true}); await Promise.resolve(); await Promise.resolve(); frames(3000); };
const shot=()=>({detail:1,currentTarget:node()});
const text=labels.map((_,i)=>first[i]['aria-description']);
choose('one'); frames(5000); sends.length=0; unfold();

const older=bubble(text[0]); chat=[older];
unfold()[0].onClick(shot());
assert.deepEqual(sends.map(s=>s.slice(0,2)),[['one','queue']],'the prompt leaves on the click');
buttons()[1]?.onClick(shot()); assert.equal(sends.length,1,'one flight, one prompt');
frames(48); const echo=bubble(text[0]); chat=[older,echo]; mutated();
assert.equal(hiddenBy(echo).length,1,'the new bubble is hidden before it is painted');
assert.ok(hiddenBy(echo)[0].options.duration<2000&&!hiddenBy(echo)[0].options.fill,'hiding ends by itself');
assert.equal(older.seen.length,0,'an older identical message is left alone');
const stored=bubble(text[0]); chat=[older,stored]; mutated();
assert.equal(hiddenBy(stored).length,1,'the stored message replacing the echo stays hidden');
assert.equal(hiddenBy(echo).length,0);
assert.equal(control()['aria-expanded'],true,'the row stays until the hit');
frames(400);
assert.equal(hiddenBy(stored).length,0,'the hit shows the bubble');
assert.equal(control()['aria-expanded'],false,'the hit folds the row');
await settle(); assert.equal(watching,0); assert.equal(older.seen.length,0);

chat=[older]; unfold()[1].onClick(shot()); frames(600); assert.equal(control()['aria-expanded'],true);
frames(500); assert.equal(control()['aria-expanded'],false,'without a bubble the row just folds'); await settle(); assert.equal(watching,0);

unfold()[2].onClick(shot()); fold(); const late=bubble(text[2]); chat=[older,late]; mutated(); frames(500);
assert.equal(control()['aria-expanded'],false,'folding by hand during the flight is not undone');
assert.equal(hiddenBy(late).length,0); await settle();

unfold()[3].onClick(shot()); const kept=bubble(text[3]); chat=[older,kept]; mutated(); assert.equal(hiddenBy(kept).length,1);
onScreen=false; frames(32); assert.equal(hiddenBy(kept).length,0,'leaving the conversation gives the bubble back'); assert.equal(watching,0);
onScreen=true; await settle(); assert.equal(sends.length,4);

// A slow page: the bubble shows up just before the submission lock runs out.
unfold()[3].onClick(shot()); assert.equal(sends.length,5); frames(784); complete({ok:true}); await Promise.resolve(); await Promise.resolve();
const slow=bubble(text[3]); chat=[older,slow]; mutated(); frames(144);
assert.equal(control()['aria-expanded'],true); assert.equal(buttons()[3]['aria-disabled'],false,'the submission lock is gone by now');
buttons()[3].onClick(shot()); buttons()[0].onClick(shot()); assert.equal(sends.length,5,'a box in the air never sends twice');
await settle(); assert.equal(flying,0);

unfold()[1].onClick(shot()); chat=[older]; fold(); frames(300); unfold(); frames(900);
assert.equal(control()['aria-expanded'],true,'unfolding by hand during the flight is not undone'); await settle();

const quoting=bubble(text[2].slice(0,20)+' …'); unfold()[2].onClick(shot()); chat=[older,quoting]; mutated(); frames(300);
assert.equal(quoting.seen.length,0,'a message that merely starts alike is left alone'); await settle(); assert.equal(flying,0); assert.equal(sends.length,7);

const plain=air.append; chat=[older];
air.append=e=>{ plain(e); e.append=()=>{ throw Error('drawing failed'); }; };
unfold()[0].onClick(shot()); assert.equal(sends.length,8); assert.equal(flying,0); assert.equal(control()['aria-expanded'],false,'a drawing failure just folds the row');
air.append=plain; await settle(); unfold()[0].onClick(shot()); assert.equal(sends.length,9,'and the next click sends'); await settle();
clean();
assert.equal(error,undefined);assert.equal(timers.size,0);assert.equal(slots.size,0);
console.log('PASS — package, comic layers, composer only, exact messages, permissions, queue/steer, duplicate and stale clicks, teardown');
