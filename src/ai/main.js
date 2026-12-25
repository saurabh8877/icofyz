// iCoFyz.ai page: animations, plan selection, menu and contact form
import { plans } from './config.js';

{
  const $ = (i) => document.getElementById(i);
  $('vals').innerHTML = [
    ['Straight talk', 'If a use case will not pay off, we say so before you spend on it.'],
    ['Finish the job', 'Going live is the middle of the work. We stay for what comes after.'],
    ['Stay curious', 'AI changes every month. We test new things so you need not.'],
    ['Your success first', 'Your agents, your data and your results belong to you.'],
  ]
    .map((v) => `<div><h3>${v[0]}</h3><p>${v[1]}</p></div>`)
    .join('');
  const pic = [
    '<path d="M6 46 28 30 48 38 74 12"/><circle class="f" cx="28" cy="30" r="6"/><circle class="f" cx="48" cy="38" r="6"/><path class="o" d="M74 12h-14M74 12v14"/>',
    '<path d="M8 28a22 22 0 0 1 38-14M50 28a22 22 0 0 1-38 14"/><path class="o" d="M46 4v11H35M12 52V41h11M60 28h22M74 20l8 8-8 8"/>',
    '<ellipse cx="44" cy="12" rx="26" ry="8"/><path d="M18 12v32c0 5 12 8 26 8s26-3 26-8V12"/><path class="o" d="M18 28c0 5 12 8 26 8s26-3 26-8"/>',
    '<path d="M24 46a14 14 0 0 1 0-28 20 20 0 0 1 38-2 15 15 0 0 1 2 30z"/><path class="o" d="M44 44V26M36 33l8-8 8 8"/>',
    '<path d="M44 28 14 12M44 28 74 12M44 28 14 46M44 28 74 46"/><circle class="f" cx="44" cy="28" r="11"/><circle class="f" cx="14" cy="12" r="6"/><circle class="f" cx="74" cy="12" r="6"/><circle class="f" cx="14" cy="46" r="6"/><circle class="f" cx="74" cy="46" r="6"/>',
    '<path d="M4 32h18l8-22 12 38 10-28 6 12h26"/><circle class="f" cx="30" cy="10" r="5"/>',
    '<path d="M10 50V10M28 50V20M46 50V30M64 50V40" stroke-width="10"/><path class="o" d="M22 6 80 34M80 34l-4-12M80 34H68"/>',
    '<path d="M8 8h44v26H26L14 44V34H8z"/><path class="o" d="M60 20h20v22h-6v9l-10-9H40"/>',
    '<path d="M14 6h52v46H14z"/><path class="o" d="m24 20 5 5 9-10M24 38l5 5 9-10"/><path d="M46 21h11M46 39h11"/>',
  ];
  let q = 0;
  $('caps').innerHTML = [
    [
      'Plan',
      [
        [
          'Enterprise AI advisory',
          'See where you stand today, then get a roadmap with a business case behind each step.',
        ],
        [
          'Intelligent automation',
          'Map how work really happens, automate the routine and decide where agents should take over.',
        ],
      ],
    ],
    [
      'Prepare',
      [
        ['Data for AI', 'Clean, connected data that agents can use and auditors can trace.'],
        ['Cloud for AI', 'Cloud architecture sized for agent workloads, on one provider or several.'],
      ],
    ],
    [
      'Run',
      [
        ['Agent delivery engine', 'One place to coordinate, govern and monitor every agent you have live.'],
        ['AIOps and observability', 'Spot trouble across your systems early, and fix the common faults automatically.'],
        ['Multi-cloud FinOps', 'Agents that track cloud spending and act on waste, within limits you set.'],
      ],
    ],
    [
      'Extend',
      [
        ['Salesforce services', 'Salesforce and Agentforce set up around how your teams sell and support.'],
        ['ServiceNow services', 'Agent-led workflows and case management inside ServiceNow.'],
      ],
    ],
  ]
    .map((g) =>
      g[1]
        .map(
          (c) =>
            `<div class="scr"><div class="top"><span class="tag">${g[0]}</span><svg viewBox="0 0 88 56" aria-hidden="true">${pic[q++]}</svg></div><h3>${c[0]}</h3><p>${c[1]}</p></div>`,
        )
        .join(''),
    )
    .join('');
  // The person and the robot look at the active screen
  const scr = [...$('caps').children];
  let at = 0,
    busy = false,
    seen = false;
  const look = (i) => {
    at = i;
    scr.forEach((e, k) => e.classList.toggle('on', k === i));
    const a = scr[i].getBoundingClientRect(),
      b = $('bot').getBoundingClientRect(),
      dx = a.left + a.width / 2 - b.left - b.width / 2,
      dy = a.top + a.height / 2 - b.top - b.height / 2,
      n = Math.hypot(dx, dy) || 1;
    $('eyes').style.transform = `translate(${(dx / n) * 13}px,${(dy / n) * 9}px)`;
    const h = a.left + a.width / 2 - innerWidth / 2;
    $('head').style.transform =
      Math.abs(h) < 40 ? 'none' : `translateX(${Math.sign(h) * 7}px) rotate(${Math.sign(h) * 7}deg)`;
  };
  scr.forEach((e, i) => {
    e.onpointerenter = () => {
      busy = true;
      look(i);
    };
    e.onpointerleave = () => (busy = false);
  });
  look(0);
  const eyeOn = new IntersectionObserver((r) => (seen = r[0].isIntersecting));
  eyeOn.observe($('capabilities'));
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches)
    setInterval(() => {
      if (seen && !busy) look((at + 1) % scr.length);
    }, 2600);
  $('inds').innerHTML = [
    [
      'Manufacturing',
      'Fewer stoppages, steadier output and lower running costs.',
      [
        [
          'Fix machines before they fail',
          'Agents read equipment signals, spot early wear and raise the repair job in time.',
        ],
        [
          'Supply problems, sorted early',
          'When a delivery slips, agents rank the impact and line up other options for your team.',
        ],
        [
          'Quality checks on every unit',
          'Camera and sensor checks catch defects on the line and suggest the likely cause.',
        ],
        ['Production plans that keep up', 'Schedules adjust as orders, staff and machine time change.'],
        ['Less energy, less waste', 'Track power, material and cost as you produce, and act on the leaks.'],
      ],
    ],
    [
      'Retail and consumer goods',
      'The right stock, the right offer and fewer losses.',
      [
        ['Know what will sell', 'Read demand as it shifts, reorder on time and move slow stock before it gets old.'],
        [
          'Offers that fit the shopper',
          'Agents match promotions to customer groups and stop the ones that are not working.',
        ],
        ['Deliveries that recover', 'Spot delays from warehouse to doorstep, then reroute and update the customer.'],
        ['Catch fraud and stock loss', 'Flag odd returns, payments and stock gaps for your team to look into.'],
        ['Smarter shelves', 'Decide what each store should carry and where it should sit, using local sales.'],
      ],
    ],
    [
      'Pharma and life sciences',
      'Less paperwork for experts, with every step recorded.',
      [
        ['Better trial planning', 'Compare past studies and test design choices before the protocol is final.'],
        [
          'Safety reports, sorted faster',
          'Agents collect and prioritise adverse event reports for your safety experts to assess.',
        ],
        [
          'Find the right trial patients',
          'Match study criteria with eligible patients and suitable sites, with privacy rules applied.',
        ],
        [
          'Submission-ready documents',
          'Draft, cross-check and organise regulatory files in eCTD format for expert review.',
        ],
      ],
    ],
    [
      'IT teams',
      'Quicker fixes, safer systems and a shorter ticket queue.',
      [
        ['Incidents that fix themselves', 'Agents find the cause, apply approved fixes and record what they did.'],
        ['Faster software delivery', 'AI support from requirements and code to testing and release.'],
        ['Security alerts, sorted', 'Cut the noise, look for hidden threats and pass real ones to your analysts.'],
        ['Cloud bills under control', 'Resize or switch off what you are not using, across every cloud.'],
        [
          'Customer disputes, closed sooner',
          'Agents gather the facts, suggest a fair resolution and follow it through.',
        ],
        [
          'A help desk that knows the context',
          'Staff get answers from an agent connected to your own tools through MCP.',
        ],
      ],
    ],
  ]
    .map(
      (g) =>
        `<div class="sec"><div><h3>${g[0]}</h3><p>${g[1]}</p></div><div class="use">${g[2].map((u) => `<div><h4>${u[0]}</h4><p>${u[1]}</p></div>`).join('')}</div></div>`,
    )
    .join('');
  // Plans come from config.js
$('tabs').innerHTML = plans
  .map(
    (p, i) => `<article class="tier t${i}" data-i="${i}">
  <div class="cc">
    <header>
      <h3>${p.name}</h3>
      <span class="st" aria-hidden="true">${'★'.repeat(i + 1)}</span
      ><span class="sel"
        ><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8.5 3.5 3.5L13 5" /></svg>Selected</span
      >
    </header>
    <div class="mid">
      <svg class="chip" viewBox="0 0 54 40" aria-hidden="true">
        <rect x="1.5" y="1.5" width="51" height="37" rx="8" fill="#f3cf72" stroke="#8a6414" stroke-width="2" />
        <path d="M1 14h17M1 26h17M36 14h17M36 26h17M18 2v36M36 2v36" stroke="#8a6414" stroke-width="2" />
      </svg>
      <p class="n">Up to<b>${p.agents}</b>agents</p>
    </div>
    <dl>
      <div>
        <dt>Build time</dt>
        <dd>${p.buildMonths} months</dd>
      </div>
      <div>
        <dt>Full term</dt>
        <dd>${p.termMonths} months</dd>
      </div>
      <div>
        <dt>Governance</dt>
        <dd>${p.governance}</dd>
      </div>
    </dl>
  </div>
  <button type="button">Choose ${p.name}</button>
</article>`,
  )
  .join('');
const T = plans.map((p) => [p.name, p.agents, p.buildMonths]);
  const planText = (t) => `I am interested in the ${t[0]} plan, up to ${t[1]} agents.`;
  let plan = 1,
    act = 0;
  const tiers = [...$('tabs').children];
  const pick = (i) => {
    plan = i;
    $('live').textContent = `${T[i][0]} plan selected: ${T[i][1]} of 20 agents activated`;
    $('net').parentNode.dataset.p = i;
    $('pl').innerHTML = `${T[i][0]} plan<span>Up to ${T[i][1]} agents</span>`;
    tiers.forEach((c, k) => {
      c.classList.toggle('on', k === i);
      c.querySelector('button').textContent = k === i ? 'Ask about ' + T[k][0] : 'Choose ' + T[k][0];
    });
    if (calm) {
      act = T[i][1];
      draw(0);
    }
  };
  $('tabs').onclick = (e) => {
    const c = e.target.closest('.tier');
    if (!c) return;
    const i = +c.dataset.i;
    if (!e.target.closest('button') || i !== plan) return pick(i);
    // The button of the selected plan writes its name into the contact form and goes there
    const h = $('help'),
      rest = h.value.split('\n').filter((l) => l.trim() && !T.some((t) => planText(t) === l));
    h.value = [planText(T[i]), ...rest].join('\n');
    h.dispatchEvent(new Event('input', { bubbles: true }));
    $('contact').scrollIntoView();
  };
  // Neural network: 20 agents in six columns (3 + 3 + 3 + 3 + 4 + 4), so Silver fills two, Gold four and Platinum all six. They wake up one by one until the plan's number is reached
  let cx = $('net').getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches,
    cv = $('net'),
    LAY = [1, 3, 3, 3, 3, 4, 4, 1],
    OFF = [0, 0, 3, 6, 9, 12, 16],
    E = 7,
    lim = (x) => Math.max(0, Math.min(1, x)),
    segs = [...$('bar').children];
  let nodes = [],
    CW = 0,
    CH = 0,
    wide = true,
    netSeen = false,
    last = 0;
  const size = () => {
    const r = cv.getBoundingClientRect(),
      d = Math.min(2, devicePixelRatio || 1);
    CW = r.width;
    CH = r.height;
    cv.width = CW * d;
    cv.height = CH * d;
    cx.setTransform(d, 0, 0, d, 0, 0);
    wide = CW >= 700;
    const main = wide ? CW : CH,
      cross = wide ? CH : CW,
      a = wide
        ? CW < 950
          ? [0.115, 0.27, 0.365, 0.46, 0.55, 0.64, 0.735, 0.885]
          : [0.085, 0.24, 0.344, 0.448, 0.552, 0.656, 0.76, 0.915]
        : [0.09, 0.245, 0.347, 0.449, 0.551, 0.653, 0.755, 0.905];
    nodes = LAY.map((n, l) =>
      Array.from({ length: n }, (_, i) => {
        const m = a[l] * main,
          top = wide ? 8 : 26,
          c = n === 1 ? cross / 2 : top + ((i + 0.5) * (cross - 2 * top)) / n;
        return wide ? [m, c] : [c, m];
      }),
    );
    draw(last);
  };
  const on = (l) => (l === 0 || l === E ? 1 : lim((act - OFF[l]) / LAY[l]));
  const WAVE = '201,24,74'; // #C9184A, the waves and lines between the agents
  // Agent colours for each plan: circle from light to dark, ring, eyes, glow
  const METAL = [
    ['#f2636e', '#e63946', '#e63946', '#ffc4c9', '230,57,70'],
    ['#ffe08a', '#c4830c', '#d59a22', '#ffd45e', '213,154,34'],
    ['#86d1ae', '#52b788', '#3fa074', '#b5f5d5', '82,183,136'],
  ];
  const link = (a, b, al, k) => {
    if (al < 0.01) return;
    cx.strokeStyle = `rgba(${k},${al})`;
    cx.beginPath();
    cx.moveTo(a[0], a[1]);
    cx.lineTo(b[0], b[1]);
    cx.stroke();
  };
  const glow = (p, r, al, k) => {
    const g = cx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r);
    g.addColorStop(0, `rgba(${k},${al})`);
    g.addColorStop(1, `rgba(${k},0)`);
    cx.fillStyle = g;
    cx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r);
  };
  const sig = Array.from({ length: 22 }, (_, i) => ({
    s: i / 22,
    v: 0.1 + (i % 5) * 0.012,
    r: LAY.map((_, l) => (i * 7 + l * 5) % LAY[l]),
  }));
  const draw = (t) => {
    if (!nodes.length) return;
    const cnt = Math.round(act);
    if ($('num').textContent !== '' + cnt || !segs.some((s) => s.className)) {
      $('num').textContent = cnt;
      segs.forEach((s, i) => (s.className = i < cnt ? 'a' : ''));
    }
    cx.clearRect(0, 0, CW, CH);
    cx.lineWidth = 1;
    const R = wide ? Math.min(32, (CH - 16) / 10, CW / 34) : Math.min(20, CH / 25);
    for (let l = 0; l < E; l++)
      for (const a of nodes[l])
        for (const b of nodes[l + 1]) link(a, b, l < E - 1 ? 0.05 + 0.3 * on(l + 1) : 0.05 + 0.37 * on(E - 1), WAVE);
    for (let l = 1; l < E - 1; l++) for (const a of nodes[l]) link(a, nodes[E][0], 0.4 * on(l) * (1 - on(l + 1)), WAVE);
    if (!calm)
      for (const s of sig) {
        const hop = [0];
        for (let l = 1; l < E; l++) if (on(l) > 0.6) hop.push(l);
        hop.push(E);
        const u = ((s.s + t * s.v) % 1) * (hop.length - 1),
          i = Math.floor(u),
          f = u - i,
          a = nodes[hop[i]][s.r[hop[i]]],
          b = nodes[hop[i + 1]][s.r[hop[i + 1]]];
        for (let q = 0; q < 4; q++) {
          const z = Math.max(0, f - q * 0.035),
            p = [a[0] + (b[0] - a[0]) * z, a[1] + (b[1] - a[1]) * z];
          glow(p, 9 - q * 1.6, 0.95 - q * 0.2, WAVE);
        }
      }
    const M = METAL[plan];
    nodes.forEach((L, l) =>
      L.forEach((p, i) => {
        if (l === 0 || l === E) return endCard(l, p, t);
        const o = lim(act - OFF[l] - i),
          r = R * (1 + 0.25 * Math.sin(Math.PI * o)),
          lit = o > 0.5;
        if (o > 0.02) glow(p, r * 2 + (calm ? 0 : Math.sin(t * 2 + i + l) * 3), 0.38 * o, M[4]);
        cx.beginPath();
        cx.arc(p[0], p[1], r, 0, 7);
        const face = cx.createLinearGradient(p[0] - r, p[1] - r, p[0] + r, p[1] + r);
        face.addColorStop(0, M[0]);
        face.addColorStop(1, M[1]);
        cx.fillStyle = lit ? face : '#f0f2f6';
        cx.fill();
        cx.lineWidth = 2.5;
        cx.strokeStyle = lit ? M[2] : '#c3c8d5';
        cx.stroke();
        cx.save();
        cx.translate(p[0], p[1]);
        cx.scale(r / 20, r / 20);
        cx.lineCap = cx.lineJoin = 'round';
        agent(lit, calm ? 0 : t + i * 0.83 + l * 1.7);
        cx.restore();
        cx.lineWidth = 1;
      }),
    );
  };
  // One AI agent, drawn on a 40 x 40 grid: awake with a green light when it is in the plan, asleep when it is not
  const line = (...p) => {
    cx.beginPath();
    p.forEach((q, i) => (i ? cx.lineTo(...q) : cx.moveTo(...q)));
    cx.stroke();
  };
  const agent = (lit, u, c = METAL[plan], bare) => {
    const shell = cx.createLinearGradient(-8, -14, 9, 12);
    if (lit) {
      shell.addColorStop(0, '#fff');
      shell.addColorStop(0.55, '#e6e8eb');
      shell.addColorStop(1, '#a3a8b0');
    } else {
      shell.addColorStop(0, '#cfd4de');
      shell.addColorStop(1, '#aeb5c3');
    }
    const edge = lit ? '#17191c' : '#f0f2f6',
      on = lit ? c[3] : '#7b8497';
    cx.save();
    cx.beginPath();
    bare ? cx.rect(-30, -30, 60, 60) : cx.arc(0, 0, 18.6, 0, 7);
    cx.clip();
    cx.fillStyle = shell;
    cx.beginPath();
    cx.moveTo(-15, 21);
    cx.bezierCurveTo(-14, 13.5, -8, 12.5, -4, 11.5);
    cx.lineTo(4, 11.5);
    cx.bezierCurveTo(8, 12.5, 14, 13.5, 15, 21);
    cx.fill();
    cx.fillStyle = on;
    cx.beginPath();
    cx.arc(0, 16, 1.7, 0, 7);
    cx.fill();
    cx.fillStyle = lit ? '#878c95' : '#b9c0cd';
    cx.fillRect(-3.2, 7, 6.4, 5);
    cx.restore();
    cx.fillStyle = lit ? '#9da2ab' : '#b9c0cd';
    for (const x of [-11.6, 11.6]) {
      cx.beginPath();
      cx.ellipse(x, -3, 2, 3.8, 0, 0, 7);
      cx.fill();
    }
    cx.fillStyle = shell;
    cx.strokeStyle = edge;
    cx.lineWidth = 1;
    cx.beginPath();
    cx.moveTo(0, -15.5);
    cx.bezierCurveTo(8, -15.5, 11.4, -10.5, 11.2, -4);
    cx.bezierCurveTo(11, 4.5, 7, 10, 0, 10);
    cx.bezierCurveTo(-7, 10, -11, 4.5, -11.2, -4);
    cx.bezierCurveTo(-11.4, -10.5, -8, -15.5, 0, -15.5);
    cx.fill();
    cx.stroke();
    cx.fillStyle = lit ? '#101214' : '#eceff4';
    cx.beginPath();
    cx.moveTo(0, -10);
    cx.bezierCurveTo(6.6, -10, 8.7, -7.5, 8.6, -3);
    cx.bezierCurveTo(8.4, 3.5, 5, 7.2, 0, 7.2);
    cx.bezierCurveTo(-5, 7.2, -8.4, 3.5, -8.6, -3);
    cx.bezierCurveTo(-8.7, -7.5, -6.6, -10, 0, -10);
    cx.fill();
    cx.strokeStyle = cx.fillStyle = on;
    const m = lit && u ? Math.sin(u * 1.6) * 0.9 : 0;
    for (const x of [-3.7, 3.7])
      if (lit && (!u || u % 4.6 > 0.14)) {
        cx.beginPath();
        cx.ellipse(x + m, -2.4, 1.7, 2.3, 0, 0, 7);
        cx.fill();
      } else {
        cx.lineWidth = 1.4;
        line([x - 1.6, -2], [x + 1.6, -2]);
      }
    cx.lineWidth = 1.3;
    if (lit) {
      cx.beginPath();
      cx.arc(m, 1.2, 2.6, 0.5, 2.64);
      cx.stroke();
    }
    if (lit && !bare) {
      cx.strokeStyle = c[2];
      cx.lineWidth = 1.8;
      for (const a of [0, 2.094, 4.189]) {
        cx.beginPath();
        cx.arc(0, 0, 23.2, u * 0.7 + a, u * 0.7 + a + 1.1);
        cx.stroke();
      }
      cx.beginPath();
      cx.arc(14.8, 14.8, 4.2, 0, 7);
      cx.fillStyle = '#1fbf68';
      cx.fill();
      cx.strokeStyle = '#fff';
      cx.lineWidth = 1.5;
      cx.stroke();
    }
  };
  // The two ends: a paper brief that keeps getting written, and a red result card whose bars keep growing
  const shape = (...p) => {
    cx.beginPath();
    p.forEach((q, i) => (i ? cx.lineTo(...q) : cx.moveTo(...q)));
    cx.closePath();
    cx.fill();
    cx.stroke();
  };
  const endCard = (l, p, t) => {
    const Z = Math.max(0.82, Math.min(1.25, (CH - 40) / 164, CW / 1020)),
      w = wide ? Math.min(152, CW * 0.18) : 206,
      h = wide ? 164 : 72,
      x = -w / 2,
      y = -h / 2,
      u = calm ? 1 : Math.min(1, (t % 5) / 3);
    glow(p, Math.max(w, h) * 0.85, 0.2, l ? WAVE : '118,126,150');
    cx.save();
    cx.translate(p[0], p[1]);
    if (wide) cx.scale(Z, Z);
    cx.lineJoin = cx.lineCap = 'round';
    cx.textAlign = 'left';
    cx.font = '800 ' + (wide && w < 150 ? 14 : 16) + 'px Figtree,sans-serif';
    const tx = x + 14;
    if (!l) {
      const f = wide ? 26 : 18;
      cx.shadowColor = '#0b124055';
      cx.shadowBlur = 22;
      cx.shadowOffsetY = 6;
      cx.fillStyle = cx.strokeStyle = '#fff';
      cx.lineWidth = 8;
      shape([x + 4, y + 4], [x + w - f, y + 4], [x + w - 4, y + f], [x + w - 4, y + h - 4], [x + 4, y + h - 4]);
      cx.shadowColor = '#0000';
      cx.strokeStyle = '#c3c8d5';
      cx.lineWidth = 1.5;
      shape([x, y], [x + w - f, y], [x + w, y + f], [x + w, y + h], [x, y + h]);
      cx.fillStyle = cx.strokeStyle = '#d3d6db';
      cx.lineWidth = 2;
      shape([x + w - f, y + 2], [x + w - f, y + f], [x + w - 2, y + f]);
      cx.fillStyle = '#0b1240';
      cx.fillText('Your use case', tx, y + (wide ? 48 : 29));
      cx.strokeStyle = '#8d929b';
      cx.lineWidth = wide ? 5 : 4;
      const W = wide ? [1, 0.82, 0.94, 0.5] : [0.8, 0.5],
        gap = wide ? 20 : 13,
        y0 = y + (wide ? 74 : 44);
      W.forEach((k, i) => {
        const z = lim(u * W.length - i);
        if (z > 0.02) line([tx + 2, y0 + i * gap], [tx + 2 + (w - 32) * k * z, y0 + i * gap]);
      });
    } else {
      const g = cx.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, '#e0062d');
      g.addColorStop(1, '#a80f3c');
      cx.fillStyle = cx.strokeStyle = g;
      cx.lineWidth = 28;
      shape([x + 14, y + 14], [x + w - 14, y + 14], [x + w - 14, y + h - 14], [x + 14, y + h - 14]);
      cx.fillStyle = '#fff';
      cx.fillText('Your result', tx, y + (wide ? 34 : h / 2 + 6));
      const H = [0.35, 0.5, 0.72, 1],
        bw = wide ? (w - 52) / 4 : 11,
        bx = wide ? tx : x + w - 92,
        by = y + h - (wide ? 18 : 14),
        mh = wide ? 88 : 44;
      H.forEach((k, i) => {
        const z = 0.25 + 0.75 * lim(u * 4 - i);
        cx.fillStyle = i === 3 ? '#fff' : '#ffffffa6';
        cx.fillRect(bx + i * (bw + 8), by - mh * k * z, bw, mh * k * z);
      });
      cx.translate(x + w - 6, y + 6);
      cx.fillStyle = '#1fbf68';
      cx.strokeStyle = '#fff';
      cx.lineWidth = 2.5;
      cx.beginPath();
      cx.arc(0, 0, 14, 0, 7);
      cx.fill();
      cx.stroke();
      cx.lineWidth = 3;
      line([-5.5, 0.5], [-1.5, 4.5], [6, -4]);
    }
    cx.restore();
    cx.lineWidth = 1;
  };
  const tickNet = (ms) => {
    if (!netSeen) return;
    const t = ms / 1000,
      dt = Math.min(0.05, Math.max(0, t - last));
    last = t;
    act += Math.max(-dt * 11, Math.min(dt * 11, T[plan][1] - act));
    draw(t);
    requestAnimationFrame(tickNet);
  };
  const netRO = new ResizeObserver(size);
  netRO.observe(cv);
  if (!calm) {
    const netIO = new IntersectionObserver((r) => {
      const v = r[0].isIntersecting;
      if (v && !netSeen) {
        netSeen = true;
        requestAnimationFrame(tickNet);
      }
      netSeen = v;
    });
    netIO.observe(cv);
  }
  pick(1);
  // Hero: a dial with our three steps inside and the industries outside. The robot looks at the part that is on
  const DIAL = [
    ['Build', 'We pick the right use cases and put your agents into production.'],
    ['Manage', 'We watch every agent, catch problems early and retrain when needed.'],
    ['Upgrade', 'When a better model comes along, we test it and move your agents across.'],
    ['Manufacturing', 'Fewer stoppages, steadier output and lower running costs.'],
    ['Retail & CPG', 'The right stock, the right offer and fewer losses.'],
    ['Pharma & life sciences', 'Less paperwork for experts, with every step recorded.'],
    ['IT teams', 'Quicker fixes, safer systems and a shorter ticket queue.'],
  ];
  const ANG = [150, 90, 30, 157.5, 112.5, 67.5, 22.5],
    ORDER = [0, 3, 1, 4, 2, 5, 6],
    segs2 = [...document.querySelectorAll('#dial .sg')],
    gv = $('guide'),
    gx = gv.getContext('2d'),
    guide = new Image(),
    orbs = [...document.querySelectorAll('#dial .orb')],
    rays = [...document.querySelectorAll('#dial .ray')];
  let dialAt = 0,
    dialStep = 0,
    dialOwn = false,
    gaze = 0,
    dialSeen = false,
    next2 = 0;
  const drawGuide = () => {
    if (!guide.naturalWidth) return;
    const g = Math.max(0, Math.min(5, 3 + gaze * 2.4)),
      k = Math.min(4, Math.floor(g)),
      q = Math.max(0, Math.min(1, (g - k - 0.35) / 0.3)),
      e = q * q * (3 - 2 * q);
    gx.clearRect(0, 0, 416, 368);
    gx.globalAlpha = 1;
    gx.drawImage(guide, k * 416 + 1, 0, 414, 368, 0, 0, 416, 368);
    if (e > 0) {
      gx.globalAlpha = e;
      gx.drawImage(guide, (k + 1) * 416 + 1, 0, 414, 368, 0, 0, 416, 368);
    }
  };
  const dialShow = (i) => {
    dialAt = i;
    segs2.forEach((g, k) => {
      g.classList.toggle('on', k === i);
      g.setAttribute('aria-pressed', k === i);
    });
    $('dial').classList.toggle('inner', i < 3);
    $('dialcap').innerHTML = '<b></b> <span></span>';
    $('dialcap').firstChild.textContent = DIAL[i][0];
    $('dialcap').lastChild.textContent = DIAL[i][1];
    if (calm) {
      gaze = Math.cos((ANG[i] * Math.PI) / 180);
      drawGuide();
    }
  };
  segs2.forEach((g, i) => {
    const go = () => {
      dialOwn = true;
      dialShow(i);
    };
    g.onclick = go;
    g.onpointerenter = (e) => {
      if (e.pointerType === 'mouse') go();
    };
    g.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go();
      }
    };
  });
  guide.onload = drawGuide;
  guide.src = '/ai/bots.webp';
  dialShow(0);
  const pol = (r, d) => [320 + r * Math.cos((d * Math.PI) / 180), 312 - r * Math.sin((d * Math.PI) / 180)];
  const spin = (ms) => {
    if (!dialSeen) return;
    const t = ms / 1000;
    if (!dialOwn && t > next2) {
      if (next2) {
        dialStep = (dialStep + 1) % 7;
        dialShow(ORDER[dialStep]);
      }
      next2 = t + 3;
    }
    gaze += (Math.cos((ANG[dialAt] * Math.PI) / 180) - gaze) * 0.07;
    drawGuide();
    orbs.forEach((o, k) => {
      const f = (t * 0.035 + k / orbs.length) % 1,
        [x, y] = pol(294, 180 - 180 * f);
      o.setAttribute('cx', x);
      o.setAttribute('cy', y);
      o.setAttribute('opacity', Math.min(1, f * 14, (1 - f) * 14));
    });
    rays.forEach((o, k) => {
      const f = (t * 0.7 + k / rays.length) % 1,
        out = dialAt > 2,
        [x, y] = pol(112 + f * (out ? 96 : 42), ANG[dialAt]);
      o.setAttribute('cx', x);
      o.setAttribute('cy', y);
      o.setAttribute('opacity', Math.sin(Math.PI * f) * (out && f > 0.42 ? 0 : 1));
    });
    requestAnimationFrame(spin);
  };
  if (!calm) {
    const dialIO = new IntersectionObserver((q) => {
      const v = q[0].isIntersecting;
      if (v && !dialSeen) {
        dialSeen = true;
        next2 = 0;
        requestAnimationFrame(spin);
      }
      dialSeen = v;
    });
    dialIO.observe($('dial'));
  }
  // Menu: marks the section that is on screen
  const menu = [...document.querySelectorAll('header nav a')],
    stops = menu.map((a) => document.querySelector(a.hash));
  const mark2 = () => {
    let k = -1;
    stops.forEach((e, i) => {
      if (e.getBoundingClientRect().top < innerHeight * 0.4) k = i;
    });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) k = menu.length - 1;
    menu.forEach((a, i) => (i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };
  addEventListener('scroll', mark2, { passive: true });
  addEventListener('resize', mark2);
  mark2();
  // Local time at each office, shown on the contact cards
  const clocks = [...document.querySelectorAll('.reach [data-tz]')];
  const tellTime = () =>
    clocks.forEach((e) => {
      try {
        e.textContent =
          new Intl.DateTimeFormat('en-GB', {
            timeZone: e.dataset.tz,
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          }).format(new Date()) + ' now';
      } catch (err) {}
    });
  tellTime();
  setInterval(tellTime, 20000);
  // Idea buttons fill in the message, and the robot looks at the field in use
  const ideas = [
    ['💬', 'Answer customer questions'],
    ['🔧', 'Fix machines before they fail'],
    ['🎫', 'Sort our support tickets'],
    ['🧾', 'Check invoices'],
    ['📈', 'Predict what will sell'],
  ];
  $('ideas').innerHTML = ideas.map((t) => `<button type="button" data-t="${t[1]}">${t.join(' ')}</button>`).join('');
  const mark = () =>
    [...$('ideas').children].forEach((b) => b.classList.toggle('on', $('help').value.includes(b.dataset.t)));
  $('ideas').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const h = $('help'),
      t = h.value.trim(),
      n = b.dataset.t;
    h.value = !t || ideas.some((x) => x[1] === t) ? n : t.includes(n) ? t : t + '\n' + n;
    h.dispatchEvent(new Event('input', { bubbles: true }));
    h.focus();
  };
  $('f').addEventListener('input', () => {
    mark();
    $('f').querySelector('.btn').classList.remove('sent');
  });
  $('f').addEventListener('focusin', (e) => {
    const a = e.target.getBoundingClientRect(),
      b = $('eyes2').getBoundingClientRect(),
      x = a.left + a.width / 2 - b.left,
      y = a.top + a.height / 2 - b.top,
      n = Math.hypot(x, y) || 1;
    $('eyes2').style.transform = `translate(${(x / n) * 13}px,${(y / n) * 10}px)`;
  });
  // Contact form: emails every message to this address through our own server, see server/ai-contact.js
  const TO = $('f').dataset.to;
  $('f').onsubmit = async (e) => {
    e.preventDefault();
    const f = $('f'),
      b = f.querySelector('.btn'),
      m = $('msg'),
      v = (i) => $(i).value.trim();
    if (b.disabled) return;
    if (v('website')) {
      f.reset();
      return;
    }
    const name = v('first') + ' ' + v('last'),
      d = { Name: name, Email: v('email'), Phone: v('phone') || 'Not given', Region: v('region'), Message: v('help') };
    b.disabled = true;
    $('go').textContent = 'Sending...';
    m.textContent = '';
    let ok = false;
    const stop = new AbortController(),
      timer = setTimeout(() => stop.abort(), 20000);
    try {
      const r = await fetch('/api/ai/contact', {
        method: 'POST',
        signal: stop.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first: v('first'),
          last: v('last'),
          email: v('email'),
          phone: v('phone'),
          region: v('region'),
          message: v('help'),
          website: v('website'),
        }),
      });
      ok = r.ok && (await r.json()).ok === true;
    } catch (err) {}
    clearTimeout(timer);
    b.disabled = false;
    $('go').textContent = 'Send message';
    if (ok) {
      f.reset();
      mark();
      b.classList.add('sent');
      m.textContent = 'Thank you! Your message has been sent. We will get back to you by email.';
      return;
    }
    const a = document.createElement('a');
    a.textContent = 'Open it in your email app';
    a.href =
      'mailto:' +
      TO +
      '?subject=' +
      encodeURIComponent('Website enquiry from ' + name) +
      '&body=' +
      encodeURIComponent(
        Object.entries(d)
          .map((x) => x.join(': '))
          .join('\n'),
      );
    m.replaceChildren('Sorry, your message could not be sent from here. ', a, ' or write to ' + TO + '.');
  };
}
