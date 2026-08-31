// ---------------------------------------------------------------------------
// Analytics: Google Analytics 4 + Meta Pixel + Microsoft Clarity.
//
// Si un ID queda vacío, esa herramienta simplemente no se carga (no rompe nada).
// Meta Pixel no se usa por ahora: queda vacío a propósito.
// ---------------------------------------------------------------------------
const GA4_MEASUREMENT_ID = 'G-FWD194E8NJ';
const META_PIXEL_ID = '';
const CLARITY_PROJECT_ID = 'y9i0sz9sxl';

// --- Carga de los 3 scripts (solo si tienen ID configurado) ----------------

if (GA4_MEASUREMENT_ID) {
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA4_MEASUREMENT_ID);
}

if (META_PIXEL_ID) {
  (function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n; n.loaded = true; n.version = '2.0';
    n.queue = []; t = b.createElement(e); t.async = true;
    t.src = v; s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', META_PIXEL_ID);
  fbq('track', 'PageView');
}

if (CLARITY_PROJECT_ID) {
  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
  })(window, document, 'clarity', 'script', CLARITY_PROJECT_ID);
}

// --- Envío unificado: manda el mismo evento a GA4 y a Meta a la vez --------
// GA4 usa nombres de evento tipo "select_plan"; Meta usa su propio set de
// eventos estándar (o eventos personalizados con trackCustom).
function trackEvent(name, params = {}) {
  if (window.gtag) gtag('event', name, params);
  if (window.fbq) fbq('trackCustom', name, params);
}

// --- Eventos de negocio ------------------------------------------------

// 1) Clic en "Elegir plan" (tarjetas, comparador, resultado del recomendador,
//    modal de detalle): la métrica más directa de "a qué plan le da la gente".
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.js-contratar');
  if (!btn) return;
  const plan = btn.dataset.plan || '';
  trackEvent('select_plan', { plan_id: plan, origen: btn.closest('[id]')?.id || 'desconocido' });
});

// 2) "Ver condiciones" de un plan: interés sin decidirse todavía.
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.js-detalle-plan');
  if (!btn) return;
  trackEvent('view_plan_details', { plan_id: btn.dataset.plan || '' });
});

// 3) Envío del formulario de checkout: la conversión real (antes de ir a Handy).
//    Se engancha sin tocar script.js: escucha el mismo submit en fase de burbuja.
document.getElementById('formularioContratacion')?.addEventListener('submit', () => {
  const plan = document.getElementById('detalleContratar')?.dataset.plan
    || document.querySelector('#contratacionPrecio')?.textContent || '';
  trackEvent('begin_checkout', { plan_id: plan });
  if (window.gtag) gtag('event', 'generate_lead', { plan_id: plan });
  if (window.fbq) fbq('track', 'Lead', { content_name: plan });
}, true);

// 4) Recomendador (quiz de 3 pasos): en qué paso avanza y abandona la gente.
document.querySelectorAll('.recomendador-paso .opcion').forEach((btn) => {
  btn.addEventListener('click', () => {
    const step = btn.closest('.recomendador-paso')?.dataset.step || '';
    trackEvent('finder_step', { step, value: btn.dataset.value || '' });
  });
});

// 5) Clic en WhatsApp flotante.
document.querySelector('.whatsapp-flotante')?.addEventListener('click', () => {
  trackEvent('contact_whatsapp', {});
});

// 6) Scroll a secciones clave: cuánta gente llega al comparador / preguntas.
const seccionesClave = ['comparador', 'preguntas'];
const seccionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    trackEvent('view_section', { section_id: entry.target.id });
    seccionObserver.unobserve(entry.target);
  });
}, { threshold: .3 });
seccionesClave.forEach((id) => {
  const el = document.getElementById(id);
  if (el) seccionObserver.observe(el);
});
