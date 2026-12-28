// Créé par « npm run pages » dans le projet Commun'Annonces : ne pas modifier à la main.
// La clé ci-dessous est la clé PUBLIQUE de Supabase : elle peut être publiée.
'use strict';
(function () {
  const URL_ = "https://tfiaxxisfcyyvvsnaozd.supabase.co", KEY = "sb_publishable_piBsK6C6GfTxO78DRpVouA_XKwRuXus";
  const $ = (id) => document.getElementById(id);
  const fr = () => document.documentElement.lang === 'fr';
  const MSG = {
    send: ["Impossible d'envoyer l'e-mail. Vérifiez l'adresse ou réessayez dans une heure.", 'The e-mail could not be sent. Check the address or try again in an hour.'],
    check: ['Code incorrect ou expiré.', 'Wrong or expired code.'],
    del: ['La suppression a échoué. Réessayez.', 'The deletion failed. Please try again.'],
    expired: ['Lien expiré. Recommencez.', 'The link has expired. Please start again.'],
  };
  const say = (k) => { $('err').textContent = MSG[k][fr() ? 0 : 1]; };
  let token = '', userId = '', email = '';
  const show = (n) => ['s1', 's2', 's3', 's4'].forEach((s) => { $(s).hidden = s !== n; });
  async function call(path, body, method = 'POST') {
    const headers = { apikey: KEY, 'content-type': 'application/json' };
    if (token) headers.authorization = 'Bearer ' + token;
    const r = await fetch(URL_ + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
    const text = await r.text();
    if (!r.ok) throw new Error(String(r.status));
    return text ? JSON.parse(text) : null;
  }
  function on(id, msg, job) {
    $(id).addEventListener('click', async () => {
      $('err').textContent = ''; $(id).disabled = true;
      try { await job(); } catch { say(msg); } finally { $(id).disabled = false; }
    });
  }
  async function signedIn() {
    const u = await call('/auth/v1/user', null, 'GET');
    userId = u.id; $('who').textContent = u.email; show('s3');
  }
  on('send', 'send', async () => {
    email = $('email').value.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('email');
    await call('/auth/v1/otp?redirect_to=' + encodeURIComponent(location.origin + location.pathname), { email, create_user: false });
    show('s2');
  });
  on('check', 'check', async () => {
    const s = await call('/auth/v1/verify', { type: 'email', email, token: $('code').value.replace(/\s/g, '') });
    token = s.access_token; await signedIn();
  });
  on('del', 'del', async () => {
    for (let i = 0; i < 50; i++) {
      const files = await call('/storage/v1/object/list/photos', { prefix: userId, limit: 100, offset: 0 });
      if (!files.length) break;
      await call('/storage/v1/object/photos', { prefixes: files.map((f) => userId + '/' + f.name) }, 'DELETE');
    }
    await call('/rest/v1/rpc/delete_my_account', {});
    token = ''; show('s4');
  });
  // Retour depuis le lien de l'e-mail.
  const back = new URLSearchParams(location.hash.slice(1));
  if (location.hash) history.replaceState(null, '', location.pathname);
  if (back.get('access_token')) {
    token = back.get('access_token');
    signedIn().catch(() => { token = ''; show('s1'); say('expired'); });
  } else if (back.get('error')) say('expired');
})();
