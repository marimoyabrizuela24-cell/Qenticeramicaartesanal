// Espacio Qenti - interacciones pequeñas

(function () {
  // Año en el pie
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menú móvil
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('mainNav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });

    // Cerrar al navegar
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menú');
      });
    });

    // Cerrar al hacer click fuera
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('open')) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú');
    });
  }

  // Botones de "Quiero consultar" prellenan el mensaje de WhatsApp con el asunto
  var waLink = document.getElementById('whatsappLink');
  var baseWa = 'https://wa.me/5491100000000';

  document.querySelectorAll('[data-asunto]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var asunto = btn.getAttribute('data-asunto') || '';
      var texto = 'Hola Espacio Qenti! Quería hacer una consulta sobre: ' + asunto + '.';
      if (waLink) {
        waLink.href = baseWa + '?text=' + encodeURIComponent(texto);
      }
    });
  });

  // Sombra sutil del header al hacer scroll
  var header = document.querySelector('.site-header');
  var onScroll = function () {
    if (!header) return;
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 4px 20px rgba(62, 47, 40, 0.06)';
    } else {
      header.style.boxShadow = 'none';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
