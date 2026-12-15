(function () {
  var root = document.documentElement;
  var CV = {
    es: 'cv/Jholman_Diaz_Ingeniero_de_Datos_ES.pdf',
    en: 'cv/Jholman_Diaz_Data_Engineer_EN.pdf'
  };
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // idioma
  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    store('lang', lang);
    document.querySelectorAll('.cv-link').forEach(function (a) { a.href = CV[lang]; });
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.setLang === lang);
    });
  }
  document.querySelectorAll('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.setLang); });
  });

  // tema
  document.getElementById('theme').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    store('theme', next);
  });

  // consola: "ejecutar" la consulta
  var result = document.getElementById('result');
  document.getElementById('run').addEventListener('click', function () {
    result.classList.add('loading');
    setTimeout(function () { result.classList.remove('loading'); }, 450);
  });

  // grafo de trayectoria
  var nodes = document.querySelectorAll('.node');
  nodes.forEach(function (n) {
    n.addEventListener('click', function () {
      nodes.forEach(function (o) { o.setAttribute('aria-selected', o === n); });
      document.querySelectorAll('[data-panel]').forEach(function (p) {
        p.hidden = p.dataset.panel !== n.dataset.node;
      });
    });
  });

  // aparición al hacer scroll
  var items = document.querySelectorAll('.sec, .foot-in');
  if ('IntersectionObserver' in window) {
    items.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.06 });
    items.forEach(function (el) { io.observe(el); });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
  setLang(root.getAttribute('data-lang') || 'es');
})();
