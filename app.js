/* ==========================================================================
   Cruzzanna Hernandez | Portfolio v4 Interactivity
   - Drafting Paper / Charcoal Ink Day & Night toggle (?theme=dark supported)
   - Live 12-hour Los Angeles PT clock
   - Full-Width Borderless Apple Watch Honeycomb App Cluster
   - Interactive Boogie Stencil <-> Real Photo Easter Egg
   - Accessible Slide-Over Case Study Reader (keyboard + Prev/Next)
   - 1-click Copy Email & Mobile Menu
   ========================================================================== */

(function () {
  'use strict';

  var DEFAULT_SKILL_DETAIL = {
    tag: 'Core KPIs',
    copy: 'CTR, CPC, VCR, CPVC, ThruPlay, Impressions, ER, VVR, Brand Lift Studies & cross-pillar testing.'
  };

  function adsManagerNote(platform) {
    return {
      tag: platform + ' Ads Manager',
      copy:
        'Well-versed in ' +
        platform +
        ' Ads Manager for end-to-end Hulu & Disney+ paid social: full-funnel planning, 50+ format trafficking & QA, $2M avg. pacing, beta ad product testing, and live sports tentpoles.'
    };
  }

  var APP_DETAILS = {
    meta: adsManagerNote('Meta'),
    tiktok: adsManagerNote('TikTok'),
    snapchat: adsManagerNote('Snapchat'),
    pinterest: adsManagerNote('Pinterest'),
    reddit: adsManagerNote('Reddit'),
    x: adsManagerNote('X'),
    linkedin: adsManagerNote('LinkedIn'),
    discord: {
      tag: 'Discord · Partner Media',
      copy: 'Partner directly with Discord on managed interactive formats like Video Quests, coordinating required creative assets and launch deliverables.'
    },
    airtable: {
      tag: 'Airtable · Measurement Hub',
      copy: 'Central measurement hub: create a tracking profile for every tested show, update live status mid-flight, and log final post-campaign performance to make strategic recommendations for future campaigns.'
    },
    salesforce: {
      tag: 'Salesforce · CRM',
      copy: 'Managed 50+ daily Season Ticket Member touchpoints, account resolution, and renewal feedback for the LA Chargers.'
    },
    excel: {
      tag: 'Microsoft Excel · Reporting',
      copy: 'Budget pacing models across $2M average flights, genre benchmarking, and weekly and ad hoc reporting pulls.'
    },
    sheets: {
      tag: 'Google Sheets · Workspace',
      copy: 'Live campaign pacing trackers, launch QA checklists, and cross-functional KPI scorecards.'
    },
    slides: {
      tag: 'Google Slides · Reporting',
      copy: 'Build post-campaign wrap decks in Google Slides covering post-campaign analysis, KPI takeaways, and influencer performance reports.'
    },
    docs: {
      tag: 'Google Docs · Workspace',
      copy: 'Campaign launch briefs, beta ad product test plans, creative spec sign-offs, and cross-team run-of-show documentation.'
    },
    chatgpt: {
      tag: 'ChatGPT · Personal AI',
      copy: 'Independent personal project: prompt architecture, structured writing workflows, and Career OS rubric design.'
    },
    gemini: {
      tag: 'Gemini · Personal AI',
      copy: 'Independent personal project: research synthesis, watchlist monitoring, and multi-agent workflow testing.'
    },
    claude: {
      tag: 'Claude · Personal AI',
      copy: 'Independent personal project: resume QA gates, structured editing workflows, and system documentation.'
    },
    t3: {
      tag: 'T3 Code · Personal AI',
      copy: 'Independent personal project: orchestrated a 4-agent Career Operations System with daily sourcing and 4:00 PM PT Gmail tracking.'
    },
    github: {
      tag: 'GitHub · Personal Projects',
      copy: 'Independent personal projects: version control and GitHub Pages hosting for my portfolio and Career OS workflows.'
    }
  };

  var CASE_ORDER = ['publicis', 'chargers', 'clippers', 'ai-ops'];

  var CASE_STUDIES = {
    publicis: {
      index: '01',
      shortTitle: 'Hulu & Disney+ Paid Social',
      kicker: '01 / Publicis Media (Client: Hulu & Disney+)',
      title: 'Hulu & Disney+ Paid Social & Live Sports',
      subtitle: 'Campaign Manager | Client: Hulu & Disney+ · June 2025 – Present · Burbank, CA',
      notice: '',
      mediaType: 'image-and-specimen',
      imageSrc: 'assets/publicis_ads.jpg',
      imageAlt: 'Live Hulu and Disney+ paid social ad formats across Snapchat, TikTok, Reddit, and social feeds',
      imageCaption: 'Selected live in-market paid social ad formats and beta units across Snapchat, TikTok, Reddit, and Hulu / Disney+ campaigns.',
      specimenHead: ['Campaign Scope', '8 Platforms'],
      specimenRows: [
        ['Platforms (8)', 'Meta, TikTok, Snapchat, Pinterest, Reddit, X, LinkedIn, Discord'],
        ['Live Sports', 'Monday Night Football, College Football, NBA on Christmas Day'],
        ['Execution', '50+ ad formats QA\u2019d, 6+ beta partners, influencer paid amplification'],
        ['Reporting', 'Weekly and ad hoc reporting, post-campaign wrap decks in Google Slides']
      ],
      specimenFoot: 'Measurement: Brand Lift Studies, cross-pillar testing, CTR, CPC, VCR, CPVC, ThruPlay',
      stats: [
        { val: '$2M', lbl: 'Avg. campaign budgets' },
        { val: '8', lbl: 'Paid social platforms' },
        { val: '40+', lbl: 'Brand & Originals releases' },
        { val: '50+', lbl: 'Ad formats QA\u2019d' }
      ],
      challenge:
        'Launching 40+ Hulu and Disney+ Brand and Originals releases alongside evergreen Subscriber Acquisition and marquee live sports tentpoles, including Monday Night Football, College Football, and NBA on Christmas Day, demands disciplined cross-platform planning, clean high-volume ad trafficking, and full-delivery pacing across eight distinct social environments.',
      role:
        'As Campaign Manager for Hulu & Disney+ at Publicis Media, I own end-to-end paid social planning and execution: translating briefs into multi-platform plans, allocating $2M average budgets, selecting best-fit ad formats, leading 50+ format trafficking and QA, evaluating and launching beta ad products with 6+ platform partners, coordinating measurement studies, and producing weekly and ad hoc reporting plus post-campaign wrap decks in Google Slides.',
      execution: [
        '<strong>Multi-Platform Planning &amp; Budget Pacing:</strong> Allocate $2M average budgets across 8 social platforms (Meta, TikTok, Snapchat, Pinterest, Reddit, X, LinkedIn, Discord), pacing live delivery to hit full delivery and shifting spend mid-flight across audiences and placements based on efficiency.',
        '<strong>50+ Format Ad Trafficking &amp; QA:</strong> Build, configure, and QA high-volume campaigns across 50+ ad formats while managing creative assets, copy deliverables, and partner approvals ahead of launch.',
        '<strong>Beta Ad Product Launches (6+ Partners):</strong> Work with 6+ social platform partners during campaign planning to evaluate beta ad products, secure pre-launch approval, test in-market, and report results to inform future adoption.',
        '<strong>Influencer Paid Amplification &amp; Genre Benchmarking:</strong> Partner with Hulu Marketing, Creative, Influencer, Analytics, Strategy, and Platform teams to boost influencer assets alongside standard promo creative and benchmark performance by genre.',
        '<strong>Measurement &amp; Reporting:</strong> Coordinate Brand Lift Studies and cross-pillar testing; pull platform performance data (CTR, CPC, VCR, CPVC, ThruPlay, impressions, ER, VVR) for weekly and ad hoc reporting and post-campaign wrap decks in Google Slides.'
      ],
      impact:
        'Scaled paid social execution across 40+ Brand and Originals releases, evergreen Subscriber Acquisition, and major Disney+ live sports events across 8 social platforms, maintaining clean QA across 50+ ad formats, piloting approved beta products with 6+ partners, and delivering clear post-campaign wrap decks in Google Slides to guide upcoming launches.'
    },

    chargers: {
      index: '02',
      shortTitle: 'LA Chargers Member Gifting',
      kicker: '02 / Los Angeles Chargers (NFL)',
      title: '45,000+ Season Ticket Member Gifting & Events',
      subtitle: 'Membership Associate · Oct 2023 – June 2025 · Los Angeles, CA',
      notice: '',
      mediaType: 'gallery',
      gallery: [
        {
          src: 'assets/chargers_sofi_solo.webp',
          alt: 'Cruzzanna Hernandez in a Los Angeles Chargers blazer overlooking the SoFi Stadium NFL field',
          pos: '50% 38%',
          caption: 'Game-day Season Ticket Member operations overlooking the field at SoFi Stadium.'
        },
        {
          src: 'assets/chargers_event_team.webp',
          alt: 'Cruzzanna Hernandez on-site with the Los Angeles Chargers event team',
          pos: '50% 62%',
          caption: 'On-site with the Chargers event team running exclusive Season Ticket Member events.'
        }
      ],
      stats: [
        { val: '45,000+', lbl: 'STM gift rollout' },
        { val: '90%', lbl: '2024 renewal rate' },
        { val: '5', lbl: 'Exclusive STM events' },
        { val: '50+', lbl: 'Daily CRM touchpoints' }
      ],
      challenge:
        'Retaining 45,000+ NFL Season Ticket Members in a crowded Los Angeles sports market requires memorable member touchpoints, smooth on-site event logistics, and responsive account communication through the season and renewal window.',
      role:
        'As Membership Associate with the Los Angeles Chargers, I partnered with product and merchandising teams to benchmark NFL gifting and pitch the annual Season Ticket Member gift, coordinated outreach and on-site logistics across 5 exclusive STM events, and managed high-volume Salesforce CRM communications.',
      execution: [
        '<strong>NFL Gifting Benchmarking &amp; Pitch:</strong> Researched gifting programs across the NFL with product and merchandising teams, then conceptualized and pitched the annual Season Ticket Member gift.',
        '<strong>45,000+ Member Rollout Logistics:</strong> Coordinated cross-functional fulfillment timelines, vendor milestones, and rollout logistics to deliver the annual gift cleanly across 45,000+ Season Ticket Members.',
        '<strong>5 Exclusive STM Events:</strong> Managed member outreach, pre-event logistics, and on-site execution for 5 exclusive Season Ticket Member events built to deepen member loyalty across the season.',
        '<strong>Salesforce CRM Operations:</strong> Handled 50+ daily inbound and outbound member touchpoints in Salesforce CRM, resolving account questions and turning member feedback into retention improvements.'
      ],
      impact:
        'Contributed to a 90% 2024 Season Ticket Member renewal rate, carried the annual STM gift from competitive benchmarking and pitch through a 45,000+ member rollout, and sustained attentive service across 50+ daily Salesforce CRM touchpoints.'
    },

    clippers: {
      index: '03',
      shortTitle: 'LA Clippers Live Activations',
      kicker: '03 / Los Angeles Clippers (NBA)',
      title: '540+ Live In-Arena Sponsor Activations',
      subtitle: 'Brand Activations Coordinator · Aug 2023 – May 2025 · Los Angeles, CA',
      notice: '',
      mediaType: 'single-image',
      imageSrc: 'assets/clippers_court_solo.webp',
      imageAlt: 'Cruzzanna Hernandez standing center-court on the Los Angeles Clippers floor wearing a live production headset',
      imagePos: '50% 22%',
      imageCaption: 'Center-court on headset prior to tip-off, coordinating live in-arena sponsor cues.',
      stats: [
        { val: '540+', lbl: 'Activations per season' },
        { val: '42', lbl: 'NBA home games' },
        { val: '13', lbl: 'Promotions per game' },
        { val: 'Live', lbl: 'Broadcast deadlines' }
      ],
      challenge:
        'Live NBA game nights move on tight broadcast clocks where corporate sponsors, celebrity and talent appearances, arena operations, and fan promotions must hit exact 60-second pregame, timeout, and halftime windows across 42 home games.',
      role:
        'As Brand Activations Coordinator for the Los Angeles Clippers, I directed live on-court pregame, timeout, and halftime brand activations, coordinating partner compliance, messaging cues, talent integrations, and real-time troubleshooting on headset with arena operations and production crews.',
      execution: [
        '<strong>42-Game Live Brand Direction:</strong> Directed on-site live brand activations across 42 NBA home games, upholding brand and sponsor standards in front of arena crowds and live broadcasts.',
        '<strong>13 Sponsor Promotions Per Night:</strong> Executed 13 high-visibility promotions per game (540+ live sponsor activations per season), coordinating live messaging cues, fan participation, and sponsor deliverables in real time.',
        '<strong>Talent &amp; Cross-Functional Run-of-Show:</strong> Coordinated celebrity and talent integrations with corporate partnerships, arena operations, and production teams to keep integrated activation timelines synchronized.',
        '<strong>Real-Time Floor Troubleshooting:</strong> Resolved live bottlenecks and cue adjustments immediately under broadcast deadlines to protect both sponsor commitments and fan energy.'
      ],
      impact:
        'Delivered 540+ live sponsor activations per season across 42 NBA home games on live broadcast clocks, ensuring full sponsor compliance, smooth talent integrations, and memorable in-arena moments.'
    },

    'ai-ops': {
      index: '04',
      shortTitle: 'Multi-Agent Career OS',
      kicker: '04 / Independent Personal Project',
      title: 'Multi-Agent Career Operations System',
      subtitle: 'Independent AI Workflow Builder · Built with ChatGPT, Gemini, Claude & T3 Code',
      notice: 'Independent Personal Project: Built and run exclusively for personal career operations, completely separate from Publicis Media client work and environments.',
      mediaType: 'specimen',
      specimenHead: ['System Architecture', '4 Coordinated Agents'],
      specimenRows: [
        ['01 Chief of Staff', '10-point fit rubric, compensation and geography rules, review-first approval gates'],
        ['02 Resume Tailoring', 'Dual baselines (Campaign & GTM), verified bullet bank & 3-gate QA workflow'],
        ['03 Browser Sourcing', 'Daily watchlist checks across 30+ tech, streaming, gaming & sports career portals'],
        ['04 App Tracker', 'Local interactive HTML dashboard backed by JSON state & 4:00 PM PT Gmail sync']
      ],
      specimenFoot: 'Personal AI stack: ChatGPT, Gemini, Claude, T3 Code',
      stats: [
        { val: '4', lbl: 'Specialized agents' },
        { val: '3', lbl: 'Resume QA gates' },
        { val: '4 PM PT', lbl: 'Daily inbox sync' },
        { val: '4 Tools', lbl: 'Personal AI stack' }
      ],
      challenge:
        'Running a focused job search across top tech, streaming, gaming, and sports companies involves daily checks across 30+ direct career sites, tailored single-page resumes, consistent role scoring, and real-time email stage tracking. Doing that across scattered spreadsheets and browser tabs breaks down quickly.',
      role:
        'As Architect and Builder, I wrote the operating playbook, scoring rubric, quality gates, and multi-agent workflow connecting four specialized agents across ChatGPT, Gemini, Claude, and T3 Code.',
      execution: [
        '<strong>Chief of Staff Orchestration:</strong> Defined a structured 10-point fit rubric covering compensation floors, geography rules, brand standards, and review-first approval gates to prioritize high-match Campaign and GTM roles.',
        '<strong>Resume Tailoring Pipeline:</strong> Built dual baseline templates (Integrated Campaign and Go-To-Market), a verified Bullet Bank, and a 3-gate QA workflow for crisp single-page applications.',
        '<strong>Browser Sourcing &amp; Execution Agent:</strong> Configured daily watchlist runs across priority tech, entertainment, and sports career portals alongside structured JD archiving and tracker updates.',
        '<strong>Visual Application Tracker &amp; Gmail Sync:</strong> Launched a local interactive HTML dashboard backed by JSON state plus an automated daily 4:00 PM PT inbox scan to keep application stages current and surface interview invitations immediately.'
      ],
      impact:
        'Turned a manual, fragmented search into a disciplined multi-agent operating system, building practical hands-on fluency in workflow design and prompt engineering across ChatGPT, Gemini, Claude, and T3 Code.'
    }
  };

  /* ------------------------------------------------------------------------
     Theme Toggle (?theme=dark / ?theme=light + localStorage)
     ------------------------------------------------------------------------ */
  var themeToggleBtn = document.getElementById('theme-toggle');
  var footerThemeBtn = document.getElementById('footer-theme-btn');

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme, persist) {
    var next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', next === 'dark' ? '#141312' : '#F1EDE5');
    }

    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
      themeToggleBtn.setAttribute(
        'aria-label',
        next === 'dark' ? 'Switch to day mode' : 'Switch to night mode'
      );
    }

    if (footerThemeBtn) {
      footerThemeBtn.textContent = next === 'dark' ? 'Day mode' : 'Night mode';
    }

    if (persist) {
      try {
        localStorage.setItem('cruzzanna_v4_theme', next);
      } catch (e) {}
      try {
        if (window.location.protocol !== 'file:' && window.history && window.history.replaceState) {
          var url = new URL(window.location.href);
          url.searchParams.set('theme', next);
          window.history.replaceState({}, '', url.toString());
        }
      } catch (e) {}
    }
  }

  function toggleTheme() {
    applyTheme(getTheme() === 'dark' ? 'light' : 'dark', true);
  }

  applyTheme(getTheme(), false);

  if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
  if (footerThemeBtn) footerThemeBtn.addEventListener('click', toggleTheme);

  /* ------------------------------------------------------------------------
     Live 12-Hour Los Angeles PT Clock
     ------------------------------------------------------------------------ */
  var clockEl = document.getElementById('la-clock');

  function updateClock() {
    if (!clockEl) return;
    try {
      var now = new Date();
      var timeStr = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Los_Angeles',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }).format(now);
      clockEl.textContent = 'Los Angeles, CA \u00B7 ' + timeStr + ' PT';
    } catch (e) {
      clockEl.textContent = 'Los Angeles, CA \u00B7 PT';
    }
  }

  updateClock();
  setInterval(updateClock, 30000);

  /* ------------------------------------------------------------------------
     Full-Width Borderless Apple Watch Honeycomb App Cluster
     ------------------------------------------------------------------------ */
  var watchStage = document.getElementById('watch-stage');
  var appTiles = document.querySelectorAll('.app-tile[data-app]');
  var detailTag = document.getElementById('skill-detail-tag');
  var detailCopy = document.getElementById('skill-detail-copy');

  var pinnedAppId = null;
  var hoveredAppId = null;

  function setDetailStrip(info) {
    if (!detailTag || !detailCopy || !info) return;
    detailTag.textContent = info.tag;
    detailCopy.textContent = info.copy;
  }

  function restoreDefaultStrip() {
    if (hoveredAppId && APP_DETAILS[hoveredAppId]) {
      setDetailStrip(APP_DETAILS[hoveredAppId]);
    } else if (pinnedAppId && APP_DETAILS[pinnedAppId]) {
      setDetailStrip(APP_DETAILS[pinnedAppId]);
    } else {
      setDetailStrip(DEFAULT_SKILL_DETAIL);
    }
  }

  function syncSelectedTiles() {
    for (var i = 0; i < appTiles.length; i++) {
      var tile = appTiles[i];
      var isSel = tile.getAttribute('data-app') === pinnedAppId;
      tile.classList.toggle('is-selected', isSel);
      tile.setAttribute('aria-pressed', isSel ? 'true' : 'false');
    }
  }

  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nodeStates = [];
  var panTargetX = 0;
  var panTargetY = 0;
  var panX = 0;
  var panY = 0;
  var pointerActive = false;
  var pointerX = 0;
  var pointerY = 0;
  var isDragging = false;
  var didDragMove = false;
  var dragStartX = 0;
  var dragStartY = 0;
  var dragPanStartX = 0;
  var dragPanStartY = 0;
  var startTime = performance.now ? performance.now() : Date.now();

  function computeHexLayout() {
    var stageW = watchStage ? watchStage.clientWidth : 1000;
    var isCompact = stageW < 640;
    var rows = isCompact ? [3, 4, 5, 4, 3] : [6, 7, 6];
    var dx = isCompact ? Math.min(64, (stageW - 32) / 4.7) : Math.min(110, (stageW - 84) / 6.5);
    var dy = dx * 0.866;
    var totalRows = rows.length;
    var coords = [];

    for (var r = 0; r < totalRows; r++) {
      var count = rows[r];
      var y = (r - (totalRows - 1) / 2) * dy;
      for (var c = 0; c < count; c++) {
        var x = (c - (count - 1) / 2) * dx;
        coords.push({ bx: x, by: y });
      }
    }
    return coords;
  }

  function initNodes() {
    var coords = computeHexLayout();
    for (var i = 0; i < appTiles.length; i++) {
      var c = coords[i] || { bx: 0, by: 0 };
      if (!nodeStates[i]) {
        nodeStates[i] = {
          el: appTiles[i],
          bx: c.bx,
          by: c.by,
          x: c.bx,
          y: c.by,
          scale: 1,
          phaseX: i * 0.85,
          phaseY: i * 1.17 + 0.5,
          speedX: 0.00072 + (i % 4) * 0.00011,
          speedY: 0.00064 + (i % 3) * 0.00013
        };
      } else {
        nodeStates[i].bx = c.bx;
        nodeStates[i].by = c.by;
      }
    }
  }

  initNodes();

  function renderWatchFrame(now) {
    var t = (now || Date.now()) - startTime;
    var stageW = watchStage ? watchStage.clientWidth : 1000;
    var stageH = watchStage ? watchStage.clientHeight : 316;
    var isCompact = stageW < 640;

    if (!isDragging) {
      panTargetX *= 0.95;
      panTargetY *= 0.95;
    }
    panX += (panTargetX - panX) * 0.14;
    panY += (panTargetY - panY) * 0.14;

    var focusX = 0;
    var focusY = 0;
    if (pointerActive) {
      focusX = pointerX;
      focusY = pointerY;
    } else if (!reducedMotion) {
      focusX = Math.cos(t * 0.00055) * (isCompact ? 48 : 135);
      focusY = Math.sin(t * 0.00042) * (isCompact ? 32 : 44);
    }

    var lensRadius = isCompact ? 132 : 215;
    var maxLiftScale = pointerActive ? 1.26 : 1.14;
    var minEdgeScale = pointerActive ? 0.84 : 0.91;
    var pushStrength = pointerActive ? (isCompact ? 10 : 16) : 5;

    for (var i = 0; i < nodeStates.length; i++) {
      var n = nodeStates[i];
      var appId = n.el.getAttribute('data-app');
      var isPinned = appId === pinnedAppId;

      var driftX = reducedMotion ? 0 : Math.sin(t * n.speedX + n.phaseX) * 2.5;
      var driftY = reducedMotion ? 0 : Math.cos(t * n.speedY + n.phaseY) * 2.2;

      var parallaxX = pointerActive && !isDragging ? -pointerX * 0.055 : 0;
      var parallaxY = pointerActive && !isDragging ? -pointerY * 0.05 : 0;

      var baseX = n.bx + panX + parallaxX + driftX;
      var baseY = n.by + panY + parallaxY + driftY;

      var dx = baseX - focusX;
      var dy = baseY - focusY;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var proximity = Math.max(0, 1 - dist / lensRadius);
      var smoothProx = proximity * proximity * (3 - 2 * proximity);

      var targetScale = minEdgeScale + (maxLiftScale - minEdgeScale) * smoothProx;
      if (isPinned) {
        targetScale = Math.max(targetScale, 1.2);
      }

      var pushX = 0;
      var pushY = 0;
      if (dist > 6 && dist < lensRadius) {
        var radialWave = Math.sin(proximity * Math.PI);
        pushX = (dx / dist) * radialWave * pushStrength;
        pushY = (dy / dist) * radialWave * pushStrength;
      }

      var targetX = baseX + pushX;
      var targetY = baseY + pushY;

      var pad = isCompact ? 32 : 44;
      var maxX = stageW / 2 - pad;
      var maxY = stageH / 2 - pad;
      if (targetX > maxX) targetX = maxX;
      if (targetX < -maxX) targetX = -maxX;
      if (targetY > maxY) targetY = maxY;
      if (targetY < -maxY) targetY = -maxY;

      n.x += (targetX - n.x) * 0.16;
      n.y += (targetY - n.y) * 0.16;
      n.scale += (targetScale - n.scale) * 0.16;

      n.el.style.transform =
        'translate3d(' + n.x.toFixed(2) + 'px, ' + n.y.toFixed(2) + 'px, 0) scale(' + n.scale.toFixed(3) + ')';
      n.el.style.zIndex = String(Math.round(n.scale * 20) + (isPinned ? 25 : 0));
    }

    if (!reducedMotion) {
      requestAnimationFrame(renderWatchFrame);
    }
  }

  renderWatchFrame(startTime);
  if (!reducedMotion) {
    requestAnimationFrame(renderWatchFrame);
  }

  window.addEventListener('resize', function () {
    initNodes();
    if (reducedMotion) renderWatchFrame(Date.now());
  });

  if (watchStage) {
    watchStage.addEventListener('pointermove', function (e) {
      var rect = watchStage.getBoundingClientRect();
      pointerActive = true;
      pointerX = (e.clientX - rect.left) - rect.width / 2;
      pointerY = (e.clientY - rect.top) - rect.height / 2;

      if (isDragging) {
        var moveX = e.clientX - dragStartX;
        var moveY = e.clientY - dragStartY;
        if (Math.abs(moveX) > 4 || Math.abs(moveY) > 4) {
          didDragMove = true;
        }
        panTargetX = Math.max(-90, Math.min(90, dragPanStartX + moveX));
        panTargetY = Math.max(-40, Math.min(40, dragPanStartY + moveY));
      }
    });

    watchStage.addEventListener('pointerleave', function () {
      if (!isDragging) {
        pointerActive = false;
      }
    });

    watchStage.addEventListener('pointerdown', function (e) {
      if (e.button && e.button !== 0) return;
      isDragging = true;
      didDragMove = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragPanStartX = panTargetX;
      dragPanStartY = panTargetY;
      watchStage.classList.add('is-dragging');
    });

    window.addEventListener('pointerup', function () {
      if (!isDragging) return;
      isDragging = false;
      watchStage.classList.remove('is-dragging');
    });
  }

  for (var a = 0; a < appTiles.length; a++) {
    (function (tile) {
      var appId = tile.getAttribute('data-app');

      tile.addEventListener('mouseenter', function () {
        hoveredAppId = appId;
        if (APP_DETAILS[appId]) setDetailStrip(APP_DETAILS[appId]);
      });

      tile.addEventListener('mouseleave', function () {
        if (hoveredAppId === appId) hoveredAppId = null;
        restoreDefaultStrip();
      });

      tile.addEventListener('focus', function () {
        hoveredAppId = appId;
        if (APP_DETAILS[appId]) setDetailStrip(APP_DETAILS[appId]);
      });

      tile.addEventListener('blur', function () {
        if (hoveredAppId === appId) hoveredAppId = null;
        restoreDefaultStrip();
      });

      tile.addEventListener('click', function () {
        if (didDragMove) return;
        pinnedAppId = (pinnedAppId === appId) ? null : appId;
        syncSelectedTiles();
        restoreDefaultStrip();
      });
    })(appTiles[a]);
  }

  /* ------------------------------------------------------------------------
     Interactive Boogie Stencil <-> Real Photo Easter Egg
     ------------------------------------------------------------------------ */
  var boogieCard = document.getElementById('boogie-card');
  var boogieNote = document.getElementById('boogie-note');
  var footerBoogieBtn = document.getElementById('footer-boogie-btn');
  var BOOGIE_QUIPS = [
    'Boogie \u00B7 Chief Morale Officer',
    'Boogie says hi!',
    'Good boy confirmed',
    'Co-pilot on LA coffee runs'
  ];
  var boogieClickCount = 0;

  function petBoogie() {
    if (!boogieCard) return;
    boogieClickCount += 1;
    var isToggled = boogieCard.classList.toggle('is-toggled');
    boogieCard.setAttribute('aria-pressed', isToggled ? 'true' : 'false');
    if (boogieNote) {
      boogieNote.textContent = BOOGIE_QUIPS[boogieClickCount % BOOGIE_QUIPS.length];
    }
    boogieCard.classList.remove('is-wiggling');
    void boogieCard.offsetWidth;
    boogieCard.classList.add('is-wiggling');
  }

  if (boogieCard) {
    boogieCard.addEventListener('click', petBoogie);
  }

  if (footerBoogieBtn && boogieCard) {
    footerBoogieBtn.addEventListener('click', function () {
      boogieCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      petBoogie();
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation
     ------------------------------------------------------------------------ */
  var mobileBtn = document.getElementById('mobile-nav-btn');
  var mobileNav = document.getElementById('mobile-nav');

  function closeMobileNav() {
    if (!mobileBtn || !mobileNav) return;
    mobileNav.hidden = true;
    mobileBtn.setAttribute('aria-expanded', 'false');
    mobileBtn.textContent = 'Menu';
  }

  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', function () {
      var willOpen = mobileNav.hidden;
      mobileNav.hidden = !willOpen;
      mobileBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      mobileBtn.textContent = willOpen ? 'Close' : 'Menu';
    });

    var navLinks = mobileNav.querySelectorAll('a');
    for (var n = 0; n < navLinks.length; n++) {
      navLinks[n].addEventListener('click', closeMobileNav);
    }
  }

  /* ------------------------------------------------------------------------
     1-Click Copy Email
     ------------------------------------------------------------------------ */
  var copyBtn = document.getElementById('copy-email-btn');
  var copyLabel = document.getElementById('copy-email-label');

  function fallbackCopy(text, done) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      done();
    } catch (e) {}
  }

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email') || 'cruzzannamh@gmail.com';
      var showCopied = function () {
        copyLabel.textContent = 'Copied';
        setTimeout(function () {
          copyLabel.textContent = 'Copy email';
        }, 2000);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showCopied).catch(function () {
          fallbackCopy(email, showCopied);
        });
      } else {
        fallbackCopy(email, showCopied);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Slide-Over Case Study Reader
     ------------------------------------------------------------------------ */
  var reader = document.getElementById('case-reader');
  var readerSheet = document.getElementById('reader-sheet');
  var readerClose = document.getElementById('reader-close');
  var readerScroll = document.getElementById('reader-scroll');
  var readerKicker = document.getElementById('reader-kicker');
  var readerTitle = document.getElementById('reader-title');
  var readerSubtitle = document.getElementById('reader-subtitle');
  var readerNotice = document.getElementById('reader-notice');
  var readerMedia = document.getElementById('reader-media');
  var readerStats = document.getElementById('reader-stats');
  var readerBody = document.getElementById('reader-body');
  var readerPrev = document.getElementById('reader-prev');
  var readerNext = document.getElementById('reader-next');
  var readerPrevName = document.getElementById('reader-prev-name');
  var readerNextName = document.getElementById('reader-next-name');

  var activeCaseId = null;
  var lastFocusedEl = null;

  function renderMedia(data) {
    if (data.mediaType === 'image-and-specimen') {
      var rHtml = '';
      for (var k = 0; k < data.specimenRows.length; k++) {
        rHtml +=
          '<div class="specimen-row">' +
            '<dt>' + data.specimenRows[k][0] + '</dt>' +
            '<dd>' + data.specimenRows[k][1] + '</dd>' +
          '</div>';
      }
      return (
        '<figure class="reader-figure">' +
          '<img src="' + data.imageSrc + '" alt="' + data.imageAlt + '" class="reader-showcase-img">' +
          (data.imageCaption ? '<figcaption class="reader-figcaption" style="margin-bottom:14px;">' + data.imageCaption + '</figcaption>' : '') +
        '</figure>' +
        '<div class="specimen-sheet">' +
          '<div class="specimen-head">' +
            '<span>' + data.specimenHead[0] + '</span>' +
            '<span>' + data.specimenHead[1] + '</span>' +
          '</div>' +
          '<dl class="specimen-rows">' + rHtml + '</dl>' +
          (data.specimenFoot ? '<div class="specimen-foot">' + data.specimenFoot + '</div>' : '') +
        '</div>'
      );
    }

    if (data.mediaType === 'specimen') {
      var rowsHtml = '';
      for (var i = 0; i < data.specimenRows.length; i++) {
        rowsHtml +=
          '<div class="specimen-row">' +
            '<dt>' + data.specimenRows[i][0] + '</dt>' +
            '<dd>' + data.specimenRows[i][1] + '</dd>' +
          '</div>';
      }
      return (
        '<div class="specimen-sheet">' +
          '<div class="specimen-head">' +
            '<span>' + data.specimenHead[0] + '</span>' +
            '<span>' + data.specimenHead[1] + '</span>' +
          '</div>' +
          '<dl class="specimen-rows">' + rowsHtml + '</dl>' +
          (data.specimenFoot ? '<div class="specimen-foot">' + data.specimenFoot + '</div>' : '') +
        '</div>'
      );
    }

    if (data.mediaType === 'gallery') {
      var figs = '';
      for (var g = 0; g < data.gallery.length; g++) {
        var item = data.gallery[g];
        figs +=
          '<figure class="reader-figure">' +
            '<img src="' + item.src + '" alt="' + item.alt + '" class="reader-gallery-img" style="object-position: ' + item.pos + ';">' +
            '<figcaption class="reader-figcaption">' + item.caption + '</figcaption>' +
          '</figure>';
      }
      return '<div class="reader-gallery">' + figs + '</div>';
    }

    if (data.mediaType === 'single-image') {
      return (
        '<figure class="reader-figure">' +
          '<img src="' + data.imageSrc + '" alt="' + data.imageAlt + '" class="reader-single-img" style="object-position: ' + (data.imagePos || '50% 25%') + ';">' +
          (data.imageCaption ? '<figcaption class="reader-figcaption">' + data.imageCaption + '</figcaption>' : '') +
        '</figure>'
      );
    }

    return '';
  }

  function renderReader(caseId) {
    var data = CASE_STUDIES[caseId];
    if (!data) return;

    activeCaseId = caseId;
    readerKicker.textContent = data.kicker;
    readerTitle.textContent = data.title;
    readerSubtitle.textContent = data.subtitle;

    if (data.notice) {
      readerNotice.textContent = data.notice;
      readerNotice.hidden = false;
    } else {
      readerNotice.hidden = true;
    }

    readerMedia.innerHTML = renderMedia(data);

    var statsHtml = '';
    for (var s = 0; s < data.stats.length; s++) {
      statsHtml +=
        '<div>' +
          '<dt class="reader-stat-val">' + data.stats[s].val + '</dt>' +
          '<dd class="reader-stat-lbl">' + data.stats[s].lbl + '</dd>' +
        '</div>';
    }
    readerStats.innerHTML = statsHtml;

    var listHtml = '';
    for (var e = 0; e < data.execution.length; e++) {
      listHtml += '<li>' + data.execution[e] + '</li>';
    }

    readerBody.innerHTML =
      '<section class="reader-section">' +
        '<h3 class="reader-section-label">Challenge</h3>' +
        '<p>' + data.challenge + '</p>' +
      '</section>' +
      '<section class="reader-section">' +
        '<h3 class="reader-section-label">My Role</h3>' +
        '<p>' + data.role + '</p>' +
      '</section>' +
      '<section class="reader-section">' +
        '<h3 class="reader-section-label">Execution</h3>' +
        '<ul class="reader-list">' + listHtml + '</ul>' +
      '</section>' +
      '<section class="reader-section">' +
        '<h3 class="reader-section-label">Impact</h3>' +
        '<p>' + data.impact + '</p>' +
      '</section>';

    var idx = CASE_ORDER.indexOf(caseId);
    var prevId = CASE_ORDER[(idx - 1 + CASE_ORDER.length) % CASE_ORDER.length];
    var nextId = CASE_ORDER[(idx + 1) % CASE_ORDER.length];
    if (readerPrevName) readerPrevName.textContent = CASE_STUDIES[prevId].shortTitle;
    if (readerNextName) readerNextName.textContent = CASE_STUDIES[nextId].shortTitle;

    if (readerScroll) {
      readerScroll.scrollTop = 0;
    }
  }

  function openReader(caseId, triggerEl) {
    lastFocusedEl = triggerEl || document.activeElement;
    renderReader(caseId);
    reader.hidden = false;
    document.body.classList.add('reader-open');
    closeMobileNav();
    if (readerClose) readerClose.focus();
  }

  function closeReader() {
    if (!reader || reader.hidden) return;
    reader.hidden = true;
    document.body.classList.remove('reader-open');
    activeCaseId = null;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function stepReader(delta) {
    if (!activeCaseId) return;
    var idx = CASE_ORDER.indexOf(activeCaseId);
    if (idx === -1) return;
    var nextIdx = (idx + delta + CASE_ORDER.length) % CASE_ORDER.length;
    renderReader(CASE_ORDER[nextIdx]);
  }

  var caseTriggers = document.querySelectorAll('[data-case]');
  for (var w = 0; w < caseTriggers.length; w++) {
    (function (el) {
      var id = el.getAttribute('data-case');
      el.addEventListener('click', function () {
        openReader(id, el);
      });
      if (el.tagName !== 'BUTTON') {
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openReader(id, el);
          }
        });
      }
    })(caseTriggers[w]);
  }

  if (readerClose) readerClose.addEventListener('click', closeReader);
  if (readerPrev) readerPrev.addEventListener('click', function () { stepReader(-1); });
  if (readerNext) readerNext.addEventListener('click', function () { stepReader(1); });

  if (reader) {
    reader.addEventListener('click', function (e) {
      if (e.target === reader) closeReader();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMobileNav();
      closeReader();
    } else if (reader && !reader.hidden && e.key === 'ArrowLeft') {
      stepReader(-1);
    } else if (reader && !reader.hidden && e.key === 'ArrowRight') {
      stepReader(1);
    } else if (reader && !reader.hidden && e.key === 'Tab' && readerSheet) {
      var focusables = readerSheet.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length > 0) {
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });
})();
