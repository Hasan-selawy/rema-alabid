/* The request form opens WhatsApp with the message already written.
   Nothing is stored or sent by the site itself. */
const WHATSAPP_NUMBER = '962788212661';

document.documentElement.classList.add('js');
document.getElementById('year').textContent = new Date().getFullYear();

/* Mobile menu */
const menuButton = document.querySelector('.menu-toggle');
const menu = document.getElementById('siteNav');
const setMenu = (open) => {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'سكّر القائمة' : 'افتح القائمة');
  menuButton.firstElementChild.className = open ? 'ph ph-x' : 'ph ph-list';
};
menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* FAQ: one answer open at a time */
const faqItems = document.querySelectorAll('.faq-list details');
faqItems.forEach((item) => item.addEventListener('toggle', () => {
  if (item.open) faqItems.forEach((other) => { if (other !== item) other.open = false; });
}));

/* Courses: cards and the details dialog are built from courses.js */
const courses = window.COURSES || [];
const STATUS = {
  open: { label: 'التسجيل مفتوح', cta: 'التفاصيل والتسجيل' },
  soon: { label: 'قريبًا', cta: 'شوف التفاصيل' },
  done: { label: 'انتهت', cta: 'شوف شو حكينا فيه' },
};
const ORDER = { open: 0, soon: 1, done: 2 };
const esc = (text = '') => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`مرحبا أستاذة ريما، ${text}`)}`;
const metaItems = (c) => [
  ['ph-calendar-blank', c.start],
  ['ph-users-three', c.sessions],
  ['ph-laptop', c.place],
  ['ph-gift', c.price],
].filter(([, value]) => value)
  .map(([icon, value]) => `<li><i class="ph ${icon}" aria-hidden="true"></i>${esc(value)}</li>`).join('');

const courseList = document.getElementById('courseList');
const sorted = [...courses].sort((a, b) => ORDER[a.status] - ORDER[b.status]);
courseList.innerHTML = sorted.map((c, i) => {
  const cover = c.cover || c.image;
  return `
    <article class="course-card is-${c.status}${i === 0 && c.status !== 'done' ? ' is-featured' : ''}">
      ${cover ? `<div class="course-media${c.cover ? ' is-photo' : ''}"><img src="${esc(cover)}" alt="" loading="lazy" decoding="async"></div>` : ''}
      <div class="course-body">
        <span class="status status-${c.status}">${STATUS[c.status].label}</span>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.summary)}</p>
        <ul class="course-meta">${metaItems(c)}</ul>
        <button class="course-more" type="button" data-course="${esc(c.id)}" aria-haspopup="dialog">${STATUS[c.status].cta} <i class="ph ph-arrow-left" aria-hidden="true"></i></button>
      </div>
    </article>`;
}).join('') || '<p class="course-empty">ما في دورات حاليًا. تابعني ع إنستغرام عشان تعرف أول بأول.</p>';

const dialog = document.getElementById('courseDialog');
const dialogBody = document.getElementById('courseDialogBody');
const registerAction = (c) => {
  if (c.status === 'open') {
    const href = c.groupLink || waLink(`بدي أسجل بدورة "${c.title}".`);
    const note = c.groupLink ? 'رح ينفتح جروب الدورة ع الواتساب.' : 'رح ينفتح الواتساب ورسالة التسجيل جاهزة.';
    return `<a class="button primary" href="${esc(href)}" target="_blank" rel="noopener noreferrer"><i class="ph-fill ph-whatsapp-logo" aria-hidden="true"></i>سجّل بالدورة</a><p>${note}</p>`;
  }
  if (c.status === 'soon') {
    return `<a class="button primary" href="${esc(waLink(`ممكن تخبريني لما يفتح التسجيل بدورة "${c.title}".`))}" target="_blank" rel="noopener noreferrer"><i class="ph-fill ph-whatsapp-logo" aria-hidden="true"></i>خبّرني لما يفتح التسجيل</a>`;
  }
  return `<p>هاي الدورة خلصت. إذا بدك تنعاد، ابعتلي ع <a href="${esc(waLink(`بدي أعرف إذا دورة "${c.title}" رح تنعاد.`))}" target="_blank" rel="noopener noreferrer">الواتساب</a>.</p>`;
};
const openCourse = (id) => {
  const c = courses.find((course) => course.id === id);
  if (!c) return;
  const facts = [['موعد البداية', c.start], ['الساعة', c.time], ['اللقاءات', c.sessions], ['المكان', c.place], ['الرسوم', c.price]]
    .filter(([, value]) => value)
    .map(([label, value]) => `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`).join('');
  const topics = (c.topics || []).map((t) => `<li>${esc(t)}</li>`).join('');
  dialogBody.innerHTML = `
    ${c.image ? `<img class="dialog-poster" src="${esc(c.image)}" alt="بوستر دورة ${esc(c.title)}">` : ''}
    <div class="dialog-content">
      <span class="status status-${c.status}">${STATUS[c.status].label}</span>
      <h3 id="courseTitle">${esc(c.title)}</h3>
      <p class="dialog-summary">${esc(c.summary)}</p>
      <dl class="dialog-facts">${facts}</dl>
      ${topics ? `<h4>رح نحكي عن</h4><ol class="dialog-topics">${topics}</ol>` : ''}
      <p class="dialog-trainer">تقديم: <strong>ريما العابد</strong>، مدربة وأخصائية إرشاد زواجي وأسري</p>
      <div class="dialog-action">${registerAction(c)}</div>
    </div>`;
  dialog.showModal();
  dialog.scrollTop = 0;
  history.replaceState(null, '', `#${c.id}`);
};
const closeCourse = () => dialog.close();
dialog.addEventListener('close', () => history.replaceState(null, '', '#courses'));
dialog.querySelector('.dialog-close').addEventListener('click', closeCourse);
dialog.addEventListener('click', (e) => { if (e.target === dialog) closeCourse(); });
courseList.addEventListener('click', (e) => {
  const card = e.target.closest('.course-card');
  if (card) openCourse(card.querySelector('.course-more').dataset.course);
});
/* A shared link like rema-site/#hayat-bewaee opens that course directly */
if (courses.some((c) => `#${c.id}` === location.hash)) openCourse(location.hash.slice(1));

/* Slim strip above the header while a course is open for registration */
const openNow = sorted.find((c) => c.status === 'open');
if (openNow) {
  const announce = document.getElementById('announce');
  announce.innerHTML = `<span class="status status-open">التسجيل مفتوح</span> دورة "${esc(openNow.title)}"${openNow.start ? `، بتبلّش ${esc(openNow.start)}` : ''} <i class="ph ph-arrow-left" aria-hidden="true"></i>`;
  announce.hidden = false;
  announce.addEventListener('click', (e) => { e.preventDefault(); openCourse(openNow.id); });
}

if ('IntersectionObserver' in window) {
  /* Header gains a hairline once the hero tagline scrolls away */
  const header = document.querySelector('.site-header');
  new IntersectionObserver(([e]) => header.classList.toggle('scrolled', !e.isIntersecting))
    .observe(document.querySelector('.tagline'));

  /* Sections ease in as they arrive */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.about-photo, .about-text, .services h2, .service-card, .courses h2, .course-card, .quote-section blockquote, .process h2, .steps li, .faq-head, .faq-list, .contact-copy, .form-shell').forEach((el) => {
    el.classList.add('reveal');
    if (el.matches('.service-card, .steps li')) el.style.transitionDelay = `${[...el.parentElement.children].indexOf(el) * 90}ms`;
    revealObserver.observe(el);
  });

  /* The phone WhatsApp dock shows after the hero and hides over the contact section */
  const dock = document.querySelector('.wa-dock');
  let heroVisible = true;
  let contactVisible = false;
  const syncDock = () => dock.classList.toggle('show', !heroVisible && !contactVisible);
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; syncDock(); }, { threshold: 0.15 })
    .observe(document.querySelector('.hero-actions'));
  new IntersectionObserver(([e]) => { contactVisible = e.isIntersecting; syncDock(); })
    .observe(document.getElementById('contact'));
}

/* Request form -> WhatsApp */
const form = document.getElementById('contactForm');
const statusBox = document.getElementById('formStatus');
const required = [...form.querySelectorAll('[required]')];

const checkInput = (input) => {
  const ok = input.value.trim() !== '';
  input.closest('.field').classList.toggle('invalid', !ok);
  input.setAttribute('aria-invalid', String(!ok));
  return ok;
};
required.forEach((input) => {
  input.addEventListener(input.tagName === 'SELECT' ? 'change' : 'blur', () => checkInput(input));
  input.addEventListener('input', () => { if (input.closest('.invalid')) checkInput(input); });
});

const setStatus = (text, kind = '') => {
  statusBox.textContent = text;
  statusBox.className = `form-status ${kind}`;
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const invalid = required.filter((input) => !checkInput(input));
  if (invalid.length) {
    invalid[0].focus();
    setStatus('كمّل الخانات المطلوبة لو سمحت.', 'bad');
    return;
  }

  const data = new FormData(form);
  const lines = [
    'مرحبا أستاذة ريما، بدي أحجز جلسة.',
    '',
    `الاسم: ${data.get('name').trim()}`,
    `نوع الجلسة: ${data.get('service')}`,
    `مكان الجلسة: ${data.get('mode')}`,
    `الوقت المناسب: ${data.get('time')}`,
  ];
  const note = data.get('message').trim();
  if (note) lines.push(`ملاحظة: ${note}`);

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  /* In-app browsers (Instagram, Facebook) often block new tabs; fall back to the same tab */
  const tab = window.open(url, '_blank');
  if (tab) tab.opener = null;
  else window.location.href = url;
  setStatus('فتحنالك الواتساب ورسالتك جاهزة، بس اضغط إرسال هناك.', 'ok');
});
