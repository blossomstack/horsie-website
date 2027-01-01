/* Horsie interactive preview: a simulated, client-side-only mock of the Horsie workspace UI.
   No network calls, no storage, no dependencies. Everything below is canned demo data. */
(function () {
  'use strict';
  var root = document.getElementById('hx-demo');
  if (!root) return;

  /* ---------- icons (Lucide-style strokes) ---------- */
  var P = {
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    radio: '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/>',
    kanban: '<path d="M6 5v11"/><path d="M12 5v6"/><path d="M18 5v14"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8M16 17H8M10 9H8"/>',
    up: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkc: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
    phone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
    reset: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 2-1.73Z"/><path d="M12 9v4M12 17h.01"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>'
  };
  function ic(n, c) { return '<svg viewBox="0 0 24 24" aria-hidden="true"' + (c ? ' class="' + c + '"' : '') + '>' + P[n] + '</svg>'; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- static demo data ---------- */
  var SPACES = [
    { id: 'checkout', name: 'CheckoutAPI', ref: 'CheckoutAPI', bot: 'CheckoutAPI Maintainer', emoji: '🛒' },
    { id: 'ios', name: 'iOS App', ref: 'iOS', bot: 'iOS App Maintainer', emoji: '📱' },
    { id: 'marketing', name: 'Marketing', ref: 'Marketing', bot: 'Marketing Maintainer', emoji: '📣' }
  ];
  var SP = {}; SPACES.forEach(function (s) { SP[s.id] = s; });
  var COLS = [
    { id: 'todo', label: 'Todo', dot: '#71717a' },
    { id: 'in_progress', label: 'In Progress', dot: '#2563eb' },
    { id: 'review', label: 'Review', dot: '#d97706' },
    { id: 'done', label: 'Done', dot: '#16a34a' }
  ];
  var LABEL_COLORS = { release: '#8250df', P1: '#d73a4a', crash: '#e99695', widget: '#1d76db', feature: '#2da44e', l10n: '#0e8a96', api: '#5b6ee1', design: '#c25ab8', payments: '#f9a03f', cleanup: '#1abc9c', aso: '#e4c441', scheduled: '#1d76db', web: '#7bc96f', report: '#0e8a96', launch: '#c25ab8', monitoring: '#f9a03f', task: '#5b6ee1' };
  var OPTIONS = [
    { id: 'phased', label: 'Ship 2.4 with a 7-day phased release', tag: 'Recommended', desc: 'Submit build 412 for App Review today; Apple rolls it out over 7 days. Auto-pause if crash-free drops below 99.3%.' },
    { id: 'testflight', label: 'One more TestFlight week', desc: 'Keep 2.4 with the 148 TestFlight testers until Jan 8 to soak the #iOS/41 crash fix.' },
    { id: 'hold', label: 'Hold for the widget timeline', desc: 'Pull #iOS/38 (widget timeline) into 2.4 and re-plan the release next week.' }
  ];
  var OUTCOME = {
    phased: {
      reply: 'Thanks! Going with a **7-day phased release** for 2.4.',
      newIssue: { n: 45, title: 'Watch 2.4 phased rollout (days 1–7)', status: 'in_progress', labels: ['release', 'monitoring'] },
      comms: '@Marketing Maintainer iOS 2.4 is approved for a 7-day phased release starting today. Can you queue the “What’s new” post and refresh the App Store screenshots?',
      mkt: 'On it. Drafted the launch post as #Marketing/18 and moved the screenshot refresh (#Marketing/16) to In Progress. Post goes out Tue 9:00.',
      mktIssue: 'Launch post: iOS 2.4 “What’s new”', mktMove: 16
    },
    testflight: {
      reply: 'Got it: **one more TestFlight week** for 2.4.',
      newIssue: { n: 45, title: 'Extend 2.4 TestFlight soak to Jan 8', status: 'in_progress', labels: ['release', 'crash'] },
      comms: '@Marketing Maintainer heads-up: iOS 2.4 stays on TestFlight until Jan 8. Please push the launch post back a week.',
      mkt: 'Done. Rescheduled the launch post (#Marketing/18) for Tue Jan 12 and kept the screenshot refresh in Todo.',
      mktIssue: 'Launch post: iOS 2.4 (moved to Jan 12)', mktMove: null
    },
    hold: {
      reply: 'Understood: **holding 2.4** to include the widget timeline.',
      newIssue: null, moveExtra: 38,
      comms: '@Marketing Maintainer iOS 2.4 is on hold to include the widget timeline (#iOS/38). No launch post this week.',
      mkt: 'Got it. Parked the launch post draft as #Marketing/18 until the new date is set.',
      mktIssue: 'Launch post: iOS 2.4 (on hold)', mktMove: null
    }
  };

  function issue(n, title, status, labels, desc) { return { n: n, title: title, status: status, labels: labels, desc: desc || '' }; }

  function fresh(prev) {
    return {
      theme: prev ? prev.theme : 'light',
      device: prev ? prev.device : 'desktop',
      space: 'ios',
      route: { kind: 'page', space: 'ios' },
      follow: true,
      sel: null,
      submitted: false,
      submittedAt: '',
      spaceStatus: { checkout: 'running', ios: 'waiting', marketing: 'scheduled' },
      inbox: [{ id: 'ios-page', open: true }],
      commsUnread: 0,
      drawer: null,
      toasts: [],
      drafts: {},
      issues: {
        ios: [
          issue(38, 'Widget timeline: show next delivery window', 'todo', ['widget', 'feature'], 'Home-screen widget shows the next delivery window using the new timeline API.'),
          issue(44, 'Localize 2.4 “What’s new” (de, ja)', 'todo', ['l10n']),
          issue(42, 'Release 2.4: go/no-go for the App Store', 'in_progress', ['release', 'P1'], 'Build 412 passed CI and TestFlight processing. Waiting on the founder’s ship decision via the “Release 2.4 go/no-go” page.'),
          issue(41, 'Fix crash when reopening an order from a notification', 'review', ['crash', 'P1'], 'Order detail view model was released before the notification handler resumed. Fix + regression test in review.'),
          issue(39, 'Adopt cursor pagination from CheckoutAPI /v2/orders', 'done', ['api']),
          issue(36, 'Dark-mode pass on Order Details', 'done', ['design'])
        ],
        checkout: [
          issue(21, 'Rate-limit /v2/refunds per merchant', 'todo', ['api']),
          issue(17, 'Migrate /v2/orders to cursor pagination', 'in_progress', ['api', 'P1'], 'Replace offset/limit with opaque cursors. iOS already migrated (#iOS/39).'),
          issue(19, 'Idempotency keys for POST /payments', 'in_progress', ['payments']),
          issue(15, 'Drop legacy offset params after iOS 2.4 ships', 'review', ['cleanup']),
          issue(12, 'Stripe webhook retries with backoff', 'done', ['payments'])
        ],
        marketing: [
          issue(16, 'Refresh App Store screenshots for 2.4', 'todo', ['aso']),
          issue(14, 'Weekly changelog digest (Tue 9:00)', 'in_progress', ['scheduled']),
          issue(11, 'Landing page hero copy A/B test', 'review', ['web']),
          issue(9, 'December metrics recap', 'done', ['report'])
        ]
      },
      threads: {
        'hq:horsie': [
          bot('hq', ['I’m keeping an eye on **3 spaces**: CheckoutAPI has 2 sessions running, Marketing has a run scheduled for Tue 9:00, and iOS App has **1 decision waiting** on you in the Inbox.'], '8:02 AM', 'Horsie', '🐴')
        ],
        'ios:maintainer': [
          bot('ios', [{ tool: 'bash', arg: 'fastlane beta (build 412)', res: 'uploaded' }, 'Morning! Build **2.4 (412)** finished CI and TestFlight processing overnight.', { tool: 'horsie_page', arg: 'publish “Release 2.4 go/no-go”', res: 'page published' }, { tool: 'horsie_user_inbox', arg: 'ask: how should we ship 2.4?', res: 'waiting on you' }, 'I published a go/no-go page with the numbers. It needs your call before I submit anything to App Review; tracking it as #iOS/42.'], '8:12 AM')
        ],
        'ios:s1': [
          user('Reproduce the crash in #iOS/41 and fix it. Add a regression test.', '7:40 AM'),
          bot('ios', [{ tool: 'read', arg: 'Orders/OrderDetailViewModel.swift', res: '212 lines' }, { tool: 'bash', arg: 'xcodebuild test -scheme Orders', res: '1 failed' }, 'Reproduced: the view model is released before the notification handler resumes.', { tool: 'edit', arg: 'OrderDetailViewModel.swift', res: '+9 −3' }, { tool: 'bash', arg: 'xcodebuild test -scheme Orders', res: '64 passed' }, 'Fixed and covered by `testReopenFromNotification`. Moved #iOS/41 to Review.'], '7:52 AM')
        ],
        'ios:s2': [
          user('Spike: can the widget timeline show the next delivery window?', 'Yesterday'),
          bot('ios', ['Yes. WidgetKit timelines can refresh at each delivery window boundary. I sketched the approach in #iOS/38; it’s not scheduled for 2.4.'], 'Yesterday')
        ],
        'checkout:maintainer': [
          bot('checkout', ['Cursor pagination for `/v2/orders` is live on staging, and iOS App already migrated (#iOS/39).', { tool: 'session', arg: 'start “Idempotency keys for POST /payments”', res: 'running' }, 'Two sessions are running now. I’ll move #CheckoutAPI/15 once iOS 2.4 ships.'], '8:30 AM')
        ],
        'checkout:s1': [
          user('Migrate /v2/orders to cursor pagination; keep offset params for one release.', '8:05 AM'),
          bot('checkout', [{ tool: 'edit', arg: 'src/routes/orders.rs', res: '+58 −21' }, { tool: 'bash', arg: 'cargo test -p api orders', res: '37 passed' }, 'Cursor pagination is in; offset params still accepted with a deprecation header.'], '8:21 AM')
        ],
        'checkout:s2': [
          user('Add idempotency keys for POST /payments.', '8:31 AM'),
          bot('checkout', [{ tool: 'bash', arg: 'cargo test -p api payments', res: 'running…', run: true }], '8:33 AM')
        ],
        'marketing:maintainer': [
          bot('marketing', ['Next scheduled run: **Weekly changelog digest**, Tue 9:00.', 'Holding the iOS 2.4 launch post until the ship decision lands.'], '7:15 AM')
        ],
        'marketing:s1': [
          bot('marketing', [{ tool: 'schedule', arg: 'cron “0 9 * * TUE”', res: 'next: Tue 9:00' }, 'Scheduled. I’ll draft the digest from merged PRs and done issues across all spaces.'], 'Mon')
        ]
      },
      comms: [
        { id: 'c0', divider: 'Today' },
        cm('checkout', '@iOS App Maintainer `/v2/orders` now returns cursors on staging. Offset params keep working for one more release.', '8:24 AM'),
        cm('ios', 'Thanks, already on cursors since #iOS/39. 2.4 is waiting on a ship decision.', '8:26 AM'),
        cm('you', 'Let’s not launch anything big on a Friday.', '8:40 AM'),
        cm('marketing', 'Noted. Launch posts are scheduled for Tue 9:00 by default.', '8:41 AM')
      ]
    };
  }
  var mid = 0;
  function uid() { mid += 1; return 'm' + mid; }
  function bot(space, parts, time, name, emoji) {
    return { id: uid(), role: 'bot', space: space, name: name, emoji: emoji, time: time, parts: parts.map(function (p) {
      return typeof p === 'string' ? { type: 'text', text: p, shown: p.length } : { type: 'tool', tool: p.tool, arg: p.arg, res: p.res, st: p.run ? 'run' : 'done' };
    }) };
  }
  function user(text, time, page) { return { id: uid(), role: 'user', text: text, time: time, page: page }; }
  function cm(from, text, time, to) { return { id: uid(), from: from, text: text, time: time, to: to }; }

  var SESSIONS = {
    ios: [{ id: 's1', title: 'Fix notification reopen crash' }, { id: 's2', title: 'Widget timeline spike' }],
    checkout: [{ id: 's1', title: 'Migrate /v2/orders to cursors', run: true }, { id: 's2', title: 'Idempotency keys for payments', run: true }],
    marketing: [{ id: 's1', title: 'Weekly changelog digest', sched: true }]
  };
  var PAGES = { ios: 'Release 2.4 go/no-go' };
  var CHIPS = {
    ios: ['What’s left before 2.4?', 'Summarize crash reports', 'Add a task: App Store promo text'],
    checkout: ['What’s left on the board?', 'How is the pagination migration going?', 'Add a task: p95 latency alert'],
    marketing: ['What’s scheduled this week?', 'What’s left on the board?', 'Add a task: reply to App Store reviews']
  };

  var S = fresh();
  var epoch = 0;
  var timers = [];
  var mq = window.matchMedia ? window.matchMedia('(max-width: 760px)') : null;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function later(fn, ms) { var e = epoch; timers.push(setTimeout(function () { if (e === epoch) fn(); }, reduced ? Math.min(ms, 60) : ms)); }
  function isPhone() { return S.device === 'iphone' || (mq && mq.matches); }
  function nowLabel() { var d = new Date(); var h = d.getHours(), m = d.getMinutes(); return ((h + 11) % 12 + 1) + ':' + (m < 10 ? '0' : '') + m + (h < 12 ? ' AM' : ' PM'); }

  /* ---------- text formatting (segment-based so streaming never shows half markup) ---------- */
  function segs(text) {
    var out = [], re = /(\*\*[^*]+\*\*|`[^`]+`|#(?:iOS|CheckoutAPI|Marketing)\/\d+|@(?:Marketing|iOS App|CheckoutAPI) Maintainer)/g, last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) out.push({ t: 'x', s: text.slice(last, m.index) });
      var v = m[0];
      if (v[0] === '*') out.push({ t: 'b', s: v.slice(2, -2) });
      else if (v[0] === '`') out.push({ t: 'c', s: v.slice(1, -1) });
      else out.push({ t: 'r', s: v });
      last = m.index + v.length;
    }
    if (last < text.length) out.push({ t: 'x', s: text.slice(last) });
    return out;
  }
  function fmt(text, limit) {
    var n = limit == null ? Infinity : limit, h = '';
    segs(text).forEach(function (g) {
      if (n <= 0) return;
      var s = g.s.length > n ? g.s.slice(0, n) : g.s; n -= g.s.length;
      s = esc(s);
      h += g.t === 'b' ? '<b>' + s + '</b>' : g.t === 'c' ? '<code>' + s + '</code>' : g.t === 'r' ? '<span class="at">' + s + '</span>' : s;
    });
    return h;
  }

  /* ---------- derived ---------- */
  function openInbox() { return S.inbox.filter(function (i) { return i.open; }).length; }
  function threadKey(r) { return r.kind === 'horsie' ? 'hq:horsie' : r.space + ':' + (r.kind === 'session' ? r.thread : 'maintainer'); }
  function routeKey(r) { return r.kind + ':' + (r.space || '') + ':' + (r.thread || ''); }
  function findIssue(space, n) { var l = S.issues[space]; for (var i = 0; i < l.length; i++) if (l[i].n === n) return l[i]; return null; }
  function nextN(space) { return S.issues[space].reduce(function (a, i) { return Math.max(a, i.n); }, 0) + 1; }

  /* ---------- render: chrome ---------- */
  function navBtn(action, current, inner, meta, title) {
    return '<button class="hx-nav" data-a="' + action + '" aria-current="' + current + '"' + (title ? ' title="' + esc(title) + '"' : '') + '><span>' + inner + '</span>' + (meta ? '<span class="meta">' + meta + '</span>' : '') + '</button>';
  }
  function spaceMeta(id) {
    var st = S.spaceStatus[id];
    if (st === 'running') return '<span class="hx-dot run" title="Running"></span>';
    if (st === 'waiting') return '<span class="hx-badge wait" title="1 decision waiting">1</span>';
    if (st === 'scheduled') return '<span class="i12" title="Scheduled: Tue 9:00">' + ic('clock') + '</span><span class="sched-t">Tue 9:00</span>';
    return '';
  }
  function globalRail() {
    var r = S.route, n = openInbox();
    var h = '<aside class="hx-grail" aria-label="Global navigation">';
    h += '<div class="hx-search"><span>' + ic('search', 'i14') + 'Search…</span><kbd>⌘K</kbd></div><div class="hx-scroll">';
    h += '<div class="hx-grp"><div class="hx-h">HQ</div>';
    h += navBtn('nav:horsie', r.kind === 'horsie', '<span class="hx-avatar">🐴</span><span>Horsie</span>', '<span class="hx-dot run"></span>', 'Horsie');
    h += navBtn('nav:inbox', r.kind === 'inbox', ic('inbox') + '<span>Inbox</span>', n ? '<span class="hx-badge pop-inbox" data-badge="inbox">' + n + '</span>' : '', 'Inbox');
    h += navBtn('nav:comms', r.kind === 'comms', ic('radio') + '<span>Comms</span>', S.commsUnread ? '<span class="hx-badge">' + S.commsUnread + '</span>' : '', 'Comms');
    h += '</div><div class="hx-grp"><div class="hx-h"><span>Spaces</span><span class="i14">' + ic('plus') + '</span></div>';
    SPACES.forEach(function (s) {
      var cur = S.space === s.id && ['inbox', 'comms', 'horsie'].indexOf(r.kind) < 0;
      h += navBtn('space:' + s.id, cur, '<span class="hx-sp-ic">' + esc(s.name[0]) + '</span><span>' + esc(s.name) + '</span>', spaceMeta(s.id), s.name);
    });
    h += '</div></div><div class="hx-foot">' + navBtn('noop', false, ic('gear') + '<span>Settings</span>', '') +
      '<button class="hx-ib" data-a="theme" aria-label="' + (S.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme') + '" title="Toggle theme">' + ic(S.theme === 'dark' ? 'sun' : 'moon') + '</button></div></aside>';
    return h;
  }
  function spaceRail() {
    var s = SP[S.space], r = S.route, inSpace = r.space === s.id;
    var h = '<aside class="hx-srail" aria-label="' + esc(s.name) + ' navigation"><div class="hx-shead"><span>' + esc(s.name) + '</span><span class="hx-ib i14">' + ic('gear') + '</span></div><div class="hx-scroll"><div class="hx-grp">';
    var running = S.spaceStatus[s.id] === 'running';
    h += navBtn('nav:maintainer', inSpace && r.kind === 'maintainer', '<span class="hx-avatar">' + s.emoji + '</span><span>' + esc(s.bot) + '</span>', running ? '<span class="hx-dot run"></span>' : '');
    var open = S.issues[s.id].filter(function (i) { return i.status !== 'done'; }).length;
    h += navBtn('nav:issues', inSpace && r.kind === 'issues', ic('kanban') + '<span>Issues</span>', '<span class="hx-badge gray">' + open + '</span>');
    h += '</div><div class="hx-grp"><div class="hx-h">Pages</div>';
    if (PAGES[s.id]) {
      h += '<button class="hx-sess" data-a="nav:page" aria-current="' + (inSpace && r.kind === 'page') + '">' + ic('file') + '<span>' + esc(PAGES[s.id]) + '</span>' +
        (S.submitted ? '<span class="i12" style="flex:none;color:var(--ok)">' + ic('check') + '</span>' : '<span class="hx-dot sm" style="background:var(--accent)" title="Open"></span>') + '</button>';
    } else h += '<div class="hx-sess mut" style="cursor:default">No pages yet</div>';
    h += '</div><div class="hx-grp"><div class="hx-h">Sessions <span style="font-weight:400">' + SESSIONS[s.id].length + '</span></div>';
    SESSIONS[s.id].forEach(function (x) {
      h += '<button class="hx-sess" data-a="session:' + x.id + '" aria-current="' + (inSpace && r.kind === 'session' && r.thread === x.id) + '">' + ic(x.sched ? 'clock' : 'msg') + '<span>' + esc(x.title) + '</span>' + (x.run ? '<span class="hx-dot sm run"></span>' : '') + '</button>';
    });
    h += '</div></div></aside>';
    return h;
  }
  function crumb() {
    var r = S.route, s = SP[r.space] || SP[S.space];
    switch (r.kind) {
      case 'horsie': return ['HQ', 'Horsie'];
      case 'inbox': return ['HQ', 'Inbox'];
      case 'comms': return ['HQ', 'Comms'];
      case 'issues': return [s.name, 'Issues'];
      case 'page': return [s.name, PAGES[s.id] || 'Pages'];
      case 'session': return [s.name, SESSIONS[s.id].filter(function (x) { return x.id === r.thread; })[0].title];
      default: return [s.name, s.bot];
    }
  }
  function phoneTabs() {
    var r = S.route, n = openInbox();
    function t(a, icon, label, cur, badge) { return '<button data-a="' + a + '" aria-current="' + cur + '">' + ic(icon) + label + (badge ? '<span class="hx-badge' + (a === 'nav:inbox' ? ' urgent" data-badge="inbox' : '') + '">' + badge + '</span>' : '') + '</button>'; }
    return '<nav class="hx-tabs" aria-label="Tabs">' +
      t('nav:maintainer', 'msg', 'Chat', r.kind === 'maintainer' || r.kind === 'session') +
      t('nav:page', 'file', 'Page', r.kind === 'page') +
      t('nav:issues', 'kanban', 'Issues', r.kind === 'issues') +
      t('nav:comms', 'radio', 'Comms', r.kind === 'comms', S.commsUnread) +
      t('nav:inbox', 'inbox', 'Inbox', r.kind === 'inbox', n) + '</nav>';
  }
  function spaceBar() {
    var inGlobal = ['inbox', 'comms', 'horsie'].indexOf(S.route.kind) >= 0;
    return '<div class="hx-spacebar" role="tablist" aria-label="Spaces">' + SPACES.map(function (s) {
      var st = S.spaceStatus[s.id];
      var dot = st === 'running' ? '<span class="hx-dot sm run"></span>' : st === 'waiting' ? '<span class="hx-dot sm wait"></span>' : st === 'scheduled' ? '<span class="i12">' + ic('clock') + '</span>' : '';
      return '<button data-a="space:' + s.id + '" aria-current="' + (!inGlobal && S.space === s.id) + '">' + dot + esc(s.name) + '</button>';
    }).join('') + '</div>';
  }

  /* ---------- render: views ---------- */
  function pageView() {
    var s = SP[S.route.space];
    if (!PAGES[s.id]) {
      return '<div class="hx-inbox"><div class="hx-empty"><div class="ic" style="background:var(--bg-active);color:var(--text-muted)">' + ic('file') + '</div><b>No pages in ' + esc(s.name) + '</b>Maintainer bots publish pages here when they need a structured review or decision.</div></div>';
    }
    var sub = S.submitted, h = '<div class="hx-page">';
    h += '<div class="hx-ptitle"><div><h3>Release 2.4 go/no-go</h3><p>Published by iOS App Maintainer · 8:12 AM · linked to #iOS/42</p></div>' +
      (sub ? '<span class="hx-status ok"><span class="hx-dot"></span>Submitted</span>' : '<span class="hx-status"><span class="hx-dot"></span>Open</span>') + '</div>';
    if (sub) h += '<div class="hx-callout ok">' + ic('checkc') + '<div><b>Responses submitted &amp; sent to session</b>The iOS App Maintainer picked it up at ' + esc(S.submittedAt) + '.</div></div>';
    h += '<div class="hx-metrics">' +
      metric('Crash-free sessions', '99.6%', '+0.4 pts vs 2.3 · last 7 days') +
      metric('TestFlight testers', '148', '31 new this week') +
      metric('Open P1 bugs', '1', '#iOS/41 fix is in review') + '</div>';
    h += '<div class="hx-callout">' + ic('alert') + '<div><b>One flaky snapshot test quarantined</b>Build 412 passed UI tests on iPhone 15 and iPhone SE. <code style="font-size:11.5px">OrderListSnapshotTests</code> is quarantined until #iOS/44 lands.</div></div>';
    h += '<section class="hx-choice' + (!S.sel && !sub ? ' coach' : '') + '"><h4>How should we ship 2.4?<span class="hx-req">Required</span></h4><p>Pick one. The maintainer updates the board and tells Marketing.</p>';
    h += '<div class="hx-opts" role="radiogroup" aria-label="How should we ship 2.4?">';
    OPTIONS.forEach(function (o) {
      h += '<button class="hx-opt" role="radio" data-a="opt:' + o.id + '" aria-checked="' + (S.sel === o.id) + '"' + (sub ? ' disabled' : '') + '><span class="hx-radio"></span><span><span class="l">' + esc(o.label) + (o.tag ? '<span class="hx-tag">' + o.tag + '</span>' : '') + '</span><span class="s" style="display:block">' + fmt(o.desc) + '</span></span></button>';
    });
    h += '</div><div class="hx-submitrow">';
    if (sub) h += '<span class="mut">Submitted at ' + esc(S.submittedAt) + '</span><button class="hx-secondary" data-a="nav:maintainer">View in chat ' + ic('arrow', 'i14') + '</button>';
    else h += '<span class="mut">' + (S.sel ? 'Ready to submit' : 'Choose an option to continue') + '</span><button class="hx-primary" data-a="submit"' + (S.sel ? '' : ' disabled') + '>Submit ' + ic('up', 'i14') + '</button>';
    h += '</div></section></div>';
    return h;
  }
  function metric(k, v, d) { return '<div class="hx-metric"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="d">' + fmt(d) + '</div></div>'; }

  function msgHtml(m) {
    if (m.role === 'user') {
      return '<div class="hx-umsg" data-mid="' + m.id + '"><div>' + (m.page ? '<span class="hx-tool" style="margin:0 0 6px">' + ic('file', 'i14') + '<span class="mono">' + esc(m.page) + '</span></span>' : '') + fmt(m.text) + '</div></div>';
    }
    var s = SP[m.space], name = m.name || (s && s.bot), emoji = m.emoji || (s && s.emoji);
    var h = '<div class="hx-msg" data-mid="' + m.id + '"><div class="who"><span class="hx-avatar">' + emoji + '</span>' + esc(name) + '<span class="mut">' + esc(m.time) + '</span></div><div class="body">';
    for (var i = 0; i < m.parts.length; i++) {
      var p = m.parts[i];
      if (p.type === 'text') {
        if (!p.shown) break;
        h += '<p>' + fmt(p.text, p.shown) + (m.streaming && p.shown < p.text.length ? '<span class="hx-caret"></span>' : '') + '</p>';
        if (p.shown < p.text.length) break;
      } else {
        if (!p.st || p.st === 'wait') break;
        h += '<div class="hx-tool">' + (p.st === 'run' ? '<span class="hx-spin"></span>' : '<span class="ok i14">' + ic('check') + '</span>') + '<span class="mono">' + esc(p.tool) + '</span><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + fmt(p.arg) + '</span><span class="r">' + (p.st === 'run' ? 'running…' : esc(p.res)) + '</span></div>';
        if (p.st === 'run') break;
      }
    }
    return h + '</div></div>';
  }
  function chatView() {
    var key = threadKey(S.route), space = S.route.kind === 'horsie' ? null : S.route.space;
    var msgs = S.threads[key] || [];
    var streaming = msgs.some(function (m) { return m.streaming; });
    var chips = space ? CHIPS[space] : ['Summarize my spaces', 'What’s waiting on me?'];
    var h = '<div class="hx-chatwrap"><div class="hx-view" data-scroll="bottom"><div class="hx-chat">' + msgs.map(msgHtml).join('') + '</div></div>';
    h += '<form class="hx-compose" data-form="chat"><div class="hx-chips">' + chips.map(function (c) { return '<button type="button" class="hx-chip" data-a="chip" data-t="' + esc(c) + '"' + (streaming ? ' disabled' : '') + '>' + esc(c) + '</button>'; }).join('') + '</div>';
    var d = S.drafts[key] || '';
    h += '<div class="hx-box"><input data-k="compose" aria-label="Message" autocomplete="off" maxlength="200" placeholder="Message ' + esc(space ? SP[space].bot : 'Horsie') + '…" value="' + esc(d) + '"><button class="hx-send" type="submit" aria-label="Send"' + (d.trim() && !streaming ? '' : ' disabled') + '>' + ic('up', 'i14') + '</button></div></form></div>';
    return h;
  }
  function animStyle(t) { if (!t) return ''; var e = Date.now() - t; return e < 1700 ? ' style="animation-delay:-' + e + 'ms"' : ''; }
  function issuesView() {
    var sp = S.route.space, list = S.issues[sp], ref = SP[sp].ref;
    var h = '<div class="hx-board">';
    COLS.forEach(function (c) {
      var items = list.filter(function (i) { return i.status === c.id; });
      var flash = items.some(function (i) { return i.anim && Date.now() - i.anim < 1700; });
      h += '<section class="hx-col' + (flash ? ' flash' : '') + '" data-col="' + c.id + '"><div class="hx-colh"><span><span class="hx-dot" style="background:' + c.dot + '"></span>' + c.label + '</span><span class="hx-cnt">' + items.length + '</span></div><div class="hx-cards">';
      items.forEach(function (i) {
        var moving = i.anim && Date.now() - i.anim < 1700;
        h += '<button class="hx-card' + (moving ? ' moved' : '') + '" data-a="card:' + i.n + '" aria-current="' + (S.drawer === i.n) + '"' + (moving ? animStyle(i.anim) : '') + '><div class="n">#' + ref + '/' + i.n + '</div><div class="ti">' + esc(i.title) + '</div><div class="hx-labels">' + i.labels.map(labelHtml).join('') + '</div></button>';
      });
      h += '</div></section>';
    });
    h += '</div>';
    return h;
  }
  function labelHtml(l) { return '<span class="hx-label" style="--c:' + (LABEL_COLORS[l] || '#5b6ee1') + '">' + esc(l) + '</span>'; }
  function drawerHtml() {
    var sp = S.route.space, i = findIssue(sp, S.drawer);
    if (!i) return '';
    var col = COLS.filter(function (c) { return c.id === i.status; })[0];
    var h = '<aside class="hx-drawer" aria-label="Issue details"' + animStyle(S.drawerAt) + '><div style="display:flex;justify-content:space-between;align-items:center"><span class="mono mut" style="font-size:12px">#' + SP[sp].ref + '/' + i.n + '</span><button class="hx-ib" data-a="drawer-close" aria-label="Close">' + ic('x') + '</button></div>';
    h += '<h4>' + esc(i.title) + '</h4><div class="hx-labels">' + i.labels.map(labelHtml).join('') + '</div>';
    h += '<dl><dt>Status</dt><dd><span class="hx-dot sm" style="background:' + col.dot + '"></span> ' + col.label + '</dd><dt>Space</dt><dd>' + esc(SP[sp].name) + '</dd><dt>Assignee</dt><dd>' + esc(SP[sp].bot) + '</dd>' +
      (sp === 'ios' && i.n === 42 ? '<dt>Linked</dt><dd><button class="at" style="color:var(--accent-text);font-weight:500" data-a="nav:page">Release 2.4 go/no-go</button></dd>' : '') + '</dl>';
    h += '<p class="desc">' + fmt(i.desc || 'No description yet.') + '</p><div class="hx-h" style="padding:16px 0 6px">Move to</div><div class="hx-labels">';
    COLS.forEach(function (c) { if (c.id !== i.status) h += '<button class="hx-secondary" data-a="move:' + c.id + '" style="padding:4px 10px;font-size:12px"><span class="hx-dot sm" style="background:' + c.dot + '"></span>' + c.label + '</button>'; });
    return h + '</div></aside>';
  }
  function commsView() {
    var h = '<div class="hx-chatwrap"><div class="hx-view" data-scroll="bottom"><div class="hx-comms">';
    S.comms.forEach(function (m) {
      if (m.divider) { h += '<div class="hx-divider"><span>' + esc(m.divider) + '</span></div>'; return; }
      var you = m.from === 'you', s = SP[m.from];
      var fresh = m.anim && Date.now() - m.anim < 1700;
      h += '<div class="hx-cm' + (fresh ? ' new' : '') + '"' + (fresh ? animStyle(m.anim) : '') + '><span class="hx-avatar lg">' + (you ? '🙂' : m.from === 'horsie' ? '🐴' : s.emoji) + '</span><div style="min-width:0"><div class="top"><b>' + (you ? 'You' : m.from === 'horsie' ? 'Horsie' : esc(s.bot)) + '</b>' +
        (s ? '<span class="sp">' + esc(s.name) + '</span>' : '') +
        (m.to ? '<span class="hx-route">' + ic('arrow', 'i12') + esc(SP[m.to].name) + '</span>' : '') + '<span class="mut">' + esc(m.time) + '</span></div><div class="tx">' + fmt(m.text) + '</div></div></div>';
    });
    var d = S.drafts.comms || '';
    h += '</div></div><form class="hx-compose" data-form="comms"><div class="hx-chips"><button type="button" class="hx-chip" data-a="chip" data-t="@Marketing Maintainer what’s going out this week?">@Marketing Maintainer what’s going out this week?</button><button type="button" class="hx-chip" data-a="chip" data-t="@CheckoutAPI Maintainer any blockers?">@CheckoutAPI Maintainer any blockers?</button></div>' +
      '<div class="hx-box"><input data-k="compose" aria-label="Message Comms" autocomplete="off" maxlength="200" placeholder="Message everyone · @mention a maintainer…" value="' + esc(d) + '"><button class="hx-send" type="submit" aria-label="Send"' + (d.trim() ? '' : ' disabled') + '>' + ic('up', 'i14') + '</button></div></form></div>';
    return h;
  }
  function inboxView() {
    var it = S.inbox[0];
    var h = '<div class="hx-inbox"><div class="hx-seg" style="align-self:flex-start"><button aria-pressed="true">For me · ' + openInbox() + '</button><button aria-pressed="false" data-a="noop">All</button></div>';
    if (it.open) {
      h += itemHtml(true);
    } else {
      h += '<div class="hx-empty"><div class="ic">' + ic('check') + '</div><b>All caught up</b>Nothing is waiting on you across your 3 spaces.</div><div class="hx-h" style="padding:0">Resolved today</div>' + itemHtml(false);
    }
    return h + '</div>';
  }
  function itemHtml(open) {
    return '<article class="hx-item' + (open ? ' open' : '') + '"><span class="hx-avatar md">📱</span><div style="min-width:0;flex:1"><h4>Release 2.4: how should we ship?</h4><div class="row"><span class="sec">iOS App Maintainer</span><span class="mut">· iOS App · 8:12 AM</span><span class="hx-kind">Decision</span>' +
      (open ? '' : '<span class="hx-status ok" style="padding:1px 8px;font-size:10.5px">Answered</span>') + '</div>' +
      '<p class="txt">' + (open ? 'Build 412 is ready. Pick a rollout plan on the page; I’ll update #iOS/42 and let Marketing know.' : 'You chose: <b>' + esc(OPTIONS.filter(function (o) { return o.id === S.sel; })[0].label) + '</b>') + '</p>' +
      '<div class="act"><button class="' + (open ? 'hx-primary' : 'hx-secondary') + '" data-a="nav:page:ios">' + ic('file', 'i14') + 'Open page</button></div></div></article>';
  }

  /* ---------- main render ---------- */
  function mainView() {
    switch (S.route.kind) {
      case 'page': return '<div class="hx-view">' + pageView() + '</div>';
      case 'issues': return '<div class="hx-view" data-scroll="x">' + issuesView() + '</div>' + (S.drawer ? drawerHtml() : '');
      case 'comms': return commsView();
      case 'inbox': return '<div class="hx-view">' + inboxView() + '</div>';
      default: return chatView();
    }
  }
  var lastRoute = '', lastScroll = 0;
  function render() {
    var phone = isPhone();
    var prevView = root.querySelector('.hx-view');
    var rk = routeKey(S.route);
    if (prevView && rk === lastRoute) lastScroll = prevView.scrollTop; else lastScroll = 0;
    var active = document.activeElement, focusK = active && root.contains(active) ? (active.getAttribute('data-k') || active.getAttribute('data-a')) : null;
    var selStart = focusK === 'compose' ? active.selectionStart : null;

    root.className = 'hx' + (phone ? ' phone' : '');
    root.setAttribute('data-theme', S.theme);
    var c = crumb();
    var bar = '<div class="hx-bar"><span class="hx-pill"><i></i>Interactive preview · simulated</span><div class="hx-tools">' +
      '<div class="hx-seg hx-devseg" role="group" aria-label="Layout"><button data-a="device:desktop" aria-pressed="' + (S.device === 'desktop') + '">' + ic('monitor', 'i14') + 'Desktop</button><button data-a="device:iphone" aria-pressed="' + (S.device === 'iphone') + '">' + ic('phone', 'i14') + 'iPhone</button></div>' +
      '<button class="hx-tbtn" data-a="theme" aria-label="' + (S.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme') + '">' + ic(S.theme === 'dark' ? 'sun' : 'moon', 'i14') + (S.theme === 'dark' ? 'Light' : 'Dark') + '</button>' +
      '<button class="hx-tbtn" data-a="reset">' + ic('reset', 'i14') + 'Reset</button></div></div>';
    var main = '<div class="hx-main">' + (phone ? spaceBar() : '') +
      '<header class="hx-mhead"><div class="hx-crumb"><span class="p">' + esc(c[0]) + '</span><span class="p">/</span><span class="t">' + esc(c[1]) + '</span></div><span class="hx-live"><span class="hx-dot"></span><span>Live</span></span></header>' +
      mainView() + (phone ? phoneTabs() : '') + '</div>';
    var frame = '<div class="hx-frame">' + (phone ? '<div class="hx-status-bar"><span>9:41</span><span>' + ic('radio', 'i14') + '<i></i></span></div>' : globalRail() + spaceRail()) + main +
      '<div class="hx-toasts" role="status" aria-live="polite">' + S.toasts.map(function (t) {
        return '<div class="hx-toast"' + animStyle(t.at) + '>' + ic('checkc', 'i14') + '<span>' + fmt(t.text) + '</span>' + (t.go ? '<button data-a="' + t.go + '">' + esc(t.cta) + '</button>' : '') + '</div>';
      }).join('') + '</div></div>';
    root.innerHTML = bar + '<div class="hx-stage">' + (phone ? '<div class="hx-phone">' + frame + '</div>' : frame) + '</div>';

    var v = root.querySelector('.hx-view');
    if (v) {
      if (v.getAttribute('data-scroll') === 'bottom') v.scrollTop = v.scrollHeight;
      else v.scrollTop = lastScroll;
      if (v.getAttribute('data-scroll') === 'x') {
        var fl = v.querySelector('.hx-col.flash');
        var board = v.querySelector('.hx-board');
        if (fl && phone && board) board.scrollLeft = fl.offsetLeft - 14;
      }
    }
    lastRoute = rk;
    if (focusK) {
      var el = focusK === 'compose' ? root.querySelector('[data-k="compose"]') : root.querySelector('[data-a="' + focusK + '"]');
      if (el) { el.focus({ preventScroll: true }); if (selStart != null && el.setSelectionRange) el.setSelectionRange(selStart, selStart); }
    }
  }
  function patchMsg(key, m) {
    if (['maintainer', 'session', 'horsie'].indexOf(S.route.kind) < 0 || threadKey(S.route) !== key) return;
    var node = root.querySelector('[data-mid="' + m.id + '"]');
    if (!node) { render(); return; }
    node.outerHTML = msgHtml(m);
    var v = root.querySelector('.hx-view'); if (v) v.scrollTop = v.scrollHeight;
  }

  /* ---------- simulation ---------- */
  function toast(text, go, cta) {
    var t = { id: uid(), text: text, go: go, cta: cta, at: Date.now() };
    S.toasts = S.toasts.concat([t]).slice(isPhone() ? -1 : -2);
    later(function () { S.toasts = S.toasts.filter(function (x) { return x.id !== t.id; }); render(); }, 5200);
  }
  function stream(key, space, parts, done) {
    var m = { id: uid(), role: 'bot', space: space, name: space ? null : 'Horsie', emoji: space ? null : '🐴', time: nowLabel(), streaming: true, parts: parts.map(function (p) {
      return typeof p === 'string' ? { type: 'text', text: p, shown: 0 } : { type: 'tool', tool: p.tool, arg: p.arg, res: p.res, st: 'wait', fx: p.fx };
    }) };
    S.threads[key].push(m);
    render();
    var pi = 0;
    function step() {
      var p = m.parts[pi];
      if (!p) { m.streaming = false; render(); if (done) done(); return; }
      if (p.type === 'text') {
        p.shown = Math.min(p.text.length, p.shown + 3);
        patchMsg(key, m);
        if (p.shown >= p.text.length) { pi++; later(step, 160); } else later(step, 18);
      } else if (p.st === 'wait') { p.st = 'run'; patchMsg(key, m); later(step, 650); }
      else { p.st = 'done'; pi++; if (p.fx) { p.fx(); render(); } else patchMsg(key, m); later(step, 220); }
    }
    later(step, 350);
  }
  function go(route) {
    S.route = route;
    if (route.space) S.space = route.space;
    S.drawer = null;
    if (route.kind === 'comms') S.commsUnread = 0;
  }
  function moveIssue(space, n, status) { var i = findIssue(space, n); if (i) { i.status = status; i.anim = Date.now(); } }

  function submit() {
    if (!S.sel || S.submitted) return;
    var o = OUTCOME[S.sel], opt = OPTIONS.filter(function (x) { return x.id === S.sel; })[0];
    S.submitted = true; S.submittedAt = nowLabel(); S.follow = true;
    S.inbox[0].open = false;
    S.spaceStatus.ios = 'running';
    S.threads['ios:maintainer'].push(user('Submitted: **' + opt.label + '**', S.submittedAt, 'Release 2.4 go/no-go'));
    toast('Responses submitted & sent to session');
    render();
    var b = root.querySelector('[data-badge="inbox"]'); if (b) b.classList.add('pop');

    later(function () {
      if (S.follow) go({ kind: 'maintainer', space: 'ios' });
      var parts = [o.reply, { tool: 'space_issues', arg: 'move #iOS/42 → done', res: 'moved', fx: function () { moveIssue('ios', 42, 'done'); } }];
      if (o.newIssue) parts.push({ tool: 'space_issues', arg: 'create “' + o.newIssue.title + '”', res: '#iOS/' + o.newIssue.n, fx: function () {
        var x = o.newIssue; S.issues.ios.push(issue(x.n, x.title, x.status, x.labels, 'Created by iOS App Maintainer from the 2.4 go/no-go decision.')); S.issues.ios[S.issues.ios.length - 1].anim = Date.now();
      } });
      if (o.moveExtra) parts.push({ tool: 'space_issues', arg: 'move #iOS/' + o.moveExtra + ' → in_progress', res: 'moved', fx: function () { moveIssue('ios', o.moveExtra, 'in_progress'); } });
      parts.push({ tool: 'inter_space', arg: 'message → Marketing Maintainer', res: 'delivered', fx: function () {
        S.comms.push(Object.assign(cm('ios', o.comms, nowLabel(), 'marketing'), { anim: Date.now() }));
        if (S.route.kind !== 'comms') S.commsUnread += 1;
      } });
      parts.push('Done: #iOS/42 is closed, the board is updated, and I let Marketing know in Comms.');
      stream('ios:maintainer', 'ios', parts, function () {
        S.spaceStatus.ios = 'idle';
        // Walk the visitor through the result unless they've started clicking around.
        later(function () {
          if (S.follow) { go({ kind: 'issues', space: 'ios' }); moveIssue('ios', 42, 'done'); }
          toast('#iOS/42 moved to **Done**', S.route.kind === 'issues' ? null : 'nav:issues:ios', 'View board');
          render();
          later(function () {
            S.comms.push(Object.assign(cm('marketing', o.mkt, nowLabel(), 'ios'), { anim: Date.now() }));
            S.issues.marketing.push(issue(18, o.mktIssue, 'todo', ['launch'], 'Requested by iOS App Maintainer via Comms.'));
            S.issues.marketing[S.issues.marketing.length - 1].anim = Date.now();
            if (o.mktMove) moveIssue('marketing', o.mktMove, 'in_progress');
            if (S.follow) go({ kind: 'comms' });
            else if (S.route.kind !== 'comms') S.commsUnread += 1;
            toast('Marketing Maintainer replied in **Comms**', S.route.kind === 'comms' ? null : 'nav:comms', 'Open');
            render();
            later(function () {
              if (!isPhone()) toast('Now flip to **iPhone**: same live state.', 'device:iphone', 'Try it');
              else toast('Tap **Reset** to replay, or try another space.');
              render();
            }, 2600);
          }, 2600);
        }, 900);
      });
    }, 900);
  }

  function reply(key, space, text) {
    var t = text.toLowerCase(), sp = space ? SP[space] : null;
    if (/^add a task:/i.test(text) || (!/\?$/.test(text.trim()) && space && !/(left|board|status|summar|scheduled|crash|pagination|going)/.test(t))) {
      var title = text.replace(/^add a task:\s*/i, '').trim();
      title = title.charAt(0).toUpperCase() + title.slice(1);
      if (title.length > 64) title = title.slice(0, 61) + '…';
      var n = nextN(space);
      stream(key, space, ['(Simulated) Got it. I’ll track that on the board.', { tool: 'space_issues', arg: 'create “' + title + '”', res: '#' + sp.ref + '/' + n, fx: function () {
        S.issues[space].push(issue(n, title, 'todo', ['task'], 'Added from chat.')); S.issues[space][S.issues[space].length - 1].anim = Date.now();
      } }, 'Added **#' + sp.ref + '/' + n + '** to Todo. In the real app I’d also plan it and pick it up in a coding session.']);
      return;
    }
    if (!space) {
      var w = openInbox();
      stream(key, null, [{ tool: 'space_status', arg: 'all spaces', res: '3 spaces' }, w ? 'iOS App is waiting on **1 decision** (Release 2.4). CheckoutAPI has 2 sessions running; Marketing runs Tue 9:00.' : 'Nothing is waiting on you. CheckoutAPI has 2 sessions running, iOS App is watching the 2.4 rollout, and Marketing runs Tue 9:00.']);
      return;
    }
    if (/crash/.test(t)) { stream(key, space, [{ tool: 'bash', arg: 'asc crash-reports --app ios --days 7', res: '3 signatures' }, 'Crash-free sessions are **99.6%** over 7 days. The top signature (#iOS/41, reopen from notification) has a fix in review; the other two are one-offs on iOS 16.']); return; }
    if (/pagination|going/.test(t)) { stream(key, space, ['Pagination is in on staging with offset params still accepted. #CheckoutAPI/15 drops them once iOS 2.4 ships.']); return; }
    if (/scheduled/.test(t)) { stream(key, space, [{ tool: 'schedule', arg: 'list', res: '2 upcoming' }, 'Tue 9:00: **Weekly changelog digest**. Also waiting on the iOS 2.4 ship decision before the launch post.']); return; }
    var open = S.issues[space].filter(function (i) { return i.status !== 'done'; });
    var by = function (st) { return open.filter(function (i) { return i.status === st; }).length; };
    var top = open.filter(function (i) { return i.status === 'in_progress'; })[0] || open[0];
    stream(key, space, [{ tool: 'space_issues', arg: 'list status≠done', res: open.length + ' issues' }, open.length ? ('**' + by('todo') + ' todo, ' + by('in_progress') + ' in progress, ' + by('review') + ' in review.** ' + (top ? 'Top of the list: #' + sp.ref + '/' + top.n + ' (' + top.title + ').' : '')) : 'The board is clear. Nice.']);
  }
  function sendComms(text) {
    S.comms.push(Object.assign(cm('you', text, nowLabel()), { anim: Date.now() }));
    var target = /@marketing/i.test(text) ? 'marketing' : /@ios/i.test(text) ? 'ios' : /@checkout/i.test(text) ? 'checkout' : null;
    var ans = {
      marketing: 'Tue 9:00: the weekly changelog digest' + (S.submitted ? ', plus the iOS 2.4 launch post (#Marketing/18).' : '. The iOS 2.4 post is waiting on the ship decision.'),
      ios: S.submitted ? '2.4 decision is in and #iOS/42 is done. Watching the rollout now.' : '2.4 is waiting on your ship decision (see the Inbox).',
      checkout: 'No blockers. Pagination is on staging; idempotency keys are in progress (#CheckoutAPI/19).'
    };
    render();
    later(function () {
      S.comms.push(Object.assign(target ? cm(target, ans[target], nowLabel()) : cm('horsie', '(Simulated) Noted. I’ll route that to the right space maintainer.', nowLabel()), { anim: Date.now() }));
      render();
    }, 1100);
  }

  /* ---------- events ---------- */
  function act(a, el) {
    var p = a.split(':');
    switch (p[0]) {
      case 'noop': return;
      case 'theme': S.theme = S.theme === 'dark' ? 'light' : 'dark'; break;
      case 'device': S.device = p[1]; S.drawer = null; break;
      case 'reset':
        epoch += 1; timers.forEach(clearTimeout); timers = [];
        S = fresh(S); lastRoute = '';
        break;
      case 'space':
        S.follow = false;
        var k = S.route.kind;
        if (isPhone() && ['issues', 'page', 'maintainer'].indexOf(k) >= 0) go({ kind: k, space: p[1] });
        else go({ kind: p[1] === 'ios' && !S.submitted ? 'page' : 'maintainer', space: p[1] });
        break;
      case 'nav':
        S.follow = false;
        if (['inbox', 'comms', 'horsie'].indexOf(p[1]) >= 0) go({ kind: p[1] });
        else go({ kind: p[1], space: p[2] || S.space });
        break;
      case 'session': S.follow = false; go({ kind: 'session', space: S.space, thread: p[1] }); break;
      case 'opt': if (!S.submitted) S.sel = p[1]; break;
      case 'submit': submit(); return;
      case 'card': S.drawer = S.drawer === +p[1] ? null : +p[1]; S.drawerAt = Date.now(); break;
      case 'drawer-close': S.drawer = null; break;
      case 'move': moveIssue(S.route.space, S.drawer, p[1]); break;
      case 'chip': send(el.getAttribute('data-t')); return;
    }
    render();
  }
  function send(text) {
    text = (text || '').trim();
    if (!text) return;
    if (S.route.kind === 'comms') { S.drafts.comms = ''; sendComms(text); return; }
    var key = threadKey(S.route);
    if ((S.threads[key] || []).some(function (m) { return m.streaming; })) return;
    S.drafts[key] = '';
    S.threads[key].push(user(text, nowLabel()));
    reply(key, S.route.kind === 'horsie' ? null : S.route.space, text);
  }
  root.addEventListener('click', function (e) {
    var el = e.target.closest('[data-a]');
    if (!el || !root.contains(el) || el.disabled) return;
    e.preventDefault();
    act(el.getAttribute('data-a'), el);
  });
  root.addEventListener('submit', function (e) {
    e.preventDefault();
    var inp = e.target.querySelector('[data-k="compose"]');
    if (inp) send(inp.value);
  });
  root.addEventListener('input', function (e) {
    if (e.target.getAttribute('data-k') !== 'compose') return;
    var key = S.route.kind === 'comms' ? 'comms' : threadKey(S.route);
    S.drafts[key] = e.target.value;
    var btn = e.target.parentNode.querySelector('.hx-send');
    var busy = key !== 'comms' && (S.threads[key] || []).some(function (m) { return m.streaming; });
    if (btn) btn.disabled = !e.target.value.trim() || busy;
  });
  if (mq) { var onMq = function () { render(); }; if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq); }

  render();
})();
