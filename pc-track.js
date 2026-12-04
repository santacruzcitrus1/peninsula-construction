/* Peninsula Construction lead tracking (GA4 via gtag). Sends: phone_click, email_click, generate_lead.
   Uses event delegation so it works on every page without touching each link. */
(function () {
  function send(name, params) {
    if (typeof window.gtag !== 'function') return;
    params = params || {};
    params.transport_type = 'beacon';
    params.page_path = location.pathname;
    window.gtag('event', name, params);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('tel:') === 0) send('phone_click', { link_text: (a.textContent || '').trim().slice(0, 60) });
    else if (h.indexOf('mailto:') === 0) send('email_click', { link_text: (a.textContent || '').trim().slice(0, 60) });
  }, true);
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f && f.action && f.action.indexOf('formspree.io') !== -1) send('generate_lead', { form_id: 'contact_estimate', method: 'formspree' });
  }, true);
})();
