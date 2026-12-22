// Offline contract checks. No DSH connection, browser or real submissions.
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
assert.doesNotMatch(css, /transition(?:-property)?\s*:[^;}]*\b(?:left|top|max-height|all)\b/);
runInNewContext(source, {window, performance:{now:()=>time},
  setTimeout(f,ms) { timers.set(f,time+ms); return f; }, clearTimeout(f) { timers.delete(f); }});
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
complete({ok:true}); await Promise.resolve();tick(101);
buttons()[1].onClick(event('one'));complete({ok:true});await Promise.resolve();tick(901);
choose('two'); first[0].onClick(event('one')); assert.equal(sends.length,2);
buttons()[2].onClick(event('two'));complete({ok:false,error:{code:'session/steer-unavailable'}});await Promise.resolve();
tick(500); buttons()[2].onClick(event('two'));assert.equal(sends.length,3);
tick(600);buttons()[3].onClick(event('two',0));complete({ok:true});await Promise.resolve();tick(901);
buttons()[4].onClick(event('two',0));
assert.deepEqual(sends,[
  ['one','queue','OK'],
  ['one','queue','别再串行了，能并发就并发，subagents 拉满，只要不会开发踩踏就给我并发加速'],
  ['two','steer','好了和我汇报下进展'],
  ['two','steer','再解释一下，把我当小白来对待，我没听懂'],
  ['two','steer','请给到一个 handoff 我要发给一个新对话线程，继承你的工作、目标、定时任务、工作方式等，给予充分上下文，用 plain text box 形式发给我'],
]);
window.innerWidth=390;choose('phone');assert.equal(buttons().length,5);
window.innerWidth=1300;choose('one');assert.equal(buttons().length,5);
clean();complete({ok:true});await Promise.resolve();
assert.equal(error,undefined);assert.equal(timers.size,0);assert.equal(slots.size,0);
console.log('PASS — package, comic layers, composer only, exact messages, permissions, queue/steer, duplicate and stale clicks, teardown');
