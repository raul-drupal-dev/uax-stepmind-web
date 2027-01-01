/* StepMind Web — Cliente API JSON centralizado (Fetch API + CSRF)
 * Contrato documentado en CONTROL_MIGRACION.md para migración 1:1 a Node.js/Express.
 */
(function (global) {
  'use strict';

  const API_ENDPOINTS = Object.freeze({
    csrf: '/api/csrf.php',
    register: '/api/register.php',
    login: '/api/login.php',
    logout: '/api/logout.php',
    me: '/api/me.php',
    contact: '/api/contact.php',
    reviews: '/api/reviews.php',
    dashboard: '/api/dashboard.php',
    child: '/api/child.php',
    upgrade: '/api/upgrade.php',
    admin: '/api/admin.php',
  });

  let cachedCsrfToken = null;

  async function ensureCsrfToken(forceRefresh) {
    if (cachedCsrfToken && !forceRefresh) {
      return cachedCsrfToken;
    }
    const res = await fetch(API_ENDPOINTS.csrf, {
      method: 'GET',
      credentials: 'same-origin',
      headers: { Accept: 'application/json' },
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data && typeof data.csrfToken === 'string') {
      cachedCsrfToken = data.csrfToken;
      return cachedCsrfToken;
    }
    throw new Error('No se pudo obtener el token de seguridad CSRF.');
  }

  async function request(url, options) {
    const opts = options || {};
    const method = (opts.method || 'GET').toUpperCase();
    const headers = Object.assign(
      { Accept: 'application/json' },
      opts.headers || {}
    );

    let body = opts.body;
    if (method !== 'GET' && method !== 'HEAD') {
      const token = await ensureCsrfToken(false);
      headers['X-CSRF-Token'] = token;
      if (body !== undefined && typeof body !== 'string') {
        headers['Content-Type'] = 'application/json';
        body = JSON.stringify(body);
      }
    }

    const response = await fetch(url, {
      method,
      credentials: 'same-origin',
      headers,
      body,
    });

    const data = await response.json().catch(() => ({
      ok: false,
      error: 'Respuesta inesperada del servidor.',
    }));

    if (data && typeof data.csrfToken === 'string') {
      cachedCsrfToken = data.csrfToken;
    }

    // If CSRF expired, refresh once and retry automatically
    if (response.status === 403 && !opts._retried && data && /CSRF/i.test(String(data.error || ''))) {
      await ensureCsrfToken(true);
      return request(url, Object.assign({}, opts, { _retried: true }));
    }

    return {
      ok: response.ok && data.ok !== false,
      status: response.status,
      data,
    };
  }

  const StepMindAPI = {
    ENDPOINTS: API_ENDPOINTS,
    ensureCsrfToken,
    get(url) {
      return request(url, { method: 'GET' });
    },
    post(url, payload) {
      return request(url, { method: 'POST', body: payload || {} });
    },
    async getMe() {
      return request(API_ENDPOINTS.me, { method: 'GET' });
    },
    async logout() {
      return request(API_ENDPOINTS.logout, { method: 'POST', body: {} });
    },
  };

  global.StepMindAPI = StepMindAPI;
})(window);
