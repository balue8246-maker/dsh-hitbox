window.__ModuleLoader__.load({
  id: '__PACKAGE_NAME__',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const kind = '__PACKAGE_NAME__:hitbox';
    const seat = 'conversation.input.dock';
    const drawings = '__DRAWINGS__';
    const locales = '__LOCALES__';
    const styles = '__STYLES__';
    const moves = [
      ['OK!!!', 'OK'],
      ['SWARM!!!', '别再串行了，能并发就并发，subagents 拉满，只要不会开发踩踏就给我并发加速'],
      ['REPORT!!!', '好了和我汇报下进展'],
      ['PARDON???', '再解释一下，把我当小白来对待，我没听懂'],
      ['HANDOFF!!!', '请给到一个 handoff 我要发给一个新对话线程，继承你的工作、目标、定时任务、工作方式等，给予充分上下文，用 plain text box 形式发给我'],
    ];
    // Comic ink slivers, lightning cracks and four-point plasma sparks.
    const particles = [
      ['M2 9L9 13L20 1L23 5L10 20Z', '#0add82', '#f4ff35'],
      ['M1 14L10 7L13 1L15 8L24 6L17 13L18 19L11 16Z', '#ff2344', '#ffbc38'],
      ['M0 11L16 1L13 8L24 5L7 20L10 12Z', '#ffdf00', '#fffbed'],
      ['M0 10L11 1V8L23 1V19L11 12V19Z', '#169aff', '#41f6fa'],
      ['M0 10L9 7L12 0L15 7L24 10L15 13L12 20L9 13Z', '#a762ff', '#43f6ff'],
    ];
    function Burst({move}) {
      const [shape, a, b] = particles[move];
      return Array.from({length:12}, (_, i) => {
        const angle = i*Math.PI/6 + .13;
        const dx = Math.cos(angle), dy = Math.sin(angle);
        return h('svg', {key:i, viewBox:'-2 -2 28 24', className:'hb6-spark', 'aria-hidden':true,
          style:{left:(47 + dx*33)+'%', top:(42 + dy*28)+'%', '--x':`${dx*(i%2?220:320)}%`,
            '--y':`${dy*(i%2?240:330)}%`, '--r':`${i*30}deg`, '--delay':`${24 + (i%3)*19}ms`}},
          h('path',{d:shape, fill:i%2?a:b, stroke:'#100d19',strokeWidth:2,strokeLinejoin:'round'}));
      });
    }

    // The arc runs along the lower edge of the artwork, not over its lettering.
    function Fuse() {
      const bolt = 'M0 0 27 -4 19 3 63 -6 55 3 88 0 112 -9 106 2 153 -4 149 1 193 -6 181 5 238 -2 261 -10 257 1 306 -5 298 3 338 0 381 -8 372 2 422 -3 414 5 479 -5 471 2 509 -2 539 -10 530 2 600 -1';
      return h('div',{className:'hb6-fuse','aria-hidden':true},
        h('svg',{className:'hb6-flash',viewBox:'-40 -40 80 80'},
          h('path',{d:'M-35 7 -14 -3 -25 -22 -5 -13 5 -37 10 -12 32 -23 18 -4 37 6 12 10 22 29 2 16 -10 34 -12 13 -31 20 -20 7Z',fill:'#ff7900',stroke:'#100d19',strokeWidth:2.5}),
          h('path',{d:'M-25 4 -7 -3 -17 -14 -1 -8 4 -24 8 -5 21 -12 11 0 24 5 7 6 11 17 0 9 -7 20 -6 6Z',fill:'#fff243'}),
          h('path',{d:'M-15 0 -3 -4 2 -16 4 -3 15 2 2 4 -3 13 -4 3Z',fill:'white'})),
        h('svg',{className:'hb6-arc',viewBox:'0 -24 600 48',preserveAspectRatio:'none',fill:'none',strokeLinejoin:'round'},
          h('path',{d:'M63 -6 81 10 80 4 103 17 M193 -6 219 -19 218 -12 245 -22 M306 -5 331 12 329 6 353 18 M422 -3 445 -18 444 -10 478 -21 M509 -2 527 9 526 4 552 14',stroke:'#ff9700',strokeWidth:2.2}),
          [['#ab3c00',5],['#ffab00',4],['#fff8a4',2.2],['white',1]].map(([stroke,strokeWidth])=>
            h('path',{key:stroke,d:bolt,stroke,strokeWidth,vectorEffect:'non-scaling-stroke'}))),
        particles.map(([,color],i)=>h('svg',{key:i,className:'hb6-chip',viewBox:'-2 -2 28 24'},
          h('path',{d:'M1 10L17 0L13 7L24 5L7 20L11 11Z',fill:i%2?color:'#ffdb19',stroke:'#451b0b',strokeWidth:2,strokeLinejoin:'round'}))));
    }

    // One click, one score. Read all positions before starting any animations.
    // Reversing midway picks up the five actual poses, not the last resting layout.
    function combo(stack, closing) {
      if (!stack?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const dot = stack.querySelector('.hb6-fuse');
      const pane = stack.parentElement;
      const handle = stack.querySelector('.hb6-toggle');
      const {left,top} = getComputedStyle(handle);
      const {maxHeight} = getComputedStyle(pane);
      const buttons = [...stack.querySelectorAll('.hb6-move')];
      const active = pane.getAnimations({subtree:true}).filter(a => a.id?.startsWith('hb6-combo'));
      const poses = buttons.map(b => {
        const x = dot.offsetLeft - b.offsetLeft - b.offsetWidth/2;
        const y = dot.offsetTop - b.offsetTop - b.offsetHeight/2;
        const cs = getComputedStyle(b);
        return {x,y,transform:cs.transform,opacity:+cs.opacity};
      });
      for (const a of active) a.cancel();
      const play = (el,frames,duration,delay=0,id='hb6-combo') =>
        el.animate(frames,{id,duration,delay,fill:'backwards'});
      // Only a click animates from the current pose to the new CSS position.
      // An empty final keyframe follows the layout; a fresh session has no flight.
      const unfold = 'cubic-bezier(.22,.76,.24,1)';
      play(handle,[{left,top,easing:closing?'cubic-bezier(.57,.04,.4,1)':unfold},{}],closing?345:315,0,'hb6-combo-handle');
      play(pane,[{maxHeight,easing:closing?'ease-in-out':unfold},{}],closing?200:315,closing?130:0,'hb6-combo-height');
      const ease = 'cubic-bezier(.17,.75,.22,1)';
      const home = 'translate(0px,0px) rotate(0deg) scale(1,1)';
      buttons.forEach((b,i) => {
        const {x,y,transform,opacity} = poses[i];
        const tilt = [4,-6,5,-5,7][i];
        const parked = `translate(${x}px,${y}px) rotate(${tilt*2}deg) scale(.04,.04)`;
        const from = opacity ? (transform === 'none' ? home : transform) : parked;
        const delay = active.length ? 0 : (closing ? i*36 : (4-i)*42);
        const snap = `translate(${-x*.013}px,${-y*.02-1}px) rotate(${-tilt*.5}deg) scale(1.055,1.14)`;
        const frames = closing ? [
          {transform:from,opacity},
          ...(!active.length ? [{offset:.22,transform:`translate(${-x*.018}px,-2px) rotate(${-tilt*.45}deg) scale(1.08,.91)`,opacity:1}] : []),
          ...(!active.length ? [{offset:.7,transform:`translate(${x*.66}px,${y*.54}px) rotate(${tilt}deg) scale(.77,.44)`,opacity:.92}] : []),
          {transform:parked,opacity:0},
        ] : [
          {transform:from,opacity,easing:ease},
          {offset:.40,transform:snap,opacity:1},
          {offset:.46,transform:snap,opacity:1},
          {offset:.62,transform:`translate(0px,2px) rotate(${tilt*.24}deg) scale(.96,.88)`},
          {offset:.81,transform:'translate(0px,-1px) rotate(0deg) scale(1.025,1.055)'},
          {transform:home,opacity:1},
        ];
        play(b,frames.map(f=>({...f,visibility:'visible'})),closing?202:345,delay,'hb6-combo-flight');
      });
      const impact = closing ? (active.length ? 174 : 318) : 0;
      // A short pulse travelling to the far end of this row or column.
      const arc = dot.querySelector('.hb6-arc');
      const dx = -poses[0].x;
      const dy = -poses[0].y;
      const column = Math.abs(dy)>Math.abs(dx);
      const endX = column ? dx*.42 : dx-32;
      const endY = column ? dy-18 : dy*.29;
      arc.style.width = `${Math.hypot(endX,endY)}px`;
      arc.style.transform = `rotate(${Math.atan2(endY,endX)}rad)`;
      const pulse = [
        {clipPath:'inset(0 100% 0 0)',opacity:0},
        {clipPath:'inset(0 77% 0 0)',opacity:1},
        {clipPath:'inset(0 42% 0 14%)',opacity:.96},
        {clipPath:'inset(0 7% 0 54%)',opacity:1},
        {clipPath:'inset(0 0 0 100%)',opacity:0},
      ];
      play(arc,closing ? pulse.reverse() : pulse,closing ? impact : 295,closing ? 0 : 16);
      play(dot.firstChild,[{transform:'scale(.15) rotate(-25deg)',opacity:0},
        {transform:'scale(1.08) rotate(5deg)',opacity:1,offset:.24},
        {transform:'scale(.88) rotate(5deg)',opacity:1,offset:.36},
        {transform:'scale(.25) rotate(28deg)',opacity:0}],205,impact);
      dot.querySelectorAll('.hb6-chip').forEach((chip,i)=>{
        const angle = (i*43+180)*Math.PI/180;
        const ray = (distance,scale)=>`translate(${Math.cos(angle)*distance}px,${Math.sin(angle)*distance}px) rotate(${distance*3+i*55}deg) scale(${scale})`;
        play(chip,[{transform:ray(4,.3),opacity:0},{transform:ray(21,1.12),offset:.22,opacity:1},
          {transform:ray(i%2?46:39,.8),offset:.62,opacity:1},{transform:ray(i%2?55:47,.15),opacity:0}],300,impact+12+i*7);
      });
    }

    // Use only the binding that owns the clicked seat. No inputActions, attachment
    // serialization, global selection fallback, automatic retry or new session.
    function makeGate(ctx) {
      const state = new Map();
      const listeners = new Set();
      let alive = true;
      const notify = () => { for (const f of listeners) f(); };
      function send(id, origin, i) {
        if (!alive || !origin?.isConnected || !origin.getClientRects().length || origin.getAttribute('aria-disabled') !== 'false') return;
        const prev = state.get(id);
        if (prev?.locked || ctx.conversation.blocks.storeFor(id).getSnapshot() !== undefined) return;
        const session = ctx.sessions.binding(id)?.session;
        const snap = session?.getSnapshot();
        if (!snap || snap.sessionId !== id || snap.openState !== 'open' || snap.removed) return;
        clearTimeout(prev?.timer);
        const mode = snap.running ? 'steer' : 'queue';
        const text = moves[i][1];
        const ticket = {i, message:'busy', locked:true, start:performance.now()};
        state.set(id, ticket);
        notify();
        function finish(message, failed) {
          if (!alive || state.get(id) !== ticket) return;
          const done = {i, message, failed, locked:true};
          state.set(id, done);
          done.timer = setTimeout(() => {
            const idle = {...done, locked:false};
            state.set(id, idle);
            idle.timer = setTimeout(() => { state.delete(id); notify(); }, failed ? 3600 : 650);
            notify();
          }, Math.max(100, 900 - (performance.now()-ticket.start)));
          notify();
        }
        let echo;
        try {
          echo = session.beginSubmission({mode,text,attachments:[]});
          session.prompt([{type:'text',text}], mode, undefined, echo.requestId).then(result => {
            if (result.ok) finish(mode === 'steer' ? 'steered' : 'queued', false);
            else finish(result.error?.code === 'session/steer-unavailable' ? 'stopped' : 'failed', true);
          }, () => { echo.abandon(); finish('failed',true); });
        } catch {
          echo?.abandon();
          finish('failed',true);
        }
        return true;
      }
      return {
        send, get:id => state.get(id),
        subscribe(f) { listeners.add(f); return () => listeners.delete(f); },
        stop() {
          alive = false;
          for (const item of state.values()) clearTimeout(item.timer);
          state.clear(); listeners.clear();
        },
      };
    }

    function padComponent(gate, t, blocks) {
      // View preference only: no conversation IDs, prompts or draft data.
      const key = 'dsh-hitbox:folded';
      let folded = false;
      try { folded = window.localStorage.getItem(key) === '1'; } catch {}
      const views = new Set();
      const subscribe = fn => { views.add(fn); return () => views.delete(fn); };
      function toggle() {
        folded = !folded;
        for (const update of views) update();
        try { window.localStorage.setItem(key, folded ? '1' : '0'); } catch {}
      }
      function Pad({sessionId, useSession, useAccess}) {
        const collapsed = React.useSyncExternalStore(subscribe, () => folded);
        const label = t(collapsed ? 'expand' : 'collapse');
        const ready = useSession(s => s.openState === 'open' && !s.removed);
        const child = useSession(s => s.subagent != null);
        const allowed = useAccess(child ? 'subagents/prompt' : 'session/prompt');
        const block = blocks.storeFor(sessionId);
        const restricted = React.useSyncExternalStore(fn=>block.subscribe(fn),()=>block.getSnapshot() !== undefined);
        const item = React.useSyncExternalStore(gate.subscribe, () => gate.get(sessionId));
        const [hit, setHit] = React.useState(null);
        const unavailable = !ready || !allowed;
        const blocked = unavailable || restricted || !!item?.locked;
        const status = unavailable ? t(ready ? 'denied':'unavailable') : item && `${moves[item.i][0]}  ${t(item.message)}`;
        return h('section', {className:'hb6-pane', 'aria-label':'DSH-Hitbox'},
          h('style', null, styles),
          h('div',{className:'hb6-stack', 'data-folded':collapsed},
            h('div', {role:'status',className:'hb6-status', 'data-error':!!item?.failed || (!collapsed && unavailable)},status),
            h('button', {className:'hb6-toggle', type:'button', title:label, 'aria-label':label,
              'aria-expanded':!collapsed,
              onMouseDown:e => { if (e.button === 0) e.preventDefault(); },
              onKeyDown:e => { if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault(); },
              onClick:e => { e.stopPropagation(); combo(e.currentTarget?.parentElement,!collapsed); setHit(null); toggle(); },
            }, h('span',{'aria-hidden':true},h('svg',{viewBox:'0 0 16 16', width:16, height:16},
              h('path',{d:'M6 3.5 10.5 8 6 12.5',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'})))),
            h('div', {className:'hb6-tray','aria-hidden':collapsed}, moves.map(([name,text],i) => h('button', {
              key:name, type:'button', className:'hb6-move', 'data-index':i, 'data-hit':i===hit,
              style:{'--charge':particles[i][1],'--flare':particles[i][2]},
              'aria-label':name, 'aria-description':text, 'aria-disabled':collapsed || blocked, disabled:collapsed,
              onMouseDown:e => { if (e.button === 0) e.preventDefault(); },
              onKeyDown:e => {
                if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault();
              },
              onClick:e => {
                if (folded || blocked || e.detail > 1) return;
                // A second tap at the orange dot must not send a shortcut moving past it.
                if (e.currentTarget.getAnimations?.().some(a => a.id === 'hb6-combo-flight')) return;
                if (!gate.send(sessionId, e.currentTarget, i)) return;
                if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setHit(i);
              },
            },h('span',{className:'hb6-art','aria-hidden':true,
              onAnimationEnd:e => { if(e.animationName === 'hb6-strike') setHit(null); }},
              drawings[i].map(([part,src,style],layer) => h('img',{key:layer,'data-cel':part,style,src,alt:'',draggable:false,width:400,height:160}))),
            hit===i && h(Burst,{move:i})))), h(Fuse),
          ));
      }
      return ({sessionId,useSession,useAccess}) => h('div',{className:'hb6-dock'},
        h(Pad,{key:sessionId,sessionId,useSession,useAccess}));
    }

    return {
      inject:['slots','locale','sessions','conversation'],
      apply(ctx) {
        ctx.effect(() => {
          const gate = makeGate(ctx);
          const release = [];
          const dispose = () => { for (const off of release.reverse()) off(); };
          try {
            release.push(ctx.locale.register(kind, locales));
            const t = ctx.locale.bind(kind);
            const Body = padComponent(gate,t,ctx.conversation.blocks);
            release.push(ctx.slots.inject(seat, () => ctx.slots.register({name:seat,id:kind,order:30},Body)));
            return () => { gate.stop(); dispose(); };
          } catch (error) { gate.stop(); dispose(); throw error; }
        }, 'DSH-Hitbox: composer');
      },
    };
  },
});
