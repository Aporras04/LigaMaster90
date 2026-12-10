/* ==========================================================================
   Fundación Liga Master 90: idioma, listas de Ayudas y Noticias, contacto.
   No hace falta editar este archivo para publicar ayudas o noticias:
   eso se hace en datos/ayudas.js y datos/noticias.js.
   ========================================================================== */
(function () {
  'use strict';
  var CONFIG = window.CONFIG || {};
  var KEY = 'lm90-idioma';
  var idioma = (function () {
    try { return localStorage.getItem(KEY) === 'en' ? 'en' : 'es'; } catch (e) { return 'es'; }
  })();

  var T = {
    es: {
      exjugadores: 'Ex jugadores', comunidad: 'Comunidad',
      partido: 'Partido', campana: 'Campaña', aviso: 'Aviso',
      ejemplo: 'Ejemplo', aportar: 'Aportar a esta campaña',
      vacioAyudas: 'Todavía no hay ayudas publicadas en esta categoría.',
      vacioNoticias: 'Todavía no hay noticias publicadas en esta categoría.',
      fix1: '1 campo por corregir.', fixN: '{n} campos por corregir.',
      enviando: 'Enviando'
    },
    en: {
      exjugadores: 'Former players', comunidad: 'Community',
      partido: 'Match', campana: 'Drive', aviso: 'Notice',
      ejemplo: 'Sample', aportar: 'Give to this drive',
      vacioAyudas: 'No aid has been published in this category yet.',
      vacioNoticias: 'No news has been published in this category yet.',
      fix1: '1 field to fix.', fixN: '{n} fields to fix.',
      enviando: 'Sending'
    }
  };
  function t(k) { return (T[idioma] && T[idioma][k]) || T.es[k] || k; }
  function txt(v) { return v == null ? '' : (typeof v === 'string' ? v : (v[idioma] || v.es || '')); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fecha(iso) {
    var p = String(iso || '').split('-');
    if (p.length !== 3) return esc(iso || '');
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2], 12));
    try { return d.toLocaleDateString(idioma === 'en' ? 'en-GB' : 'es-EC', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); }
    catch (e) { return esc(iso); }
  }

  /* ---------- traducción: cada texto lleva su inglés en data-en ---------- */
  var ATTRS = ['alt', 'aria-label', 'title', 'placeholder', 'content'];
  function traducir() {
    document.documentElement.lang = idioma;
    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (!el.hasAttribute('data-es')) el.setAttribute('data-es', el.innerHTML);
      el.innerHTML = idioma === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-es');
    });
    ATTRS.forEach(function (a) {
      document.querySelectorAll('[data-en-' + a + ']').forEach(function (el) {
        if (!el.hasAttribute('data-es-' + a)) el.setAttribute('data-es-' + a, el.getAttribute(a) || '');
        el.setAttribute(a, idioma === 'en' ? el.getAttribute('data-en-' + a) : el.getAttribute('data-es-' + a));
      });
    });
    document.querySelectorAll('form.form').forEach(function (f) {
      f.dataset.sending = t('enviando');
      f.dataset.fix = idioma === 'en' ? '{n} field(s) to fix.' : '{n} campo(s) por corregir.';
    });
    document.querySelectorAll('[data-idioma]').forEach(function (b) {
      b.textContent = idioma === 'en' ? 'ES' : 'EN';
      b.setAttribute('aria-label', idioma === 'en' ? 'Ver la página en español' : 'View this page in English');
      b.setAttribute('lang', idioma === 'en' ? 'es' : 'en');
    });
  }

  /* ---------- listas de Ayudas y Noticias ---------- */
  function tarjeta(item, clase) {
    var esNoticia = clase === 'noticias';
    var etiqueta = t(item.tipo);
    var meta = '<span>' + esc(etiqueta) + '</span><span aria-hidden="true">·</span><time datetime="' + esc(item.fecha) + '">' + fecha(item.fecha) + '</time>';
    var ejemplo = item.ejemplo ? '<span class="lm-ejemplo">' + esc(t('ejemplo')) + '</span>' : '';
    var evento = item.evento ? '<p class="lm-evento">' + esc(txt(item.evento)) + '</p>' : '';
    var cuerpo = esc(txt(esNoticia ? item.texto : item.resumen));
    var boton = '';
    if (esNoticia && item.tipo === 'campana' && item.id) {
      boton = '<a class="link" href="apoyanos.html?campana=' + encodeURIComponent(item.id) + '#formulario">' + esc(t('aportar')) + '</a>';
    }
    return '<article class="tile lm-item span-4" data-tipo="' + esc(item.tipo) + '">' +
      '<div class="tile__media">' + (item.foto ? '<img src="' + esc(item.foto) + '" alt="' + esc(txt(item.titulo)) + '" loading="lazy">' : '') + ejemplo + '</div>' +
      '<p class="lm-meta">' + meta + '</p>' +
      '<h3>' + esc(txt(item.titulo)) + '</h3>' + evento +
      '<p>' + cuerpo + '</p>' + boton +
      '</article>';
  }
  function listas() {
    document.querySelectorAll('[data-lista]').forEach(function (box) {
      var clase = box.getAttribute('data-lista');
      var datos = (clase === 'noticias' ? window.NOTICIAS : window.AYUDAS) || [];
      datos = datos.slice().sort(function (a, b) { return String(b.fecha).localeCompare(String(a.fecha)); });
      var filtro = box.getAttribute('data-filtro') || 'todas';
      if (filtro !== 'todas') datos = datos.filter(function (d) { return d.tipo === filtro; });
      var limite = parseInt(box.getAttribute('data-limite') || '0', 10);
      if (limite) datos = datos.slice(0, limite);
      box.innerHTML = datos.length ? datos.map(function (d) { return tarjeta(d, clase); }).join('')
        : '<p class="lm-vacio">' + esc(t(clase === 'noticias' ? 'vacioNoticias' : 'vacioAyudas')) + '</p>';
    });
  }
  function filtros() {
    document.querySelectorAll('[data-filtros]').forEach(function (grupo) {
      var destino = document.getElementById(grupo.getAttribute('data-filtros'));
      grupo.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-valor]');
        if (!b || !destino) return;
        grupo.querySelectorAll('button[data-valor]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        destino.setAttribute('data-filtro', b.getAttribute('data-valor'));
        listas();
      });
    });
  }

  /* ---------- contacto desde config.js ---------- */
  function contacto() {
    var wa = String(CONFIG.whatsapp || '').replace(/\D/g, '');
    document.querySelectorAll('[data-whatsapp]').forEach(function (el) {
      if (!wa) { el.hidden = true; return; }
      var msg = idioma === 'en' ? el.getAttribute('data-whatsapp-en') : el.getAttribute('data-whatsapp');
      el.href = 'https://wa.me/' + wa + (msg ? '?text=' + encodeURIComponent(msg) : '');
      el.hidden = false;
    });
    document.querySelectorAll('[data-correo]').forEach(function (el) {
      if (CONFIG.correo) el.href = 'mailto:' + CONFIG.correo;
    });
    var redes = CONFIG.redes || {};
    var nombres = { facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube' };
    document.querySelectorAll('[data-redes]').forEach(function (box) {
      box.innerHTML = Object.keys(nombres).filter(function (k) { return redes[k]; }).map(function (k) {
        return '<a href="' + esc(redes[k]) + '" rel="noopener" target="_blank">' + nombres[k] + '</a>';
      }).join('');
    });
  }

  /* ---------- formulario de Apóyanos ---------- */
  function formulario() {
    var form = document.getElementById('form-aporte');
    if (!form) return;
    var q = new URLSearchParams(location.search);
    var camp = q.get('campana');
    var sel = form.querySelector('#f-campana');
    if (sel) {
      (window.NOTICIAS || []).filter(function (n) { return n.tipo === 'campana'; }).forEach(function (n) {
        var o = document.createElement('option');
        o.value = n.id; o.textContent = txt(n.titulo);
        sel.appendChild(o);
      });
      if (camp) sel.value = camp;
    }
    var monto = form.querySelector('#f-monto');
    form.querySelectorAll('[data-monto]').forEach(function (b) {
      b.addEventListener('click', function () {
        monto.value = b.getAttribute('data-monto');
        monto.dispatchEvent(new Event('input', { bubbles: true }));
        form.querySelectorAll('[data-monto]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      });
    });
    var idiomaCampo = form.querySelector('[name="idioma"]');
    if (idiomaCampo) idiomaCampo.value = idioma;
  }

  /* ---------- página de gracias ---------- */
  function gracias() {
    var box = document.querySelector('[data-resultado]');
    if (!box) return;
    var q = new URLSearchParams(location.search);
    var estado = q.get('estado') === 'error' ? 'error' : 'ok';
    document.querySelectorAll('[data-estado]').forEach(function (el) { el.hidden = el.getAttribute('data-estado') !== estado; });
  }

  function todo() { traducir(); listas(); contacto(); gracias(); }

  document.addEventListener('DOMContentLoaded', function () {
    filtros(); formulario(); todo();
    document.querySelectorAll('[data-idioma]').forEach(function (b) {
      b.addEventListener('click', function () {
        idioma = idioma === 'en' ? 'es' : 'en';
        try { localStorage.setItem(KEY, idioma); } catch (e) {}
        var idiomaCampo = document.querySelector('#form-aporte [name="idioma"]');
        if (idiomaCampo) idiomaCampo.value = idioma;
        todo();
      });
    });
  });
})();
