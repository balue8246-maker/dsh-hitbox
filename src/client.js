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
      function Pad({sessionId, useSession, useAccess}) {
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
          h('div',{className:'hb6-stack'},
            h('div', {role:'status',className:'hb6-status', 'data-error':!!item?.failed || unavailable},status),
            moves.map(([name,text],i) => h('button', {
              key:name, type:'button', className:'hb6-move', 'data-index':i, 'data-hit':i===hit,
              'aria-label':name, 'aria-description':text, 'aria-disabled':blocked,
              onMouseDown:e => { if (e.button === 0) e.preventDefault(); },
              onKeyDown:e => {
                if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault();
              },
              onClick:e => {
                if (blocked || e.detail > 1 || !gate.send(sessionId, e.currentTarget, i)) return;
                if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setHit(i);
              },
            },h('span',{className:'hb6-art','aria-hidden':true,
              onAnimationEnd:e => { if(e.animationName === 'hb6-strike') setHit(null); }},
              drawings[i].map(([part,src,style],layer) => h('img',{key:layer,'data-cel':part,style,src,alt:'',draggable:false,width:400,height:160}))),
            hit===i && h(Burst,{move:i}))),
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
