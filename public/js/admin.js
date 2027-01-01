/* StepMind Web — Panel Admin y Padres (Telemetría fiel + Gráficas SVG + RBAC + Plan Pro) */
(function () {
  'use strict';

  const API = window.StepMindAPI;
  if (!API) return;

  const state = {
    user: null,
    children: [],
    selectedChild: null,
    threeLayers: [],
    sessions: [],
    signals: [],
    activeLayerWorld: null,
    proBilling: 'monthly',
    adminData: null,
  };

  /* --- Lectura amigable --- */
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

  /* --- Logout --- */
  const logoutBtn = document.getElementById('admin-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      logoutBtn.disabled = true;
      try {
        await API.logout();
      } catch (_) {
        /* ignore */
      }
      window.location.href = 'acceso.html';
    });
  }

  /* --- Imprimir PDF --- */
  const printBtn = document.getElementById('btn-print-report');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  /* --- Tabs --- */
  const tabBtns = Array.from(document.querySelectorAll('[data-dash-tab]'));
  const panels = {
    telemetry: document.getElementById('panel-telemetry'),
    settings: document.getElementById('panel-settings'),
    global: document.getElementById('panel-global'),
  };

  function switchTab(tabName) {
    tabBtns.forEach((btn) => {
      const active = btn.getAttribute('data-dash-tab') === tabName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    Object.entries(panels).forEach(([key, panel]) => {
      if (panel) panel.hidden = key !== tabName;
    });
    if (tabName === 'global' && state.user && state.user.role === 'admin') {
      loadGlobalAdmin();
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      switchTab(btn.getAttribute('data-dash-tab'));
    });
  });

  function setStatus(msg) {
    const el = document.getElementById('dash-global-status');
    if (el) el.textContent = msg || '';
  }

  /* --- Render Header & Plan --- */
  function renderHeader() {
    const u = state.user;
    if (!u) return;

    const roleBadge = document.getElementById('dash-role-badge');
    const planBadge = document.getElementById('dash-plan-badge');
    const titleEl = document.getElementById('admin-title');
    const subEl = document.getElementById('dash-subtitle');
    const proBtn = document.getElementById('btn-open-pro');
    const tabGlobal = document.getElementById('tab-global-admin');
    const downgradeBtn = document.getElementById('btn-downgrade-free');

    if (roleBadge) roleBadge.textContent = 'Rol: ' + u.roleLabel;
    if (planBadge) {
      planBadge.textContent = u.plan === 'pro' ? '★ Plan Familia Pro' : 'Plan Familia Gratis';
      planBadge.classList.toggle('is-gold', u.plan === 'pro');
    }
    if (titleEl) {
      titleEl.textContent = u.role === 'admin'
        ? 'Panel de Administración StepMind'
        : 'Panel de Padres — ' + u.name;
    }
    if (subEl) {
      subEl.textContent = u.email + ' · Datos persistidos en MySQL con seguridad CSRF y control de roles.';
    }
    if (proBtn) {
      if (u.plan === 'pro') {
        proBtn.textContent = '★ Plan Familia Pro activo';
        proBtn.classList.add('is-pro');
      } else {
        proBtn.textContent = '★ Hacerse Pro (6,90 €/mes)';
        proBtn.classList.remove('is-pro');
      }
    }
    if (downgradeBtn) {
      downgradeBtn.hidden = u.plan !== 'pro';
    }
    if (tabGlobal) {
      tabGlobal.hidden = u.role !== 'admin';
    }
    const pinInput = document.getElementById('parent-pin-input');
    if (pinInput) {
      pinInput.value = u.parentPin || '1234';
    }
  }

  /* --- Render Child Switcher --- */
  function renderChildSwitcher() {
    const wrap = document.getElementById('child-switcher');
    if (!wrap) return;
    wrap.textContent = '';

    state.children.forEach((child) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'child-pill' + (state.selectedChild && state.selectedChild.id === child.id ? ' is-active' : '');
      btn.textContent = (child.avatarEmoji || '🦊') + ' ' + child.name + ' (' + child.age + ' años)';
      btn.addEventListener('click', () => {
        loadDashboard(child.id);
      });
      wrap.appendChild(btn);
    });
  }

  /* --- Render KPIs --- */
  function renderKpis(kpis) {
    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    set('kpi-sessions', String(kpis.totalSessions || 0));
    set('kpi-days', (kpis.activeDays || 0) + ' días activos recientes');
    set('kpi-minutes', (kpis.totalMinutes || 0) + ' min');
    set('kpi-limit', 'Límite diario: ' + (state.selectedChild ? state.selectedChild.dailyLimitMin : 30) + ' min');
    set('kpi-accuracy', (kpis.avgAccuracyPct || 0) + '%');
    set('kpi-response', kpis.avgResponseSec ? kpis.avgResponseSec + ' s' : '—');
  }

  /* --- Render Preventive Signals --- */
  function renderSignals() {
    const container = document.getElementById('signals-container');
    if (!container) return;
    container.textContent = '';

    if (!state.signals || state.signals.length === 0) return;

    state.signals.forEach((sig) => {
      const card = document.createElement('div');
      card.className = 'signal-card';

      const title = document.createElement('strong');
      title.textContent = '⚠️ Señal preventiva orientativa · ' + sig.gameTitle;

      const body = document.createElement('p');
      body.textContent = sig.message;

      const disc = document.createElement('p');
      disc.className = 'signal-disclaimer';
      disc.textContent = 'Aviso obligatorio: las señales de StepMind son únicamente recomendaciones educativas y nunca constituyen un diagnóstico ni sustituyen la valoración de un profesional.';

      card.append(title, body, disc);
      container.appendChild(card);
    });
  }

  /* --- Render 3-Layer Chart --- */
  function renderThreeLayers() {
    const filtersEl = document.getElementById('layer-world-filters');
    if (!filtersEl) return;
    filtersEl.textContent = '';

    const layers = state.threeLayers || [];
    if (layers.length === 0) {
      updateLayerBars({ worldName: 'Sin datos', expertPct: 0, peersPct: 0, childPct: 0 });
      return;
    }

    if (!state.activeLayerWorld || !layers.some((l) => l.worldId === state.activeLayerWorld)) {
      state.activeLayerWorld = layers[0].worldId;
    }

    layers.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'layer-chip' + (item.worldId === state.activeLayerWorld ? ' is-active' : '');
      btn.textContent = item.worldName;
      btn.addEventListener('click', () => {
        state.activeLayerWorld = item.worldId;
        renderThreeLayers();
      });
      filtersEl.appendChild(btn);
    });

    const current = layers.find((l) => l.worldId === state.activeLayerWorld) || layers[0];
    updateLayerBars(current);
  }

  function updateLayerBars(layer) {
    const childName = state.selectedChild ? state.selectedChild.name : 'el niño';
    const sub = document.getElementById('layers-subtitle');
    if (sub) {
      sub.textContent = layer.worldName + ' · ' + (layer.sessionsCount || 0) + ' sesiones (' + (layer.totalMinutes || 0) + ' min)';
    }
    const labelChild = document.getElementById('label-layer-child');
    if (labelChild) {
      labelChild.textContent = '3. Media de ' + childName;
    }

    const pairs = [
      ['bar-layer-expert', 'val-layer-expert', layer.expertPct || 0],
      ['bar-layer-peers', 'val-layer-peers', layer.peersPct || 0],
      ['bar-layer-child', 'val-layer-child', layer.childPct || 0],
    ];
    pairs.forEach(([barId, valId, pct]) => {
      const bar = document.getElementById(barId);
      const val = document.getElementById(valId);
      if (bar) bar.style.width = Math.max(0, Math.min(100, pct)) + '%';
      if (val) val.textContent = pct + '%';
    });
  }

  /* --- Render SVG Accuracy Chart (Pure DOM SVG, no external CDN) --- */
  function renderAccuracySvgChart() {
    const wrap = document.getElementById('accuracy-chart');
    if (!wrap) return;
    wrap.textContent = '';

    const items = (state.sessions || []).slice(0, 8).reverse();
    if (items.length === 0) {
      const p = document.createElement('p');
      p.textContent = 'Todavía no hay sesiones registradas para este perfil.';
      wrap.appendChild(p);
      return;
    }

    const svgNS = 'http://www.w3.org/2000/svg';
    const width = 520;
    const height = 220;
    const padL = 36;
    const padR = 14;
    const padT = 18;
    const padB = 42;
    const chartW = width - padL - padR;
    const chartH = height - padT - padB;

    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Gráfica de precisión por sesión');

    // Horizontal grid lines (0, 50, 75, 100)
    [0, 50, 75, 100].forEach((tick) => {
      const y = padT + chartH - (tick / 100) * chartH;
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', String(padL));
      line.setAttribute('x2', String(width - padR));
      line.setAttribute('y1', String(y));
      line.setAttribute('y2', String(y));
      line.setAttribute('stroke', tick === 75 ? '#f6b93b' : '#e5e7eb');
      line.setAttribute('stroke-dasharray', tick === 75 ? '4 4' : '0');
      svg.appendChild(line);

      const txt = document.createElementNS(svgNS, 'text');
      txt.setAttribute('x', '4');
      txt.setAttribute('y', String(y + 4));
      txt.setAttribute('font-size', '10');
      txt.setAttribute('fill', '#64748b');
      txt.textContent = tick + '%';
      svg.appendChild(txt);
    });

    const stepX = chartW / items.length;
    const barW = Math.min(34, stepX * 0.56);

    items.forEach((s, idx) => {
      const acc = Math.max(0, Math.min(100, Number(s.accuracyPct) || 0));
      const barH = (acc / 100) * chartH;
      const x = padL + idx * stepX + (stepX - barW) / 2;
      const y = padT + chartH - barH;

      const rect = document.createElementNS(svgNS, 'rect');
      rect.setAttribute('x', String(x));
      rect.setAttribute('y', String(y));
      rect.setAttribute('width', String(barW));
      rect.setAttribute('height', String(barH));
      rect.setAttribute('rx', '7');
      rect.setAttribute('fill', s.signalFlag ? '#f05d23' : '#182357');
      svg.appendChild(rect);

      const valTxt = document.createElementNS(svgNS, 'text');
      valTxt.setAttribute('x', String(x + barW / 2));
      valTxt.setAttribute('y', String(y - 5));
      valTxt.setAttribute('text-anchor', 'middle');
      valTxt.setAttribute('font-size', '10');
      valTxt.setAttribute('font-weight', '700');
      valTxt.setAttribute('fill', '#131629');
      valTxt.textContent = Math.round(acc) + '%';
      svg.appendChild(valTxt);

      const shortLabel = (s.subGameId || '').split('_')[1] || s.worldId;
      const lbl = document.createElementNS(svgNS, 'text');
      lbl.setAttribute('x', String(x + barW / 2));
      lbl.setAttribute('y', String(height - 16));
      lbl.setAttribute('text-anchor', 'middle');
      lbl.setAttribute('font-size', '10');
      lbl.setAttribute('fill', '#464b6b');
      lbl.textContent = shortLabel.slice(0, 8);
      svg.appendChild(lbl);
    });

    wrap.appendChild(svg);
  }

  /* --- Render Sessions Table --- */
  function renderSessionsTable() {
    const tbody = document.getElementById('sessions-tbody');
    if (!tbody) return;
    tbody.textContent = '';

    state.sessions.forEach((s) => {
      const tr = document.createElement('tr');

      const tdDate = document.createElement('td');
      tdDate.textContent = String(s.playedAt || '').slice(0, 16);

      const tdGame = document.createElement('td');
      const strong = document.createElement('strong');
      strong.textContent = s.gameTitle;
      const br = document.createElement('br');
      const code = document.createElement('span');
      code.className = 'pill-tag';
      code.textContent = s.subGameId;
      tdGame.append(strong, br, code);

      const tdDur = document.createElement('td');
      tdDur.textContent = s.durationMin + ' min';

      const tdAcc = document.createElement('td');
      const accPill = document.createElement('span');
      accPill.className = 'pill-tag ' + (s.accuracyPct >= 80 ? 'is-mint' : 'is-warn');
      accPill.textContent = s.accuracyPct + '%';
      tdAcc.appendChild(accPill);

      const tdResp = document.createElement('td');
      tdResp.textContent = s.avgResponseSec !== null ? s.avgResponseSec + ' s' : '—';

      const tdSig = document.createElement('td');
      if (s.signalFlag) {
        const sp = document.createElement('span');
        sp.className = 'pill-tag is-warn';
        sp.textContent = 'Orientativa';
        tdSig.appendChild(sp);
      } else {
        const sp = document.createElement('span');
        sp.className = 'pill-tag is-mint';
        sp.textContent = 'En rango';
        tdSig.appendChild(sp);
      }

      const tdAct = document.createElement('td');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-table';
      btn.textContent = 'Ver telemetría';
      btn.addEventListener('click', () => openTelemetryModal(s));
      tdAct.appendChild(btn);

      tr.append(tdDate, tdGame, tdDur, tdAcc, tdResp, tdSig, tdAct);
      tbody.appendChild(tr);
    });
  }

  /* --- Telemetry Detail Modal --- */
  const telModal = document.getElementById('telemetry-modal');
  const closeTelModalBtn = document.getElementById('close-tel-modal');
  if (closeTelModalBtn && telModal) {
    closeTelModalBtn.addEventListener('click', () => {
      telModal.hidden = true;
    });
    telModal.addEventListener('click', (e) => {
      if (e.target === telModal) telModal.hidden = true;
    });
  }

  function openTelemetryModal(session) {
    if (!telModal) return;
    const subEl = document.getElementById('tel-modal-subgame');
    const titleEl = document.getElementById('tel-modal-title');
    const metaEl = document.getElementById('tel-modal-meta');
    const sigEl = document.getElementById('tel-modal-signal');
    const gridEl = document.getElementById('tel-modal-grid');
    const extraEl = document.getElementById('tel-modal-extra');

    if (subEl) subEl.textContent = session.subGameId;
    if (titleEl) titleEl.textContent = session.gameTitle;
    if (metaEl) {
      metaEl.textContent = 'Jugado el ' + session.playedAt + ' · Duración: ' + session.durationMin + ' min · Capa experto: ' + session.expertBenchmarkPct + '% · Media edad: ' + session.peersAvgPct + '%';
    }

    if (sigEl) {
      sigEl.textContent = '';
      if (session.signalFlag) {
        const div = document.createElement('div');
        div.className = 'signal-card';
        const p = document.createElement('p');
        p.textContent = session.signalFlag;
        div.appendChild(p);
        sigEl.appendChild(div);
      }
    }

    if (gridEl) {
      gridEl.textContent = '';
      const summary = session.summary || {};
      const labelMap = {
        accuracyPct: 'Precisión (%)',
        avgResponseSeconds: 'Respuesta media (s)',
        estimatedWpm: 'Velocidad lectora (PPM)',
        totalPages: 'Páginas totales',
        pagesCompleted: 'Páginas completadas',
        autonomousPagesCount: 'Páginas autónomas',
        wordHelpTotalCount: 'Ayudas de palabra',
        rereadCount: 'Relecturas',
        totalRounds: 'Retos totales',
        completedRounds: 'Retos completados',
        mirrorErrors: 'Errores letras espejo (b/d, p/q)',
        phoneticErrors: 'Errores fonéticos',
        discriminationErrors: 'Errores discriminación',
        impulsiveCount: 'Respuestas impulsivas',
        resetCount: 'Reintentos / resets',
        recoveredAfterResetCount: 'Aciertos tras reintento',
        carryAccuracyPct: 'Precisión con llevada (%)',
        noCarryAccuracyPct: 'Precisión sin llevada (%)',
        offByOneErrors: 'Errores por ±1',
        totalPairs: 'Parejas totales',
        totalAttempts: 'Intentos totales',
        mismatchCount: 'Fallos de pareja',
        knownCardMismatchCount: 'Fallos en carta ya vista',
        optimalPathRatioPct: 'Eficiencia de ruta (%)',
        deadEndHits: 'Callejones sin salida',
        negationItemsCorrect: 'Ítems con negación correctos',
      };

      Object.entries(summary).forEach(([key, val]) => {
        if (val === null || val === undefined || typeof val === 'object' || key === 'version' || key === 'subGameId' || key === 'abandoned') {
          return;
        }
        const box = document.createElement('div');
        box.className = 'telemetry-kv';
        const sp = document.createElement('span');
        sp.textContent = labelMap[key] || key;
        const st = document.createElement('strong');
        st.textContent = String(val);
        box.append(sp, st);
        gridEl.appendChild(box);
      });
    }

    if (extraEl) {
      extraEl.textContent = '';
      const summary = session.summary || {};
      if (Array.isArray(summary.helpedWordsDetail) && summary.helpedWordsDetail.length > 0) {
        const h = document.createElement('p');
        h.style.fontWeight = '700';
        h.textContent = 'Palabras con ayuda de lectura:';
        extraEl.appendChild(h);
        const list = document.createElement('div');
        list.style.display = 'flex';
        list.style.flexWrap = 'wrap';
        list.style.gap = '6px';
        summary.helpedWordsDetail.forEach((w) => {
          const pill = document.createElement('span');
          pill.className = 'pill-tag';
          pill.textContent = w.word + ' (×' + w.count + ')';
          list.appendChild(pill);
        });
        extraEl.appendChild(list);
      }
      if (Array.isArray(summary.confusions) && summary.confusions.length > 0) {
        const h = document.createElement('p');
        h.style.fontWeight = '700';
        h.textContent = 'Pares de letras confundidas:';
        extraEl.appendChild(h);
        const list = document.createElement('div');
        list.style.display = 'flex';
        list.style.flexWrap = 'wrap';
        list.style.gap = '6px';
        summary.confusions.forEach((c) => {
          const pill = document.createElement('span');
          pill.className = 'pill-tag is-warn';
          pill.textContent = c.expected + ' → ' + c.chosen + ' (×' + c.count + ')';
          list.appendChild(pill);
        });
        extraEl.appendChild(list);
      }
    }

    telModal.hidden = false;
  }

  /* --- Render Settings Tab --- */
  function renderSettingsForm() {
    const child = state.selectedChild;
    const nameEl = document.getElementById('settings-child-name');
    const limitSlider = document.getElementById('set-limit');
    const limitVal = document.getElementById('set-limit-val');
    const diffSelect = document.getElementById('set-difficulty');
    const dysCheck = document.getElementById('set-dyslexia');
    const limitInfo = document.getElementById('children-limit-info');

    if (child) {
      if (nameEl) nameEl.textContent = (child.avatarEmoji || '🦊') + ' ' + child.name + ' (' + child.age + ' años)';
      if (limitSlider) limitSlider.value = String(child.dailyLimitMin);
      if (limitVal) limitVal.textContent = child.dailyLimitMin + ' min';
      if (diffSelect) diffSelect.value = String(child.difficultyLevel);
      if (dysCheck) dysCheck.checked = Boolean(child.dyslexiaSupport);
    }
    if (limitInfo && state.user) {
      limitInfo.textContent = 'Perfiles actuales: ' + state.children.length + ' / ' + state.user.maxChildren + ' permitidos en tu plan (' + (state.user.plan === 'pro' ? 'Pro' : 'Gratis') + ').';
    }
  }

  const limitSlider = document.getElementById('set-limit');
  const limitVal = document.getElementById('set-limit-val');
  if (limitSlider && limitVal) {
    limitSlider.addEventListener('input', () => {
      limitVal.textContent = limitSlider.value + ' min';
    });
  }

  const childSettingsForm = document.getElementById('child-settings-form');
  if (childSettingsForm) {
    childSettingsForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!state.selectedChild) return;
      const status = document.getElementById('settings-status');
      if (status) status.textContent = 'Guardando...';

      const res = await API.post(API.ENDPOINTS.child, {
        action: 'update',
        childId: state.selectedChild.id,
        dailyLimitMin: Number(document.getElementById('set-limit').value),
        difficultyLevel: Number(document.getElementById('set-difficulty').value),
        dyslexiaSupport: Boolean(document.getElementById('set-dyslexia').checked),
      });

      if (status) {
        status.textContent = res.ok ? res.data.message : (res.data.error || 'Error guardando ajustes.');
      }
      if (res.ok) {
        await loadDashboard(state.selectedChild.id);
      }
    });
  }

  const addChildForm = document.getElementById('add-child-form');
  if (addChildForm) {
    addChildForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = document.getElementById('add-child-status');
      if (status) status.textContent = 'Creando perfil...';

      const res = await API.post(API.ENDPOINTS.child, {
        action: 'create',
        name: document.getElementById('new-child-name').value.trim(),
        age: Number(document.getElementById('new-child-age').value),
        avatarEmoji: document.getElementById('new-child-emoji').value,
      });

      if (status) {
        status.textContent = res.ok ? res.data.message : (res.data.error || 'No se pudo crear el perfil.');
      }
      if (res.ok && res.data.child) {
        addChildForm.reset();
        await loadDashboard(res.data.child.id);
      }
    });
  }

  const pinForm = document.getElementById('pin-form');
  if (pinForm) {
    pinForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = document.getElementById('pin-status');
      const pinVal = document.getElementById('parent-pin-input').value.trim();
      const res = await API.post(API.ENDPOINTS.child, {
        action: 'update_pin',
        pin: pinVal,
      });
      if (status) {
        status.textContent = res.ok ? res.data.message : (res.data.error || 'PIN no válido.');
      }
    });
  }

  /* --- Pro Modal --- */
  const proModal = document.getElementById('pro-modal');
  const openProBtn = document.getElementById('btn-open-pro');
  const closeProBtn = document.getElementById('close-pro-modal');
  const proPriceDisplay = document.getElementById('pro-price-display');
  const proModalStatus = document.getElementById('pro-modal-status');

  if (openProBtn && proModal) {
    openProBtn.addEventListener('click', () => {
      if (proModalStatus) proModalStatus.textContent = '';
      proModal.hidden = false;
    });
  }
  if (closeProBtn && proModal) {
    closeProBtn.addEventListener('click', () => {
      proModal.hidden = true;
    });
    proModal.addEventListener('click', (e) => {
      if (e.target === proModal) proModal.hidden = true;
    });
  }

  document.querySelectorAll('[data-pro-billing]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.proBilling = btn.getAttribute('data-pro-billing') === 'annual' ? 'annual' : 'monthly';
      document.querySelectorAll('[data-pro-billing]').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      if (proPriceDisplay) {
        proPriceDisplay.textContent = state.proBilling === 'annual' ? '59 € / año' : '6,90 € / mes';
      }
    });
  });

  const confirmProBtn = document.getElementById('btn-confirm-pro');
  if (confirmProBtn) {
    confirmProBtn.addEventListener('click', async () => {
      confirmProBtn.disabled = true;
      const res = await API.post(API.ENDPOINTS.upgrade, {
        plan: 'pro',
        billing: state.proBilling,
      });
      confirmProBtn.disabled = false;
      if (proModalStatus) {
        proModalStatus.textContent = res.ok ? res.data.message : (res.data.error || 'No se pudo actualizar el plan.');
      }
      if (res.ok) {
        await loadDashboard(state.selectedChild ? state.selectedChild.id : null);
      }
    });
  }

  const downgradeBtn = document.getElementById('btn-downgrade-free');
  if (downgradeBtn) {
    downgradeBtn.addEventListener('click', async () => {
      const res = await API.post(API.ENDPOINTS.upgrade, { plan: 'free' });
      if (proModalStatus) {
        proModalStatus.textContent = res.ok ? res.data.message : (res.data.error || 'Error cambiando plan.');
      }
      if (res.ok) {
        await loadDashboard(state.selectedChild ? state.selectedChild.id : null);
      }
    });
  }

  /* --- Global Admin Tab (Role === 'admin') --- */
  async function loadGlobalAdmin() {
    const res = await API.get(API.ENDPOINTS.admin);
    if (!res.ok) {
      setStatus(res.data.error || 'Acceso restringido al rol administrador.');
      return;
    }
    state.adminData = res.data;
    const st = res.data.stats || {};

    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    set('adm-total-users', String(st.totalUsers || 0));
    set('adm-pro-users', (st.proUsers || 0) + ' cuentas Pro');
    set('adm-total-children', String(st.totalChildren || 0));
    set('adm-total-sessions', String(st.totalSessions || 0));
    set('adm-pending-contacts', String(st.pendingContacts || 0));
    set('adm-total-reviews', (st.totalReviews || 0) + ' reseñas publicadas');

    renderAdminUsers(res.data.users || []);
    renderAdminContacts(res.data.contacts || []);
    renderAdminReviews(res.data.reviews || []);
  }

  function renderAdminUsers(users) {
    const tbody = document.getElementById('admin-users-tbody');
    if (!tbody) return;
    tbody.textContent = '';

    users.forEach((u) => {
      const tr = document.createElement('tr');

      const tdId = document.createElement('td');
      tdId.textContent = '#' + u.id;

      const tdName = document.createElement('td');
      tdName.textContent = u.name;

      const tdEmail = document.createElement('td');
      tdEmail.textContent = u.email;

      const tdRole = document.createElement('td');
      const roleSelect = document.createElement('select');
      roleSelect.className = 'select-inline';
      roleSelect.disabled = state.user && u.id === state.user.id;
      ['padre', 'docente', 'admin'].forEach((r) => {
        const opt = document.createElement('option');
        opt.value = r;
        opt.textContent = r;
        opt.selected = u.role === r;
        roleSelect.appendChild(opt);
      });
      roleSelect.addEventListener('change', async () => {
        const res = await API.post(API.ENDPOINTS.admin, {
          action: 'update_role',
          userId: u.id,
          role: roleSelect.value,
        });
        setStatus(res.ok ? res.data.message : res.data.error);
        loadGlobalAdmin();
      });
      tdRole.appendChild(roleSelect);

      const tdPlan = document.createElement('td');
      const planPill = document.createElement('span');
      planPill.className = 'pill-tag ' + (u.plan === 'pro' ? 'is-pro' : '');
      planPill.textContent = u.plan === 'pro' ? 'PRO' : 'Gratis';
      tdPlan.appendChild(planPill);

      const tdKids = document.createElement('td');
      tdKids.textContent = String(u.childrenCount);

      const tdAct = document.createElement('td');
      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'btn-table';
      toggleBtn.textContent = u.plan === 'pro' ? 'Pasar a Gratis' : 'Hacer Pro';
      toggleBtn.addEventListener('click', async () => {
        const res = await API.post(API.ENDPOINTS.admin, {
          action: 'toggle_plan',
          userId: u.id,
          plan: u.plan === 'pro' ? 'free' : 'pro',
        });
        setStatus(res.ok ? res.data.message : res.data.error);
        loadGlobalAdmin();
      });
      tdAct.appendChild(toggleBtn);

      tr.append(tdId, tdName, tdEmail, tdRole, tdPlan, tdKids, tdAct);
      tbody.appendChild(tr);
    });
  }

  function renderAdminContacts(contacts) {
    const tbody = document.getElementById('admin-contacts-tbody');
    if (!tbody) return;
    tbody.textContent = '';

    contacts.forEach((c) => {
      const tr = document.createElement('tr');

      const tdDate = document.createElement('td');
      tdDate.textContent = String(c.createdAt || '').slice(0, 16);

      const tdSender = document.createElement('td');
      const sName = document.createElement('strong');
      sName.textContent = c.name;
      const br = document.createElement('br');
      const sEmail = document.createElement('span');
      sEmail.textContent = c.email;
      tdSender.append(sName, br, sEmail);

      const tdMsg = document.createElement('td');
      const subj = document.createElement('strong');
      subj.textContent = c.subject;
      const p = document.createElement('div');
      p.style.fontSize = '0.84rem';
      p.style.color = '#464b6b';
      p.textContent = c.message;
      tdMsg.append(subj, p);

      const tdSrc = document.createElement('td');
      const pill = document.createElement('span');
      pill.className = 'pill-tag';
      pill.textContent = c.sourcePage + ' (' + c.roleType + ')';
      tdSrc.appendChild(pill);

      const tdStatus = document.createElement('td');
      const sel = document.createElement('select');
      sel.className = 'select-inline';
      ['nuevo', 'revisado', 'respondido'].forEach((stVal) => {
        const opt = document.createElement('option');
        opt.value = stVal;
        opt.textContent = stVal;
        opt.selected = c.status === stVal;
        sel.appendChild(opt);
      });
      sel.addEventListener('change', async () => {
        const res = await API.post(API.ENDPOINTS.admin, {
          action: 'contact_status',
          contactId: c.id,
          status: sel.value,
        });
        setStatus(res.ok ? res.data.message : res.data.error);
        loadGlobalAdmin();
      });
      tdStatus.appendChild(sel);

      tr.append(tdDate, tdSender, tdMsg, tdSrc, tdStatus);
      tbody.appendChild(tr);
    });
  }

  function renderAdminReviews(reviews) {
    const tbody = document.getElementById('admin-reviews-tbody');
    if (!tbody) return;
    tbody.textContent = '';

    reviews.forEach((r) => {
      const tr = document.createElement('tr');

      const tdAuth = document.createElement('td');
      tdAuth.textContent = r.authorName + ' (' + r.authorRole + ')';

      const tdRat = document.createElement('td');
      tdRat.textContent = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);

      const tdCom = document.createElement('td');
      tdCom.textContent = r.comment;

      const tdAct = document.createElement('td');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-table is-danger';
      btn.textContent = 'Eliminar';
      btn.addEventListener('click', async () => {
        const res = await API.post(API.ENDPOINTS.admin, {
          action: 'delete_review',
          reviewId: r.id,
        });
        setStatus(res.ok ? res.data.message : res.data.error);
        loadGlobalAdmin();
      });
      tdAct.appendChild(btn);

      tr.append(tdAuth, tdRat, tdCom, tdAct);
      tbody.appendChild(tr);
    });
  }

  /* --- Main Loader --- */
  async function loadDashboard(childId) {
    const url = childId ? API.ENDPOINTS.dashboard + '?child_id=' + encodeURIComponent(childId) : API.ENDPOINTS.dashboard;
    const res = await API.get(url);

    if (res.status === 401) {
      window.location.href = 'acceso.html';
      return;
    }
    if (!res.ok) {
      setStatus(res.data.error || 'Error cargando el panel.');
      return;
    }

    state.user = res.data.user;
    state.children = res.data.children || [];
    state.selectedChild = res.data.selectedChild || null;
    state.threeLayers = res.data.threeLayers || [];
    state.sessions = res.data.sessions || [];
    state.signals = res.data.signals || [];

    renderHeader();
    renderChildSwitcher();
    renderKpis(res.data.kpis || {});
    renderSignals();
    renderThreeLayers();
    renderAccuracySvgChart();
    renderSessionsTable();
    renderSettingsForm();
  }

  loadDashboard(null);
})();
