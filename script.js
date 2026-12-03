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
