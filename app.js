/* ==========================================================================
   Cruzzanna Hernandez — Portfolio Interactivity
   - Dual-Vibe Theme Toggle (Light Vibe 3 / Dark Vibe 2) + ?theme= URL support
   - Accessible Case Study Modal with Keyboard Navigation
   - Mobile Navigation and 1-Click Copy Email
   ========================================================================== */

(function () {
  'use strict';

  var CASE_ORDER = ['publicis', 'chargers', 'clippers', 'ai-ops'];

  var CASE_STUDIES = {
    publicis: {
      eyebrow: 'Case Study 01 · Publicis Media (Client: Hulu & Disney+)',
      title: 'Streaming & Live Sports Paid Social Scale',
      subtitle: 'Campaign Manager | Client: Hulu & Disney+ · June 2025 – Present · Burbank, CA',
      notice: 'NDA-Safe Case Summary: All metrics below reflect verified public campaign scale without disclosing confidential CPMs, client-proprietary spend benchmarks, or internal account data.',
      heroType: 'publicis-graphic',
      stats: [
        { val: '$2M', lbl: 'Avg. Campaign Budgets' },
        { val: '8', lbl: 'Paid Social Platforms' },
        { val: '40+', lbl: 'Brand & Originals Releases' },
        { val: '50+', lbl: 'Ad Formats QA’d' }
      ],
      challenge:
        'Launching 40+ Hulu and Disney+ Brand and Originals releases alongside evergreen Subscriber Acquisition and marquee live sports tentpoles — including Monday Night Football, College Football, and NBA on Christmas Day — requires disciplined cross-platform media planning, zero-error high-volume ad trafficking, and full-delivery pacing across 8 distinct social environments.',
      role:
        'As Campaign Manager for Hulu & Disney+ at Publicis Media, I own end-to-end paid social planning and execution: translating briefs into multi-platform plans, allocating $2M average budgets, selecting best-fit ad formats, leading 50+ format ad trafficking and QA, evaluating and launching beta ad products with 6+ platform partners, coordinating measurement studies, and producing weekly, ad hoc, and post-campaign wrap reports in Google Slides.',
      playbook: [
        '<strong>Multi-Platform Strategy &amp; Budget Pacing:</strong> Allocate $2M average budgets across 8 social platforms (Meta, TikTok, Snapchat, Pinterest, Reddit, X, LinkedIn, Discord), pacing live delivery to hit full delivery and reallocating spend mid-flight across audiences and ad formats/placements based on efficiency.',
        '<strong>50+ Format Ad Trafficking &amp; QA:</strong> Build, configure, and QA high-volume ad campaigns across 50+ formats while managing creative assets, copy deliverables, and partner approvals ahead of launch.',
        '<strong>Beta Ad Product Launches (6+ Partners):</strong> Collaborate with 6+ social platform partners during campaign planning to evaluate new beta ad products, secure approval prior to launch, test in-market, and report results to guide future adoption.',
        '<strong>Influencer Paid Amplification &amp; Genre Benchmarking:</strong> Partner with Hulu Marketing, Creative, Influencer, Analytics, Strategy, and Platform teams to boost influencer assets alongside standard promo creative and benchmark performance by genre.',
        '<strong>Measurement &amp; Performance Readouts:</strong> Coordinate Brand Lift Studies and cross-pillar testing to evaluate campaign effectiveness; pull platform performance data (CTR, CPC, VCR, CPVC, ThruPlay, and impressions) to build weekly, ad hoc, and post-campaign wrap reports in Google Slides.'
      ],
      impact:
        'Scaled paid social execution across 40+ Brand and Originals releases, evergreen Subscriber Acquisition, and major Disney+ live sports events across 8 social platforms — maintaining clean QA across 50+ ad formats, introducing approved beta ad products with 6+ platform partners, and equipping partner teams with clear wrap readouts for future launches.'
    },

    chargers: {
      eyebrow: 'Case Study 02 · Los Angeles Chargers (NFL)',
      title: '45,000+ STM Gifting Pitch & Experiential Events',
      subtitle: 'Membership Associate · Oct 2023 – June 2025 · Los Angeles, CA',
      notice: '',
      heroType: 'chargers-gallery',
      stats: [
        { val: '45,000+', lbl: 'STM Gift Rollout' },
        { val: '90%', lbl: '2024 Renewal Rate' },
        { val: '5', lbl: 'Exclusive STM Events' },
        { val: '50+', lbl: 'Daily CRM Touchpoints' }
      ],
      challenge:
        'Retaining 45,000+ NFL Season Ticket Members across a competitive Los Angeles sports market requires memorable member touchpoints, seamless experiential event execution, and responsive high-touch account communication throughout the season and renewal window.',
      role:
        'As Membership Associate with the Los Angeles Chargers, I partnered with product and merchandising teams to benchmark NFL gifting and pitch the annual Season Ticket Member gift, coordinated outreach and on-site logistics across 5 exclusive STM events, and managed high-volume Salesforce CRM member communications.',
      playbook: [
        '<strong>NFL Gifting Competitive Benchmarking &amp; Pitch:</strong> Researched gifting programs across the NFL alongside product and merchandising teams, then conceptualized and pitched the annual Season Ticket Member gift.',
        '<strong>45,000+ Member Campaign Logistics:</strong> Orchestrated cross-functional rollout logistics, vendor coordination, and fulfillment timelines to deliver the annual gift smoothly to 45,000+ Season Ticket Members.',
        '<strong>5 Exclusive STM Events:</strong> Coordinated member outreach, pre-event logistics, and on-site execution for 5 exclusive Season Ticket Member events designed to strengthen member engagement across the season.',
        '<strong>Salesforce CRM Operations:</strong> Managed 50+ daily inbound and outbound member touchpoints in Salesforce CRM, resolving complex account inquiries and turning voice-of-member feedback into retention improvements.'
      ],
      impact:
        'Supported member engagement and retention contributing to a 90% 2024 renewal rate, took the annual STM gift from competitive research and pitch to a 45,000+ member rollout, and sustained responsive service across 50+ daily Salesforce CRM touchpoints.'
    },

    clippers: {
      eyebrow: 'Case Study 03 · Los Angeles Clippers (NBA)',
      title: '540+ Live In-Arena Brand & Sponsor Activations',
      subtitle: 'Brand Activations Coordinator · Aug 2023 – May 2025 · Los Angeles, CA',
      notice: '',
      heroType: 'single-image',
      imageSrc: 'assets/clippers_court_solo.webp',
      imageAlt: 'Cruzzanna Hernandez center-court on the Los Angeles Clippers NBA floor wearing live production headset and comms pack',
      imagePos: 'center 22%',
      stats: [
        { val: '540+', lbl: 'Activations / Season' },
        { val: '42', lbl: 'NBA Home Games' },
        { val: '13', lbl: 'Promos Per Game' },
        { val: 'Live', lbl: 'Broadcast Deadlines' }
      ],
      challenge:
        'Live NBA game nights operate on tight broadcast clocks where corporate sponsors, celebrity and talent appearances, arena operations, and fan promotions must land flawlessly inside 60-second pregame, timeout, and halftime windows across 42 home games.',
      role:
        'As Brand Activations Coordinator for the Los Angeles Clippers, I directed live on-court pregame, timeout, and halftime brand activations — coordinating partner compliance, messaging cues, talent integrations, and real-time troubleshooting on headset with arena operations and production crews.',
      playbook: [
        '<strong>42-Game Live Brand Direction:</strong> Directed on-site live brand activations across 42 NBA home games, maintaining rigorous brand and sponsor standards in front of arena crowds and live broadcasts.',
        '<strong>13 In-Game Sponsor Promotions Per Night:</strong> Executed 13 high-visibility promotions per game (540+ live sponsor activations per season), coordinating live messaging cues, fan engagement, and sponsor deliverables in real time.',
        '<strong>Talent &amp; Cross-Functional Run-of-Show:</strong> Coordinated celebrity and talent integrations alongside corporate partnerships, arena operations, and production teams to keep integrated activation timelines synchronized.',
        '<strong>Real-Time On-Site Troubleshooting:</strong> Resolved live floor bottlenecks and cue adjustments instantaneously under broadcast deadlines to protect sponsor and fan experiences.'
      ],
      impact:
        'Delivered 540+ live sponsor activations per season across 42 NBA home games with real-time broadcast precision, ensuring full sponsor compliance, seamless talent integrations, and high-energy in-arena brand moments.'
    },

    'ai-ops': {
      eyebrow: 'Case Study 04 · Independent Personal Project',
      title: 'Multi-Agent Career Operations System',
      subtitle: 'Independent AI Workflow Builder · Architected with ChatGPT, Gemini, Claude & T3 Code',
      notice: 'Independent Personal Project: Designed and operated exclusively for personal workflow automation — 100% separate from Publicis Media client environments and data.',
      heroType: 'ai-graphic',
      stats: [
        { val: '4', lbl: 'Specialized Agents' },
        { val: '3', lbl: 'Quality Gates' },
        { val: '4 PM PT', lbl: 'Daily Inbox Sync' },
        { val: '4 Tools', lbl: 'AI Stack Integrated' }
      ],
      challenge:
        'Running a high-precision job search across top tech, streaming, gaming, and sports companies involves daily monitoring of 30+ direct career sites, tailored single-page resumes, structured fit scoring, and real-time email stage tracking — a workflow that breaks down quickly when tracked across scattered tabs and spreadsheets.',
      role:
        'As Architect and Builder, I designed the operating playbook, scoring rubric, quality standards, and multi-agent workflow connecting four specialized agents across ChatGPT, Gemini, Claude, and T3 Code.',
      playbook: [
        '<strong>Chief of Staff Orchestration:</strong> Built a structured 10-point fit rubric covering compensation floors, geography rules, brand standards, and review-first approval gates to prioritize high-match Campaign and GTM roles.',
        '<strong>Resume Tailoring Pipeline:</strong> Engineered dual baseline templates (Integrated Campaign &amp; Go-To-Market), a verified Bullet Bank, and an automated 3-gate QA + single-page PDF rendering workflow.',
        '<strong>Browser Sourcing &amp; Execution Agent:</strong> Configured daily watchlist runs across priority tech, entertainment, and sports career portals alongside structured JD archiving and tracker logging.',
        '<strong>Visual Application Tracker &amp; Gmail Inbox Monitor:</strong> Launched a local interactive HTML dashboard backed by JSON state plus an automated daily 4:00 PM PT inbox scan to update application stages and flag interview invitations immediately.'
      ],
      impact:
        'Turned a manual, fragmented search into a disciplined multi-agent operating system — demonstrating real hands-on workflow architecture, systems design, and practical fluency across ChatGPT, Gemini, Claude, and T3 Code.'
    }
  };

  /* ------------------------------------------------------------------------
     Theme Switcher + ?theme=dark / ?theme=light Support
     ------------------------------------------------------------------------ */
  var themeToggleBtn = document.getElementById('theme-toggle');
  var footerThemeBtn = document.getElementById('footer-theme-btn');
  var themeLabel = document.getElementById('theme-label');

  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme, persist) {
    var next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', next === 'dark' ? '#0D1017' : '#FFFFFF');
    }

    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
      themeToggleBtn.setAttribute(
        'aria-label',
        next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }

    if (themeLabel) {
      themeLabel.textContent = next === 'dark' ? 'Light' : 'Dark';
    }

    if (footerThemeBtn) {
      footerThemeBtn.textContent = next === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    }

    if (persist) {
      try {
        localStorage.setItem('cruzzanna_theme', next);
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
    applyTheme(getCurrentTheme() === 'dark' ? 'light' : 'dark', true);
  }

  applyTheme(getCurrentTheme(), false);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }
  if (footerThemeBtn) {
    footerThemeBtn.addEventListener('click', toggleTheme);
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation
     ------------------------------------------------------------------------ */
  var mobileBtn = document.getElementById('mobile-menu-btn');
  var mobileNav = document.getElementById('mobile-nav');

  function closeMobileNav() {
    if (!mobileBtn || !mobileNav) return;
    mobileNav.hidden = true;
    mobileBtn.setAttribute('aria-expanded', 'false');
  }

  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', function () {
      var isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      mobileBtn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
    });

    var mobileLinks = mobileNav.querySelectorAll('a');
    for (var i = 0; i < mobileLinks.length; i++) {
      mobileLinks[i].addEventListener('click', closeMobileNav);
    }
  }

  /* ------------------------------------------------------------------------
     1-Click Copy Email
     ------------------------------------------------------------------------ */
  var copyBtn = document.getElementById('copy-email-btn');
  var copyLabel = document.getElementById('copy-email-label');

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email') || 'cruzzannamh@gmail.com';
      var showCopied = function () {
        copyLabel.textContent = 'Copied!';
        setTimeout(function () {
          copyLabel.textContent = 'Copy Email';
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

  /* ------------------------------------------------------------------------
     Accessible Case Study Modal
     ------------------------------------------------------------------------ */
  var modal = document.getElementById('case-modal');
  var modalDialog = document.getElementById('modal-dialog');
  var modalClose = document.getElementById('modal-close');
  var modalScroll = document.getElementById('modal-scroll');
  var modalEyebrow = document.getElementById('modal-eyebrow');
  var modalHeroSlot = document.getElementById('modal-hero-slot');
  var modalTitle = document.getElementById('modal-title');
  var modalSubtitle = document.getElementById('modal-subtitle');
  var modalNotice = document.getElementById('modal-notice');
  var modalStats = document.getElementById('modal-stats');
  var modalSections = document.getElementById('modal-sections');
  var modalPrev = document.getElementById('modal-prev');
  var modalNext = document.getElementById('modal-next');

  var activeCaseId = null;
  var lastFocusedEl = null;

  function buildModalHero(data) {
    if (data.heroType === 'publicis-graphic') {
      var cardGraphic = document.querySelector('[data-case="publicis"] .graphic-publicis');
      return '<div class="modal-graphic-box">' + (cardGraphic ? cardGraphic.outerHTML : '') + '</div>';
    }
    if (data.heroType === 'ai-graphic') {
      var aiGraphic = document.querySelector('[data-case="ai-ops"] .graphic-ai');
      return '<div class="modal-graphic-box">' + (aiGraphic ? aiGraphic.outerHTML : '') + '</div>';
    }
    if (data.heroType === 'chargers-gallery') {
      return (
        '<div class="modal-gallery-2">' +
          '<figure class="modal-gallery-figure">' +
            '<img src="assets/chargers_sofi_solo.webp" alt="Cruzzanna Hernandez overlooking the SoFi Stadium NFL field in a Chargers blazer" class="modal-gallery-img" style="object-position: center 42%;">' +
            '<figcaption class="modal-gallery-caption">Game-day Season Ticket Member operations overlooking the SoFi Stadium field.</figcaption>' +
          '</figure>' +
          '<figure class="modal-gallery-figure">' +
            '<img src="assets/chargers_event_team.webp" alt="Cruzzanna Hernandez on-site with the Los Angeles Chargers event team" class="modal-gallery-img" style="object-position: center 45%;">' +
            '<figcaption class="modal-gallery-caption">On-site execution with the LA Chargers event team supporting exclusive STM events.</figcaption>' +
          '</figure>' +
        '</div>'
      );
    }
    if (data.heroType === 'single-image') {
      return (
        '<img src="' + data.imageSrc + '" alt="' + data.imageAlt + '" class="modal-hero-img" style="object-position: ' + (data.imagePos || 'center 22%') + ';">'
      );
    }
    return '';
  }

  function renderModal(caseId) {
    var data = CASE_STUDIES[caseId];
    if (!data) return;

    activeCaseId = caseId;
    modalEyebrow.textContent = data.eyebrow;
    modalHeroSlot.innerHTML = buildModalHero(data);
    modalTitle.textContent = data.title;
    modalSubtitle.textContent = data.subtitle;

    if (data.notice) {
      modalNotice.textContent = data.notice;
      modalNotice.hidden = false;
    } else {
      modalNotice.hidden = true;
    }

    var statsHtml = '';
    for (var s = 0; s < data.stats.length; s++) {
      statsHtml +=
        '<div class="modal-stat">' +
          '<div class="modal-stat-val">' + data.stats[s].val + '</div>' +
          '<div class="modal-stat-lbl">' + data.stats[s].lbl + '</div>' +
        '</div>';
    }
    modalStats.innerHTML = statsHtml;

    var playbookItems = '';
    for (var p = 0; p < data.playbook.length; p++) {
      playbookItems += '<li>' + data.playbook[p] + '</li>';
    }

    modalSections.innerHTML =
      '<div class="modal-block">' +
        '<div class="modal-block-label">01 · The Challenge</div>' +
        '<p>' + data.challenge + '</p>' +
      '</div>' +
      '<div class="modal-block">' +
        '<div class="modal-block-label">02 · My Role</div>' +
        '<p>' + data.role + '</p>' +
      '</div>' +
      '<div class="modal-block">' +
        '<div class="modal-block-label">03 · Execution Playbook</div>' +
        '<ul>' + playbookItems + '</ul>' +
      '</div>' +
      '<div class="modal-block">' +
        '<div class="modal-block-label">04 · Impact</div>' +
        '<p>' + data.impact + '</p>' +
      '</div>';

    if (modalScroll) {
      modalScroll.scrollTop = 0;
    }
  }

  function openModal(caseId, triggerEl) {
    lastFocusedEl = triggerEl || document.activeElement;
    renderModal(caseId);
    modal.hidden = false;
    document.body.classList.add('modal-open');
    closeMobileNav();
    if (modalClose) {
      modalClose.focus();
    }
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    activeCaseId = null;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function stepModal(delta) {
    if (!activeCaseId) return;
    var idx = CASE_ORDER.indexOf(activeCaseId);
    if (idx === -1) return;
    var nextIdx = (idx + delta + CASE_ORDER.length) % CASE_ORDER.length;
    renderModal(CASE_ORDER[nextIdx]);
  }

  var cards = document.querySelectorAll('.case-card[data-case]');
  for (var c = 0; c < cards.length; c++) {
    (function (card) {
      var id = card.getAttribute('data-case');
      card.addEventListener('click', function () {
        openModal(id, card);
      });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(id, card);
        }
      });
    })(cards[c]);
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }
  if (modalPrev) {
    modalPrev.addEventListener('click', function () { stepModal(-1); });
  }
  if (modalNext) {
    modalNext.addEventListener('click', function () { stepModal(1); });
  }

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMobileNav();
      closeModal();
    } else if (!modal.hidden && e.key === 'ArrowLeft') {
      stepModal(-1);
    } else if (!modal.hidden && e.key === 'ArrowRight') {
      stepModal(1);
    } else if (!modal.hidden && e.key === 'Tab' && modalDialog) {
      var focusables = modalDialog.querySelectorAll(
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
