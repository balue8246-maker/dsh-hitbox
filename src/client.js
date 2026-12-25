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
      ['OK!!!', '好，按你刚才推荐的方案继续。已经说定的不用再问，做完自己验，告诉我结果。遇到超出原范围、需要我另行授权的事再停下来问。'],
      ['SWARM!!!', '看看现在最耽误时间的是哪一步。能独立做的马上分给子助手并行，你自己盯住影响交付的那一步，别重复做、别互相改乱。最后由你合起来验收。'],
      ['REPORT!!!', '从我上次回复到现在，先说我们在解决什么、整体到哪了。按事情分，一共几件？每件做成了什么、怎么验证的、还差什么？有卡点或要我拍板的，给出你的建议。最后说下一步。'],
      ['PARDON???', '刚才那段我没跟上。换个说法，拿我眼前这个例子讲清楚：发生了什么、为什么、对我有什么影响。要我选的话，直接说你推荐哪个、代价是什么。'],
      ['HANDOFF!!!', '写一份交接，我要直接发给新对话接着干。先说我们在解决什么、做到什么样算完，再说现在到哪了、怎么验证的、还差什么。写清为什么这么定、试过什么不行、哪些不能动或要先问我，还有我的偏好和你的工作方式。还在跑的任务、定时和子助手逐个列出，说明谁来接，别两边重复跑。必读文件给完整路径。分清事实和猜测，没验证的直说，密码密钥别写。最后写新对话第一步做什么，务必要求通读你的【完整】交接内的文档，不能只看交接书本身。整份放进一个纯文本框，里面别再套代码框，方便我一次复制。'],
    ];
    // Comic ink slivers, lightning cracks and four-point plasma sparks.
    const particles = [
      ['M2 9L9 13L20 1L23 5L10 20Z', '#0add82', '#f4ff35'],
      ['M1 14L10 7L13 1L15 8L24 6L17 13L18 19L11 16Z', '#ff2344', '#ffbc38'],
      ['M0 11L16 1L13 8L24 5L7 20L10 12Z', '#ffdf00', '#fffbed'],
      ['M0 10L11 1V8L23 1V19L11 12V19Z', '#169aff', '#41f6fa'],
      ['M0 10L9 7L12 0L15 7L24 10L15 13L12 20L9 13Z', '#a762ff', '#43f6ff'],
    ];
    // Impact star, from ink to core.
    const burst = [
      'M-35 7 -14 -3 -25 -22 -5 -13 5 -37 10 -12 32 -23 18 -4 37 6 12 10 22 29 2 16 -10 34 -12 13 -31 20 -20 7Z',
      'M-25 4 -7 -3 -17 -14 -1 -8 4 -24 8 -5 21 -12 11 0 24 5 7 6 11 17 0 9 -7 20 -6 6Z',
      'M-15 0 -3 -4 2 -16 4 -3 15 2 2 4 -3 13 -4 3Z',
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
          h('path',{d:burst[0],fill:'#ff7900',stroke:'#100d19',strokeWidth:2.5}),
          h('path',{d:burst[1],fill:'#fff243'}),
          h('path',{d:burst[2],fill:'white'})),
        h('svg',{className:'hb6-arc',viewBox:'0 -24 600 48',preserveAspectRatio:'none',fill:'none',strokeLinejoin:'round'},
          h('path',{d:'M63 -6 81 10 80 4 103 17 M193 -6 219 -19 218 -12 245 -22 M306 -5 331 12 329 6 353 18 M422 -3 445 -18 444 -10 478 -21 M509 -2 527 9 526 4 552 14',stroke:'#ff9700',strokeWidth:2.2}),
          [['#ab3c00',5],['#ffab00',4],['#fff8a4',2.2],['white',1]].map(([stroke,strokeWidth])=>
            h('path',{key:stroke,d:bolt,stroke,strokeWidth,vectorEffect:'non-scaling-stroke'}))),
        particles.map(([,color],i)=>h('svg',{key:i,className:'hb6-chip',viewBox:'-2 -2 28 24'},
          h('path',{d:'M1 10L17 0L13 7L24 5L7 20L11 11Z',fill:i%2?color:'#ffdb19',stroke:'#451b0b',strokeWidth:2,strokeLinejoin:'round'}))));
    }

    // One click, one score. Read all positions before starting any animations.
    // Reversing midway picks up the five actual poses, not the last resting layout.
    function combo(stack, closing, spent = -1) {
      if (!stack?.animate || still()) return;
      const dot = stack.querySelector('.hb6-fuse');
      const pane = stack.parentElement;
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
      play(pane,[{maxHeight,easing:closing?'ease-in-out':unfold},{}],closing?200:315,closing?130:0,'hb6-combo-height');
      const ease = 'cubic-bezier(.17,.75,.22,1)';
      const home = 'translate(0px,0px) rotate(0deg) scale(1,1)';
      buttons.forEach((b,i) => {
        // This one has already hit its bubble; only its sparks are left to finish.
        if (i === spent) return play(b,[{opacity:1,visibility:'visible'},{opacity:1,visibility:'visible'}],200,0,'hb6-combo-flight');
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

    // A clicked box leaves its row, rides a lightning bolt up to the bubble its prompt has just
    // become and bursts on it. The bubble is hidden from its first paint until that hit.
    const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const viewOf = button => {
      let view = button.closest('.hb6-pane').parentElement;
      while (view.parentElement && !/auto|scroll/.test(getComputedStyle(view).overflowY)) view = view.parentElement;
      return view;
    };
    const bubblesIn = view => [...view.querySelectorAll('[data-message-bubble]')];
    function shoot(button, move, known, landed) {
      const PATIENCE = 900;
      const pane = button.closest('.hb6-pane');
      const view = viewOf(button);
      const art = button.querySelector('.hb6-art');
      const [shape, a, b] = particles[move];
      const ink = '#100d19', text = moves[move][1];
      const from = button.getBoundingClientRect(), base = pane.getBoundingClientRect();
      const dock = pane.parentElement.getBoundingClientRect(), port = view.getBoundingClientRect();
      const area = {left:dock.left, right:dock.right, top:Math.max(port.top,0), bottom:Math.max(base.bottom,from.bottom)+24};
      const make = (name,parent) => { const e = document.createElement('div'); e.className = name; parent.append(e); return e; };

      // Everything is clipped to this box, so nothing can enlarge the chat scrollport.
      // It hangs from the pane's lower edge, which stays put while the row folds away.
      const box = make('hb6-shot-box',pane.querySelector('.hb6-shot'));
      Object.assign(box.style,{left:`${area.left-base.left}px`, bottom:`${base.bottom-area.bottom}px`,
        width:`${area.right-area.left}px`, height:`${area.bottom-area.top}px`});
      const play = (el,frames,duration,delay=0) => el.animate(frames,{id:'hb6-shot',duration,delay,fill:'forwards'});
      const draw = (parent,width,height,left,top,viewBox,paths) => {
        const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
        svg.setAttribute('viewBox',viewBox);
        Object.assign(svg.style,{width:`${width}px`,height:`${height}px`,left:`${left}px`,top:`${top}px`});
        for (const attrs of paths) {
          const path = document.createElementNS('http://www.w3.org/2000/svg','path');
          for (const key in attrs) path.setAttribute(key,attrs[key]);
          svg.append(path);
        }
        parent.append(svg);
        return svg;
      };
      const line = (d,stroke,width) => ({d,stroke,'stroke-width':width,fill:'none','stroke-linejoin':'miter','stroke-miterlimit':9});
      const electric = (d,fork) => [line(fork,ink,4.4),line(d,ink,7.6),line(fork,'#ffab00',2),line(d,'#ffab00',4.6),line(d,'#fff243',2.8),line(d,'#fff',1.2)];
      const bit = (parent,size,fill) => draw(parent,size,size*.92,-size/2,-size*.46,'-2 -2 28 24',[{d:shape,fill,stroke:ink,'stroke-width':2.2,'stroke-linejoin':'round'}]);

      const x0 = from.left+from.width/2-area.left, y0 = from.top+from.height/2-area.top;
      const plate = make('hb6-plate',box);
      Object.assign(plate.style,{left:`${x0-art.offsetWidth/2}px`,top:`${y0-art.offsetHeight/2}px`,width:`${art.offsetWidth}px`,height:`${art.offsetHeight}px`});
      plate.append(art.cloneNode(true));
      // Crouch under the target while the bubble is on its way.
      play(plate,[{transform:'translate(0px,2px) scale(1.08,.86)',opacity:1},{transform:'translate(0px,11px) scale(1.16,.84)',opacity:1}],70);
      const vacated = art.animate([{opacity:0},{opacity:0}],{id:'hb6-shot',duration:3000});

      const start = performance.now();
      let phase = 'charge', goal, cloak, seen = '', hitAt = 0, boom, frame, shown = false, done = false;
      // Hidden by a finite animation: whatever goes wrong here, the bubble shows by itself.
      const spot = () => {
        const last = bubblesIn(view).at(-1);
        if (done || !last || last === goal || known.has(last) || !last.textContent.includes(text)) return;
        cloak?.cancel(); goal = last;
        if (shown) return;
        // The whole message row, so its time stamp does not hang in the air on its own.
        cloak = (last.closest('[data-chat-node-key]') ?? last).animate([{opacity:0},{opacity:0}],{id:'hb6-cloak',duration:PATIENCE+400});
      };
      // Runs before the next paint, also when the page swaps its echo for the stored message.
      const watch = new MutationObserver(spot);
      watch.observe(view,{childList:true,subtree:true});
      const stop = () => {
        if (done) return;
        done = true;
        watch.disconnect(); clearTimeout(limit); cancelAnimationFrame(frame); cloak?.cancel(); vacated.cancel(); box.remove();
        if (phase !== 'hit') landed(false);
      };
      const limit = setTimeout(stop,2600); // A hidden tab paints no frames.

      function launch(r, now) {
        phase = 'fly';
        // Aim for the middle of what is visible of the bubble.
        const top = Math.max(r.top,area.top), bottom = Math.min(r.bottom,area.bottom);
        const dx = r.left+r.width/2-area.left-x0, dy = (top+Math.max(bottom,top))/2-area.top-y0;
        const length = Math.hypot(dx,dy) || 1, ux = dx/length, uy = dy/length;
        const flight = Math.min(230,140+length*.17);
        hitAt = now+flight;
        // Each step runs long and cuts back short: that hook is what reads as lightning.
        const zigzag = (steps,swing) => {
          let d = 'M0 0', fork = '';
          for (let i=1; i<steps; i++) {
            const x = length*(i-.2+Math.random()*.4)/steps, y = (i%2?-1:1)*swing*(.6+Math.random()*.4);
            d += `L${x+length*.3/steps} ${y}L${x-length*.16/steps} ${-y*.22}`;
            if (i%2) fork += `M${x} ${y*.6}l${swing*.7} ${y*.75}l${-swing*.28} ${y*.12}l${swing*.75} ${y*.6}`;
          }
          return [d+`L${length} 0`,fork];
        };
        const steps = Math.max(4,Math.min(12,Math.round(length/30)));
        [[0,flight*.6,15],[flight*.5,flight*.5+20,21],[flight-10,130,14]].forEach(([delay,duration,swing],i) => {
          const svg = draw(box,length,80,x0,y0-40,`0 -40 ${length} 80`,electric(...zigzag(steps,swing)));
          svg.style.transform = `rotate(${Math.atan2(dy,dx)}rad)`;
          const cut = (left,right) => `inset(-40px ${right} -40px ${left})`;
          play(svg, i===0 ? [{clipPath:cut('-20px','100%'),opacity:1},{clipPath:cut('-20px','0%'),opacity:1,offset:.86},{clipPath:cut('-20px','0%'),opacity:0}]
            : i===1 ? [{clipPath:cut('0%','-20px'),opacity:0},{opacity:1,offset:.08},{clipPath:cut('45%','-20px'),opacity:1,offset:.9},{clipPath:cut('60%','-20px'),opacity:0}]
            : [{clipPath:cut('25%','-20px'),opacity:1},{clipPath:cut('72%','-20px'),opacity:1,offset:.55},{clipPath:cut('100%','-20px'),opacity:0}],duration,delay);
        });
        // Sparks shed behind the box; it accelerates, so later ones follow faster.
        for (let i=0; i<9; i++) {
          const k0 = .06+i*.1, side = i%2 ? 1 : -1, drift = 13+(i*7)%17;
          const x = x0+dx*k0, y = y0+dy*k0;
          const at = (k,scale) => `translate(${x-uy*side*drift*k-ux*16*k}px,${y+ux*side*drift*k-uy*10*k+16*k*k}px) rotate(${i*47+k*120*side}deg) scale(${scale})`;
          play(bit(box,11+(i*5)%9,i%3?a:b),[{transform:at(0,.3),opacity:0},{transform:at(.45,1.1),opacity:1,offset:.25},{transform:at(1,.2),opacity:0}],260,flight*Math.sqrt(k0)*.95);
        }
        const tilt = dx<0 ? -10 : 10;
        const pose = (k,turn,sx,sy) => `translate(${dx*k}px,${dy*k}px) rotate(${turn}deg) scale(${sx},${sy})`;
        play(plate,[
          {transform:'translate(0px,11px) rotate(0deg) scale(1.16,.84)',opacity:1,easing:'cubic-bezier(.5,.02,.86,.5)'},
          {transform:pose(1,tilt,1.18,1.18),opacity:1,offset:flight/(flight+75)},
          {transform:pose(1,0,1.55,.66),opacity:1,offset:(flight+18)/(flight+75)},
          {transform:pose(1,0,1.5,.62),opacity:1,offset:(flight+42)/(flight+75)},
          {transform:pose(1,0,1.9,.2),opacity:0},
        ],flight+75);
      }

      // Drawn around the bubble's own corner, then carried along wherever the page moves it.
      const follow = r => { boom.style.transform = `translate(${r.left-area.left}px,${r.top-area.top}px)`; };
      function impact(r) {
        phase = 'hit';
        const w = r.width, tall = r.height, around = 2*(w+tall);
        boom = make('hb6-boom',box); follow(r);
        // A point on the bubble's edge and the way out from there.
        const edge = d => {
          d = ((d%around)+around)%around;
          if (d < w) return [d,0,0,-1];
          if ((d-=w) < tall) return [w,d,1,0];
          if ((d-=tall) < w) return [w-d,tall,0,1];
          return [0,tall-(d-w),-1,0];
        };
        const shell = make('hb6-shell',boom);
        Object.assign(shell.style,{width:`${w}px`,height:`${tall}px`,borderRadius:getComputedStyle(goal).borderRadius,
          background:`linear-gradient(108deg,${a} 8%,${b} 34%,#fff 50%,${b} 66%,${a} 92%)`});
        play(shell,[{transform:'scale(.5,.42)',opacity:1,easing:'cubic-bezier(.15,.8,.3,1)'},{transform:'scale(1.05,1.16)',opacity:1,offset:.22},
          {transform:'scale(1,1)',opacity:1,offset:.42,easing:'ease-in'},{transform:'scale(1,1)',opacity:0}],290);
        // Two different rings of current flicker around the rim.
        for (const [delay,duration,swing] of [[25,150,9],[135,210,6]]) {
          const count = Math.max(14,Math.round(around/24)), shift = Math.random()*24;
          let d = '';
          for (let i=0; i<count; i++) {
            const [x,y,ox,oy] = edge(around*(i+Math.random()*.5)/count+shift), out = i%2 ? swing*(.7+Math.random()*.7) : -swing*.35;
            d += `${i?'L':'M'}${x+ox*out} ${y+oy*out}`;
          }
          play(draw(boom,w+80,tall+80,-40,-40,`-40 -40 ${w+80} ${tall+80}`,electric(d+'Z','')),
            [{opacity:1},{opacity:1,offset:.3},{opacity:.15,offset:.42},{opacity:1,offset:.5},{opacity:.9,offset:.72},{opacity:0}],duration,delay);
        }
        const size = Math.max(96,Math.min(150,tall*1.35));
        const star = draw(boom,size,size,w/2-size/2,tall/2-size/2,'-40 -40 80 80',[
          {d:burst[0],fill:a,stroke:ink,'stroke-width':2.5},{d:burst[1],fill:b},{d:burst[2],fill:'#fff'}]);
        play(star,[{transform:'scale(.2) rotate(-24deg)',opacity:0},{transform:'scale(1.14) rotate(6deg)',opacity:1,offset:.2},
          {transform:'scale(1) rotate(6deg)',opacity:1,offset:.42},{transform:'scale(.2) rotate(30deg)',opacity:0}],230);
        for (let i=0; i<20; i++) {
          const [x,y,ox,oy] = edge(around*(i+.5)/20), reach = 26+(i*17)%46, lean = ((x-w/2)/w)*46;
          const at = (k,fall,scale) => `translate(${x+(ox*reach+lean)*k}px,${y+oy*reach*k+fall}px) rotate(${i*41+k*170}deg) scale(${scale})`;
          play(bit(boom,12+(i*7)%11,[a,b,'#fff8a4'][i%3]),[{transform:at(-.2,0,.3),opacity:0},{transform:at(.5,0,1.15),opacity:1,offset:.18},
            {transform:at(.86,3,.95),opacity:1,offset:.55},{transform:at(1,22,.15),opacity:0}],320+(i%4)*30,(i%3)*12);
        }
        landed(true);
      }

      // Only once the flash covers it, or the bubble would peek out around the edges.
      function reveal() {
        shown = true; cloak?.cancel();
        goal.animate([{transform:'scale(1.05,.84)'},{transform:'scale(.985,1.05)',offset:.42},{transform:'scale(1.004,.99)',offset:.7},{transform:'none'}],{id:'hb6-shot',duration:240,easing:'ease-out'});
      }

      function step() {
        if (done) return;
        if (!box.isConnected) return stop();
        spot();
        const now = performance.now()-start;
        const r = goal?.isConnected ? goal.getBoundingClientRect() : undefined;
        if (phase === 'charge') {
          const at = r?.height ? [r.left,r.top,r.width].map(Math.round).join() : '';
          // Sending scrolls the chat to its end: wait until the bubble has settled.
          if (at && now >= 70 && (at === seen || now > 260)) launch(r,now);
          else if (now > PATIENCE) return stop();
          seen = at;
        } else if (phase === 'fly') {
          if (now >= hitAt) { if (!r) return stop(); impact(r); }
        } else {
          if (r) follow(r);
          if (!shown && now > hitAt+60) reveal();
          if (now > hitAt+240) vacated.cancel();
          if (now > hitAt+470) return stop();
        }
        frame = requestAnimationFrame(step);
      }
      spot();
      frame = requestAnimationFrame(step);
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
      let folded = false, turns = 0;
      try { folded = window.localStorage.getItem(key) === '1'; } catch {}
      const views = new Set();
      const subscribe = fn => { views.add(fn); return () => views.delete(fn); };
      function toggle() {
        folded = !folded; turns++;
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
              key:name, type:'button', className:'hb6-move', 'data-index':i,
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
                const button = e.currentTarget;
                // The submission lock can run out while a late bubble keeps this box in the air:
                // its empty seat must not send again.
                if (button.closest?.('.hb6-pane')?.querySelector('.hb6-shot-box')) return;
                // Taken before sending, so only the new message can be the target.
                const known = button.animate && !still() ? new Set(bubblesIn(viewOf(button))) : undefined;
                const turn = turns;
                const landed = hit => {
                  // Whatever the user did with the dot meanwhile stands.
                  if (turns !== turn || !button.isConnected) return;
                  const stack = button.closest?.('.hb6-stack');
                  // A keyboard user keeps their place: the folding box hands focus to the dot.
                  if (stack?.querySelector('.hb6-tray').contains(button.ownerDocument.activeElement)) stack.querySelector('.hb6-toggle').focus({preventScroll:true});
                  combo(stack,true,hit?i:-1); toggle();
                };
                if (!gate.send(sessionId, button, i)) return;
                if (!known) return landed(false);
                setHit(i);
                try { shoot(button,i,known,landed); }
                catch { // Already sent: a drawing problem must not keep the row busy.
                  button.closest('.hb6-pane').querySelector('.hb6-shot-box')?.remove();
                  landed(false);
                }
              },
            },h('span',{className:'hb6-art','aria-hidden':true},
              drawings[i].map(([part,src,style],layer) => h('img',{key:layer,'data-cel':part,style,src,alt:'',draggable:false,width:400,height:160}))),
            hit===i && h(Burst,{move:i})))), h(Fuse),
          ),
          h('div',{className:'hb6-shot','aria-hidden':true}));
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
