/**
 * JOTADEV — Clean & Fluid
 * Cursor, preloader, dot-grid, sphere, mesh,
 * typewriter, theme, i18n, navbar, reveal, bars, form
 */

/* ── TRADUÇÕES ── */
const T = {
  pt: {
    n1:'Sobre', n2:'Skills', n3:'Projetos', n4:'Jornada', n5:'Contato',
    h_status:'Disponível para estágio',
    h_sub:'Estudante de Ciência da Computação — IMT × Alura',
    h_b1:'Projetos',
    hm1:'Projetos', hm2:'Início', hm3:'Faculdade',
    s1_lbl:'Sobre', s1_title:'Construindo\no caminho.',
    s1_p1:'Estudante de <strong>Ciência da Computação</strong> no Instituto Mauá de Tecnologia e aluno da Alura desde 2024. Cada projeto é uma peça de um sistema maior.',
    s1_p2:'Foco em backend, banco de dados e engenharia de software — com olho nos detalhes que fazem a diferença.',
    ic1l:'Formação', ic2l:'Treinamento', ic3l:'Status', ic3v:'Aberto a oportunidades', ic4l:'Foco',
    s2_lbl:'Skills', s2_title:'Stack técnica.',
    sk1:'Linguagens', sk2:'Banco de Dados', sk3:'Engenharia', sk4:'Ferramentas',
    s3_lbl:'Projetos', s3_title:'Trabalho real.',
    p1:'Jogo do Número Secreto', p1d:'Lógica condicional e DOM manipulation em JavaScript puro.',
    p2:'Calculadora', p2d:'Interface responsiva com deploy ativo e operações completas.',
    p3:'Relógio Digital', p3d:'Date API com atualização em tempo real e animações CSS.',
    p4:'Mario Jump', p4d:'Mini game de plataforma — física de pulo e detecção de colisão.',
    p5:'Login Anime Site', p5d:'Design temático com CSS avançado e transições cinematográficas.',
    p6:'Carrinho de Compras', p6d:'Estado dinâmico — adição, remoção e atualização de itens.',
    s4_lbl:'Jornada', s4_title:'De onde vim.',
    t1h:'Alura — Início', t1p:'Python, JavaScript, HTML. Primeiras linhas, primeiros projetos no GitHub.',
    t2h:'Primeiros Projetos', t2p:'Mario Jump, Calculadora, Relógio. GitHub como diário de bordo.',
    t3h:'Java & Banco de Dados', t3p:'POO, MySQL Workbench, UML. A stack ganha profundidade.',
    t4h:'Instituto Mauá de Tecnologia', t4p:'Graduação em Ciência da Computação. Formação acadêmica formal.',
    t5yr:'→ Próximo', t5h:'Spring Boot · REST APIs · Estágio', t5p:'Próxima missão: backend de produção e primeiro trabalho.',
    s5_lbl:'Contato',
    ct_title:'Vamos\nconversar.', ct_sub:'Estágio, projetos e conexões em tecnologia.',
    fl1:'Nome', fl2:'E-mail', fl3:'Mensagem', fsend:'Enviar',
    ft_phrase:'"Transformando lógica em soluções inteligentes."',
    ok:'Mensagem enviada!', err:'Preencha todos os campos.'
  },
  en: {
    n1:'About', n2:'Skills', n3:'Projects', n4:'Journey', n5:'Contact',
    h_status:'Available for internship',
    h_sub:'Computer Science student — IMT × Alura',
    h_b1:'Projects',
    hm1:'Projects', hm2:'Started', hm3:'College',
    s1_lbl:'About', s1_title:'Building\nthe path.',
    s1_p1:'<strong>Computer Science</strong> student at Instituto Mauá de Tecnologia and Alura student since 2024. Each project is a piece of a larger system.',
    s1_p2:'Focused on backend, database, and software engineering — with an eye for details that make the difference.',
    ic1l:'Education', ic2l:'Training', ic3l:'Status', ic3v:'Open to opportunities', ic4l:'Focus',
    s2_lbl:'Skills', s2_title:'Tech stack.',
    sk1:'Languages', sk2:'Database', sk3:'Engineering', sk4:'Tools',
    s3_lbl:'Projects', s3_title:'Real work.',
    p1:'Secret Number Game', p1d:'Conditional logic and DOM manipulation in pure JavaScript.',
    p2:'Calculator', p2d:'Responsive interface with active deploy and full operations.',
    p3:'Digital Clock', p3d:'Date API with real-time updates and CSS animations.',
    p4:'Mario Jump', p4d:'Mini platform game — jump physics and collision detection.',
    p5:'Anime Login Site', p5d:'Themed design with advanced CSS and cinematic transitions.',
    p6:'Shopping Cart', p6d:'Dynamic state — add, remove and update items.',
    s4_lbl:'Journey', s4_title:'Where I came from.',
    t1h:'Alura — Start', t1p:'Python, JavaScript, HTML. First lines, first projects on GitHub.',
    t2h:'First Projects', t2p:'Mario Jump, Calculator, Clock. GitHub as a logbook.',
    t3h:'Java & Database', t3p:'OOP, MySQL Workbench, UML. The stack gains depth.',
    t4h:'Instituto Mauá de Tecnologia', t4p:'Computer Science degree. Formal academic training.',
    t5yr:'→ Next', t5h:'Spring Boot · REST APIs · Internship', t5p:'Next mission: production backend and first job.',
    s5_lbl:'Contact',
    ct_title:"Let's\ntalk.", ct_sub:'Internship, projects and tech connections.',
    fl1:'Name', fl2:'Email', fl3:'Message', fsend:'Send',
    ft_phrase:'"Turning logic into intelligent solutions."',
    ok:'Message sent!', err:'Please fill all fields.'
  }
};

let lang = 'pt';
let theme = document.documentElement.getAttribute('data-theme') || 'dark';

/* ── APLICA IDIOMA ── */
function applyLang(l) {
  lang = l;
  const d = T[l];
  document.querySelectorAll('[data-i]').forEach(el => {
    const k = el.getAttribute('data-i');
    if (d[k] !== undefined) el.innerHTML = d[k];
  });
  document.querySelectorAll('.lb').forEach(b => b.classList.toggle('active', b.dataset.l === l));
  document.documentElement.lang = l === 'pt' ? 'pt-BR' : 'en';
  // typewriter words
  typeWords = l === 'en'
    ? ['Computer Science','Python Developer','Java Backend','Database Designer','Full Stack Student']
    : ['Ciência da Computação','Python Developer','Java Backend','Database Designer','Estudante Full Stack'];
}

/* ── APLICA TEMA ── */
function applyTheme(t) {
  theme = t;
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('jd-theme', t);
}

/* ── PRELOADER — dot grid estilo Soan ── */
(function() {
  const grid = document.getElementById('dotGrid');
  if (!grid) return;
  const W = 80, rows = 8, cols = 8;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Forma circular: só adiciona se dentro do círculo
      const cx = cols / 2 - 0.5, cy = rows / 2 - 0.5;
      const dist = Math.sqrt((c - cx) ** 2 + (r - cy) ** 2);
      if (dist > 3.8) continue;
      const pt = document.createElement('div');
      pt.className = 'ld-pt';
      const sz = 3 + (1 - dist / 4) * 3;
      const opacity = 0.3 + (1 - dist / 4) * 0.7;
      pt.style.cssText = `
        width:${sz}px; height:${sz}px;
        left:${c * 10 + 1}px; top:${r * 10 + 1}px;
        opacity:${opacity};
        animation-delay:${(dist * 0.15 + Math.random() * 0.3).toFixed(2)}s;
        animation-duration:${(1.5 + Math.random() * 1).toFixed(2)}s;
      `;
      grid.appendChild(pt);
    }
  }

  const MIN = 2000, t0 = Date.now();
  window.addEventListener('load', () => {
    const wait = Math.max(0, MIN - (Date.now() - t0));
    setTimeout(() => {
      document.getElementById('loader').classList.add('gone');
      // Hero reveals
      document.querySelectorAll('#hero [data-r]').forEach((el, i) => {
        setTimeout(() => el.classList.add('v'), i * 160 + 100);
      });
      initSkillBars();
    }, wait);
  });
})();

/* ── CURSOR ── */
(function() {
  const outer = document.getElementById('cur-outer');
  const inner = document.getElementById('cur-inner');
  if (!outer || !inner) return;

  let mx = 0, my = 0, ox = 0, oy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    inner.style.left = mx + 'px';
    inner.style.top  = my + 'px';
  });

  // Ring segue com lag suave
  (function lag() {
    ox += (mx - ox) * 0.12;
    oy += (my - oy) * 0.12;
    outer.style.left = ox + 'px';
    outer.style.top  = oy + 'px';
    requestAnimationFrame(lag);
  })();

  document.querySelectorAll('a, button, .proj-row, .info-card, .sk-card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hov'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hov'));
  });
})();

/* ── DOT CANVAS HERO — grade de pontos animada ── */
(function() {
  const c = document.getElementById('dotCanvas');
  if (!c) return;
  const ctx = c.getContext('2d');
  let W, H, mouse = { x: -999, y: -999 };

  function resize() { W = c.width = c.offsetWidth; H = c.height = c.offsetHeight; }
  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  const SPACING = 36;
  let cols, rows, points = [];

  function buildGrid() {
    points = [];
    cols = Math.ceil(W / SPACING) + 1;
    rows = Math.ceil(H / SPACING) + 1;
    for (let r = 0; r < rows; r++) {
      for (let c2 = 0; c2 < cols; c2++) {
        points.push({
          ox: c2 * SPACING, oy: r * SPACING,
          x:  c2 * SPACING, y:  r * SPACING,
          size: 1 + Math.random() * 0.8,
          baseOp: 0.08 + Math.random() * 0.12,
        });
      }
    }
  }
  buildGrid();
  window.addEventListener('resize', buildGrid);

  const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const col = isDark() ? '255,255,255' : '0,0,0';

    points.forEach(p => {
      const dx = mouse.x - p.ox, dy = mouse.y - p.oy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const influence = Math.max(0, 1 - dist / 180);

      p.x = p.ox + dx * influence * 0.12;
      p.y = p.oy + dy * influence * 0.12;

      const op = p.baseOp + influence * 0.5;
      const sz = p.size + influence * 2.5;

      ctx.beginPath();
      ctx.arc(p.x, p.y, sz, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${col},${op})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── SPHERE CANVAS (ref Soan logo) ── */
(function() {
  const c = document.getElementById('sphereCanvas');
  if (!c) return;
  const ctx = c.getContext('2d');

  function resize() {
    const s = c.offsetWidth;
    c.width = s; c.height = s;
  }
  resize();
  window.addEventListener('resize', resize);

  const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';

  let t = 0;
  const DOTS = 200;
  const pts = Array.from({ length: DOTS }, (_, i) => {
    // Distribuição uniforme na esfera (golden ratio)
    const phi = Math.acos(1 - 2 * (i + 0.5) / DOTS);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    return { phi, theta, r: 0.95 + Math.random() * 0.05 };
  });

  function draw() {
    const s = c.width;
    const cx = s / 2, cy = s / 2, R = s * 0.42;
    ctx.clearRect(0, 0, s, s);

    const col = isDark() ? '255,255,255' : '0,0,0';
    t += 0.003;

    pts.forEach(p => {
      // Rotação lenta
      const theta2 = p.theta + t;
      const x3 = p.r * Math.sin(p.phi) * Math.cos(theta2);
      const y3 = p.r * Math.sin(p.phi) * Math.sin(theta2);
      const z3 = p.r * Math.cos(p.phi);

      // Projeção
      const px = cx + x3 * R;
      const py = cy + y3 * R * 0.5 + z3 * R * 0.5;

      // Opacidade baseada na profundidade z
      const depth = (z3 + 1) / 2;
      const op = depth * 0.55 + 0.08;
      const sz = depth * 2.5 + 0.5;

      ctx.beginPath();
      ctx.arc(px, py, sz, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${col},${op})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── TYPEWRITER ── */
let typeWords = ['Ciência da Computação','Python Developer','Java Backend','Database Designer','Estudante Full Stack'];
let tw_i = 0, tw_c = 0, tw_del = false;

function typeStep() {
  const el = document.getElementById('typer');
  if (!el) return;
  const w = typeWords[tw_i];
  if (tw_del) {
    el.textContent = w.substring(0, --tw_c);
    if (tw_c === 0) { tw_del = false; tw_i = (tw_i + 1) % typeWords.length; return setTimeout(typeStep, 360); }
    return setTimeout(typeStep, 38);
  } else {
    el.textContent = w.substring(0, ++tw_c);
    if (tw_c === w.length) { tw_del = true; return setTimeout(typeStep, 2600); }
    return setTimeout(typeStep, 72);
  }
}
setTimeout(typeStep, 2400);

/* ── NAVBAR ── */
(function() {
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const menu = document.getElementById('nmenu');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    updateActive();
  }, { passive: true });

  if (burger && menu) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      menu.classList.toggle('open');
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      burger.classList.remove('open');
      menu.classList.remove('open');
    }));
  }

  function updateActive() {
    const sy = window.scrollY + 80;
    document.querySelectorAll('section[id]').forEach(sec => {
      const link = document.querySelector(`#nmenu a[href="#${sec.id}"]`);
      if (link) link.classList.toggle('active', sy >= sec.offsetTop && sy < sec.offsetTop + sec.offsetHeight);
    });
  }
})();

/* ── TEMA & IDIOMA ── */
document.getElementById('themeBtn')?.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));
document.querySelectorAll('.lb').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.l)));
const saved = localStorage.getItem('jd-theme');
if (saved) applyTheme(saved);

/* ── SCROLL REVEAL ── */
(function() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('v');
      // Barras de skill dentro do card
      entry.target.querySelectorAll('.bi-fill[data-w]').forEach(bar => {
        setTimeout(() => { bar.style.width = bar.dataset.w + '%'; }, 300);
      });
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[data-r]').forEach((el, idx) => {
    const siblings = [...el.parentElement.querySelectorAll('[data-r]')];
    const i = siblings.indexOf(el);
    if (i > 0) el.style.transitionDelay = (i * 0.08) + 's';
    obs.observe(el);
  });
})();

/* ── SKILL BARS ── */
function initSkillBars() {
  document.querySelectorAll('.bi-fill[data-w]').forEach(bar => {
    setTimeout(() => { bar.style.width = bar.dataset.w + '%'; }, 400);
  });
}

/* ── PARALLAX SUAVE NO HERO ── */
(function() {
  const heroInner = document.querySelector('.hero-inner');
  const sphere    = document.querySelector('.h-sphere');
  window.addEventListener('scroll', () => {
    const s = window.scrollY;
    if (s > window.innerHeight * 1.2) return;
    if (heroInner) heroInner.style.transform = `translateY(${s * 0.06}px)`;
    if (sphere)    sphere.style.transform    = `translateY(${s * 0.1}px)`;
  }, { passive: true });
})();

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    const off = (document.getElementById('nav') || {}).offsetHeight || 60;
    window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - off, behavior: 'smooth' });
  });
});

/* ── PROJ ROW — efeito magnético sutil ── */
document.querySelectorAll('.proj-row').forEach(row => {
  row.addEventListener('mousemove', e => {
    const r = row.getBoundingClientRect();
    const y = ((e.clientY - r.top) / r.height - 0.5) * 4;
    row.style.transform = `skewY(${y * 0.3}deg)`;
  });
  row.addEventListener('mouseleave', () => { row.style.transform = ''; });
});

/* ── FORMULÁRIO ── */
(function() {
  const form = document.getElementById('ctForm');
  const msg  = document.getElementById('fmsg');
  if (!form || !msg) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const nome  = form.nome.value.trim();
    const email = form.email.value.trim();
    const m     = form.msg.value.trim();

    if (!nome || !email || !m) { show(T[lang].err, false); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { show('E-mail inválido.', false); return; }

    const btn = form.querySelector('.btn-solid');
    btn.disabled = true; btn.style.opacity = '0.5';
    setTimeout(() => {
      show(T[lang].ok, true);
      form.reset();
      btn.disabled = false; btn.style.opacity = '';
    }, 1400);
  });

  function show(text, ok) {
    msg.textContent = text;
    msg.className = 'fmsg ' + (ok ? 'ok' : 'err');
    setTimeout(() => msg.className = 'fmsg', 4500);
  }
})();
