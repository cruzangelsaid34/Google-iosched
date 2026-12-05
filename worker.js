// Proxy para el navegador integrado (Cloudflare Workers, plan gratis).
// Quita X-Frame-Options / CSP frame-ancestors para que la página pueda abrirse en el iframe.
// Uso: https://TU-WORKER.workers.dev/?u=https%3A%2F%2Fejemplo.com
export default {
  async fetch(req) {
    const u = new URL(req.url);
    const t = u.searchParams.get('u');
    if (!t || !/^https?:\/\//i.test(t)) return new Response('Falta ?u=URL', { status: 400 });
    let target;
    try { target = new URL(t); } catch { return new Response('URL inválida', { status: 400 }); }
    const init = {
      method: req.method === 'POST' ? 'POST' : 'GET',
      redirect: 'follow',
      headers: {
        'User-Agent': req.headers.get('User-Agent') || 'Mozilla/5.0',
        'Accept': req.headers.get('Accept') || '*/*',
        'Accept-Language': req.headers.get('Accept-Language') || 'es,en;q=0.8',
      },
    };
    if (init.method === 'POST') { init.body = await req.arrayBuffer(); init.headers['Content-Type'] = req.headers.get('Content-Type') || ''; }
    let res;
    try { res = await fetch(target.toString(), init); } catch (e) { return new Response('No se pudo abrir: ' + e.message, { status: 502 }); }
    const h = new Headers(res.headers);
    ['x-frame-options', 'content-security-policy', 'content-security-policy-report-only', 'content-security-policy-report-only', 'cross-origin-opener-policy', 'cross-origin-embedder-policy', 'cross-origin-resource-policy', 'set-cookie'].forEach(k => h.delete(k));
    h.set('Access-Control-Allow-Origin', '*');
    const type = h.get('content-type') || '';
    if (!type.includes('text/html')) return new Response(res.body, { status: res.status, headers: h });
    const base = res.url, self = u.origin + u.pathname;
    const prox = href => { try { return self + '?u=' + encodeURIComponent(new URL(href, base).toString()); } catch { return href; } };
    const out = new HTMLRewriter()
      .on('head', { element(e) { e.prepend('<base href="' + base + '">', { html: true }); } })
      .on('a[href]', { element(e) { const v = e.getAttribute('href'); if (v && !/^(#|javascript:|mailto:|tel:)/i.test(v)) { e.setAttribute('href', prox(v)); e.setAttribute('target', '_self'); } } })
      .on('form[action]', { element(e) { e.setAttribute('action', prox(e.getAttribute('action'))); } })
      .on('meta[http-equiv="refresh"]', { element(e) { e.remove(); } })
      .transform(new Response(res.body, { status: res.status, headers: h }));
    return out;
  },
};
