(function () {
  var root = document.documentElement;
  var CV = {
    es: 'cv/Jholman_Diaz_Ingeniero_de_Datos_ES.pdf',
    en: 'cv/Jholman_Diaz_Data_Engineer_EN.pdf'
  };
  var ROLES = {
    es: ['Ingeniero de Datos', 'Analytics Engineer', 'Ingeniero de Datos en Google Cloud', 'Agentes de IA sobre BigQuery'],
    en: ['Data Engineer', 'Analytics Engineer', 'Google Cloud Data Engineer', 'AI agents on BigQuery']
  };

  // idioma
  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    localStorage.setItem('lang', lang);
    document.querySelectorAll('.cv-link').forEach(function (a) { a.href = CV[lang]; });
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.setLang === lang);
    });
    roleIndex = 0; charIndex = 0; deleting = false;
  }
  document.querySelectorAll('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.setLang); });
  });

  // tema
  document.getElementById('theme-toggle').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  // texto que rota en el hero
  var rotator = document.querySelector('.role-rotator');
  var roleIndex = 0, charIndex = 0, deleting = false;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tick() {
    var list = ROLES[root.getAttribute('data-lang')] || ROLES.es;
    var word = list[roleIndex % list.length];
    if (reduce) { rotator.textContent = list.join(' · '); return; }
    charIndex += deleting ? -1 : 1;
    rotator.textContent = word.slice(0, charIndex);
    var delay = deleting ? 35 : 70;
    if (!deleting && charIndex === word.length) { deleting = true; delay = 1600; }
    else if (deleting && charIndex === 0) { deleting = false; roleIndex++; delay = 300; }
    setTimeout(tick, delay);
  }

  // etapas del pipeline
  var tabs = document.querySelectorAll('.stages [data-stage]');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (o) { o.setAttribute('aria-selected', o === t); });
      document.querySelectorAll('[data-detail]').forEach(function (d) {
        d.hidden = d.dataset.detail !== t.dataset.stage;
      });
    });
  });

  // aparición al hacer scroll
  var items = document.querySelectorAll('.stats, .pipeline, .section, .footer');
  items.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
  setLang(root.getAttribute('data-lang') || 'es');
  tick();
})();
