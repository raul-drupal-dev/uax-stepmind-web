/* StepMind Web — Lógica de juego.html (lanzador dummy tras login) */
(function () {
  'use strict';

  const dyslexiaBtn = document.getElementById('dyslexia-toggle');
  if (dyslexiaBtn) {
    const saved = window.localStorage.getItem('stepmind_dyslexia') === '1';
    if (saved) {
      document.body.classList.add('dyslexia-mode');
      dyslexiaBtn.setAttribute('aria-pressed', 'true');
    }
    dyslexiaBtn.addEventListener('click', () => {
      const next = !document.body.classList.contains('dyslexia-mode');
      document.body.classList.toggle('dyslexia-mode', next);
      dyslexiaBtn.setAttribute('aria-pressed', next ? 'true' : 'false');
      try {
        window.localStorage.setItem('stepmind_dyslexia', next ? '1' : '0');
      } catch (_) {
        /* ignore */
      }
    });
  }

  const logoutBtn = document.getElementById('game-logout-btn');
  if (logoutBtn && window.StepMindAPI) {
    logoutBtn.addEventListener('click', async () => {
      logoutBtn.disabled = true;
      try {
        await window.StepMindAPI.logout();
      } catch (_) {
        /* ignore */
      }
      window.location.href = 'acceso.html';
    });
  }

  async function initGameLauncher() {
    if (!window.StepMindAPI) return;
    const res = await window.StepMindAPI.getMe();
    if (!res.ok || !res.data.authenticated || !res.data.user) {
      window.location.href = 'acceso.html';
      return;
    }

    const user = res.data.user;
    const children = Array.isArray(res.data.children) ? res.data.children : [];
    const primaryChild = children[0] || null;

    const emojiEl = document.getElementById('game-child-emoji');
    const childLabelEl = document.getElementById('game-child-label');
    const userMetaEl = document.getElementById('game-user-meta');
    const roleBadgeEl = document.getElementById('game-role-badge');
    const planBadgeEl = document.getElementById('game-plan-badge');
    const pinDisplayEl = document.getElementById('game-pin-display');
    const btnGoAdmin = document.getElementById('btn-go-admin');

    if (primaryChild) {
      if (emojiEl) emojiEl.textContent = primaryChild.avatarEmoji || '🦊';
      if (childLabelEl) {
        childLabelEl.textContent = 'Jugando como ' + primaryChild.name + ' (' + primaryChild.age + ' años)';
      }
    } else {
      if (emojiEl) emojiEl.textContent = '🚀';
      if (childLabelEl) childLabelEl.textContent = 'Perfil de ' + user.name;
    }

    if (userMetaEl) {
      userMetaEl.textContent = user.name + ' · ' + user.email;
    }
    if (roleBadgeEl) {
      roleBadgeEl.textContent = 'Rol: ' + user.roleLabel;
    }
    if (planBadgeEl) {
      planBadgeEl.textContent = user.plan === 'pro' ? '★ Plan Familia Pro' : 'Plan Familia Gratis';
      planBadgeEl.classList.toggle('is-gold', user.plan === 'pro');
    }
    if (pinDisplayEl) {
      pinDisplayEl.textContent = user.parentPin || '1234';
    }
    if (btnGoAdmin) {
      btnGoAdmin.textContent =
        user.role === 'admin'
          ? 'Ir al Panel de Administración Global →'
          : 'Ir al Panel de Padres y Gráficas →';
    }
  }

  initGameLauncher();
})();
