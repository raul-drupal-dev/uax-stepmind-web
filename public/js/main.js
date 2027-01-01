(() => {
  'use strict';

  // -------------------------------------------------------
  // CATALOG OF ALL 9 WORLDS & INDIVIDUAL GAMES (LAZY HYDRATED)
  // -------------------------------------------------------
  const WORLDS = [
    {
      id: 'matematicas',
      key: 'math',
      name: 'Matemáticas',
      img: 'assets/studio/planet-math.webp',
      model: 'assets/models/math.glb',
      lead: 'Cuatro juegos adaptativos en el huerto que ajustan su dificultad automáticamente del nivel 1 al 5.',
      games: [
        {
          title: 'Sumas y Restas',
          desc: 'Operaciones visuales con frutas y objetos cotidianos. Propósito: afianzar el cálculo mental ágil con explicación por voz ante cada error.',
          tags: ['Cálculo mental', 'Niveles 1–5'],
          img: 'assets/games/math-1.jpg',
        },
        {
          title: 'Camino de Números',
          desc: 'Secuencias numéricas saltando de 2 en 2, 3 en 3 o 5 en 5 sobre piedras. Propósito: reconocer patrones numéricos y preparar la multiplicación.',
          tags: ['Series numéricas', 'Patrones'],
          img: 'assets/games/math-2.jpg',
        },
        {
          title: 'La Tiendita del Bosque',
          desc: 'Compras simuladas con monedas reales junto a la ardilla del puesto. Propósito: aplicar las matemáticas a la vida diaria calculando precios y cambio.',
          tags: ['Monedas y cambio', 'Vida cotidiana'],
          img: 'assets/games/math-1.jpg',
        },
        {
          title: 'Mayor, Menor o Igual',
          desc: 'Comparación de cantidades usando la balanza visual (>, <, =). Propósito: desarrollar el sentido numérico y la estimación rápida.',
          tags: ['Comparación visual', 'Balanza'],
          img: 'assets/games/logic-1.jpg',
        },
      ],
    },
    {
      id: 'lectoescritura',
      key: 'literacy',
      name: 'Lectoescritura',
      img: 'assets/studio/planet-literacy.webp',
      model: 'assets/models/literacy.glb',
      lead: 'Cuatro juegos de fonética, sílabas y estructura de frases con seguimiento preventivo y Modo Lectura Adaptada.',
      games: [
        {
          title: 'Letras y Palabras',
          desc: 'Construcción de palabras con cubos ilustrados y audio oficial. Propósito: consolidar grafema–fonema y observar señales en letras espejo (b/d/p/q).',
          tags: ['Fonética', 'Letras espejo'],
          img: 'assets/games/literacy-1.jpg',
        },
        {
          title: 'Ordena la Frase',
          desc: 'Reconstruye oraciones colocando cada palabra en su lugar correcto. Propósito: mejorar la sintaxis y la coherencia lectora.',
          tags: ['Sintaxis', 'Comprensión'],
          img: 'assets/games/reading-1.jpg',
        },
        {
          title: 'Cazador de Sílabas',
          desc: 'Encuentra y separa las sílabas de cada palabra con la lupa interactiva. Propósito: entrenar la conciencia silábica clave para leer con fluidez.',
          tags: ['Conciencia silábica', 'Fluidez'],
          img: 'assets/games/literacy-1.jpg',
        },
        {
          title: 'Rimas Divertidas',
          desc: 'Empareja palabras que riman escuchando a los pájaros cantores. Propósito: estimular el oído fonológico y ampliar vocabulario.',
          tags: ['Oído fonológico', 'Vocabulario'],
          img: 'assets/games/math-2.jpg',
        },
      ],
    },
    {
      id: 'cuentos',
      key: 'reading',
      name: 'Comprensión Lectora',
      img: 'assets/studio/planet-reading.webp',
      model: 'assets/models/reading.glb',
      lead: 'Cuentos ilustrados paso a paso con palabras clave resaltadas que retiran ayudas conforme ganan soltura.',
      games: [
        {
          title: 'Cuentos con Retos e Historias IA',
          desc: 'Aventuras originales y cuentos generados a medida según sus intereses. Propósito: despertar el gusto por leer y verificar comprensión real.',
          tags: ['Cuentos con IA', 'Lectura paso a paso'],
          img: 'assets/games/reading-1.jpg',
        },
        {
          title: 'Verdadero o Falso Exprés',
          desc: 'Retos ágiles junto al erizo de pícnic tras cada escena. Propósito: entrenar la lectura atenta y la verificación de detalles.',
          tags: ['Comprensión activa', 'Feedback inmediato'],
          img: 'assets/games/reading-2.jpg',
        },
      ],
    },
    {
      id: 'logica',
      key: 'logic',
      name: 'Lógica',
      img: 'assets/studio/planet-logic.webp',
      model: 'assets/models/logic.glb',
      lead: 'Retos de deducción, pensamiento espacial y resolución de problemas paso a paso.',
      games: [
        {
          title: 'Camino del Zorrito',
          desc: 'Traza rutas en tableros crecientes de 3×3 a 7×7 evitando obstáculos. Propósito: introducir la planificación secuencial y el pensamiento computacional.',
          tags: ['Tableros 3×3 a 7×7', 'Planificación'],
          img: 'assets/games/logic-1.jpg',
        },
        {
          title: 'Patrones y Secuencias',
          desc: 'Completa series visuales de formas y colores de dificultad progresiva. Propósito: fortalecer el razonamiento inductivo y la detección de reglas.',
          tags: ['Deducción', 'Reglas visuales'],
          img: 'assets/games/math-1.jpg',
        },
        {
          title: 'El Intruso y Puzle de Sombras',
          desc: 'Detecta el elemento que no encaja y asocia cada figura con su silueta. Propósito: entrenar la discriminación visual y la categorización.',
          tags: ['Clasificación', 'Percepción visual'],
          img: 'assets/games/focus-1.jpg',
        },
        {
          title: 'Puzle Ilustrado y Balanza Mágica',
          desc: 'Resuelve puzles de 2×2 a 4×4 y equilibra pesos deductivos. Propósito: potenciar la orientación espacial y el pensamiento algebraico temprano.',
          tags: ['Geometría', 'Equivalencias'],
          img: 'assets/games/logic-1.jpg',
        },
      ],
    },
    {
      id: 'concentracion',
      key: 'focus',
      name: 'Concentración y Memoria',
      img: 'assets/studio/planet-focus.webp',
      model: 'assets/models/focus.glb',
      lead: 'Entrenamiento sereno de atención sostenida en sesiones cortas sin sobreestimulación.',
      games: [
        {
          title: 'Parejas del Bosque y Ojo de Águila',
          desc: 'Memoria visual progresiva y observación de detalles sutiles. Propósito: fortalecer la calma, el foco y la memoria visual.',
          tags: ['Atención sostenida', 'Sin estrés'],
          img: 'assets/games/focus-1.jpg',
        },
        {
          title: 'Sigue las Luces y ¿Qué cambió?',
          desc: 'Secuencias luminosas y cambios de escena progresivos. Propósito: entrenar la memoria de trabajo y la observación activa.',
          tags: ['Memoria de trabajo', 'Observación'],
          img: 'assets/games/focus-2.jpg',
        },
      ],
    },
    {
      id: 'musica',
      key: 'music',
      name: 'Música y Estudio DJ',
      img: 'assets/studio/planet-music.webp',
      model: 'assets/models/music.glb',
      lead: 'Dos espacios creativos para desarrollar el oído musical, la coordinación rítmica y la expresión sonora.',
      games: [
        {
          title: 'Piano Mágico',
          desc: 'Toca melodías conocidas siguiendo notas iluminadas paso a paso. Propósito: trabajar la coordinación ojo–mano y la memoria melódica.',
          tags: ['Piano guiado', 'Coordinación'],
          img: 'assets/games/music-1.jpg',
        },
        {
          title: 'Mesa DJ Infantil',
          desc: 'Combina pistas de ritmo, bajos y melodías curadas en un estudio seguro. Propósito: despertar la creatividad sonora y el sentido del tempo.',
          tags: ['Ritmo y tempo', 'Creatividad libre'],
          img: 'assets/games/music-1.jpg',
        },
      ],
    },
    {
      id: 'tablero',
      key: 'boardgames',
      name: 'Club de Juegos de Mesa',
      img: 'assets/studio/planet-boardgames.webp',
      model: 'assets/models/boardgames.glb',
      lead: 'Cuatro clásicos de estrategia adaptados para entrenar paciencia, turnos y anticipación.',
      games: [
        {
          title: 'Ajedrez Guiado',
          desc: 'Aprende el movimiento real de cada pieza con pistas visuales paso a paso. Propósito: fomentar la concentración profunda y el pensamiento estratégico.',
          tags: ['Estrategia', 'Anticipación'],
          img: 'assets/games/boardgames-1.jpg',
        },
        {
          title: 'Damas, Parchís y Cartas',
          desc: 'Partidas ágiles con reglas claras y dificultad gradual. Propósito: aprender a respetar turnos y gestionar victorias o errores con calma.',
          tags: ['Turnos y reglas', 'Cálculo táctico'],
          img: 'assets/games/boardgames-1.jpg',
        },
      ],
    },
    {
      id: 'bloques',
      key: 'blocks',
      name: 'Taller de Bloques 3D',
      img: 'assets/studio/planet-blocks.webp',
      model: 'assets/models/blocks.glb',
      lead: 'Tres modos de construcción en 3D que desarrollan la geometría espacial y guardan sus creaciones.',
      games: [
        {
          title: 'Construcción Libre 3D',
          desc: 'Crea casas, vehículos y mundos propios bloque a bloque en 3D. Propósito: potenciar la imaginación arquitectónica (hasta 50 guardados en Pro).',
          tags: ['Espacio 3D', 'Hasta 50 mundos'],
          img: 'assets/games/blocks-1.jpg',
        },
        {
          title: 'Planos de Castillos y Simetría',
          desc: 'Sigue guías paso a paso para levantar figuras o completa su mitad simétrica. Propósito: entrenar la interpretación de planos y la precisión geométrica.',
          tags: ['Planos guiados', 'Simetría'],
          img: 'assets/games/blocks-1.jpg',
        },
      ],
    },
    {
      id: 'idiomas',
      key: 'languages',
      name: 'Idiomas en Mapa Vivo',
      img: 'assets/studio/planet-languages.webp',
      model: 'assets/models/languages.glb',
      lead: 'Vocabulario cotidiano y pronunciación natural en español, catalán e inglés sin memorización aburrida.',
      games: [
        {
          title: 'Mapas Interactivos ES · CA · EN',
          desc: 'Explora escenas ilustradas con audio oficial y cambia el idioma de toda la galaxia en un toque. Propósito: adquirir vocabulario en contexto real.',
          tags: ['3 idiomas', 'Voces oficiales'],
          img: 'assets/games/languages-1.jpg',
        },
        {
          title: 'Inmersión Visual por Escenarios',
          desc: 'Asocia objetos y expresiones cotidianas escuchando pronunciación clara. Propósito: reforzar la comprensión oral natural desde pequeños.',
          tags: ['Comprensión oral', 'Progreso por perfil'],
          img: 'assets/games/languages-2.jpg',
        },
      ],
    },
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = WORLDS.length;

  const heroQuickBar = document.getElementById('hero-quick-bar');
  const topbar = document.getElementById('topbar');
  const skyHeroGlow = document.getElementById('sky-hero-glow');
  const skyTexture = document.getElementById('sky-texture');
  const clFar = document.getElementById('cl-far');
  const clMid = document.getElementById('cl-mid');
  const clFront = document.getElementById('cl-front');
  const rocket = document.getElementById('rocket-companion');
  const rocket3dHost = document.getElementById('rocket-3d-host');
  const backToTopBtn = document.getElementById('back-to-top');
  const worldPaginator = document.getElementById('world-paginator');
  const wpNodesList = document.getElementById('wp-nodes');
  const wpLineSolid = document.getElementById('wp-line-solid');

  const runway = document.getElementById('hero-runway');
  const heroSticky = document.getElementById('hero-sticky');
  const heroLayer = document.getElementById('hero-visual-layer');
  const stage = document.getElementById('carousel-stage');
  const worldNameEl = document.getElementById('hero-world-name');
  const dotsWrap = document.getElementById('hero-dots');
  const journeyRoot = document.getElementById('mundos');
  const curtainA = document.getElementById('padres');
  const siteFooter = document.querySelector('.site-footer');

  // -------------------------------------------------------
  // 1. BUILD HERO 9-PLANET CAROUSEL (SYMMETRICAL RISE)
  // -------------------------------------------------------
  const dots = [];
  const heroNodes = WORLDS.map((w, i) => {
    const dot = document.createElement('span');
    dot.className = 'h-dot' + (i === 0 ? ' on' : '');
    dotsWrap.appendChild(dot);
    dots.push(dot);

    const el = document.createElement('div');
    el.className = 'planet-node';

    const rise = document.createElement('div');
    rise.className = 'planet-rise';
    const initDist = Math.abs((((i + N / 2) % N) + N) % N - N / 2);
    rise.style.transitionDelay = `${Math.round(initDist * 90)}ms`;

    const flt = document.createElement('div');
    flt.className = 'planet-float';
    flt.style.animationDelay = `${-i * 0.65}s`;

    const tilt = document.createElement('div');
    tilt.className = 'planet-tilt';

    const img = document.createElement('img');
    img.src = w.img;
    img.alt = w.name;
    img.draggable = false;
    img.decoding = 'async';

    tilt.appendChild(img);
    flt.appendChild(tilt);
    rise.appendChild(flt);
    el.appendChild(rise);
    stage.appendChild(el);

    return { el, tilt, hoverRx: 0, hoverRy: 0 };
  });

  requestAnimationFrame(() => requestAnimationFrame(() => heroSticky.classList.add('ready')));

  // -------------------------------------------------------
  // 2. LAZY-HYDRATED WORLD TRACKS + STRICT ON-SCREEN 3D LIFECYCLE
  //    - Hero stays lightweight WebP (zero WebGL in Hero)
  //    - Internal worlds auto-mount real 3D .glb ONLY while visible
  //    - Unmounted immediately from DOM once passed/offscreen (saves GPU)
  // -------------------------------------------------------
  const isHttpOrigin =
    window.location.protocol === 'http:' || window.location.protocol === 'https:';
  const supportsWebGL = (() => {
    try {
      const c = document.createElement('canvas');
      const opts = { failIfMajorPerformanceCaveat: false };
      const gl =
        c.getContext('webgl2', opts) ||
        c.getContext('webgl', opts) ||
        c.getContext('experimental-webgl', opts);
      if (gl) {
        const ext = gl.getExtension('WEBGL_lose_context');
        if (ext) ext.loseContext();
        return true;
      }
      return false;
    } catch {
      return false;
    }
  })();
  const canLoad3D = supportsWebGL && isHttpOrigin;
  const WORLD_AMBIENT_CLIP = {
    math: 'tree_sway',
    literacy: 'letters_float',
    reading: 'flag_wave',
    logic: 'fox_breathe',
    focus: 'firefly_fly',
    music: 'record_spin',
    boardgames: 'tree_sway',
    blocks: 'flag_wave',
    languages: 'balloon_float',
  };

  let modelViewerLoaded = false;
  function ensureModelViewerScript() {
    if (modelViewerLoaded || !canLoad3D) return;
    modelViewerLoaded = true;
    const s = document.createElement('script');
    s.type = 'module';
    s.src = 'assets/vendor/model-viewer.min.js';
    document.head.appendChild(s);
  }

  let activeWorld3DTrack = null;
  let pending3DTrack = null;
  let pending3DTimer = null;

  function setWorldBadge(refs, state) {
    if (!refs || !refs.badge3d) return;
    const { badge3d, badgeLabel } = refs;
    if (state === 'loading') {
      badge3d.classList.remove('ready');
      badgeLabel.textContent = 'Cargando mundo 3D…';
    } else if (state === 'ready') {
      badge3d.classList.add('ready');
      badgeLabel.textContent = '3D interactivo · Arrastra';
    } else {
      badge3d.classList.remove('ready');
      badgeLabel.textContent = 'Vista 3D';
    }
  }

  function unmountWorld3D(track) {
    if (!track || !track._refs) return;
    const { pStage } = track._refs;
    const mv = pStage.querySelector('model-viewer');
    if (mv) {
      mv.removeAttribute('src');
      mv.remove();
    }
    pStage.classList.remove('is-loading', 'is-3d-ready');
    setWorldBadge(track._refs, 'idle');
    if (activeWorld3DTrack === track) activeWorld3DTrack = null;
  }

  function mountWorld3D(track) {
    if (!canLoad3D || !track || !track._refs) return;
    if (activeWorld3DTrack === track && track._refs.pStage.querySelector('model-viewer')) return;

    // Strictly keep at most ONE world WebGL context alive at a time
    if (activeWorld3DTrack && activeWorld3DTrack !== track) {
      unmountWorld3D(activeWorld3DTrack);
    }

    ensureModelViewerScript();
    activeWorld3DTrack = track;

    const { pStage } = track._refs;
    pStage.classList.remove('is-3d-ready');
    pStage.classList.add('is-loading');
    setWorldBadge(track._refs, 'loading');

    const mv = document.createElement('model-viewer');
    mv.setAttribute('src', pStage.dataset.model);
    mv.setAttribute('alt', pStage.dataset.alt || 'Planeta 3D');
    if (!prefersReducedMotion) {
      mv.setAttribute('auto-rotate', '');
      mv.setAttribute('auto-rotate-delay', '1200');
      mv.setAttribute('rotation-per-second', '9deg');
    }
    mv.setAttribute('camera-controls', '');
    mv.setAttribute('disable-zoom', '');
    mv.setAttribute('disable-pan', '');
    mv.setAttribute('disable-tap', '');
    mv.setAttribute('touch-action', 'pan-y');
    mv.setAttribute('interaction-prompt', 'none');
    mv.setAttribute('shadow-intensity', '0');
    mv.setAttribute('camera-orbit', '0deg 46deg 102%');
    mv.setAttribute('min-camera-orbit', 'auto 18deg 94%');
    mv.setAttribute('max-camera-orbit', 'auto 110deg 116%');
    mv.setAttribute('field-of-view', '18deg');
    mv.setAttribute('exposure', '0.84');
    mv.setAttribute('tone-mapping', 'neutral');

    mv.addEventListener(
      'load',
      () => {
        if (activeWorld3DTrack !== track || !mv.isConnected || !track._refs) return;
        const clip = pStage.dataset.ambientClip;
        if (!prefersReducedMotion && clip && Array.isArray(mv.availableAnimations) && mv.availableAnimations.includes(clip)) {
          mv.animationName = clip;
          mv.play();
        }
        pStage.classList.remove('is-loading');
        requestAnimationFrame(() => {
          if (activeWorld3DTrack === track && mv.isConnected) {
            pStage.classList.add('is-3d-ready');
            setWorldBadge(track._refs, 'ready');
          }
        });
      },
      { once: true },
    );

    mv.addEventListener(
      'error',
      () => {
        if (track._refs) unmountWorld3D(track);
      },
      { once: true },
    );

    pStage.appendChild(mv);
  }

  function syncActiveWorld3D(desiredTrack) {
    if (!canLoad3D) return;

    if (desiredTrack === activeWorld3DTrack) {
      if (pending3DTimer) {
        clearTimeout(pending3DTimer);
        pending3DTimer = null;
        pending3DTrack = null;
      }
      return;
    }

    // Leaving all worlds (Hero or Curtain A): immediately destroy active 3D world from DOM
    if (!desiredTrack) {
      if (pending3DTimer) {
        clearTimeout(pending3DTimer);
        pending3DTimer = null;
        pending3DTrack = null;
      }
      if (activeWorld3DTrack) unmountWorld3D(activeWorld3DTrack);
      return;
    }

    // Switching to another world: clean up previous world immediately to free GPU
    if (activeWorld3DTrack && activeWorld3DTrack !== desiredTrack) {
      unmountWorld3D(activeWorld3DTrack);
    }

    if (pending3DTrack === desiredTrack) return;
    if (pending3DTimer) {
      clearTimeout(pending3DTimer);
      if (pending3DTrack && pending3DTrack._refs && pending3DTrack !== activeWorld3DTrack) {
        pending3DTrack._refs.pStage.classList.remove('is-loading');
        setWorldBadge(pending3DTrack._refs, 'idle');
      }
    }

    pending3DTrack = desiredTrack;
    if (desiredTrack._refs) {
      desiredTrack._refs.pStage.classList.add('is-loading');
      setWorldBadge(desiredTrack._refs, 'loading');
    }

    // Brief 120ms debounce avoids compiling shaders for skipped worlds on fast scroll flicks
    pending3DTimer = setTimeout(() => {
      pending3DTimer = null;
      const target = pending3DTrack;
      pending3DTrack = null;
      if (target && target._refs) mountWorld3D(target);
    }, 120);
  }

  // Real 3D Rocket Companion (rider.glb) — mounted ONLY while inside Act 2 Worlds
  let rocket3DMounted = false;
  let rocketUnmountTimer = null;

  function syncRocket3D(shouldBeActive) {
    if (!canLoad3D || !rocket3dHost) return;

    if (shouldBeActive) {
      if (rocketUnmountTimer) {
        clearTimeout(rocketUnmountTimer);
        rocketUnmountTimer = null;
      }
      if (rocket3DMounted) return;
      rocket3DMounted = true;
      ensureModelViewerScript();

      const mv = document.createElement('model-viewer');
      mv.setAttribute('src', 'assets/models/rider.glb');
      mv.setAttribute('alt', '');
      mv.setAttribute('disable-zoom', '');
      mv.setAttribute('disable-pan', '');
      mv.setAttribute('disable-tap', '');
      mv.setAttribute('interaction-prompt', 'none');
      mv.setAttribute('loading', 'eager');
      mv.setAttribute('tabindex', '-1');
      mv.setAttribute('shadow-intensity', '0');
      mv.setAttribute('tone-mapping', 'neutral');
      mv.setAttribute('exposure', '0.84');
      mv.setAttribute('camera-target', '0m 0.8m 0m');
      mv.setAttribute('camera-orbit', '42deg 74deg 6.3m');
      mv.setAttribute('min-camera-orbit', 'auto auto 1m');
      mv.setAttribute('max-camera-orbit', 'auto auto 20m');
      mv.setAttribute('field-of-view', '20deg');
      mv.setAttribute('min-field-of-view', '10deg');
      mv.setAttribute('max-field-of-view', '40deg');
      mv.setAttribute('animation-crossfade-duration', '350');

      mv.addEventListener(
        'load',
        () => {
          if (!rocket3DMounted || !mv.isConnected) return;
          if (Array.isArray(mv.availableAnimations) && mv.availableAnimations.includes('ride_idle')) {
            mv.animationName = 'ride_idle';
            mv.play();
          }
          requestAnimationFrame(() => {
            if (rocket3DMounted && mv.isConnected) rocket.classList.add('is-3d-ready');
          });
        },
        { once: true },
      );

      rocket3dHost.appendChild(mv);
    } else if (rocket3DMounted && !rocketUnmountTimer) {
      // Wait for opacity fade-out (380ms) before removing WebGL canvas cleanly from DOM
      rocketUnmountTimer = setTimeout(() => {
        rocketUnmountTimer = null;
        rocket3DMounted = false;
        rocket.classList.remove('is-3d-ready');
        const mv = rocket3dHost.querySelector('model-viewer');
        if (mv) {
          mv.removeAttribute('src');
          mv.remove();
        }
      }, 420);
    }
  }

  function hydrateWorldTrack(track, world, index) {
    if (track.dataset.hydrated === '1') return;
    track.dataset.hydrated = '1';

    const stageEl = track.querySelector('.world-stage');
    const inner = document.createElement('div');
    inner.className = 'world-inner';

    // Planet column
    const planetCol = document.createElement('aside');
    planetCol.className = 'planet-col';

    const pStage = document.createElement('div');
    pStage.className = 'planet-stage';
    pStage.dataset.model = world.model;
    pStage.dataset.poster = world.img;
    pStage.dataset.alt = `Planeta 3D de ${world.name}`;
    pStage.dataset.ambientClip = WORLD_AMBIENT_CLIP[world.key] || '';

    const ring = document.createElement('div');
    ring.className = 'orbit-ring';
    ring.setAttribute('aria-hidden', 'true');

    const loader = document.createElement('div');
    loader.className = 'planet-loader';
    loader.setAttribute('aria-hidden', 'true');
    const loaderRing = document.createElement('div');
    loaderRing.className = 'planet-loader-ring';
    loader.appendChild(loaderRing);

    const pImg = document.createElement('img');
    pImg.src = world.img;
    pImg.alt = `Planeta 3D de ${world.name}`;
    pImg.className = 'planet-fallback';
    pImg.decoding = 'async';

    pStage.append(ring, loader, pImg);

    const metaBar = document.createElement('div');
    metaBar.className = 'world-meta-bar';

    const counter = document.createElement('span');
    counter.className = 'world-counter';
    counter.textContent = `Mundo ${index + 1} de ${N}`;
    metaBar.appendChild(counter);

    let badge3d = null;
    let badgeLabel = null;
    badge3d = document.createElement('span');
    badge3d.className = 'world-3d-badge' + (canLoad3D ? '' : ' hint');
    const dot = document.createElement('span');
    dot.className = 'badge-dot';
    dot.setAttribute('aria-hidden', 'true');
    badgeLabel = document.createElement('span');
    if (canLoad3D) {
      badgeLabel.textContent = 'Vista 3D';
    } else if (!isHttpOrigin) {
      badgeLabel.textContent = '3D disponible en servidor local (http://localhost:8090)';
    } else {
      badgeLabel.textContent = 'Activa WebGL para vista 3D';
    }
    badge3d.append(dot, badgeLabel);
    metaBar.appendChild(badge3d);

    planetCol.append(pStage, metaBar);

    // Content column
    const contentCol = document.createElement('div');
    contentCol.className = 'world-content';

    const hdr = document.createElement('div');
    hdr.className = 'world-header';
    const h2 = document.createElement('h2');
    h2.textContent = world.name;
    const lead = document.createElement('p');
    lead.className = 'world-lead';
    lead.textContent = world.lead;
    hdr.append(h2, lead);

    const gViewport = document.createElement('div');
    gViewport.className = 'games-viewport';

    const gInner = document.createElement('div');
    gInner.className = 'games-scroll-inner';

    world.games.forEach((g, gi) => {
      const art = document.createElement('article');
      art.className = 'game-item' + (gi % 2 === 1 ? ' reverse' : '');

      const copy = document.createElement('div');
      copy.className = 'game-copy';
      const h3 = document.createElement('h3');
      h3.textContent = g.title;
      const p = document.createElement('p');
      p.textContent = g.desc;
      const tags = document.createElement('div');
      tags.className = 'game-tags';
      g.tags.forEach((t) => {
        const sp = document.createElement('span');
        sp.textContent = t;
        tags.appendChild(sp);
      });
      copy.append(h3, p, tags);

      const fig = document.createElement('figure');
      fig.className = 'game-media';
      const img = document.createElement('img');
      img.src = g.img;
      img.alt = g.title;
      img.loading = 'lazy';
      img.decoding = 'async';
      fig.appendChild(img);

      art.append(copy, fig);
      gInner.appendChild(art);
    });

    gViewport.appendChild(gInner);
    contentCol.append(hdr, gViewport);
    inner.append(planetCol, contentCol);
    stageEl.appendChild(inner);

    // Cache DOM refs for 60fps loop
    track._refs = { stageEl, planetCol, contentCol, pStage, gViewport, gInner, badge3d, badgeLabel };
  }

  function unmountWorldTrack(track) {
    if (track.dataset.hydrated !== '1') return;
    if (pending3DTrack === track && pending3DTimer) {
      clearTimeout(pending3DTimer);
      pending3DTimer = null;
      pending3DTrack = null;
    }
    unmountWorld3D(track);
    const stageEl = track.querySelector('.world-stage');
    if (stageEl) {
      stageEl.textContent = '';
      stageEl.style.visibility = 'hidden';
      stageEl.style.opacity = '0';
      stageEl.style.transform = 'none';
    }
    track._refs = null;
    track.dataset.hydrated = '0';
  }

  // Create lightweight empty tracks with ascending z-index so each world stacks OVER the previous one
  const worldTracks = WORLDS.map((w, i) => {
    const track = document.createElement('section');
    track.className = 'world-track' + (i % 2 === 1 ? ' flip' : '');
    track.id = `mundo-${w.id}`;
    track.dataset.side = i % 2 === 0 ? 'left' : 'right';
    track.style.zIndex = String(11 + i);

    const stageEl = document.createElement('div');
    stageEl.className = 'world-stage';
    stageEl.style.visibility = 'hidden';
    track.appendChild(stageEl);

    journeyRoot.appendChild(track);
    return track;
  });

  // -------------------------------------------------------
  // 2B. INTERACTIVE WORLD JOURNEY PAGINATOR (9 WORLDS + PADRES)
  // -------------------------------------------------------
  const PAGINATOR_TOTAL = N + 1; // 9 worlds + Zona de Padres
  const wpItems = [];
  let isJumpingToTarget = false;
  let jumpGuardTimer = null;

  function clearJumpGuard() {
    if (jumpGuardTimer) {
      clearTimeout(jumpGuardTimer);
      jumpGuardTimer = null;
    }
    isJumpingToTarget = false;
  }

  function jumpToWorldIndex(targetIndex) {
    if (jumpGuardTimer) clearTimeout(jumpGuardTimer);
    isJumpingToTarget = true;
    syncActiveWorld3D(null);
    syncRocket3D(false);

    if (targetIndex >= N) {
      // Final destination: Zona de Padres
      const top = Math.max(0, Math.round(curtainA.getBoundingClientRect().top + window.scrollY - 12));
      window.scrollTo({
        top,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    } else {
      const track = worldTracks[targetIndex];
      if (!track) return;
      if (window.innerWidth <= 820 || prefersReducedMotion) {
        track.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      } else {
        const trackTop = track.getBoundingClientRect().top + window.scrollY;
        const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
        // Settle right in the calm reading zone of the chosen world
        const settledY = Math.round(trackTop + scrollable * 0.48);
        window.scrollTo({ top: settledY, behavior: 'smooth' });
      }
    }

    jumpGuardTimer = setTimeout(clearJumpGuard, prefersReducedMotion ? 50 : 950);
  }

  if (wpNodesList) {
    WORLDS.forEach((w, i) => {
      const li = document.createElement('li');
      li.className = 'wp-node-item';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wp-node-btn';
      btn.setAttribute('aria-label', `Ir a Mundo ${i + 1}: ${w.name}`);

      const img = document.createElement('img');
      img.src = w.img;
      img.alt = '';
      img.decoding = 'async';
      img.draggable = false;

      const tip = document.createElement('span');
      tip.className = 'wp-tooltip';
      tip.setAttribute('aria-hidden', 'true');
      tip.textContent = `${i + 1}. ${w.name}`;

      btn.append(img, tip);
      btn.addEventListener('click', () => jumpToWorldIndex(i));

      li.appendChild(btn);
      wpNodesList.appendChild(li);
      wpItems.push({ li, btn });
    });

    // Final node: Zona de Padres
    const parentsLi = document.createElement('li');
    parentsLi.className = 'wp-node-item is-destination';

    const parentsBtn = document.createElement('button');
    parentsBtn.type = 'button';
    parentsBtn.className = 'wp-node-btn wp-node-parents';
    parentsBtn.setAttribute('aria-label', 'Ir a Zona de Padres');
    parentsBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' +
      '<path d="M9.5 11.8a1.9 1.9 0 0 1 2.5-1.1 1.9 1.9 0 0 1 2.5 1.1c0 1.9-2.5 3.6-2.5 3.6s-2.5-1.7-2.5-3.6z" fill="currentColor" stroke="none"/>' +
      '</svg>';

    const parentsTip = document.createElement('span');
    parentsTip.className = 'wp-tooltip';
    parentsTip.setAttribute('aria-hidden', 'true');
    parentsTip.textContent = 'Zona de Padres';

    parentsBtn.appendChild(parentsTip);
    parentsBtn.addEventListener('click', () => jumpToWorldIndex(N));

    parentsLi.appendChild(parentsBtn);
    wpNodesList.appendChild(parentsLi);
    wpItems.push({ li: parentsLi, btn: parentsBtn });
  }

  let smoothWpProgress = 0;
  let lastWpActiveIdx = -1;

  function computePaginatorTarget(vh) {
    const sy = window.scrollY;
    const parentsY = Math.max(0, curtainA.getBoundingClientRect().top + sy - 12);

    if (window.innerWidth > 820 && !prefersReducedMotion) {
      // Exact settled scroll positions for Worlds 1..9 + Padres (strictly monotonic)
      const anchors = worldTracks.map((track) => {
        const trackTop = track.getBoundingClientRect().top + sy;
        const scrollable = Math.max(1, track.offsetHeight - vh);
        return trackTop + scrollable * 0.48;
      });
      anchors.push(parentsY);

      if (sy <= anchors[0]) return 0;
      if (sy >= anchors[N]) return N;

      for (let i = 0; i < N; i++) {
        if (sy >= anchors[i] && sy <= anchors[i + 1]) {
          const span = Math.max(1, anchors[i + 1] - anchors[i]);
          return i + (sy - anchors[i]) / span;
        }
      }
      return 0;
    }

    // Mobile / reduced motion: continuous between each track top and Padres
    const anchors = worldTracks.map((track) => track.getBoundingClientRect().top + sy - vh * 0.25);
    anchors.push(parentsY);

    if (sy <= anchors[0]) return 0;
    if (sy >= anchors[N]) return N;

    for (let i = 0; i < N; i++) {
      if (sy >= anchors[i] && sy <= anchors[i + 1]) {
        const span = Math.max(1, anchors[i + 1] - anchors[i]);
        return i + (sy - anchors[i]) / span;
      }
    }
    return 0;
  }

  function updatePaginatorUI(prog) {
    if (!wpLineSolid || wpItems.length === 0) return;
    const clamped = Math.max(0, Math.min(PAGINATOR_TOTAL - 1, prog));
    const ratio = clamped / (PAGINATOR_TOTAL - 1);
    wpLineSolid.style.transform = `translateY(-50%) scaleX(${ratio.toFixed(4)})`;

    const activeIndex = Math.round(clamped);
    if (activeIndex !== lastWpActiveIdx) {
      lastWpActiveIdx = activeIndex;
      wpItems.forEach(({ li, btn }, idx) => {
        const isActive = idx === activeIndex;
        const isPassed = idx < activeIndex;
        li.classList.toggle('is-active', isActive);
        li.classList.toggle('is-passed', isPassed);
        if (isActive) {
          btn.setAttribute('aria-current', 'step');
          if (window.innerWidth <= 820 && worldPaginator) {
            li.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
          }
        } else {
          btn.removeAttribute('aria-current');
        }
      });
    }
  }

  // -------------------------------------------------------
  // 3. ULTRA-FAST 60 FPS SCROLL + PINNED WORLD + ROCKET ENGINE
  // -------------------------------------------------------
  let targetPos = 0;
  let smoothPos = 0;
  let heroFade = 0;
  let smoothHeroFade = 0;
  let isReturningTop = false;
  let mouseNX = 0;
  let mouseNY = 0;
  let smoothMX = 0;
  let smoothMY = 0;
  let activeIdx = 0;

  let rocketX = window.innerWidth * 0.72;
  let rocketY = window.innerHeight * 0.25;
  let prevRocketX = rocketX;
  let prevRocketY = rocketY;

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    mouseNX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseNY = (e.clientY / window.innerHeight - 0.5) * 2;

    const cn = heroNodes[activeIdx];
    if (cn && heroFade < 0.5) {
      const cr = cn.tilt.getBoundingClientRect();
      const inside =
        e.clientX >= cr.left &&
        e.clientX <= cr.right &&
        e.clientY >= cr.top &&
        e.clientY <= cr.bottom;
      if (inside) {
        cn.hoverRy = ((e.clientX - cr.left) / cr.width - 0.5) * 44;
        cn.hoverRx = -((e.clientY - cr.top) / cr.height - 0.5) * 28;
      } else {
        cn.hoverRx = 0;
        cn.hoverRy = 0;
      }
    }
  });

  function updateScrollTargets() {
    const sy = window.scrollY;
    const maxRunway = Math.max(1, runway.offsetHeight - heroSticky.offsetHeight);
    const rawProgress = Math.max(0, Math.min(1, sy / maxRunway));

    const carouselProgress = Math.min(1, rawProgress / 0.78);
    targetPos = carouselProgress * (N - 1);
    heroFade = Math.max(0, Math.min(1, (rawProgress - 0.78) / 0.22));

    // Show full navigation bar only once leaving the Hero into the Worlds; keep quick buttons in Hero
    const showTopbar = heroFade > 0.45;
    topbar.classList.toggle('shown', showTopbar);
    if (heroQuickBar) {
      heroQuickBar.classList.toggle('hidden', showTopbar);
    }

    const curtainTop = curtainA.getBoundingClientRect().top;
    const onLight = curtainTop < 72;
    topbar.classList.toggle('on-light', onLight);

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('shown', showTopbar);
      backToTopBtn.classList.toggle('on-light', curtainTop < window.innerHeight - 80);
    }

    if (worldPaginator) {
      worldPaginator.classList.toggle('shown', showTopbar);
      worldPaginator.classList.toggle('on-light', curtainTop < window.innerHeight - 72);
    }

    // Keep floating bottom controls parked cleanly ABOVE the footer so they never overlap it
    let footerLift = 0;
    if (siteFooter) {
      const footerTop = siteFooter.getBoundingClientRect().top;
      footerLift = Math.max(0, window.innerHeight - footerTop);
    }
    const liftVal = `${footerLift.toFixed(1)}px`;
    const atFooter = footerLift > 0;
    if (worldPaginator) {
      worldPaginator.style.setProperty('--footer-lift', liftVal);
      worldPaginator.classList.toggle('at-footer', atFooter);
    }
    if (backToTopBtn) {
      backToTopBtn.style.setProperty('--footer-lift', liftVal);
      backToTopBtn.classList.toggle('at-footer', atFooter);
    }

    if (isReturningTop && sy <= 24) {
      isReturningTop = false;
    }
  }

  // Floating Back-to-Top button: smooth flight back to Hero without compiling intermediate 3D worlds
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      isReturningTop = true;
      syncActiveWorld3D(null);
      syncRocket3D(false);
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  // Cancel fast-return / jump guard if user manually interrupts scroll
  const cancelReturnTop = () => {
    if (isReturningTop) isReturningTop = false;
    if (isJumpingToTarget) clearJumpGuard();
  };
  window.addEventListener('wheel', cancelReturnTop, { passive: true });
  window.addEventListener('touchstart', cancelReturnTop, { passive: true });

  // Smooth anchor jump to #mundos lands directly on World 1 fully entered and settled
  document.querySelectorAll('a[href="#mundos"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 820 || prefersReducedMotion) return;
      const firstTrack = worldTracks[0];
      if (!firstTrack) return;
      e.preventDefault();
      const trackTop = firstTrack.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, firstTrack.offsetHeight - window.innerHeight);
      const settledY = Math.round(trackTop + scrollable * 0.48);
      window.scrollTo({ top: settledY, behavior: 'smooth' });
    });
  });

  window.addEventListener('scroll', updateScrollTargets, { passive: true });
  updateScrollTargets();

  function mod(n, m) {
    return ((n % m) + m) % m;
  }

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function smoothstep(u) {
    return u * u * (3 - 2 * u);
  }

  // Cushioned curtain easing: gentle immediate start, max speed <= 0.86x scroll, feather-soft landing
  function easeCurtainRise(u) {
    const outQuad = 1 - (1 - u) * (1 - u);
    return 0.55 * outQuad + 0.45 * smoothstep(u);
  }

  let lastFrameTime = performance.now();

  function tick(now) {
    const t = now || performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (t - lastFrameTime) / 1000));
    lastFrameTime = t;

    const sy = window.scrollY;
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const isDesktopPinned = vw > 820;

    // Frame-rate independent damping (feels identical on 60Hz, 120Hz ProMotion & 144Hz)
    const carouselLerp = 1 - Math.exp(-7.5 * dt);
    const mouseLerp = 1 - Math.exp(-5.0 * dt);
    const worldLerp = 1 - Math.exp(-5.5 * dt);
    const rocketLerp = 1 - Math.exp(-5.5 * dt);

    smoothPos += (targetPos - smoothPos) * carouselLerp;
    smoothHeroFade += (heroFade - smoothHeroFade) * worldLerp;
    smoothMX += (mouseNX - smoothMX) * mouseLerp;
    smoothMY += (mouseNY - smoothMY) * mouseLerp;

    // A) Lightweight Sky & Side-to-Side Clouds
    if (!prefersReducedMotion) {
      if (skyHeroGlow) {
        skyHeroGlow.style.opacity = String(Math.max(0.22, 1 - smoothHeroFade * 0.72).toFixed(3));
      }
      skyTexture.style.transform = `translate3d(${(smoothMX * -14).toFixed(1)}px, ${(smoothMY * -8).toFixed(1)}px, 0)`;

      const driftFar = Math.sin(t * 0.00028) * 16;
      const driftMid = Math.cos(t * 0.00038) * 24;
      const driftFront = Math.sin(t * 0.00048) * 30 + Math.sin(sy * 0.0014) * 24;

      clFar.style.transform = `translate3d(${(smoothMX * -28 + driftFar).toFixed(1)}px, ${(smoothMY * -12).toFixed(1)}px, 0)`;
      clMid.style.transform = `translate3d(${(smoothMX * -16 + driftMid).toFixed(1)}px, ${(smoothMY * -7).toFixed(1)}px, 0)`;
      clFront.style.transform = `translate3d(${(smoothMX * -10 + driftFront).toFixed(1)}px, 0, 0)`;
    }

    // B) Hero Carousel (ONLY compute & keep GPU-visible when Hero is active!)
    if (smoothHeroFade < 0.992) {
      heroLayer.style.visibility = 'visible';
      if (smoothHeroFade > 0.002) {
        const f = smoothstep(clamp01(smoothHeroFade));
        heroLayer.style.opacity = String(Math.max(0, 1 - f).toFixed(3));
        heroLayer.style.transform = `translate3d(0, ${(-f * 52).toFixed(1)}px, 0)`;
      } else {
        heroLayer.style.opacity = '1';
        heroLayer.style.transform = 'none';
      }

      const spacing = vw < 640 ? vw * 0.52 : Math.min(360, vw * 0.31);
      let closestDist = 999;
      let closestI = 0;

      for (let i = 0; i < N; i++) {
        const d = mod(i - smoothPos + N / 2, N) - N / 2;
        const absD = Math.abs(d);
        if (absD < closestDist) {
          closestDist = absD;
          closestI = i;
        }

        const scale = Math.max(0.44, 1.2 - absD * 0.28);
        const opacity = Math.max(0, 1 - absD * 0.32);
        const zIndex = Math.round(50 - absD * 10);

        const pFactor = 12 + absD * 26;
        const x = d * spacing + smoothMX * -pFactor;
        const y = absD * absD * 10 + smoothMY * -(pFactor * 0.45) - 6;

        const node = heroNodes[i];
        node.el.style.zIndex = String(zIndex);
        node.el.style.opacity = opacity.toFixed(3);
        node.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;

        if (i !== closestI) {
          node.hoverRx = 0;
          node.hoverRy = 0;
        }
        node.tilt.style.transform = `rotateY(${node.hoverRy.toFixed(1)}deg) rotateX(${node.hoverRx.toFixed(1)}deg)`;
      }

      if (closestI !== activeIdx) {
        activeIdx = closestI;
        worldNameEl.textContent = WORLDS[activeIdx].name;
        dots.forEach((dt, idx) => dt.classList.toggle('on', idx === activeIdx));
      }
    } else {
      heroLayer.style.opacity = '0';
      heroLayer.style.visibility = 'hidden';
    }

    // C) Virtualized Pinned Curtain Worlds with Cushioned Scroll-Driven Entrance & Split Exit:
    // Each world pins at top: 0 BEFORE becoming visible, then glides gently upward via
    // eased translate3d + frame-rate-independent damping — never slamming in at 1:1 scroll speed!
    let activeTrack = null;
    let bestProgressDist = Infinity;
    let desired3DTrack = null;
    let best3DScore = Infinity;

    for (let i = 0; i < N; i++) {
      const track = worldTracks[i];
      const rect = track.getBoundingClientRect();

      if (isDesktopPinned && !prefersReducedMotion) {
        // Free offscreen worlds well outside active window
        if (rect.bottom < -120 || rect.top > vh * 0.65) {
          unmountWorldTrack(track);
          track._smoothP = undefined;
          continue;
        }

        const scrollable = Math.max(1, track.offsetHeight - vh);
        const rawP = clamp01(-rect.top / scrollable);

        // Pre-hydrate slightly ahead of top=0 so images are decoded with zero frame drop
        if (!track._refs) hydrateWorldTrack(track, WORLDS[i], i);

        // Initialize smoothly so a fast flick into a world glides from 0 instead of popping
        if (track._smoothP === undefined) {
          track._smoothP = rawP < 0.25 ? 0 : rawP;
        } else {
          track._smoothP += (rawP - track._smoothP) * worldLerp;
        }

        const p = track._smoothP;
        const { stageEl, planetCol, contentCol, pStage, gViewport, gInner } = track._refs;

        // Hidden until track actually reaches top=0 (pinned) and begins its eased rise
        if (p <= 0.0015 && rawP <= 0.0005) {
          unmountWorld3D(track);
          stageEl.style.visibility = 'hidden';
          stageEl.style.opacity = '0';
          stageEl.style.transform = 'none';
          continue;
        }

        // Phase 3: Split & fade exit (p: 0.68 -> 0.94, leaving a 6% sticky safety buffer before unstick)
        const exitU = clamp01((p - 0.68) / 0.26);
        const exitEased = smoothstep(exitU);

        // Once completely faded out, destroy DOM immediately so nothing lingers behind the next curtain
        if (exitEased >= 0.996 && rawP >= 0.94) {
          unmountWorldTrack(track);
          continue;
        }

        // Phase 1: Cushioned curtain entrance (p: 0.00 -> 0.42 => ~143vh of scroll for ~92vh of lift)
        const enterU = clamp01(p / 0.42);
        const enterEased = easeCurtainRise(enterU);
        const enterOpacity = smoothstep(clamp01(enterU / 0.52));

        // Phase 2: Calm reading & gentle internal games scroll (p: 0.46 -> 0.64)
        const readP = clamp01((p - 0.46) / 0.18);
        const maxTextScroll = Math.max(0, gInner.scrollHeight - gViewport.clientHeight);
        gViewport.classList.toggle('has-overflow', maxTextScroll > 4);
        gInner.style.transform =
          maxTextScroll > 4 ? `translate3d(0, ${(-readP * maxTextScroll).toFixed(1)}px, 0)` : 'none';

        const sideDir = track.dataset.side === 'left' ? -1 : 1;
        const enterLiftY = (1 - enterEased) * (vh * 0.92);
        // If user flicks past sticky end while damping catches up, keep stage visually pinned at top: 0
        const unstickPinFix = rect.top < -scrollable ? -rect.top - scrollable : 0;
        const stageTranslateY = enterLiftY + unstickPinFix;
        const contentLagY = (1 - enterEased) * 38;
        const splitX = exitEased * Math.min(185, vw * 0.145);
        const recedeScale = 1 - exitEased * 0.035;
        const fadeOut = Math.max(0, 1 - exitEased);

        // Unified opacity on stageEl only (avoids double-multiplying fadeOut² on children!)
        const stageOpacity = Math.min(enterOpacity, fadeOut);

        stageEl.style.visibility = 'visible';
        stageEl.style.opacity = stageOpacity.toFixed(3);
        stageEl.style.transform =
          stageTranslateY > 0.2 ? `translate3d(0, ${stageTranslateY.toFixed(1)}px, 0)` : 'none';

        planetCol.style.transform = `translate3d(${(sideDir * splitX).toFixed(1)}px, ${contentLagY.toFixed(1)}px, 0) scale(${recedeScale.toFixed(4)})`;
        planetCol.style.opacity = '1';

        contentCol.style.transform = `translate3d(${(-sideDir * splitX).toFixed(1)}px, ${(contentLagY * 1.15).toFixed(1)}px, 0) scale(${recedeScale.toFixed(4)})`;
        contentCol.style.opacity = '1';

        const rotZ = Math.sin(readP * Math.PI * 2) * 3.2;
        const shiftY = Math.cos(readP * Math.PI * 2) * 8;
        pStage.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) rotate(${rotZ.toFixed(2)}deg)`;

        if (stageOpacity > 0.25 && Math.abs(p - 0.56) < bestProgressDist) {
          bestProgressDist = Math.abs(p - 0.56);
          activeTrack = track;
        }

        // Only mount real 3D .glb for the dominant visible world (unmounted as soon as it starts exiting > 60%)
        if (stageOpacity > 0.14 && exitEased < 0.6) {
          const score = Math.abs(p - 0.52);
          if (score < best3DScore) {
            best3DScore = score;
            desired3DTrack = track;
          }
        }
      } else {
        // Mobile / reduced-motion: natural vertical flow with lazy hydration
        if (rect.bottom < -300 || rect.top > vh + 300) {
          unmountWorldTrack(track);
          track._smoothP = undefined;
          continue;
        }
        if (!track._refs) hydrateWorldTrack(track, WORLDS[i], i);
        const { stageEl, planetCol, contentCol, pStage, gInner } = track._refs;
        stageEl.style.visibility = 'visible';
        stageEl.style.opacity = '1';
        stageEl.style.transform = 'none';
        planetCol.style.transform = 'none';
        planetCol.style.opacity = '1';
        contentCol.style.transform = 'none';
        contentCol.style.opacity = '1';
        pStage.style.transform = 'none';
        gInner.style.transform = 'none';

        const centerDist = Math.abs((rect.top + rect.bottom) * 0.5 - vh * 0.5);
        if (Math.abs(rect.top) < bestProgressDist) {
          bestProgressDist = Math.abs(rect.top);
          activeTrack = track;
        }
        if (rect.top < vh * 0.8 && rect.bottom > vh * 0.2 && centerDist < best3DScore) {
          best3DScore = centerDist;
          desired3DTrack = track;
        }
      }
    }

    // D) Global 3D Rocket Companion + Strict On-Screen 3D Sync
    const curtainTop = curtainA.getBoundingClientRect().top;
    // Also unmount active world 3D if Curtain A covers viewport or flying smoothly back to top / jumping
    if (curtainTop < vh * 0.18 || isReturningTop || isJumpingToTarget) {
      desired3DTrack = null;
    }
    syncActiveWorld3D(desired3DTrack);

    // Update Interactive World Journey Paginator dashed-to-solid path
    if (worldPaginator && wpItems.length > 0) {
      const wpTarget = computePaginatorTarget(vh);
      smoothWpProgress += (wpTarget - smoothWpProgress) * (1 - Math.exp(-8.5 * dt));
      updatePaginatorUI(smoothWpProgress);
    }

    const inJourney = heroFade > 0.35 && curtainTop > vh * 0.35;
    const rocketVisible = inJourney && !prefersReducedMotion && !isReturningTop && !isJumpingToTarget;
    rocket.classList.toggle('visible', rocketVisible);
    syncRocket3D(rocketVisible);

    if (inJourney && activeTrack && !prefersReducedMotion) {
      const rect = activeTrack.getBoundingClientRect();
      const localP = clamp01(-rect.top / Math.max(1, activeTrack.offsetHeight - vh));
      const side = activeTrack.dataset.side;
      const baseOrbitX = side === 'left' ? vw * 0.14 : vw * 0.78;
      const angle = localP * Math.PI * 1.5;
      const targetRX = baseOrbitX + Math.cos(angle) * Math.min(85, vw * 0.07);
      const targetRY = vh * 0.24 + Math.sin(angle) * 65 + localP * 80;

      prevRocketX = rocketX;
      prevRocketY = rocketY;
      rocketX += (targetRX - rocketX) * rocketLerp;
      rocketY += (targetRY - rocketY) * rocketLerp;

      const vx = rocketX - prevRocketX;
      const vy = rocketY - prevRocketY;
      const bank = Math.max(-26, Math.min(26, vx * 1.5)) + Math.max(-12, Math.min(12, vy * 0.35));
      const flipX = vx < -0.35 ? -1 : 1;

      rocket.style.transform = `translate3d(${rocketX.toFixed(1)}px, ${rocketY.toFixed(1)}px, 0) scaleX(${flipX}) rotate(${bank.toFixed(1)}deg)`;
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);

  // -------------------------------------------------------
  // 4. DYSLEXIA-FRIENDLY READING MODE TOGGLE
  // -------------------------------------------------------
  const dysBtn = document.getElementById('dyslexia-toggle');
  if (dysBtn) {
    dysBtn.addEventListener('click', () => {
      const enabled = document.body.classList.toggle('dyslexia-mode');
      dysBtn.setAttribute('aria-pressed', String(enabled));
      dysBtn.textContent = enabled ? '✓ Lectura amigable' : 'Aa Lectura amigable';
    });
  }

  // -------------------------------------------------------
  // 4B. MOBILE NAVIGATION PANEL
  // -------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavPanel = document.getElementById('mobile-nav-panel');
  if (mobileMenuBtn && mobileNavPanel) {
    const closeMobileMenu = () => {
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileMenuBtn.setAttribute('aria-label', 'Abrir menú de navegación');
      mobileNavPanel.hidden = true;
    };

    mobileMenuBtn.addEventListener('click', () => {
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeMobileMenu();
      } else {
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
        mobileMenuBtn.setAttribute('aria-label', 'Cerrar menú de navegación');
        mobileNavPanel.hidden = false;
      }
    });

    mobileNavPanel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenuBtn.getAttribute('aria-expanded') === 'true') {
        closeMobileMenu();
        mobileMenuBtn.focus();
      }
    });
  }

  // -------------------------------------------------------
  // 5. INTERACTIVE TABLET VIDEO + LIVE PARENT CONSOLE SYNC
  // -------------------------------------------------------
  const DEMO_SCENES = [
    {
      videoStart: 0.0,
      game: 'Cuentos con Retos',
      world: 'Comprensión Lectora · Hoy',
      prompt: 'Pasando páginas · Comprensión guiada',
      img: 'assets/games/reading-1.jpg',
      lucia: { time: '14s', streak: '8 / 9', sigLabel: 'Ritmo lector', sigVal: 'Estable', expert: 78, peers: 71, child: 84 },
      mateo: { time: '11s', streak: '9 / 10', sigLabel: 'Comprensión', sigVal: 'Muy alta', expert: 80, peers: 74, child: 88 },
    },
    {
      videoStart: 13.5,
      game: 'Ajedrez Guiado',
      world: 'Club de Juegos de Mesa · Hoy',
      prompt: 'Estrategia en tablero · Pistas visuales',
      img: 'assets/games/boardgames-1.jpg',
      lucia: { time: '22s', streak: '6 / 7', sigLabel: 'Anticipación', sigVal: 'En progreso', expert: 72, peers: 66, child: 76 },
      mateo: { time: '15s', streak: '9 / 10', sigLabel: 'Estrategia', sigVal: 'Sólida', expert: 76, peers: 70, child: 89 },
    },
    {
      videoStart: 21.1,
      game: 'Piano Mágico',
      world: 'Música y Estudio DJ · Hoy',
      prompt: 'Tocando notas guiadas · Tempo suave',
      img: 'assets/games/music-1.jpg',
      lucia: { time: '19s', streak: '12 / 14', sigLabel: 'Coordinación', sigVal: 'Fluida', expert: 75, peers: 69, child: 81 },
      mateo: { time: '16s', streak: '14 / 15', sigLabel: 'Sentido ritmo', sigVal: 'Alto', expert: 78, peers: 72, child: 86 },
    },
    {
      videoStart: 29.5,
      game: 'Laberinto del Bosque',
      world: 'Juegos de Lógica · Hoy',
      prompt: 'Planificación de rutas · Pensamiento espacial',
      img: 'assets/games/logic-1.jpg',
      lucia: { time: '17s', streak: '7 / 8', sigLabel: 'Planificación', sigVal: 'Constante', expert: 74, peers: 68, child: 80 },
      mateo: { time: '12s', streak: '10 / 10', sigLabel: 'Deducción', sigVal: 'Muy alta', expert: 79, peers: 73, child: 90 },
    },
    {
      videoStart: 36.4,
      game: 'Sopa de Letras',
      world: 'Lectoescritura · Hoy',
      prompt: 'Búsqueda de palabras · Atención visual',
      img: 'assets/games/literacy-1.jpg',
      lucia: { time: '13s', streak: '9 / 10', sigLabel: 'Señal b/d/p/q', sigVal: 'Estable', expert: 78, peers: 71, child: 85 },
      mateo: { time: '10s', streak: '10 / 10', sigLabel: 'Fonética', sigVal: 'Afianzada', expert: 82, peers: 76, child: 91 },
    },
  ];

  const tabletScreen = document.getElementById('tablet-screen');
  const tabletVideo = document.getElementById('tablet-demo-video');
  const tabletImg = document.getElementById('tablet-preview-img');
  const hudStepBtns = document.querySelectorAll('.hud-step');
  const childBtns = document.querySelectorAll('.child-tab[data-child]');
  const telTime = document.getElementById('tel-time');
  const telStreak = document.getElementById('tel-streak');
  const telSigLabel = document.getElementById('tel-signal-label');
  const telSigVal = document.getElementById('tel-signal-val');
  const layersWorldTag = document.getElementById('layers-world-tag');
  const labelChildBar = document.getElementById('label-child-bar');
  const barExpert = document.getElementById('bar-expert');
  const barPeers = document.getElementById('bar-peers');
  const barChild = document.getElementById('bar-child');
  const valExpert = document.getElementById('val-expert');
  const valPeers = document.getElementById('val-peers');
  const valChild = document.getElementById('val-child');
  const consoleStatus = document.getElementById('console-status');
  const btnDemoPdf = document.getElementById('btn-demo-pdf');

  let currentSceneIdx = 0;
  let currentChild = 'lucia';
  let sceneAutoTimer = null;
  let videoReady = false;

  function renderConsoleSync(animateImg) {
    const scene = DEMO_SCENES[currentSceneIdx];
    const data = scene[currentChild];
    if (!scene || !data) return;

    if (!videoReady && tabletImg && tabletImg.getAttribute('src') !== scene.img) {
      if (animateImg && tabletScreen) {
        tabletScreen.classList.add('is-switching');
        setTimeout(() => {
          tabletImg.src = scene.img;
          tabletScreen.classList.remove('is-switching');
        }, 160);
      } else {
        tabletImg.src = scene.img;
      }
    }

    hudStepBtns.forEach((btn, idx) => {
      const on = idx === currentSceneIdx;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', String(on));
    });

    if (telTime) telTime.textContent = data.time;
    if (telStreak) telStreak.textContent = data.streak;
    if (telSigLabel) telSigLabel.textContent = data.sigLabel;
    if (telSigVal) telSigVal.textContent = data.sigVal;
    if (layersWorldTag) layersWorldTag.textContent = scene.world;
    if (labelChildBar) {
      labelChildBar.textContent = currentChild === 'lucia' ? '3. Media de Lucía' : '3. Media de Mateo';
    }
    if (barExpert) barExpert.style.width = `${data.expert}%`;
    if (barPeers) barPeers.style.width = `${data.peers}%`;
    if (barChild) barChild.style.width = `${data.child}%`;
    if (valExpert) valExpert.textContent = `${data.expert}%`;
    if (valPeers) valPeers.textContent = `${data.peers}%`;
    if (valChild) valChild.textContent = `${data.child}%`;
  }

  function startSceneAutoCycle() {
    if (prefersReducedMotion || videoReady) return;
    if (sceneAutoTimer) clearInterval(sceneAutoTimer);
    sceneAutoTimer = setInterval(() => {
      currentSceneIdx = (currentSceneIdx + 1) % DEMO_SCENES.length;
      renderConsoleSync(true);
    }, 4500);
  }

  function updateChapterProgress() {
    if (!videoReady || !tabletVideo) return;
    const totalDur = tabletVideo.duration || 45.72;
    const t = tabletVideo.currentTime || 0;

    let active = 0;
    for (let i = DEMO_SCENES.length - 1; i >= 0; i--) {
      if (t >= DEMO_SCENES[i].videoStart) {
        active = i;
        break;
      }
    }

    if (active !== currentSceneIdx) {
      currentSceneIdx = active;
      renderConsoleSync(false);
    }

    hudStepBtns.forEach((btn, idx) => {
      const start = DEMO_SCENES[idx].videoStart;
      const end = idx < DEMO_SCENES.length - 1 ? DEMO_SCENES[idx + 1].videoStart : totalDur;
      let p = 0;
      if (idx === active) {
        p = clamp01((t - start) / Math.max(0.1, end - start));
      }
      btn.style.setProperty('--prog', p.toFixed(4));
    });

    if (!tabletVideo.paused && !tabletVideo.ended) {
      requestAnimationFrame(updateChapterProgress);
    }
  }

  if (tabletVideo && tabletScreen) {
    const activateVideo = () => {
      videoReady = true;
      if (sceneAutoTimer) {
        clearInterval(sceneAutoTimer);
        sceneAutoTimer = null;
      }
      tabletScreen.classList.add('has-video');
      if (prefersReducedMotion) {
        tabletVideo.pause();
      } else {
        tabletVideo.play().then(() => requestAnimationFrame(updateChapterProgress)).catch(() => {});
      }
    };

    if (tabletVideo.readyState >= 2) {
      activateVideo();
    } else {
      tabletVideo.addEventListener('loadeddata', activateVideo, { once: true });
    }

    tabletVideo.addEventListener('play', () => requestAnimationFrame(updateChapterProgress));
    tabletVideo.addEventListener('timeupdate', updateChapterProgress);
  }

  hudStepBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentSceneIdx = Number(btn.dataset.step) || 0;
      if (videoReady && tabletVideo) {
        tabletVideo.currentTime = DEMO_SCENES[currentSceneIdx].videoStart + 0.05;
        if (!prefersReducedMotion) tabletVideo.play().catch(() => {});
      } else {
        startSceneAutoCycle();
      }
      renderConsoleSync(true);
    });
  });

  childBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentChild = btn.dataset.child === 'mateo' ? 'mateo' : 'lucia';
      childBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      renderConsoleSync(false);
    });
  });

  if (btnDemoPdf && consoleStatus) {
    btnDemoPdf.addEventListener('click', () => {
      const childName = currentChild === 'lucia' ? 'Lucía' : 'Mateo';
      consoleStatus.textContent = `Informe PDF de ${childName} listo para imprimir desde el Panel de Padres.`;
    });
  }

  renderConsoleSync(false);
  startSceneAutoCycle();

  // OAuth Google / Apple preview feedback
  const oauthStatus = document.getElementById('oauth-status');
  document.querySelectorAll('.btn-oauth[data-provider]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (oauthStatus) {
        oauthStatus.textContent = `Acceso con ${btn.dataset.provider} listo para conectar al flujo de inicio de sesión.`;
      }
    });
  });

  // -------------------------------------------------------
  // 6. CLIENT-SIDE FORM VALIDATION (CONTACT / DEMO)
  // -------------------------------------------------------
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }

  const cntForm = document.getElementById('contacto');
  if (cntForm) {
    cntForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = cntForm.elements.name.value.trim();
      const email = cntForm.elements.email.value.trim();
      const msg = cntForm.elements.message.value.trim();
      const status = document.getElementById('cnt-status');

      let ok = true;
      setError('err-cnt-name', '');
      setError('err-cnt-email', '');
      setError('err-cnt-message', '');
      status.textContent = '';

      if (name.length < 2) {
        setError('err-cnt-name', 'Indica tu nombre o el nombre del centro.');
        ok = false;
      }
      if (!emailRegex.test(email)) {
        setError('err-cnt-email', 'Introduce un correo electrónico válido.');
        ok = false;
      }
      if (msg.length < 10) {
        setError('err-cnt-message', 'Cuéntanos un poco más (mínimo 10 caracteres).');
        ok = false;
      }
      if (!ok) return;

      if (!window.StepMindAPI) {
        status.textContent = 'Consulta validada en cliente.';
        cntForm.reset();
        return;
      }

      status.textContent = 'Enviando consulta al servidor...';
      try {
        const res = await window.StepMindAPI.post(window.StepMindAPI.ENDPOINTS.contact, {
          name,
          email,
          subject: 'Consulta desde portada StepMind',
          roleType: 'familia',
          message: msg,
          sourcePage: 'index',
        });
        if (res.ok) {
          status.textContent = res.data.message || 'Mensaje enviado correctamente.';
          cntForm.reset();
        } else {
          status.textContent = res.data.error || 'No se pudo enviar la consulta.';
        }
      } catch (_) {
        status.textContent = 'Error de conexión con el servidor.';
      }
    });
  }
})();
