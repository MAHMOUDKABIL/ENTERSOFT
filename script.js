/* ENTERSOFT · سلوك الموقع */
(function(){
'use strict';
const WA = '201159844677';
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];

/* القائمة */
const burger = $('#burger'), menu = $('#menu');
if(burger && menu){
  const set = v => { burger.classList.toggle('open', v); menu.classList.toggle('open', v); burger.setAttribute('aria-expanded', v); };
  burger.addEventListener('click', () => set(!menu.classList.contains('open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', e => { if(e.key === 'Escape') set(false); });
}

/* زر الأعلى */
const top = $('#toTop');
if(top){
  window.addEventListener('scroll', () => top.classList.toggle('show', scrollY > 700), {passive:true});
  top.addEventListener('click', () => scrollTo({top:0, behavior:'smooth'}));
}

/* ظهور هادئ */
const rv = $$('.rv');
if('IntersectionObserver' in window){
  const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.08, rootMargin:'0px 0px -40px 0px'});
  rv.forEach(el => io.observe(el));
} else rv.forEach(el => el.classList.add('in'));

/* الأسئلة */
$$('.faq-item').forEach(item => {
  const q = $('.faq-q', item), a = $('.faq-a', item);
  q.addEventListener('click', () => {
    const open = item.classList.contains('open');
    $$('.faq-item', item.parentElement).forEach(x => { x.classList.remove('open'); $('.faq-a', x).style.maxHeight = '0'; $('.faq-q', x).setAttribute('aria-expanded','false'); });
    if(!open){ item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; q.setAttribute('aria-expanded','true'); }
  });
});

/* رسالة قصيرة */
function toast(msg){
  let t = $('#toast');
  if(!t){ t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3200);
}

/* النماذج: تُرسل عبر واتساب */
$$('form[data-wa]').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const title = form.dataset.wa;
    const lines = [title];
    $$('[name]', form).forEach(el => {
      if((el.type === 'checkbox' || el.type === 'radio') && !el.checked) return;
      const v = (el.value || '').trim(); if(!v) return;
      const lab = el.dataset.label || (form.querySelector(`label[for="${el.id}"]`) || {}).textContent || el.name;
      lines.push(`${lab.trim()}: ${v}`);
    });
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    toast('تم فتح واتساب برسالتك، اضغط إرسال لإتمامها.');
    form.reset();
  });
});

/* تبديل الأسعار شهري / سنوي */
const tg = $('#billing');
if(tg){
  $$('button', tg).forEach(b => b.addEventListener('click', () => {
    $$('button', tg).forEach(x => x.classList.toggle('on', x === b));
    const yearly = b.dataset.mode === 'year';
    $$('[data-month]').forEach(el => {
      const m = +el.dataset.month;
      el.textContent = (yearly ? Math.round(m * 12 * 0.8) : m).toLocaleString('en-US');
    });
    $$('[data-per]').forEach(el => el.textContent = yearly ? 'جنيه / سنويًا' : 'جنيه / شهريًا');
    $$('[data-yr-note]').forEach(el => el.textContent = yearly ? 'بخصم 20% على الدفع السنوي' : '');
  }));
}

/* حاسبة التوفير */
const cf = $('#calcForm');
if(cf){
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const calc = () => {
    const emp = Math.max(0, parseInt($('#employees').value, 10) || 0);
    let trad = 10000, ent = 5000;                 // التأسيس
    const on = id => $('#' + id).checked;
    if(on('needOffice')){ trad += 15000 * 12; ent += 5000; }          // إيجار مكتب مقابل باقة المكتب الافتراضي السنوية
    trad += emp * 5000 * 12; ent += emp * 2000 * 12;                   // تكلفة إدارية لكل موظف
    if(on('needAccounting')){ trad += 3000 * 12; ent += 1500 * 12; }
    if(on('needTax')){ trad += 5000 * 12; ent += 2000 * 12; }
    if(on('needMarketing')){ trad += 9000 * 12; ent += 3000 * 12; }
    if(on('needWebsite')){ trad += 15000; ent += 8000; }
    if(on('needERP')){ trad += 60000; ent += 20000; }
    const save = Math.max(trad - ent, 0), pct = trad ? Math.round(save / trad * 100) : 0;
    $('#rSave').textContent = fmt(save);
    $('#rTrad').textContent = fmt(trad) + ' جنيه';
    $('#rEnt').textContent = fmt(ent) + ' جنيه';
    $('#rPct').textContent = 'نسبة التوفير التقديرية ' + pct + '%';
  };
  cf.addEventListener('input', calc); cf.addEventListener('change', calc);
  cf.addEventListener('submit', e => e.preventDefault());
  calc();
}

/* الشعار ثلاثي الأبعاد: تلوين الخامة لتظهر على الخلفية السوداء */
const mv = $('model-viewer');
if(mv){
  mv.addEventListener('load', () => {
    try{
      mv.model.materials.forEach(m => {
        m.pbrMetallicRoughness.setBaseColorFactor([0.84, 0.82, 0.82, 1]);
        m.pbrMetallicRoughness.setMetallicFactor(0.7);
        m.pbrMetallicRoughness.setRoughnessFactor(0.32);
      });
    }catch(e){}
  });
}
})();

/* =========================================================
   طبقة التجربة: الترويسة، المؤشر، خلفية القضبان، الأزرار المغناطيسية
========================================================= */
(function(){
'use strict';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const root = document.documentElement;

/* لحظة الدخول: سطر العنوان يظهر تتابعًا */
requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-loaded')));

/* المؤشر المخصص */
if(fine && !reduce){
  const dot = document.createElement('div'), ring = document.createElement('div');
  dot.className = 'cur-dot'; ring.className = 'cur-ring';
  dot.setAttribute('aria-hidden','true'); ring.setAttribute('aria-hidden','true');
  document.body.append(dot, ring);
  root.classList.add('has-cursor');
  let x = innerWidth/2, y = innerHeight/2, rx = x, ry = y, shown = false;
  addEventListener('pointermove', e => {
    x = e.clientX; y = e.clientY;
    if(!shown){ rx = x; ry = y; shown = true; root.classList.remove('cur-out'); }
    const t = e.target;
    root.classList.toggle('cur-hover', !!t.closest('a,button,.hq,.svc,.check,select,summary,[role=button]'));
    root.classList.toggle('cur-text', !!t.closest('input:not([type=checkbox]):not([type=radio]),textarea'));
  }, {passive:true});
  addEventListener('pointerdown', () => root.classList.add('cur-down'));
  addEventListener('pointerup', () => root.classList.remove('cur-down'));
  document.addEventListener('mouseleave', () => { root.classList.add('cur-out'); shown = false; });
  (function loop(){
    rx += (x - rx) * .18; ry += (y - ry) * .18;
    dot.style.transform = `translate3d(${x}px,${y}px,0)`;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    requestAnimationFrame(loop);
  })();
}

/* الأزرار المغناطيسية */
if(fine && !reduce){
  document.querySelectorAll('.magnetic').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width/2) * .22, dy = (e.clientY - r.top - r.height/2) * .3;
      b.style.transform = `translate(${dx}px,${dy}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

/* خلفية الترويسة: قضبان مزدوجة ودوائر تتحرك عليها، مستوحاة من شعار انترسوفت */
document.querySelectorAll('canvas.rails').forEach(cv => {
  const ctx = cv.getContext('2d');
  const host = cv.parentElement;
  const isHero = host.classList.contains('hero');
  let W = 0, H = 0, dpr = 1, rails = [], nodes = [], mx = -9999, my = -9999, visible = true, raf = 0;
  const GAP = isHero ? 92 : 78;

  function size(){
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = host.clientWidth; H = host.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rails = []; nodes = [];
    for(let yy = GAP * .7; yy < H; yy += GAP) rails.push(yy);
    rails.forEach((ry, i) => {
      const n = isHero ? 2 : 1;
      for(let k = 0; k < n; k++){
        nodes.push({rail:i, x: Math.random() * W, v: (0.25 + Math.random() * .55) * (i % 2 ? 1 : -1), ring: (i + k) % 2 === 0, r: 4 + Math.random() * 2});
      }
    });
  }
  function bend(x, y){
    const dx = x - mx, dy = y - my, d2 = dx*dx + dy*dy, R = 170;
    if(d2 > R*R) return 0;
    const f = 1 - Math.sqrt(d2) / R;
    return (dy > 0 ? 1 : -1) * f * f * 22;
  }
  function draw(){
    ctx.clearRect(0, 0, W, H);
    const step = 24;
    rails.forEach(ry => {
      for(const off of [-5, 5]){
        ctx.beginPath();
        for(let x = 0; x <= W + step; x += step){
          const y = ry + off + bend(x, ry);
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = isHero ? 'rgba(215,210,209,.075)' : 'rgba(215,210,209,.06)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    });
    nodes.forEach(n => {
      if(!reduce){ n.x += n.v; if(n.x < -20) n.x = W + 20; if(n.x > W + 20) n.x = -20; }
      const ry = rails[n.rail], y = ry + bend(n.x, ry);
      const near = Math.hypot(n.x - mx, y - my) < 200;
      ctx.beginPath(); ctx.arc(n.x, y, n.r + (near ? 2 : 0), 0, Math.PI * 2);
      const c = near ? 'rgba(201,145,104,.95)' : 'rgba(215,210,209,.32)';
      if(n.ring){ ctx.lineWidth = 1.6; ctx.strokeStyle = c; ctx.stroke(); }
      else { ctx.fillStyle = c; ctx.fill(); }
    });
    if(!reduce && visible) raf = requestAnimationFrame(draw);
  }
  size(); draw();
  addEventListener('resize', () => { size(); if(reduce) draw(); }, {passive:true});
  host.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; if(reduce) draw(); }, {passive:true});
  host.addEventListener('pointerleave', () => { mx = my = -9999; if(reduce) draw(); });
  if('IntersectionObserver' in window){
    new IntersectionObserver(es => es.forEach(e => {
      visible = e.isIntersecting && !document.hidden;
      cancelAnimationFrame(raf);
      if(visible && !reduce) raf = requestAnimationFrame(draw);
    })).observe(cv);
  }
});
})();
