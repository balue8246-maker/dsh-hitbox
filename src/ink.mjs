// Original spot-colour plates. Geometry is in printer's units, not CSS pixels.
const ink = '#100d19', paper = '#fff8dc', cool = '#41f6fa', red = '#ff173d';
const P = (d, fill = ink, pen = 0, stroke = ink) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${pen}"/>`;
const G = (transform, shapes) => `<g transform="${transform}">${shapes}</g>`;
const line = (d, w = 3, color = ink) => P(d, 'none', w, color);
const dots = 'url(#dots)';
const star = 'M0 -17L3 -4L13 -8L5 0L17 4L4 5L1 17L-3 5L-15 8L-6 0L-13 -7L-3 -4Z';

// Hand-cut capitals; vary cap height, shear and baseline along each word.
const caps = {
  A:[34,'M0 50L8 1L26 0L34 50H22L21 41H13L12 50ZM14 31H20L17 13Z'],
  D:[32,'M0 1L20 0L31 8L32 39L23 49L0 50ZM12 11V39L17 38L20 35V14L17 11Z'],
  E:[29,'M0 0H29L28 11H12V20L26 19V29H12V39L29 38L28 50H0Z'],
  F:[29,'M1 0H29L28 12H13L12 21L26 20V31H12L13 50H0Z'],
  K:[36,'M0 1L13 0L12 20L22 0H36L22 24L35 50H21L12 30L13 49H0Z'],
  H:[33,'M1 0L13 1L12 19L21 18V0H33L32 50H20L21 30H12V49L0 50Z'],
  M:[42,'M0 50L2 0L15 1L21 24L27 0H40L42 50H30L29 25L23 45H18L12 25V50Z'],
  N:[34,'M0 50V1L12 0L23 26L21 1L33 0L34 50H22L11 26L12 50Z'],
  O:[33,'M0 9L8 0L26 1L33 9L32 42L25 50L7 49L0 41ZM12 13V37L16 40L21 37V13L17 10Z'],
  P:[31,'M0 0H23L31 7V27L24 34H12V50L0 49ZM12 10V24H17L20 21V13L17 10Z'],
  R:[34,'M0 1L25 0L32 8L31 26L25 31L34 50H20L14 33H12V49L0 50ZM12 10V23L18 22L20 19V12L17 10Z'],
  S:[31,'M30 16L18 17V11L12 10V18L26 25L31 31L30 43L23 50L6 49L0 43V34L12 33V39L19 40V33L5 26L0 21V7L8 0L24 1L30 7Z'],
  T:[32,'M0 0L32 1L31 12L22 11L23 50H10V12H0Z'],
  W:[42,'M0 1L12 0L13 29L20 7H24L30 29V0L42 1L38 50H26L21 32L16 49L4 50Z'],
  '!':[13,'M0 0H13L10 35L2 36ZM1 40H12L11 50H0Z'],
  '?':[29,'M0 8L7 0L22 1L29 8V20L19 30L18 36H7L8 25L18 15V11L13 9L10 12V17H0ZM7 40H18V50H6Z'],
};

function shout(word, x, y, width, angle, height, rise, face, accent, outline, echo) {
  const letters = [...word + (word==='PARDON' ? '???' : '!!!')];
  const span = letters.reduce((n,c) => n + caps[c][0]+3, -3);
  let pos = 0;
  const axis = `translate(${x} ${y}) rotate(${angle}) scale(${width/span} 1) skewX(-10)`;
  const rad = angle * Math.PI/180;
  return letters.map((c,i) => {
    const [w,d] = caps[c];
    const h = height + rise*pos/span + [1,-3,2,0][i%4];
    const tr = `translate(${pos} ${-h/2}) scale(1 ${h/50})`;
    const along = (pos+w/2)*width/span;
    const origin = `${(x+along*Math.cos(rad))/4}% ${(y+along*Math.sin(rad))/1.6}%`;
    const bang = c === '!' || c === '?';
    const paint = (pen,fill,stroke) => G(tr,P(d,fill,pen,stroke));
    const inked = G(axis, G('translate(-3 6)', paint(8,ink,ink)) + G('translate(2 3)', paint(6,echo,echo)) +
      paint(5,outline,outline) + paint(.4,bang ? accent : face,outline));
    // Waves travel from the emblem to the opposite end. Punctuation gets its own accent.
    const order = bang ? i : word==='REPORT' ? word.length-i-1 : i;
    const lag = (word==='HANDOFF' ? 65 : 32) + order*28 + (bang ? 32 : 0);
    const r = [-6,4,-3,5,-4,3,-5][i%7];
    const style = {transformOrigin:origin,'--wait':`${lag}ms`,'--tilt':`${bang? (i-word.length-1)*7:r}deg`,
      '--jump':`${bang ? -11 : [-9,-6,-12,-7][i%4]}%`};
    pos += w+3;
    return [bang ? 'bang':'glyph',inked,style];
  });
}

// Each cel uses the same registration bounds. Lettering stays on top of the action.
function print(silhouette, base, register, wash, backdrop, parts, letters, accents) {
  const wrap = body => `<svg width="400" height="160" viewBox="0 0 400 160" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round" fill-rule="evenodd">${body}</svg>`;
  const plate = `
    <defs><pattern id="dots" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(18)"><circle cx="2" cy="2" r="1.65" fill="${ink}"/><circle cx="6" cy="6" r="1.65" fill="${ink}"/></pattern><clipPath id="plate"><path d="${silhouette}"/></clipPath></defs>
    ${G('translate(0 2)', P(silhouette, paper, 13, paper))}
    ${G('translate(1 5)', P(silhouette, ink, 7))}
    ${G('translate(-3 -1)', P(silhouette, register, 6, register))}
    ${P(silhouette,base,5)}
    <g clip-path="url(#plate)">${wash}<g opacity=".43">${P(silhouette,dots)}</g></g>
    ${backdrop}`;
  return [...Object.entries({plate,...parts}),...letters,['accents',accents]]
    .map(([part,body,style])=>[part,wrap(body),style]);
}

// Four bent fingers with a foreshortened thumb and rolled cuff.
function fist(skin, shade, glint) {
  return P('M6 50L2 28L8 20L18 19L22 12L34 12L39 7L53 6L58 10L71 9L81 18L85 42L80 51L70 55L66 66L53 73L44 86L13 77L17 63Z',skin,5)
    +P('M6 38L14 48L24 45L33 49L50 41L53 25L56 41L64 44L76 41L80 28L82 45L77 51L65 54L61 64L45 74L19 68L15 59Z',shade)
    +line('M18 20L22 39L28 44M34 13L40 35L48 39M57 11L62 32L68 37M9 47L21 45M39 35L34 42M61 33L56 39',3.7)
    +P('M18 58L22 50L40 39L56 38L65 46L61 54L48 58L43 65L28 66Z',skin,3.5)
    +P('M22 58L36 53L46 47L59 46L55 51L44 55L41 62L23 64Z',shade)
    +P('M9 25L15 23L15 30L10 35ZM24 18L31 17L31 22L26 29ZM42 12L52 11L48 17L43 21ZM63 15L71 14L76 20L66 18ZM30 51L42 42L51 43Z',glint)
    +P('M8 68L24 69L50 79L44 92L5 82Z',red,4)
    +P('M9 71L42 80L10 76Z',paper)+line('M33 59L38 58M70 46L77 44M23 33L26 37',2);
}
const swarm = print(
  'M13 96L40 73L18 50L73 52L48 22L126 44L123 16L164 38L203 19L197 33L290 13L273 28L364 11L347 39L390 35L365 66L385 84L338 89L362 112L302 103L294 127L258 110L205 137L207 119L121 143L132 121L44 140L59 114L17 124L38 98Z',
  '#ef092d',cool,
  P('M-8 96L353 16L233 67L416 38L309 92L381 106L89 142L131 107L26 129Z','#9d0932')+
  P('M84 74L163 29L141 56L331 15L222 56L394 52L315 81L183 94L61 145Z','#ff6425'),
  P('M16 38L94 57L33 51ZM8 76L67 64L37 77ZM8 114L85 91L48 111ZM31 134L83 111L66 128ZM111 32L133 63L107 48Z',ink),
  {
    rush: P('M6 36L85 56L28 47ZM1 76L79 62L13 82ZM12 124L64 92L43 114Z',paper,2.5),
    upper: G('translate(28 26) rotate(-18) scale(.55)',fist('#ff873a',red,paper)),
    lower: G('translate(20 89) rotate(13) scale(.52)',fist('#ff7529',red,paper)),
    punch: G('translate(43 42) rotate(-12) scale(1.06)',fist(paper,'#ff9956','#fff')),
    crown: P('M140 47L148 27L154 46L176 37L159 56L154 81L134 73Z','#ffda20',3),
  },
  shout('SWARM',133,91,223,-7,55,12,paper,'#ffe629',ink,'#ff4024'),
  P('M155 131L249 111L194 129ZM299 121L327 110L321 118ZM323 29L385 14L367 25Z',paper,2.5));

function horn() {
  return P('M14 61L36 60L41 93L27 99L22 83Z',cool,4)+P('M22 70L33 64L38 89L32 91Z',ink)
    +P('M3 42L24 38Q59 28 74 5Q93 11 93 44L83 79Q51 65 23 67L7 70L0 59Z',paper,5)
    +P('M25 56Q51 53 75 35L77 71Q56 62 24 65Z','#52dbe8')+P('M5 44L20 42L25 65L8 68L4 61Z',red,3)
    +line('M29 39L32 62M35 41L60 29M10 50L16 49M11 57L17 56',3)
    +'<ellipse cx="79" cy="42" rx="16" ry="38" fill="#ff3a27" stroke="#100d19" stroke-width="4"/>'
    +'<ellipse cx="81" cy="42" rx="10" ry="30" fill="#100d19"/>'
    +P('M73 35L82 33L86 45L74 51Z',paper,2)+line('M73 15Q63 32 70 55',2,paper);
}
const report = print(
  'M10 28L97 38L78 13L173 36L157 14L259 44L243 21L308 39L298 11L354 33L386 23L368 58L390 68L367 86L386 105L325 103L356 141L275 118L287 140L192 112L211 136L108 109L139 136L14 100L47 81L15 72L40 55Z',
  '#ffdf09',red,
  P('M0 68L107 81L78 69L275 106L263 71L407 87L389 137L0 153Z','#ff9811')+
  P('M1 12L263 65L167 17L274 38L341 99L22 59Z','#fff684'),
  P('M12 20L84 30L48 32ZM25 115L82 120L53 128ZM165 28L187 12L190 33ZM233 126L317 132L298 142Z',ink),
  {
    horn: G('translate(250 50) rotate(-19) scale(1.04)',horn()),
    zap1: P('M350 42L364 13L368 27L389 13L366 48L364 38Z',paper,3.5),
    zap2: P('M357 61L379 45L378 58L393 51L371 75L372 63Z','#ffe316',3.5),
    zap3: P('M356 81L376 82L373 89L391 96L369 96L371 89Z',paper,3),
  },
  shout('REPORT',45,67,211,5,58,-9,ink,'#f01630',paper,'#ef2340'),
  line('M69 106L212 120M190 35L232 47',3));

// Open palms reach towards one another around an arc of white-hot plasma.
function palm() {
  return P('M-6 15L13 13L29 1L46 -1L55 2L54 7L43 11L39 16L56 14L76 6L81 8L80 14L60 27L43 33L26 33L9 40Z',paper,4)
    +P('M7 23L24 25L39 22L49 21L70 16L59 24L42 30L25 30L10 37Z','#b38dfd')
    +line('M23 21L33 17L39 16M45 25L56 21L70 14M32 8L43 6',2.5)
    +P('M-5 13L7 10L22 37L9 44Z','#6333d9',4)+line('M2 16L14 36',3,cool);
}
const handoff = print(
  'M12 98Q31 86 24 60L43 64L25 28L66 37L83 10L101 39Q111 19 151 17L137 33L221 12L205 31Q269 10 300 22L277 34L376 15L356 46L389 41Q374 79 340 90L385 91L334 108L350 119L259 115L278 132L182 119Q144 146 94 128L73 145L57 119L15 132L33 110Z',
  '#8520ff','#ff37be',
  P('M0 31Q100 41 141 48Q283 5 385 26L230 70L102 73Z','#ce61ff')+
  P('M-5 91L103 105Q242 57 392 52L353 131L206 116L17 162Z','#451399'),
  P('M131 50Q210 8 339 9L300 19Q257 15 131 50ZM136 113Q234 110 357 83L301 107L321 106Q194 126 136 113Z',cool,2),
  {
    catch: G('translate(133 61) rotate(169) scale(.93)',palm()),
    pass: G('translate(22 95) rotate(-10) scale(.95)',palm()),
    core: G('translate(77 73)',P('M-40 1L-23 -5L-33 -25L-13 -17L-10 -31L-1 -20L20 -35L16 -13L37 -14L21 0L35 18L10 15L4 33L-9 16L-27 27L-21 9Z',cool,3)+
      '<circle r="20" fill="#623dff" stroke="#100d19" stroke-width="4"/><circle r="15" fill="#51f7ff"/>'+G('scale(1.7)',P(star,'#fff'))),
    stars: G('translate(45 49) scale(.55)',P(star,paper,3))+G('translate(113 94) scale(.7)',P(star,paper,3)),
  },
  shout('HANDOFF',127,84,226,-5,48,11,paper,cool,ink,'#fa2fb3'),
  G('translate(365 108) scale(.75)',P(star,cool,3))+G('translate(259 22) scale(.62)',P(star,paper,3)));

const ok = print(
  'M10 95L49 67L21 46L83 43L68 16L142 34L154 11L188 31L276 11L259 28L365 14L343 40L388 35L363 64L386 76L350 98L365 119L291 109L309 136L230 123L157 141L174 120L82 143L95 123L17 134L41 104Z',
  '#0add82','#f4ff35',
  P('M0 96L262 18L179 69L409 7L362 76L56 147Z','#9bff24')+P('M0 136L219 91L188 116L400 53V160H0Z','#007b61'),
  P('M10 65L65 76L32 80ZM31 112L107 88L72 108ZM196 15L240 20L197 25Z',ink),
  {
    thumb: G('translate(46 34) rotate(-10 46 50)',
      P('M21 43L35 35Q49 23 52 1Q62 -8 69 8L65 35L96 36Q111 41 101 55Q106 66 98 72Q100 84 91 88Q92 98 78 100L42 98L22 90Z',paper,5)+
      P('M24 69L46 85L90 86L79 97L41 95L24 89ZM57 32L65 11L62 34L49 49Z','#ffad54')+
      line('M101 55H78M98 72L76 70M91 87L73 84M65 35L50 36L43 54M25 43L25 89',4)+
      P('M0 41L22 40L23 97L0 98Z','#0fafff',5)+P('M3 75L20 66V91H3Z','#174bac')+'<circle cx="11" cy="85" r="4" fill="#fff"/>'),
    glints:G('translate(43 40) scale(.92)',P(star,paper,3))+G('translate(139 30) scale(.72)',P(star,'#ffec16',4)),
  },
  shout('OK',165,85,177,-7,69,3,paper,'#ffed21',ink,'#009e76'),
  P('M190 129L313 110L252 128ZM335 104L375 91L358 103Z',paper,2));

const pardon = print(
  'M11 75L43 58L18 31L85 42L76 13L143 36L175 16L175 32L275 12L257 28L365 17L343 38L389 46L367 70L387 93L337 95L377 128L303 116L312 141L242 120L175 142L179 121L97 143L111 120L28 136L45 110L11 108L31 87Z',
  '#169aff',cool,
  P('M0 27L249 68L132 16L400 40L17 100Z',cool)+P('M0 139L316 65L244 101L400 76V151H0Z','#173bc3'),
  P('M18 27L75 47L33 39ZM112 20L134 26L136 34ZM309 129L371 133L347 140Z',ink),
  {
    rewind: G('translate(79 78) rotate(-12)',P('M-36 -22A44 44 0 1 1 -42 18L-23 12A25 25 0 1 0 -18 -15L-3 -5L-48 4L-54 -37Z',paper,5)+P('M-51 -30L-45 -2L-16 -7L-40 -10Z','#ffbc22')+line('M7 -36Q32 -31 35 -8',4,'#21b4ff')),
    dots:G('translate(79 79)',P('M-17 -8L-11 -9L-11 6L-17 7ZM2 -9H9V4L2 6Z',paper,2))+G('translate(119 37) scale(.85)',P(star,'#ffdb33',3)),
  },
  shout('PARDON',132,81,239,-4,55,6,paper,'#ffdf2b',ink,'#f43274'),
  P('M122 126L202 112L156 128ZM246 28L335 13L316 24Z',paper,2.5));

export const art = [ok,swarm,report,pardon,handoff];
