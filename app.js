/* ==========================================================================
   Cruzzanna Hernandez | Portfolio v4 Interactivity
   - Drafting Paper / Charcoal Ink Day & Night toggle (?theme=dark supported)
   - Live 12-hour Los Angeles PT clock
   - Full-Width Borderless Apple Watch Honeycomb App Cluster
   - Interactive Boogie Stencil <-> Real Photo Easter Egg
   - Accessible Slide-Over Featured Work Reader (keyboard + Prev/Next)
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
      shortTitle: 'King of the Hill S15 Launch',
      kicker: '01 / Publicis Media (Client: Hulu & Disney+)',
      title: 'King of the Hill Season 15: First-to-Hulu Launch on Discord & Reddit',
      subtitle: 'Campaign Manager | Client: Hulu & Disney+ · 3 New-to-Hulu Community Activations',
      notice: '',
      mediaType: 'koth-showcase',
      videoSrc: 'assets/koth_hero_quest.mp4',
      videoPoster: 'assets/koth_discord_quest.png',
      videoCaption: 'Discord Hero Quest Home Takeover preview driving viewers directly to the Hulu Season 15 landing page and Mission Quest.',
      discordGallery: [
        {
          src: 'assets/koth_discord_quest.png',
          alt: 'King of the Hill Season 15 Discord Hero Quest Home Takeover and Available Quests placement',
          caption: 'Discord Hero Quest Home Takeover & Quests hub placement.'
        },
        {
          src: 'assets/koth_discord_orbs.png',
          alt: 'King of the Hill Season 15 Discord Orbs 840 completion reward modal',
          caption: 'Discord Mission Quest completion modal awarding 840 Discord Orbs.'
        }
      ],
      snooSrc: 'assets/koth_reddit_snoos.png',
      snooAlt: 'Custom King of the Hill Reddit Snoo Avatars featuring Hank Hill, Peggy Hill, Bobby Hill, and Dale Gribble',
      snooCaption: 'Custom Reddit Snoo Avatars (Hank, Peggy, Bobby, and Dale) saved 202,000+ times by Redditors.',
      specimenHead: ['Campaign Architecture', '3 First-to-Hulu Formats'],
      specimenRows: [
        ['Discord Hero Quest', '3.05% CTR driving traffic directly into the Hulu S15 landing page and Mission Quest'],
        ['Discord Mission Quest', 'Custom lawnmower mini-game: 156,000 starts, 3y 9m total playtime, 4m 39s avg. active time, 0.44% CTR (vs. 0.13% US benchmark)'],
        ['Discord Video Quest', 'Pre-release 1:50 full trailer: 7.63M impressions (vs. 6.07M planned), 91% completion rate, 98.4% Bobby Hill avatar claim rate'],
        ['Reddit Snoo Avatars', 'Custom Hank, Peggy, Bobby & Dale avatars driving 202,000+ user saves']
      ],
      specimenFoot: 'All three interactive activations launched as first-to-Hulu formats for Season 15.',
      stats: [
        { val: '3y 9m', lbl: 'Mission Quest playtime' },
        { val: '202K+', lbl: 'Reddit avatar saves' },
        { val: '3.05%', lbl: 'Hero Quest CTR' },
        { val: '98.4%', lbl: 'Avatar reward claims' }
      ],
      challenge:
        'Bringing back an iconic animated comedy for Season 15 meant reaching superfans and gaming-adjacent communities in spaces where standard social video alone blends into the feed. Launching three untested, first-to-Hulu interactive formats across Discord and Reddit in a single season required tight creative coordination, partner alignment, and clean pre-release and launch-week pacing.',
      role:
        'As Campaign Manager for Hulu & Disney+ at Publicis Media, I partnered directly with Discord, Reddit, Hulu Marketing, and creative teams to scope, traffic, and launch three first-to-Hulu activations for King of the Hill Season 15, tracking live delivery and compiling post-campaign performance readouts in Google Slides.',
      execution: [
        '<strong>Discord Hero Quest Home Takeover:</strong> Coordinated high-impact Home Takeover assets and landing destinations to funnel Discord users straight to the Hulu Season 15 page and directly into the Mission Quest ecosystem, driving a 3.05% CTR.',
        '<strong>Discord Mission Quest + Orbs (Custom Lawnmower Game):</strong> Collaborated with the Discord team on a custom playable King of the Hill lawnmower obstacle game rewarding users with Discord Orbs upon completion, generating 156,000 quest starts, 3 years and 9 months of cumulative playtime, 4m 39s average active engagement (beating the 4m 37s global benchmark), and a 0.44% CTR (more than 3x the 0.13% US benchmark).',
        '<strong>Pre-Release Discord Video Quest:</strong> Managed pre-release delivery using the full 1-minute 50-second trailer asset, pacing in full to exceed the 6.07M planned goal with 7.63M impressions, holding a 91% completion rate (matching Season 14 despite the full-length cut), and driving a 98.4% claim rate for the Bobby Hill avatar decoration (above the 97.8% partner benchmark).',
        '<strong>Custom Reddit Snoo Avatars:</strong> Partnered with Reddit to bring custom Hank, Peggy, Bobby, and Dale Snoo Avatars to life for fans to equip across the platform, earning over 202,000 avatar saves.'
      ],
      impact:
        'Delivered all three first-to-Hulu community formats smoothly across pre-release and launch, outperforming platform benchmarks across CTR, active engagement time, impression delivery (7.63M vs. 6.07M planned), and reward claims (98.4%), while giving Hulu Marketing a proven blueprint for fandom-native activations on future tentpoles.'
    },

    chargers: {
      index: '02',
      shortTitle: '2025 Chargers STM Gift',
      kicker: '02 / Los Angeles Chargers (NFL)',
      title: '2025 Season Ticket Member Gift Rollout',
      subtitle: 'Membership Associate · Concept Pitch to 45,000+ Member Delivery · Los Angeles, CA',
      notice: '',
      mediaType: 'gallery',
      gallery: [
        {
          src: 'assets/chargers_stm_gift_box.jpg',
          alt: '2025 Los Angeles Chargers Season Ticket Member collector box with Coach Jim Harbaugh bobblehead and LA Chargers water bottle',
          pos: '50% 42%',
          caption: '2025 collector box featuring the custom Coach Jim Harbaugh bobblehead and LA Chargers insulated water bottle.'
        },
        {
          src: 'assets/chargers_stm_pin_set.jpg',
          alt: 'Limited-edition 2025 Los Angeles Chargers nine-home-game enamel pin set from Week 1 Sao Paulo through Week 17',
          pos: '50% 50%',
          contain: true,
          caption: 'Limited-edition 2025 nine-home-game enamel pin set spanning Week 1 in S\u00e3o Paulo through Week 17.'
        }
      ],
      stats: [
        { val: '45,000+', lbl: 'Members shipped' },
        { val: '3 Items', lbl: 'Custom collector box' },
        { val: '9 Pins', lbl: '2025 home-game set' },
        { val: 'Preseason', lbl: 'Delivered on time' }
      ],
      challenge:
        'The prior season, Chargers Season Ticket Members did not receive their annual gifts until halfway through the NFL schedule. For 2025, our biggest constraint was strict turnaround time: creating a genuinely memorable three-item collector gift while locking in vendors who could deliver custom bobbleheads at a competitive cost and hit every fulfillment deadline ahead of the 2025 preseason.',
      role:
        'As Membership Associate, I conducted competitive NFL gifting research, reviewed fan and member feedback, partnered with Merchandising and Marketing to develop and pitch the 2025 gift concept to the entire Membership team, and coordinated vendor timelines, packaging, and shipping across 45,000+ Season Ticket Members.',
      execution: [
        '<strong>NFL Benchmarking &amp; Member Feedback Research:</strong> Audited Season Ticket Member gifts across other NFL franchises and synthesized direct fan and member feedback to identify keepsakes with real collectible and everyday value.',
        '<strong>Cross-Functional Concepting &amp; Full-Team Pitch:</strong> Partnered with Merchandising and Marketing to build the three-piece 2025 collector box (a custom Coach Jim Harbaugh bobblehead, an LA Chargers water bottle, and a limited-edition pin set featuring all nine 2025 home games) and pitched the proposal to the full Membership team.',
        '<strong>Vendor Selection Under Cost &amp; Deadline Pressure:</strong> Evaluated custom bobblehead and production partners to balance unit pricing and build quality without risking the tight pre-season manufacturing calendar.',
        '<strong>Packaging &amp; 45,000+ Member Fulfillment:</strong> Coordinated end-to-end production schedules, custom collector packaging, and shipping waves to deliver boxes to 45,000+ Season Ticket Members before preseason play kicked off.'
      ],
      impact:
        'Reversed the prior year\u2019s mid-season fulfillment delay by delivering the complete 2025 Season Ticket Member collector box to 45,000+ fans ahead of the 2025 preseason, turning a past operational pain point into an early-season highlight for members.'
    },

    clippers: {
      index: '03',
      shortTitle: 'Clippers HBCU Night',
      kicker: '03 / Los Angeles Clippers (NBA)',
      title: 'LA Clippers HBCU Night: Lead Activations & Halftime Show',
      subtitle: 'Brand Activations Coordinator · Full-Game Lead · Los Angeles, CA',
      notice: '',
      mediaType: 'photo-and-youtube',
      youtubeThumb: 'assets/clippers_hbcu_thumb.jpg',
      youtubeUrl: 'https://youtu.be/n08rMtRPSr8',
      youtubeCaption: 'Live halftime showcase footage from LA Clippers HBCU Night.',
      imageSrc: 'assets/clippers_court_solo.webp',
      imageAlt: 'Cruzzanna Hernandez standing center-court on the Los Angeles Clippers floor wearing a live production headset',
      imagePos: '50% 22%',
      imageCaption: 'Center-court on headset coordinating rehearsals, talent placements, and live activation cues.',
      stats: [
        { val: '10', lbl: 'HBCU schools hosted' },
        { val: 'Up to 40', lbl: 'School reps on-site' },
        { val: 'Co-Host', lbl: 'Nick Cannon live cues' },
        { val: 'Full Game', lbl: 'Lead activations owner' }
      ],
      challenge:
        'Theme nights compress far more moving parts into fixed NBA broadcast windows than a typical game. For LA Clippers HBCU Night, hosting 10 visiting HBCU school groups for a high-energy halftime showcase while integrating celebrity co-host Nick Cannon across live in-arena segments left zero margin for missed scripts, late staging, or blown timeout clocks.',
      role:
        'I took lead across the entire game\u2019s live activations for Clippers HBCU Night, serving as the main on-floor coordinator managing Nick Cannon\u2019s scripts, rehearsals, and arena placements while overseeing the 10-school HBCU halftime show and full-game activation schedule.',
      execution: [
        '<strong>Full-Game Activation Leadership:</strong> Owned end-to-end activation coordination across the entire HBCU Night run-of-show, aligning game operations, live production crews, and in-arena partner cues from pregame through final buzzer.',
        '<strong>Celebrity Co-Host Coordination (Nick Cannon):</strong> Served as the point person for co-host Nick Cannon, making sure every segment script was finalized and in hand, running pre-game rehearsals, and directing his exact arena placements and live cues throughout the night.',
        '<strong>10-School HBCU Halftime Showcase:</strong> Coordinated check-in, staging, and on-court transitions for 10 HBCU schools (up to 4 representatives per school) participating in the featured halftime performance.',
        '<strong>Live Floor Cueing on Headset:</strong> Managed real-time pacing on headset with broadcast production and arena operations to keep celebrity segments, school groups, and sponsor hits locked to exact NBA game-clock windows.'
      ],
      impact:
        'Executed a seamless, high-energy HBCU Night across the full game and halftime show, keeping 10 HBCU school groups, celebrity co-host Nick Cannon, and live arena production synchronized with zero missed broadcast cues.'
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
    var stageW = watchStage ? watchStage.clientWidth : 1200;
    var isCompact = stageW < 640;
    var isMedium = stageW >= 640 && stageW < 960;
    var rows = isCompact ? [3, 4, 5, 4, 3] : [6, 7, 6];
    var dx = isCompact
      ? Math.min(66, (stageW - 36) / 4.6)
      : isMedium
        ? Math.min(114, (stageW - 88) / 6.6)
        : Math.min(156, (stageW - 128) / 6.6);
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

    var isMedium = stageW >= 640 && stageW < 960;
    var lensRadius = isCompact ? 132 : (isMedium ? 215 : 275);
    var maxLiftScale = pointerActive ? 1.24 : 1.13;
    var minEdgeScale = pointerActive ? 0.85 : 0.92;
    var pushStrength = pointerActive ? (isCompact ? 10 : 18) : 6;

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

      var pad = isCompact ? 34 : (isMedium ? 48 : 64);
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
     Slide-Over Featured Work Reader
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
    if (data.mediaType === 'koth-showcase') {
      var dFigs = '';
      for (var d = 0; d < data.discordGallery.length; d++) {
        var dItem = data.discordGallery[d];
        dFigs +=
          '<figure class="reader-figure">' +
            '<img src="' + dItem.src + '" alt="' + dItem.alt + '" class="reader-gallery-contain">' +
            '<figcaption class="reader-figcaption">' + dItem.caption + '</figcaption>' +
          '</figure>';
      }
      var kRows = '';
      for (var kr = 0; kr < data.specimenRows.length; kr++) {
        kRows +=
          '<div class="specimen-row">' +
            '<dt>' + data.specimenRows[kr][0] + '</dt>' +
            '<dd>' + data.specimenRows[kr][1] + '</dd>' +
          '</div>';
      }
      return (
        '<div class="reader-media-stack">' +
          '<figure class="reader-figure">' +
            '<video class="reader-video-frame" controls playsinline preload="metadata">' +
              '<source src="' + data.videoSrc + '#t=1.2" type="video/mp4">' +
            '</video>' +
            '<figcaption class="reader-figcaption">' + data.videoCaption + '</figcaption>' +
          '</figure>' +
          '<div class="reader-gallery">' + dFigs + '</div>' +
          '<figure class="reader-figure">' +
            '<img src="' + data.snooSrc + '" alt="' + data.snooAlt + '" class="reader-banner-img">' +
            '<figcaption class="reader-figcaption">' + data.snooCaption + '</figcaption>' +
          '</figure>' +
          '<div class="specimen-sheet">' +
            '<div class="specimen-head">' +
              '<span>' + data.specimenHead[0] + '</span>' +
              '<span>' + data.specimenHead[1] + '</span>' +
            '</div>' +
            '<dl class="specimen-rows">' + kRows + '</dl>' +
            (data.specimenFoot ? '<div class="specimen-foot">' + data.specimenFoot + '</div>' : '') +
          '</div>' +
        '</div>'
      );
    }

    if (data.mediaType === 'photo-and-youtube') {
      return (
        '<div class="reader-media-stack">' +
          '<figure class="reader-figure">' +
            '<a class="reader-yt-card" href="' + data.youtubeUrl + '" target="_blank" rel="noopener noreferrer" aria-label="Watch LA Clippers HBCU Night Halftime Performance on YouTube">' +
              '<img src="' + data.youtubeThumb + '" alt="LA Clippers HBCU Night Halftime Performance live broadcast footage" class="reader-yt-thumb">' +
              '<span class="reader-yt-overlay">' +
                '<span class="reader-yt-pill">' +
                  '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>' +
                  '<span>Watch HBCU Night Halftime &#8599;</span>' +
                '</span>' +
              '</span>' +
            '</a>' +
            '<figcaption class="reader-figcaption">' +
              data.youtubeCaption + ' <a href="' + data.youtubeUrl + '" target="_blank" rel="noopener noreferrer">Open on YouTube &#8599;</a>' +
            '</figcaption>' +
          '</figure>' +
          '<figure class="reader-figure">' +
            '<img src="' + data.imageSrc + '" alt="' + data.imageAlt + '" class="reader-single-img" style="object-position: ' + (data.imagePos || '50% 25%') + ';">' +
            (data.imageCaption ? '<figcaption class="reader-figcaption">' + data.imageCaption + '</figcaption>' : '') +
          '</figure>' +
        '</div>'
      );
    }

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
        var imgClass = item.contain ? 'reader-gallery-contain-dark' : 'reader-gallery-img';
        figs +=
          '<figure class="reader-figure">' +
            '<img src="' + item.src + '" alt="' + item.alt + '" class="' + imgClass + '" style="object-position: ' + item.pos + ';">' +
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

  function stopReaderMedia() {
    if (!readerMedia) return;
    var videos = readerMedia.querySelectorAll('video');
    for (var v = 0; v < videos.length; v++) {
      try { videos[v].pause(); } catch (e) {}
    }
    var iframes = readerMedia.querySelectorAll('iframe');
    for (var f = 0; f < iframes.length; f++) {
      iframes[f].src = '';
    }
  }

  function openReader(caseId, triggerEl) {
    lastFocusedEl = triggerEl || document.activeElement;
    renderReader(caseId);
    reader.hidden = false;
    document.body.classList.add('reader-open');
    closeMobileNav();
    if (readerSheet) {
      readerSheet.focus({ preventScroll: true });
    } else if (readerClose) {
      readerClose.focus();
    }
  }

  function closeReader() {
    if (!reader || reader.hidden) return;
    stopReaderMedia();
    reader.hidden = true;
    document.body.classList.remove('reader-open');
    activeCaseId = null;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function stepReader(delta) {
    if (!activeCaseId) return;
    stopReaderMedia();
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
  /* ------------------------------------------------------------------------
     Apple-Style Continuous Gliding Campaign Catalog Pause / Play Control
     ------------------------------------------------------------------------ */
  var catalogStage = document.getElementById('catalog-stage');
  var catalogToggleBtn = document.getElementById('catalog-toggle-btn');
  var catalogToggleLabel = document.getElementById('catalog-toggle-label');

  if (catalogStage && catalogToggleBtn) {
    catalogToggleBtn.addEventListener('click', function () {
      var paused = catalogStage.classList.toggle('is-paused');
      catalogToggleBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
      catalogToggleBtn.setAttribute(
        'aria-label',
        paused ? 'Play campaign catalog motion' : 'Pause campaign catalog motion'
      );
      if (catalogToggleLabel) {
        catalogToggleLabel.textContent = paused ? 'Play' : 'Pause';
      }
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Volunteer & Community 3D Flip Cards
     ------------------------------------------------------------------------ */
  var flipCards = document.querySelectorAll('[data-flip-card]');
  for (var fc = 0; fc < flipCards.length; fc++) {
    (function (card) {
      function toggleFlip() {
        var flipped = card.classList.toggle('is-flipped');
        card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
      }

      card.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('[data-stop-flip="true"]')) return;
        toggleFlip();
      });

      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target && e.target.closest && e.target.closest('[data-stop-flip="true"]')) return;
          e.preventDefault();
          toggleFlip();
        }
      });
    })(flipCards[fc]);
  }

  // Optional query support (?open=... or ?flip=hsba|caps|both)
  try {
    var urlParams = new URLSearchParams(window.location.search);
    var flipParam = urlParams.get('flip');
    if (flipParam) {
      for (var fi = 0; fi < flipCards.length; fi++) {
        var fId = flipCards[fi].getAttribute('data-flip-card');
        if (flipParam === 'both' || flipParam === fId) {
          flipCards[fi].classList.add('is-flipped');
          flipCards[fi].setAttribute('aria-pressed', 'true');
        }
      }
    }
    var openParam = urlParams.get('open');
    if (openParam && CASE_STUDIES[openParam]) {
      openReader(openParam, null);
    }
  } catch (e) {}
})();
