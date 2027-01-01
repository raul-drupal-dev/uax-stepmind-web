/* StepMind Web — Interacciones y parallax funcional para páginas dedicadas */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const topbar = document.getElementById('topbar');
  const subHero = document.querySelector('.sub-hero');
  const subHeroInner = document.querySelector('.sub-hero-inner');
  const curtain = document.querySelector('.sub-curtain');
  const backToTopBtn = document.getElementById('back-to-top');
  const siteFooter = document.querySelector('.site-footer');

  /* ---------------------------------------------------------
     1. MODO LECTURA AMIGABLE (DISLEXIA) PERSISTENTE
     --------------------------------------------------------- */
  const dyslexiaButtons = Array.from(
    document.querySelectorAll('#dyslexia-toggle, .btn-inline-dyslexia, .mobile-dyslexia-btn')
  );

  function setDyslexiaState(enabled) {
    document.body.classList.toggle('dyslexia-mode', enabled);
    dyslexiaButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    });
    try {
      window.localStorage.setItem('stepmind_dyslexia', enabled ? '1' : '0');
    } catch (_) {
      /* Storage opcional */
    }
  }

  try {
    if (window.localStorage.getItem('stepmind_dyslexia') === '1') {
      setDyslexiaState(true);
    }
  } catch (_) {
    /* Storage opcional */
  }

  dyslexiaButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = !document.body.classList.contains('dyslexia-mode');
      setDyslexiaState(next);
    });
  });

  /* ---------------------------------------------------------
     2. MENÚ MÓVIL
     --------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavPanel = document.getElementById('mobile-nav-panel');

  if (mobileMenuBtn && mobileNavPanel) {
    const closeMobileMenu = () => {
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileNavPanel.hidden = true;
    };

    mobileMenuBtn.addEventListener('click', () => {
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      mobileNavPanel.hidden = expanded;
    });

    mobileNavPanel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMobileMenu();
    });
  }

  /* ---------------------------------------------------------
     3. BOTÓN VOLVER ARRIBA
     --------------------------------------------------------- */
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------------------------------------------------------
     4. SCROLL REVEAL + SUBNAV STICKY ACTIVA (IntersectionObserver)
     --------------------------------------------------------- */
  const revealNodes = Array.from(document.querySelectorAll('.reveal-up'));
  if (revealNodes.length > 0 && !prefersReducedMotion && 'IntersectionObserver' in window) {
    const vh = window.innerHeight || 800;
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealNodes.forEach((el) => {
      if (el.getBoundingClientRect().top > vh * 0.92) {
        el.classList.add('reveal-pending');
        revealObs.observe(el);
      } else {
        el.classList.add('is-visible');
      }
    });
  } else {
    revealNodes.forEach((el) => el.classList.add('is-visible'));
  }

  const chapterPills = Array.from(document.querySelectorAll('.chapter-pill'));
  const chapterSections = chapterPills
    .map((pill) => document.querySelector(pill.getAttribute('href')))
    .filter(Boolean);

  if (chapterSections.length > 0 && 'IntersectionObserver' in window) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          chapterPills.forEach((pill) => {
            const active = pill.getAttribute('href') === id;
            pill.classList.toggle('is-active', active);
            if (active) {
              pill.setAttribute('aria-current', 'location');
            } else {
              pill.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );
    chapterSections.forEach((section) => navObs.observe(section));
  }

  /* ---------------------------------------------------------
     5. TAGLINE REVEAL PALABRA A PALABRA + PARALLAX SUAVE (rAF)
     --------------------------------------------------------- */
  const taglineEl = document.querySelector('.tagline-reveal');
  let taglineWords = [];

  if (taglineEl) {
    const text = taglineEl.textContent.trim();
    const parts = text.split(/\s+/);
    taglineEl.textContent = '';
    parts.forEach((word, index) => {
      const span = document.createElement('span');
      span.className = prefersReducedMotion ? 'tagline-word is-lit' : 'tagline-word';
      span.textContent = word;
      taglineEl.appendChild(span);
      if (index < parts.length - 1) {
        taglineEl.appendChild(document.createTextNode(' '));
      }
      taglineWords.push(span);
    });
  }

  const parallaxNodes = Array.from(document.querySelectorAll('[data-parallax]'));
  let rafScheduled = false;

  function updateOnScroll() {
    rafScheduled = false;
    const vh = window.innerHeight || 800;
    const sy = window.scrollY || 0;

    if (topbar && curtain) {
      const curtainTop = curtain.getBoundingClientRect().top;
      topbar.classList.toggle('on-light', curtainTop < 76);
      if (backToTopBtn) {
        backToTopBtn.classList.toggle('visible', sy > 360);
        backToTopBtn.classList.toggle('on-light', curtainTop < vh - 80);
      }
    }

    if (backToTopBtn && siteFooter) {
      const footerTop = siteFooter.getBoundingClientRect().top;
      const overlap = Math.max(0, vh - footerTop);
      backToTopBtn.style.transform = overlap > 0
        ? 'translate3d(0, ' + (-overlap - 12) + 'px, 0)'
        : '';
    }

    const desktopCurtainMode = !prefersReducedMotion && window.innerWidth > 980 && vh > 620;

    if (subHero && subHeroInner && curtain) {
      if (desktopCurtainMode) {
        const heroHeight = Math.max(1, subHero.offsetHeight);
        const progress = Math.max(0, Math.min(1, sy / heroHeight));
        const liftY = progress * 34;
        const scale = 1 - progress * 0.045;
        const opacity = 1 - progress * 0.65;
        subHeroInner.style.transform =
          'translate3d(0, ' + liftY.toFixed(1) + 'px, 0) scale(' + scale.toFixed(4) + ')';
        subHeroInner.style.opacity = opacity.toFixed(3);
        subHeroInner.style.pointerEvents = progress > 0.85 ? 'none' : '';
        subHero.style.setProperty('--hero-dim', (progress * 0.48).toFixed(3));
      } else {
        subHeroInner.style.transform = '';
        subHeroInner.style.opacity = '';
        subHeroInner.style.pointerEvents = '';
        subHero.style.setProperty('--hero-dim', '0');
      }
    }

    if (!prefersReducedMotion && window.innerWidth > 980) {
      parallaxNodes.forEach((node) => {
        const speed = parseFloat(node.getAttribute('data-parallax')) || 0;
        const rect = node.getBoundingClientRect();
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const clamped = Math.max(-1, Math.min(1, centerOffset));
        const shift = clamped * speed * 42;
        node.style.transform = 'translate3d(0, ' + shift.toFixed(1) + 'px, 0)';
      });
    } else {
      parallaxNodes.forEach((node) => {
        node.style.transform = '';
      });
    }

    if (taglineEl && taglineWords.length > 0 && !prefersReducedMotion) {
      const rect = taglineEl.getBoundingClientRect();
      const start = vh * 0.88;
      const end = vh * 0.34;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
      const litCount = Math.round(progress * taglineWords.length);
      taglineWords.forEach((wordEl, idx) => {
        wordEl.classList.toggle('is-lit', idx < litCount);
      });
    }
  }

  function requestScrollTick() {
    if (rafScheduled) return;
    rafScheduled = true;
    window.requestAnimationFrame(updateOnScroll);
  }

  window.addEventListener('scroll', requestScrollTick, { passive: true });
  window.addEventListener('resize', requestScrollTick, { passive: true });
  updateOnScroll();

  /* ---------------------------------------------------------
     6. INTERACCIONES DE PÁGINA DE PADRES
     --------------------------------------------------------- */
  const parentChildTabs = Array.from(document.querySelectorAll('[data-hero-child]'));
  const parentChildData = {
    lucia: {
      status: 'En vivo · Lucía · 7 años',
      world: 'Mundo Lectoescritura',
      time: '18 min hoy',
      streak: '9 / 10',
      progress: 84,
      label: 'Progreso de la sesión'
    },
    mateo: {
      status: 'En vivo · Mateo · 9 años',
      world: 'Mundo Matemáticas',
      time: '24 min hoy',
      streak: '11 / 12',
      progress: 76,
      label: 'Progreso de la sesión'
    }
  };

  parentChildTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-hero-child');
      const data = parentChildData[key];
      if (!data) return;

      parentChildTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      const statusEl = document.getElementById('hero-live-status');
      const worldEl = document.getElementById('hero-live-world');
      const timeEl = document.getElementById('hero-live-time');
      const streakEl = document.getElementById('hero-live-streak');
      const pctEl = document.getElementById('hero-live-pct');
      const barEl = document.getElementById('hero-live-bar');

      if (statusEl) statusEl.textContent = data.status;
      if (worldEl) worldEl.textContent = data.world;
      if (timeEl) timeEl.textContent = data.time;
      if (streakEl) streakEl.textContent = data.streak;
      if (pctEl) pctEl.textContent = data.progress + '%';
      if (barEl) barEl.style.width = data.progress + '%';
    });
  });

  // Simulador PIN parental + límite de tiempo
  const pinSlots = Array.from(document.querySelectorAll('.pin-slot'));
  const pinKeys = Array.from(document.querySelectorAll('.pin-key'));
  const pinFeedback = document.getElementById('pin-feedback');
  let pinBuffer = ['•', '•', '•', '•'];
  let pinUnlocked = false;

  function renderPin() {
    pinSlots.forEach((slot, index) => {
      slot.classList.toggle('filled', index < pinBuffer.length);
    });
  }

  if (pinKeys.length > 0 && pinSlots.length > 0) {
    renderPin();
    pinKeys.forEach((keyBtn) => {
      keyBtn.addEventListener('click', () => {
        const val = keyBtn.getAttribute('data-pin-key');
        if (val === 'clear') {
          pinBuffer = [];
          pinUnlocked = false;
          renderPin();
          if (pinFeedback) pinFeedback.textContent = 'Introduce 4 dígitos para probar el bloqueo parental.';
          return;
        }
        if (pinUnlocked || pinBuffer.length >= 4) {
          pinBuffer = [];
          pinUnlocked = false;
        }
        pinBuffer.push(val);
        renderPin();
        if (pinBuffer.length === 4) {
          pinUnlocked = true;
          if (pinFeedback) {
            pinFeedback.textContent = 'Panel de Padres desbloqueado. Los ajustes quedan protegidos para tus hijos.';
          }
        } else if (pinFeedback) {
          pinFeedback.textContent = 'Faltan ' + (4 - pinBuffer.length) + ' dígitos.';
        }
      });
    });
  }

  const limitSlider = document.getElementById('daily-limit-slider');
  const limitValue = document.getElementById('daily-limit-value');
  if (limitSlider && limitValue) {
    limitSlider.addEventListener('input', () => {
      limitValue.textContent = limitSlider.value + ' min';
    });
  }

  // Selector de áreas para las 3 capas (Padres)
  const layerAreaTabs = Array.from(document.querySelectorAll('[data-layer-area]'));
  const layerAreaData = {
    lectura: { expert: 78, peers: 71, child: 84, note: 'Comprensión Lectora · Últimos 14 días' },
    calculo: { expert: 80, peers: 74, child: 79, note: 'Cálculo Mental · Últimos 14 días' },
    atencion: { expert: 75, peers: 69, child: 82, note: 'Atención y Memoria · Últimos 14 días' }
  };

  layerAreaTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const data = layerAreaData[tab.getAttribute('data-layer-area')];
      if (!data) return;

      layerAreaTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      const pairs = [
        ['p-bar-expert', 'p-val-expert', data.expert],
        ['p-bar-peers', 'p-val-peers', data.peers],
        ['p-bar-child', 'p-val-child', data.child]
      ];
      pairs.forEach(([barId, valId, pct]) => {
        const bar = document.getElementById(barId);
        const val = document.getElementById(valId);
        if (bar) bar.style.width = pct + '%';
        if (val) val.textContent = pct + '%';
      });

      const tag = document.getElementById('p-layers-tag');
      if (tag) tag.textContent = data.note;
    });
  });

  // Botón de vista previa PDF (Padres y Profesionales)
  document.querySelectorAll('[data-pdf-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-pdf-action');
      const status = document.getElementById(targetId);
      if (status) {
        status.textContent = 'Informe PDF de muestra preparado para impresión o envío al tutor.';
      }
    });
  });

  // Botones OAuth (Google / Apple)
  const oauthStatus = document.getElementById('oauth-status');
  document.querySelectorAll('.btn-oauth').forEach((btn) => {
    btn.addEventListener('click', () => {
      const provider = btn.getAttribute('data-provider') || 'tu cuenta';
      if (oauthStatus) {
        oauthStatus.textContent = 'Acceso con ' + provider + ' listo para conectar en la fase de backend.';
      }
    });
  });

  /* ---------------------------------------------------------
     7. INTERACCIONES DE PÁGINA DE DOCENTES / PROFESIONALES
     --------------------------------------------------------- */
  const rosterFilterTabs = Array.from(document.querySelectorAll('[data-roster-filter]'));
  const rosterRows = Array.from(document.querySelectorAll('.roster-row[data-group]'));

  rosterFilterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-roster-filter');
      rosterFilterTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      rosterRows.forEach((row) => {
        const group = row.getAttribute('data-group');
        row.hidden = filter !== 'todos' && group !== filter;
      });
    });
  });

  // Toggles de objetivos pedagógicos y nivel de dificultad
  const objSwitches = Array.from(document.querySelectorAll('.switch-toggle'));
  const diffBtns = Array.from(document.querySelectorAll('.seg-btn[data-difficulty]'));
  const assignSummary = document.getElementById('assignment-summary');
  let activeDifficulty = 'Medio';

  function updateAssignmentSummary() {
    if (!assignSummary) return;
    const activeAreas = objSwitches
      .filter((sw) => sw.getAttribute('aria-checked') === 'true')
      .map((sw) => sw.getAttribute('data-area-name'));

    if (activeAreas.length === 0) {
      assignSummary.textContent = 'Selecciona al menos un área pedagógica para asignar al alumno.';
      return;
    }
    assignSummary.textContent =
      'Plan activo (' + activeDifficulty + '): ' + activeAreas.join(', ') + '.';
  }

  objSwitches.forEach((sw) => {
    sw.addEventListener('click', () => {
      const checked = sw.getAttribute('aria-checked') === 'true';
      sw.setAttribute('aria-checked', checked ? 'false' : 'true');
      updateAssignmentSummary();
    });
  });

  diffBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDifficulty = btn.getAttribute('data-difficulty') || 'Medio';
      diffBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      updateAssignmentSummary();
    });
  });

  updateAssignmentSummary();

  // Validación y envío real del formulario de demo para centros / especialistas (/api/contact.php)
  const demoForm = document.getElementById('demo-form');
  if (demoForm) {
    demoForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const nameInput = document.getElementById('demo-name');
      const emailInput = document.getElementById('demo-email');
      const roleInput = document.getElementById('demo-role');
      const msgInput = document.getElementById('demo-message');
      const statusEl = document.getElementById('demo-status');

      const errName = document.getElementById('err-demo-name');
      const errEmail = document.getElementById('err-demo-email');
      const errMsg = document.getElementById('err-demo-message');

      let valid = true;

      if (errName) errName.textContent = '';
      if (errEmail) errEmail.textContent = '';
      if (errMsg) errMsg.textContent = '';
      if (statusEl) statusEl.textContent = '';

      if (!nameInput || nameInput.value.trim().length < 2) {
        if (errName) errName.textContent = 'Indica tu nombre o el nombre del centro.';
        valid = false;
      }

      const emailVal = emailInput ? emailInput.value.trim() : '';
      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        if (errEmail) errEmail.textContent = 'Introduce un correo electrónico válido.';
        valid = false;
      }

      if (!msgInput || msgInput.value.trim().length < 10) {
        if (errMsg) errMsg.textContent = 'Cuéntanos brevemente tu perfil o número aproximado de alumnos.';
        valid = false;
      }

      if (!valid) return;

      const roleText = roleInput ? roleInput.value : 'colegio';
      if (!window.StepMindAPI) {
        if (statusEl) statusEl.textContent = 'Solicitud validada.';
        demoForm.reset();
        return;
      }

      if (statusEl) statusEl.textContent = 'Enviando solicitud al servidor...';
      try {
        const res = await window.StepMindAPI.post(window.StepMindAPI.ENDPOINTS.contact, {
          name: nameInput.value.trim(),
          email: emailVal,
          subject: 'Solicitud de demo (' + roleText + ')',
          roleType: roleText,
          message: msgInput.value.trim(),
          sourcePage: 'profesionales'
        });
        if (res.ok) {
          if (statusEl) statusEl.textContent = res.data.message || 'Solicitud registrada en MySQL.';
          demoForm.reset();
        } else if (statusEl) {
          statusEl.textContent = res.data.error || 'No se pudo enviar la solicitud.';
        }
      } catch (_) {
        if (statusEl) statusEl.textContent = 'Error de conexión con el servidor.';
      }
    });
  }

  /* ---------------------------------------------------------
     8. INTERACCIONES DE CONTACTO (contacto.html)
     --------------------------------------------------------- */
  const topicButtons = Array.from(document.querySelectorAll('[data-contact-topic]'));
  const cpSubject = document.getElementById('cp-subject');

  topicButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const topic = btn.getAttribute('data-contact-topic') || 'Consulta general';
      topicButtons.forEach((item) => item.classList.toggle('is-active', item === btn));
      if (cpSubject) {
        cpSubject.value = 'Consulta de ' + topic;
      }
    });
  });

  const contactPageForm = document.getElementById('contact-page-form');
  if (contactPageForm) {
    contactPageForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const nameInput = document.getElementById('cp-name');
      const emailInput = document.getElementById('cp-email');
      const subjectInput = document.getElementById('cp-subject');
      const msgInput = document.getElementById('cp-message');
      const privacyInput = document.getElementById('cp-privacy');
      const statusEl = document.getElementById('cp-status');

      const errs = {
        name: document.getElementById('err-cp-name'),
        email: document.getElementById('err-cp-email'),
        subject: document.getElementById('err-cp-subject'),
        message: document.getElementById('err-cp-message'),
        privacy: document.getElementById('err-cp-privacy')
      };

      Object.values(errs).forEach((el) => {
        if (el) el.textContent = '';
      });
      if (statusEl) statusEl.textContent = '';

      let valid = true;
      if (!nameInput || nameInput.value.trim().length < 2) {
        if (errs.name) errs.name.textContent = 'Indica tu nombre o el nombre del centro.';
        valid = false;
      }
      const emailVal = emailInput ? emailInput.value.trim() : '';
      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        if (errs.email) errs.email.textContent = 'Introduce un correo electrónico válido.';
        valid = false;
      }
      if (!subjectInput || subjectInput.value.trim().length < 4) {
        if (errs.subject) errs.subject.textContent = 'Escribe un asunto breve (mínimo 4 caracteres).';
        valid = false;
      }
      if (!msgInput || msgInput.value.trim().length < 10) {
        if (errs.message) errs.message.textContent = 'Cuéntanos un poco más (mínimo 10 caracteres).';
        valid = false;
      }
      if (!privacyInput || !privacyInput.checked) {
        if (errs.privacy) errs.privacy.textContent = 'Debes aceptar la Política de Privacidad RGPD.';
        valid = false;
      }

      if (!valid) return;

      if (!window.StepMindAPI) {
        if (statusEl) statusEl.textContent = 'Mensaje validado.';
        contactPageForm.reset();
        return;
      }

      if (statusEl) statusEl.textContent = 'Enviando mensaje al servidor...';
      try {
        const res = await window.StepMindAPI.post(window.StepMindAPI.ENDPOINTS.contact, {
          name: nameInput.value.trim(),
          email: emailVal,
          subject: subjectInput.value.trim(),
          roleType: 'familia',
          message: msgInput.value.trim(),
          sourcePage: 'contacto'
        });
        if (res.ok) {
          if (statusEl) statusEl.textContent = res.data.message || 'Mensaje guardado correctamente.';
          contactPageForm.reset();
        } else if (statusEl) {
          statusEl.textContent = res.data.error || 'No se pudo enviar el mensaje.';
        }
      } catch (_) {
        if (statusEl) statusEl.textContent = 'Error de conexión con el servidor.';
      }
    });
  }

  /* ---------------------------------------------------------
     9. INTERACCIONES DE ACCESO: LOGIN Y REGISTRO (acceso.html)
     --------------------------------------------------------- */
  const authTabTriggers = Array.from(document.querySelectorAll('[data-auth-tab]'));
  const loginPanel = document.getElementById('panel-login');
  const registerPanel = document.getElementById('panel-register');
  const tabBtnLogin = document.getElementById('tab-btn-login');
  const tabBtnRegister = document.getElementById('tab-btn-register');

  function setAuthTab(tabName) {
    if (!loginPanel || !registerPanel) return;
    const isRegister = tabName === 'register';
    loginPanel.hidden = isRegister;
    registerPanel.hidden = !isRegister;
    if (tabBtnLogin) {
      tabBtnLogin.classList.toggle('is-active', !isRegister);
      tabBtnLogin.setAttribute('aria-selected', isRegister ? 'false' : 'true');
    }
    if (tabBtnRegister) {
      tabBtnRegister.classList.toggle('is-active', isRegister);
      tabBtnRegister.setAttribute('aria-selected', isRegister ? 'true' : 'false');
    }
  }

  authTabTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      setAuthTab(btn.getAttribute('data-auth-tab'));
    });
  });

  if (loginPanel && registerPanel) {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tab') === 'register') {
      setAuthTab('register');
    }
  }

  // Mostrar / ocultar contraseña
  document.querySelectorAll('[data-toggle-pass]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-toggle-pass');
      const input = document.getElementById(targetId);
      if (!input) return;
      const showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      btn.textContent = showing ? 'Ver' : 'Ocultar';
    });
  });

  // Validación en vivo de política de contraseñas
  const regPasswordInput = document.getElementById('reg-password');
  const passRulesList = document.getElementById('pass-rules');

  function evaluatePasswordPolicy(val) {
    return {
      length: val.length >= 8,
      case: /[a-z]/.test(val) && /[A-Z]/.test(val),
      number: /\d/.test(val),
      symbol: /[^A-Za-z0-9]/.test(val)
    };
  }

  if (regPasswordInput && passRulesList) {
    regPasswordInput.addEventListener('input', () => {
      const state = evaluatePasswordPolicy(regPasswordInput.value);
      Object.entries(state).forEach(([rule, met]) => {
        const item = passRulesList.querySelector('[data-rule="' + rule + '"]');
        if (item) item.classList.toggle('is-met', met);
      });
    });
  }

  // Botones de autocompletado de cuentas demo (acceso.html)
  document.querySelectorAll('[data-demo-email]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const emailInput = document.getElementById('login-email');
      const passInput = document.getElementById('login-password');
      const statusEl = document.getElementById('login-status');
      if (emailInput) emailInput.value = btn.getAttribute('data-demo-email') || '';
      if (passInput) passInput.value = btn.getAttribute('data-demo-pass') || '';
      if (statusEl) {
        statusEl.textContent = 'Credenciales de prueba cargadas. Pulsa «Entrar a mi cuenta».';
      }
    });
  });

  // Login real contra PHP + MySQL (/api/login.php) -> redirige a juego.html
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const emailInput = document.getElementById('login-email');
      const passInput = document.getElementById('login-password');
      const errEmail = document.getElementById('err-login-email');
      const errPass = document.getElementById('err-login-password');
      const statusEl = document.getElementById('login-status');

      if (errEmail) errEmail.textContent = '';
      if (errPass) errPass.textContent = '';
      if (statusEl) statusEl.textContent = '';

      let valid = true;
      const emailVal = emailInput ? emailInput.value.trim() : '';
      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        if (errEmail) errEmail.textContent = 'Introduce un correo electrónico válido.';
        valid = false;
      }
      if (!passInput || passInput.value.length < 8) {
        if (errPass) errPass.textContent = 'Introduce tu contraseña (mínimo 8 caracteres).';
        valid = false;
      }
      if (!valid || !window.StepMindAPI) return;

      if (statusEl) statusEl.textContent = 'Verificando credenciales...';
      try {
        const res = await window.StepMindAPI.post(window.StepMindAPI.ENDPOINTS.login, {
          email: emailVal,
          password: passInput.value
        });
        if (res.ok && res.data.user) {
          if (statusEl) {
            statusEl.textContent = '¡Bienvenido/a, ' + res.data.user.name + '! Entrando a la galaxia...';
          }
          window.setTimeout(() => {
            window.location.href = 'juego.html';
          }, 450);
        } else if (statusEl) {
          statusEl.textContent = res.data.error || 'Credenciales incorrectas.';
        }
      } catch (_) {
        if (statusEl) statusEl.textContent = 'Error de conexión con el servidor.';
      }
    });
  }

  // Registro real contra PHP + MySQL (/api/register.php) -> redirige a juego.html
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const nameInput = document.getElementById('reg-name');
      const emailInput = document.getElementById('reg-email');
      const roleInput = document.getElementById('reg-role');
      const passInput = document.getElementById('reg-password');
      const confirmInput = document.getElementById('reg-password-confirm');
      const privacyInput = document.getElementById('reg-privacy');
      const statusEl = document.getElementById('register-status');

      const errs = {
        name: document.getElementById('err-reg-name'),
        email: document.getElementById('err-reg-email'),
        pass: document.getElementById('err-reg-password'),
        confirm: document.getElementById('err-reg-confirm'),
        privacy: document.getElementById('err-reg-privacy')
      };

      Object.values(errs).forEach((el) => {
        if (el) el.textContent = '';
      });
      if (statusEl) statusEl.textContent = '';

      let valid = true;
      if (!nameInput || nameInput.value.trim().length < 2) {
        if (errs.name) errs.name.textContent = 'Introduce tu nombre y apellidos.';
        valid = false;
      }
      const emailVal = emailInput ? emailInput.value.trim() : '';
      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        if (errs.email) errs.email.textContent = 'Introduce un correo electrónico válido.';
        valid = false;
      }

      const passVal = passInput ? passInput.value : '';
      const policy = evaluatePasswordPolicy(passVal);
      if (!policy.length || !policy.case || !policy.number || !policy.symbol) {
        if (errs.pass) {
          errs.pass.textContent = 'La contraseña debe cumplir los 4 requisitos de seguridad.';
        }
        valid = false;
      }
      if (!confirmInput || confirmInput.value !== passVal) {
        if (errs.confirm) errs.confirm.textContent = 'Las contraseñas no coinciden.';
        valid = false;
      }
      if (!privacyInput || !privacyInput.checked) {
        if (errs.privacy) errs.privacy.textContent = 'Debes aceptar los términos y la privacidad RGPD.';
        valid = false;
      }
      if (!valid || !window.StepMindAPI) return;

      const roleValue = roleInput && roleInput.value === 'docente' ? 'docente' : 'padre';
      if (statusEl) statusEl.textContent = 'Creando tu cuenta segura...';

      try {
        const res = await window.StepMindAPI.post(window.StepMindAPI.ENDPOINTS.register, {
          name: nameInput.value.trim(),
          email: emailVal,
          role: roleValue,
          password: passVal
        });
        if (res.ok && res.data.user) {
          if (statusEl) {
            statusEl.textContent = 'Cuenta creada en MySQL. Accediendo a la galaxia...';
          }
          window.setTimeout(() => {
            window.location.href = 'juego.html';
          }, 500);
        } else {
          if (res.data.errors) {
            if (res.data.errors.email && errs.email) errs.email.textContent = res.data.errors.email;
            if (res.data.errors.password && errs.pass) errs.pass.textContent = res.data.errors.password;
            if (res.data.errors.name && errs.name) errs.name.textContent = res.data.errors.name;
          }
          if (statusEl) statusEl.textContent = res.data.error || 'No se pudo completar el registro.';
        }
      } catch (_) {
        if (statusEl) statusEl.textContent = 'Error de conexión con el servidor.';
      }
    });
  }

  /* ---------------------------------------------------------
     10. INTERACCIONES DE MI CUENTA Y RESEÑAS (mi-cuenta.html)
     --------------------------------------------------------- */
  const accountNameEl = document.getElementById('account-user-name');
  const accountEmailEl = document.getElementById('account-user-email');
  const accountRoleEl = document.getElementById('account-user-role');
  const accountPlanEl = document.getElementById('account-user-plan');
  const accountStatusEl = document.getElementById('account-status');
  const logoutBtn = document.getElementById('logout-btn');
  const reviewsFeed = document.getElementById('reviews-feed');
  const reviewsCountBadge = document.getElementById('reviews-count-badge');

  function renderReviewsList(reviews) {
    if (!reviewsFeed) return;
    reviewsFeed.textContent = '';

    reviews.forEach((rev) => {
      const ratingNum = Math.max(1, Math.min(5, Number(rev.rating) || 5));
      const starsStr = '★'.repeat(ratingNum) + '☆'.repeat(5 - ratingNum);

      const card = document.createElement('article');
      card.className = 'review-card';

      const top = document.createElement('div');
      top.className = 'review-card-top';

      const author = document.createElement('strong');
      author.textContent = rev.authorName;

      const stars = document.createElement('span');
      stars.className = 'review-stars';
      stars.setAttribute('aria-label', ratingNum + ' de 5 estrellas');
      stars.textContent = starsStr;

      top.append(author, stars);

      const body = document.createElement('p');
      body.textContent = rev.comment;

      const meta = document.createElement('span');
      meta.className = 'review-meta';
      meta.textContent = rev.authorRole + ' · ' + String(rev.createdAt || '').slice(0, 10);

      card.append(top, body, meta);
      reviewsFeed.appendChild(card);
    });

    if (reviewsCountBadge) {
      reviewsCountBadge.textContent = reviews.length + ' reseñas';
    }
  }

  async function initAccountPage() {
    if (!accountNameEl || !window.StepMindAPI) return;

    const meRes = await window.StepMindAPI.getMe();
    if (!meRes.ok || !meRes.data.authenticated || !meRes.data.user) {
      window.location.href = 'acceso.html';
      return;
    }

    const u = meRes.data.user;
    if (accountNameEl) accountNameEl.textContent = u.name;
    if (accountEmailEl) accountEmailEl.textContent = u.email;
    if (accountRoleEl) accountRoleEl.textContent = u.roleLabel;
    if (accountPlanEl) accountPlanEl.textContent = u.plan === 'pro' ? '★ Familia Pro' : 'Familia Gratis';

    const revRes = await window.StepMindAPI.get(window.StepMindAPI.ENDPOINTS.reviews);
    if (revRes.ok && Array.isArray(revRes.data.reviews)) {
      renderReviewsList(revRes.data.reviews);
    }
  }

  if (accountNameEl) {
    initAccountPage();
  }

  if (logoutBtn && window.StepMindAPI) {
    logoutBtn.addEventListener('click', async () => {
      logoutBtn.disabled = true;
      if (accountStatusEl) accountStatusEl.textContent = 'Cerrando sesión segura...';
      try {
        await window.StepMindAPI.logout();
      } catch (_) {
        /* ignore */
      }
      window.location.href = 'acceso.html';
    });
  }

  // Selector de estrellas y publicación real en MySQL (/api/reviews.php)
  const starBtns = Array.from(document.querySelectorAll('[data-rating-val]'));
  const ratingInput = document.getElementById('rev-rating');

  starBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-rating-val') || '5';
      if (ratingInput) ratingInput.value = val;
      starBtns.forEach((b) => {
        const selected = b === btn;
        b.classList.toggle('is-selected', selected);
        b.setAttribute('aria-pressed', selected ? 'true' : 'false');
      });
    });
  });

  const reviewForm = document.getElementById('review-form');
  if (reviewForm && reviewsFeed) {
    reviewForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const commentInput = document.getElementById('rev-comment');
      const errComment = document.getElementById('err-rev-comment');
      const revStatus = document.getElementById('rev-status');

      if (errComment) errComment.textContent = '';
      if (revStatus) revStatus.textContent = '';

      const commentText = commentInput ? commentInput.value.trim() : '';
      if (commentText.length < 10) {
        if (errComment) errComment.textContent = 'Escribe al menos 10 caracteres en tu reseña.';
        return;
      }

      const ratingNum = Math.max(1, Math.min(5, parseInt(ratingInput ? ratingInput.value : '5', 10) || 5));
      if (!window.StepMindAPI) return;

      if (revStatus) revStatus.textContent = 'Guardando reseña en MySQL...';
      try {
        const res = await window.StepMindAPI.post(window.StepMindAPI.ENDPOINTS.reviews, {
          rating: ratingNum,
          comment: commentText
        });
        if (res.ok) {
          if (revStatus) revStatus.textContent = res.data.message || 'Reseña publicada.';
          reviewForm.reset();
          const revList = await window.StepMindAPI.get(window.StepMindAPI.ENDPOINTS.reviews);
          if (revList.ok && Array.isArray(revList.data.reviews)) {
            renderReviewsList(revList.data.reviews);
          }
        } else if (revStatus) {
          revStatus.textContent = res.data.error || 'No se pudo publicar la reseña.';
        }
      } catch (_) {
        if (revStatus) revStatus.textContent = 'Error de conexión con el servidor.';
      }
    });
  }
})();
