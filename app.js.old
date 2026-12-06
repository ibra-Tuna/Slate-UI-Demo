(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const app = $('#app');
  const toastEl = $('#toast');
  const pageContent = $('#pageContent');
  const drawerPane = $('#drawerPane');

  let toastTimer;
  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1800);
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
  }

  const boardStyle = document.createElement('style');
  boardStyle.id = 'boardGeneratedCss';
  document.head.appendChild(boardStyle);
  let currentBoardZoom = 'fit';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('reduced');
  }

  const PAGES = [
    {
      id: 'foundations', name: '00 Foundations', count: 13,
      pageId: 'e7ca6b81-c0d3-8029-8009-052541aa7062',
      boards: ['Color / Neutral ramp', 'Semantic / Dark', 'Semantic / Light', 'Type scale', 'Spacing', 'Radius / Elevation', 'Icons', 'Status language', 'Product patterns', 'Motion / Voice', 'Motion / Tokens', 'Handoff notes', 'Semantic / Off-ramp']
    },
    {
      id: 'components', name: '01 Components', count: 36,
      pageId: 'e29d7c0f-82ae-8047-8009-0534303abf22',
      boards: ['Button', 'IconButton', 'Input / Textarea', 'Badge', 'Tab', 'Panel / Card', 'Toggle', 'Slider', 'Select', 'ProgressBar', 'StatusDot', 'ContextMeter', 'EmptyState', 'Thinking', 'Text', 'ToolCall', 'ToolResult', 'FileDiff', 'ImageAttachment', 'MessageItem', 'ToolCallCard', 'ModelRow', 'CheckpointRow', 'FileRow', 'CommandPalette', 'MicButton', 'EqualizerStrip', 'VoiceInputStrip', 'SpeakingIndicator', 'PermissionNotice', 'Tooltip', 'Menu', 'Toast', 'Skeleton', 'SegmentedControl', 'Kbd']
    },
    {
      id: 'appshell', name: '02 App Shell', count: 3,
      pageId: 'e29d7c0f-82ae-8047-8009-0534303b5592',
      boards: ['App Shell / 1440x900', 'App Shell / 1024x700', 'App Shell / Degraded']
    },
    {
      id: 'chat', name: '03 Chat', count: 14,
      pageId: 'e29d7c0f-82ae-8047-8009-0534303bdcdd',
      boards: ['Chat / Idle', 'Chat / Streaming', 'Chat / Tool Approval', 'Chat / Running', 'Chat / Completed', 'Chat / Denied', 'Chat / Error', 'Chat / Aborting', 'Chat / Voice', 'Chat / Reduced Motion', 'Chat / Empty', 'Chat / Thinking Expanded', 'Chat / Tool Error', 'Chat / Long Conversation']
    },
    {
      id: 'drawers', name: '04 Drawers', count: 8,
      pageId: 'e29d7c0f-82ae-8047-8009-0534303cae80',
      boards: ['History', 'Files', 'Models', 'Skills', 'Preview', 'Changes', 'Live', 'Checkpoints']
    },
    {
      id: 'settings', name: '05 Settings', count: 8,
      pageId: 'e29d7c0f-82ae-8047-8009-0534303d3584',
      boards: ['Settings / Ollama', 'Settings / Permissions', 'Settings / Appearance', 'Settings / Git & PTY', 'Settings / Shortcuts', 'Settings / MCP', 'Settings / Validation', 'Settings / MCP States']
    },
    {
      id: 'responsive', name: '06 Responsive', count: 4,
      pageId: 'e29d7c0f-82ae-8047-8009-0534303dc46a',
      boards: ['Responsive / 1280x800', 'Responsive / 1024x700', 'Responsive / 1280x800 docked', 'Responsive / 1024x700 overlay open']
    },
    {
      id: 'prototype', name: '07 Prototype', count: 14,
      pageId: 'e29d7c0f-82ae-8047-8009-0534303e7d8c',
      boards: ['Flow / 01 Idle', 'Flow / 02 Streaming', 'Flow / 03 Approval', 'Flow / 04 Diff', 'Flow / 05 Checkpoint', 'Flow / Voice 01', 'Flow / Voice 02', 'Flow / Voice 03', 'Flow / Voice 04', 'Flow / Deny', 'Flow / Vision mismatch', 'Flow / Command palette', 'Flow / Attachment paste', 'Flow / Voice Denied']
    },
    {
      id: 'motion', name: '08 Motion', count: 11,
      pageId: 'e29d7c0f-82ae-8047-8009-0534303f306f',
      boards: ['Motion / Window & TitleBar', 'Motion / Drawers & Terminal', 'Motion / Chat & Streaming', 'Motion / Tool Calls', 'Motion / Composer & Pickers', 'Motion / Voice', 'Motion / Panes & Drawers', 'Motion / Workspace', 'Motion / Status & Settings', 'Motion / Reduced', 'Motion / Flex Gaps']
    }
  ];

  const COMPONENTS = [
    ['Badge', 'tools · think · vision · success · warning · error', 'Icon + text · warning dotted · error crosshatch'],
    ['Button', 'primary · secondary · outline · ghost · danger', '40px · sm 32 · lg 48 · hover / focus / loading / disabled'],
    ['Card', 'static · interactive · selected', 'radius-md · border-subtle · bg-raised · p 16 / 20'],
    ['CheckpointRow', 'default · hover · current · pre-restore · restoring', '56px timeline · ↺ Safety badge · restore confirm'],
    ['CommandPalette', 'closed · open · querying · empty · navigating', '640×480 · input 48 · rows 40 · ↑↓ / Enter / Esc'],
    ['ContextMeter', 'normal · near-limit · critical · empty', 'ctx 24% · cached segment · clamp 100%'],
    ['EmptyState', 'default · compact', 'max-w 480 · heading 18 · body 14 · 4 chips · 3 recent rows'],
    ['EqualizerStrip', 'idle · listening · transcribing · speaking · muted · error', '12 / 16 / 24 bars · aria-hidden'],
    ['FileDiff', 'unified · split · hunk collapsed / expanded · reverting', '+n −n · mono 12 · Revert · no color'],
    ['FileRow', 'default · hover · selected · changed · loading', 'tree 28 / flat 36 · indent 12 per level · mono 12'],
    ['IconButton', 'default · hover · focus · active · disabled', '40×40 · icon 20 · sm 32 · aria-label + tooltip'],
    ['ImageAttachment', 'idle · hover · loading · error · vision-mismatch', '96×96 thumb · remove · dotted mismatch border'],
    ['Kbd', 'default · chord', 'h 20 · px 6 · border-subtle · mono 11'],
    ['Menu', 'closed · open · keyboard navigation', 'radius-md · border-strong · shadow-lg · rows 32'],
    ['MessageItem', 'user · assistant · tool · hover · streaming · selected', 'max-w 720 · U / A / T marker · footer mono 11'],
    ['MicButton', 'idle · requesting · listening · denied · no-device · disabled', 'aria-pressed · pulse ring · slashed mic on deny'],
    ['ModelRow', 'idle · hover · pulling · loaded · error · no-tools', '64px row · badges · progress 4 · Cancel / Unload'],
    ['PermissionNotice', 'mic-denied · no-device · outside-workspace · blocked-path', 'inline h 40 · dotted border · action link'],
    ['ProgressBar', 'determinate · indeterminate', 'h 4 / 6 · track bg-inset · shimmer 1400ms'],
    ['SegmentedControl', 'unified / split · theme · font scale', 'track bg-inset · active bg-raised · radius-sm'],
    ['Select', 'default · open · focus · disabled', 'trigger 40 · menu max-h 320 · rows 36 · type-ahead'],
    ['Skeleton', 'loading', 'bg-inset block · radius-sm · shimmer 1400ms'],
    ['Slider', 'default · hover · focus · dragging · disabled', 'track 4 · thumb 14 · step ticks · value bubble'],
    ['SpeakingIndicator', 'speaking · paused', 'equalizer sm · Speaking… · Stop ends TTS only'],
    ['StatusDot', 'connected · connecting · offline · streaming', '6 / 8 / 10 · always paired with text'],
    ['Tab', 'active · inactive · hover · focus', 'h 40 · sm 32 · 2px underline · arrow-key roving tabindex'],
    ['Text', 'static · streaming', 'Markdown 14 / 1.6 · inline code 12 · fenced code 13'],
    ['Textarea', 'default · hover · focus · error · disabled', 'min-h 40 · max-h 240 · bg-inset · border-subtle'],
    ['Thinking', 'streaming · complete · expanded · reduced', 'header 32 · body 14 / 1.55 · max-h 320 · collapse on Done'],
    ['Toast', 'default · error', 'bottom-right 16 · max-w 360 · h 40 · slide-up 200ms'],
    ['Toggle', 'on · off · hover · focus · disabled', '36×20 · knob 16 · 180ms spring · label is the row'],
    ['ToolCall', 'pendingApproval · running · completed · denied · error', 'row 40 · JSON viewer mono 12 · pending pulse 1200ms'],
    ['ToolCallCard', 'awaiting · resolving · approved · denied', 'border-strong · dashed chip · args viewer · Approve / Deny'],
    ['ToolResult', 'collapsed · expanded · isError', 'header 40 · body mono 12 · crosshatch error header'],
    ['Tooltip', 'hidden · visible', 'h 28 · px 8 · border-strong · 400ms hover / 0ms focus'],
    ['VoiceInputStrip', 'listening · transcribing · cancelled', 'capsule +56 · equalizer sm · timer 0:04 · Cancel / Send']
  ];

  const INTERACTIONS = [
    ['Flow / 01 Idle', 'Flow / 02 Streaming', 'Click to continue'],
    ['Flow / 02 Streaming', 'Flow / 03 Approval', 'Click to continue'],
    ['Flow / 03 Approval', 'Flow / 04 Diff', 'Click to continue'],
    ['Flow / 04 Diff', 'Flow / 05 Checkpoint', 'Click to continue'],
    ['Flow / 05 Checkpoint', 'Flow / 01 Idle', 'Click to continue'],
    ['Flow / Voice 01', 'Flow / Voice 02', 'Click to continue'],
    ['Flow / Voice 02', 'Flow / Voice 03', 'Click to continue'],
    ['Flow / Voice 03', 'Flow / Voice 04', 'Click to continue'],
    ['Flow / Voice 04', 'Flow / Voice 02', 'Click to continue'],
    ['Flow / Voice 01', 'Flow / Voice Denied', 'Permission denied'],
    ['Flow / 01 Idle', 'Flow / Command palette', 'Ctrl+K'],
    ['Flow / 01 Idle', 'Flow / Attachment paste', 'Paste image']
  ];

  const BOARD_NOTES = {
    'Color / Neutral ramp': 'neutral-0 … neutral-1200. Every fill is achromatic.',
    'Semantic / Dark': 'bg-base #141414 · bg-raised #1f1f1f · bg-inset #333333 · fg-primary #fafafa.',
    'Semantic / Light': 'bg-base #ffffff · bg-raised #fafafa · bg-inset #f2f2f2 · fg-primary #111111.',
    'Type scale': '28 / 24 / 18 / 16 / 14 / 12 / 11 with mono 13.',
    'Spacing': '4 · 8 · 12 · 16 · 20 · 24 · 32 · 48 · 64.',
    'Radius / Elevation': 'radius 6 / 10 / 16 / 999 · elevation is border first.',
    'Icons': '16 / 20 / 24 · stroke 1.5 · currentColor · no per-icon fills.',
    'Status language': 'icon + text + border style. Color never carries status alone.',
    'Product patterns': 'History, Files, Models, Skills and checkpoints use shared rows.',
    'Motion / Voice': 'Pulse 1400ms · caret 1000ms · shimmer 1400ms · stagger 32ms.',
    'Motion / Tokens': '80 / 150 / 200 / 320 / 800 / 1400 ms durations.',
    'Handoff notes': '18 notes covering coordinates, tokens, status language and monochrome rules.',
    'Semantic / Off-ramp': 'Eight contrast-tuned greys documented as deliberate off-ramp values.',
    'App Shell / 1440x900': 'Rail 56 · LeftDrawer 260 · ChatStage 644 · RightDrawer 320 · Terminal 240.',
    'App Shell / 1024x700': 'Drawers overlay · terminal clamps to 336 · reading column stays stable.',
    'App Shell / Degraded': 'Ollama offline · no model · terminal exited · tab overflow.',
    'Chat / Idle': 'stream.status: idle · last messages + composer.',
    'Chat / Streaming': 'stream.status: streaming · token_delta · caret ▌ · GPU rim · Stop.',
    'Chat / Tool Approval': 'pendingApproval · dashed ToolCallCard · Approve / Deny · Ctrl+Enter / Esc.',
    'Chat / Running': 'ToolCall.status: running · spinner 800ms · Step n/{maxToolSteps}.',
    'Chat / Completed': 'Done received · check draw 300ms · model · tok/s · ctx.',
    'Chat / Denied': 'denied + ToolResult.isError · crosshatch header · × · Denied.',
    'Chat / Error': 'stream.status: error · inline banner · Retry / Dismiss.',
    'Chat / Aborting': 'stream.status: aborting · Stopping… · frozen text · caret hidden.',
    'Chat / Voice': 'listening / transcribing / speaking · equalizer · timer · mic dot.',
    'Chat / Reduced Motion': 'static caret, solid skeleton, steady pulses, no stagger.',
    'Chat / Empty': 'Greeting · 4 chips · 3 recent projects · Ctrl+K hint.',
    'Chat / Thinking Expanded': 'Thinking body expanded · isComplete=false · shimmer under header.',
    'Chat / Tool Error': 'ToolResult.isError · crosshatch header · Retry.',
    'Chat / Long Conversation': 'content-visibility: auto · 1px 320px intrinsic size · stable anchoring.',
    'History': 'Search · Today / Yesterday / Previous 7 days · rename · inline delete confirm.',
    'Files': 'Tree rows · lazy expand · FS_CHANGED flash · context menu.',
    'Models': 'Model rows · pull progress · Cancel · Unload · no-tools warning.',
    'Skills': '48px rows · description clamp · toggle · frontmatter key/value list.',
    'Preview': 'Path header · skeleton 1200ms · iframe fade 200ms · empty state.',
    'Changes': 'Grouped files · +n −n · hunks · Revert per hunk and file.',
    'Live': 'URL bar · Reload / Stop / Pick element · log pane 160 · auto-scroll.',
    'Checkpoints': 'Vertical timeline · 56px rows · ↺ Safety · restore confirm.',
    'Settings / Ollama': 'Base URL · health · default model · context steps to 131072 · thinking · pull.',
    'Settings / Permissions': 'autoApproveReads / edits / shell · outside-workspace dotted warning.',
    'Settings / Appearance': 'Theme segmented · read-only Monochrome accent · font scale 90–125.',
    'Settings / Git & PTY': 'Repo status · branch · worktree input · shell path.',
    'Settings / Shortcuts': 'Ctrl+K · Ctrl+Enter · Ctrl+M · Esc · Press keys… · conflicts.',
    'Settings / MCP': 'Server rows · command mono · status dot · Start / Stop · Remove.',
    'Settings / Validation': 'Enter a valid http:// URL · Clamped to {max} · Configuration error.',
    'Settings / MCP States': 'No servers configured · failed server · last log line · Add server.',
    'Responsive / 1280x800': 'Docked at 1280 · chat 596 · no horizontal scrollbar.',
    'Responsive / 1024x700': 'Overlay drawers · terminal clamp · compact top status.',
    'Responsive / 1280x800 docked': 'Both drawers pinned · reading column 596.',
    'Responsive / 1024x700 overlay open': 'Only one overlay open · scrim click and Esc close.',
    'Flow / 01 Idle': 'STEP 01 · Idle → prompt · U / A / T roles.',
    'Flow / 02 Streaming': 'stream.status: token_delta · 58.4 tok/s · ctx 24%.',
    'Flow / 03 Approval': 'pendingApproval · ! · Approve / Deny · dashed border.',
    'Flow / 04 Diff': 'Unified / split · hunk sweep 400ms · Revert.',
    'Flow / 05 Checkpoint': 'Safety checkpoint · restore confirm · ↺ Safety badge.',
    'Flow / Voice 01': 'Mic idle → Ctrl+M → requesting.',
    'Flow / Voice 02': 'Listening · transcription_delta · audio_level.',
    'Flow / Voice 03': 'Transcribing · full partial replacement · Send disabled.',
    'Flow / Voice 04': 'Speaking · barge-in stops TTS before capture.',
    'Flow / Deny': 'Tool denied · × · crosshatch header · no mutation.',
    'Flow / Vision mismatch': '! · dotted border · Send disabled until image removed.',
    'Flow / Command palette': 'Ctrl+K · 640 wide · arrow navigation · Enter runs.',
    'Flow / Attachment paste': 'Paste image · attachment chip · metadata only.',
    'Flow / Voice Denied': '× · Allow microphone access, then retry. No audio captured.',
    'Motion / Window & TitleBar': '200ms fade + scale .98 → 1 · GPU rim pulse 1400ms.',
    'Motion / Drawers & Terminal': 'Docked 320ms · overlay 200ms · terminal 320ms height.',
    'Motion / Chat & Streaming': 'Message rise 240ms · token fade 80ms · caret 1000ms.',
    'Motion / Tool Calls': 'Pending 1200ms · spinner 800ms · check 300ms · shake 240ms.',
    'Motion / Composer & Pickers': 'Palette 140ms pop · chips stagger 32ms · toast 200ms.',
    'Motion / Voice': 'Mic pulse 1400ms · equalizer · transcribing slowed pulse.',
    'Motion / Panes & Drawers': 'Preview skeleton 1200ms · panel crossfade 150ms.',
    'Motion / Workspace': 'Tab overflow 200ms · terminal line append 80ms.',
    'Motion / Status & Settings': 'Health dot 2000/600ms · meter fill 300ms · tok/s count-up 300ms.',
    'Motion / Reduced': 'No transforms · steady caret · static equalizer · no stagger.',
    'Motion / Flex Gaps': 'Shimmer 1400ms · tool pending 1200ms exception · health dot · toast.'
  };

  function noteFor(name) {
    if (BOARD_NOTES[name]) return BOARD_NOTES[name];
    const comp = COMPONENTS.find(c => c[0] === name);
    if (comp) return `${comp[1]} · ${comp[2]}`;
    return name.replace(/^Flow \/ /, 'Flow: ').replace(/^Chat \/ /, 'Chat: ');
  }

  let currentPage = 'workspace';
  let selectedBoard = null;
  let voiceState = 'idle';
  let voiceTimer = null;
  let levelTimer = null;
  let voiceSeconds = 0;
  let voiceIndex = 0;
  let streaming = false;
  let attachment = false;
  let terminalCollapsed = false;

  function readSettings() {
    try { return JSON.parse(localStorage.getItem('karen.settings') || '{}'); }
    catch (e) { return {}; }
  }
  function writeSettings(patch) {
    const next = Object.assign(readSettings(), patch);
    try { localStorage.setItem('karen.settings', JSON.stringify(next)); } catch (e) {}
  }

  /* Theme */
  const themeToggle = $('#themeToggle');
  function applyTheme(next, announce) {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('karen.theme', next); } catch (e) {}
    themeToggle.textContent = `themeMode: ${next}`;
    if (announce) toast(`themeMode: ${next} · monochrome accent`);
  }
  applyTheme(document.documentElement.dataset.theme || 'dark', false);
  themeToggle.addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
  });

  /* Page navigation */
  function pageShell(title, subtitle, body) {
    const page = PAGES.find(p => p.name === title);
    return `
      <div class="page-head">
        <h1>${esc(title)}</h1>
        <p>${esc(subtitle)}</p>
        <div class="page-stats">
          <span class="stat-chip">${page ? page.count : 0} boards</span>
          <span class="stat-chip">111 total boards</span>
          <span class="stat-chip">36 components</span>
          <span class="stat-chip">12 interactions</span>
          <span class="stat-chip">4 token sets · 2 themes</span>
        </div>
      </div>
      <div id="boardDetail" class="board-detail" hidden></div>
      ${body}`;
  }

  function boardGrid(page) {
    return `
      <section class="section">
        <h2>Boards on this page</h2>
        <p>Exact Penpot board names. Select a board to read its state contract.</p>
        <div class="grid-3">
          ${page.boards.map(name => `
            <article class="board-card" data-action="board" data-page="${page.id}" data-board="${esc(name)}" tabindex="0">
              <span class="mono dim">${esc(page.name)}</span>
              <h3>${esc(name)}</h3>
              <p class="mono">${esc(noteFor(name))}</p>
            </article>`).join('')}
        </div>
      </section>`;
  }

  function renderFoundations() {
    const page = PAGES[0];
    const ramp = ['#ffffff', '#fafafa', '#f5f5f5', '#ededed', '#e0e0e0', '#c7c7c7', '#9e9e9e', '#757575', '#525252', '#333333', '#1f1f1f', '#141414', '#000000'];
    const types = [
      ['app-title', '28 / 600 / 1.2', 'Empty-state hero, onboarding'],
      ['section', '24 / 600 / 1.25', 'Settings section, drawer hero'],
      ['board-title', '18 / 600 / 1.35', 'Pane title, empty-state heading'],
      ['body', '14 / 400 / 1.5', 'Messages, rows, descriptions'],
      ['body-strong', '14 / 600 / 1.5', 'Row labels, buttons, emphasis'],
      ['caption', '12 / 400 / 1.4', 'Secondary metadata, helper text'],
      ['micro', '11 / 500 / 1.3', 'Group headers, badges, keycaps'],
      ['mono', '13 / 400 / 1.5', 'Code, JSON, terminal'],
      ['terminal', '13 / 400 / 1.5', 'xterm only']
    ];
    return pageShell(page.name, 'Neutral primitives, semantic tokens, type scale, spacing, radius, elevation, icons and status language.',
      `
      <section class="section">
        <h2>Color / Neutral ramp</h2>
        <p>Thirteen achromatic primitives. No hue, tint or gradient appears anywhere in the file.</p>
        <div class="token-ramp">${ramp.map((c, i) => `<div class="token-swatch"><i style="--swatch:${c}"></i>neutral-${i * 100}<br>${c}</div>`).join('')}</div>
      </section>
      <section class="section">
        <h2>Semantic tokens</h2>
        <p>Dark and light share names. Values are contrast-tuned neutrals.</p>
        <div class="table-scroll">
          <table class="table">
            <thead><tr><th>Token</th><th>Dark</th><th>Light</th><th>Use</th></tr></thead>
            <tbody>
              <tr><td class="mono">bg-base</td><td class="mono">#141414</td><td class="mono">#ffffff</td><td>Window canvas, ChatStage, active tab</td></tr>
              <tr><td class="mono">bg-raised</td><td class="mono">#1f1f1f</td><td class="mono">#fafafa</td><td>TitleBar, drawers, popovers, cards</td></tr>
              <tr><td class="mono">bg-inset</td><td class="mono">#333333</td><td class="mono">#f2f2f2</td><td>Inputs, terminal, role markers</td></tr>
              <tr><td class="mono">fg-primary</td><td class="mono">#fafafa</td><td class="mono">#111111</td><td>Body, headings, active labels</td></tr>
              <tr><td class="mono">fg-muted</td><td class="mono">#c7c7c7</td><td class="mono">#5c5c5c</td><td>Secondary text, descriptions</td></tr>
              <tr><td class="mono">fg-faint</td><td class="mono">#9e9e9e</td><td class="mono">#6b6b6b</td><td>Metadata, timestamps, placeholders</td></tr>
              <tr><td class="mono">accent</td><td class="mono">#ffffff</td><td class="mono">#111111</td><td>Focus ring, primary fill, caret</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section class="section">
        <h2>Type scale</h2>
        <p>Inter for UI, Google Sans Code for code, data and every label marked mono.</p>
        ${types.map(t => `<div class="type-row"><span class="mono dim">${t[0]}</span><code>${t[1]}</code><span class="mono dim">${t[2]}</span></div>`).join('')}
      </section>
      <section class="section">
        <h2>Status language</h2>
        <p>Every state carries at least two of icon, text and border style.</p>
        <table class="table"><thead><tr><th>State</th><th>Icon</th><th>Border</th><th>Label</th></tr></thead><tbody>
          <tr><td>success</td><td>check</td><td>solid</td><td>Completed</td></tr>
          <tr><td>running</td><td>spinner</td><td>solid</td><td>Running</td></tr>
          <tr><td>pending approval</td><td>!</td><td>dashed</td><td>Needs approval</td></tr>
          <tr><td>denied</td><td>×</td><td>crosshatch</td><td>Denied</td></tr>
          <tr><td>error</td><td>×</td><td>crosshatch</td><td>Error</td></tr>
          <tr><td>warning</td><td>! triangle</td><td>dotted</td><td>message</td></tr>
          <tr><td>streaming</td><td>▌ + rim</td><td>none</td><td>live text</td></tr>
          <tr><td>listening</td><td>mic ring</td><td>solid accent</td><td>Listening</td></tr>
          <tr><td>offline</td><td>hollow dot</td><td>none</td><td>Ollama offline</td></tr>
        </tbody></table>
      </section>
      ${boardGrid(page)}`);
  }

  function componentDemo(name) {
    const demos = {
      'Badge': '<span class="demo-badge">tools</span><span class="demo-badge dotted">warning</span><span class="demo-badge dashed">pending</span>',
      'Button': '<button class="btn primary">Approve</button><button class="btn">Deny</button><button class="ghost">Cancel</button>',
      'Card': '<div class="demo-card">static surface · border-subtle · p 16</div>',
      'CheckpointRow': '<span class="timeline-dot"></span><span class="mono">checkpoint 04 · ↺ Safety</span>',
      'CommandPalette': '<span class="demo-kbd">Ctrl+K</span><span class="mono">640 × 480</span><span class="demo-badge">Enter runs</span>',
      'ContextMeter': '<div class="demo-meter"><i></i></div><span class="mono">ctx 24%</span>',
      'EmptyState': '<div class="demo-card">Greeting · 4 chips · 3 recent projects</div>',
      'EqualizerStrip': '<span class="levels" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="mono">listening</span>',
      'FileDiff': '<div class="demo-card mono">+ added line<br>− removed line<br>  context</div>',
      'FileRow': '<span class="mono">▸ src/App.tsx</span><span class="mono dim">+12 −4</span>',
      'IconButton': '<span class="demo-avatar">C</span><span class="demo-avatar">H</span><span class="demo-avatar">F</span>',
      'ImageAttachment': '<span class="demo-card mono">shot.png ×</span><span class="demo-badge dotted">vision mismatch</span>',
      'Kbd': '<span class="demo-kbd">Ctrl</span><span class="demo-kbd">+</span><span class="demo-kbd">K</span>',
      'Menu': '<span class="demo-card mono">Open in Preview<br>Copy path<br>Add to prompt</span>',
      'MessageItem': '<span class="demo-avatar">A</span><span class="mono">model · 58.4 tok/s · ctx 24%</span>',
      'MicButton': '<span class="demo-avatar">M</span><span class="mono">idle → requesting → listening</span>',
      'ModelRow': '<span class="demo-card mono">gemma4:27b · tools · vision · 14.2 GB</span>',
      'PermissionNotice': '<span class="demo-badge dotted">! Blocked path</span><span class="mono dim">Open Permissions</span>',
      'ProgressBar': '<div class="demo-meter"><i style="width:64%"></i></div><span class="mono">64%</span>',
      'SegmentedControl': '<span class="segmented"><button>Dark</button><button aria-pressed="true">Light</button></span>',
      'Select': '<span class="demo-card mono">gemma4:27b ▾</span><span class="mono dim">type-ahead</span>',
      'Skeleton': '<div class="skeleton w85"></div>',
      'Slider': '<div class="demo-line"></div><span class="mono">32768</span>',
      'SpeakingIndicator': '<span class="demo-badge">equalizer</span><span class="mono">Speaking… Stop</span>',
      'StatusDot': '<span class="demo-badge">● local</span><span class="demo-badge">○ offline</span><span class="demo-badge">◐ connecting</span>',
      'Tab': '<span class="segmented"><button aria-pressed="true">Preview</button><button>Changes</button></span>',
      'Text': '<span class="mono">p 14/1.6 · code 13 · h2 18/600</span>',
      'Textarea': '<span class="demo-card">Ask Karen, @file or Ctrl+M for voice…</span>',
      'Thinking': '<span class="demo-badge">⌄ Thought for 12s</span><span class="mono dim">shimmer 1400ms</span>',
      'Toast': '<span class="demo-card">Saved · auto-dismiss 4s</span>',
      'Toggle': '<span class="demo-toggle on"></span><span class="demo-toggle"></span>',
      'ToolCall': '<span class="demo-badge dashed">pendingApproval</span><span class="mono">write_file · Step 3/5</span>',
      'ToolCallCard': '<span class="demo-badge dashed">! Needs approval</span><button class="btn primary">Approve</button><button class="btn">Deny</button>',
      'ToolResult': '<span class="demo-badge dashed">× Error</span><span class="mono">Permission denied for write_file.</span>',
      'Tooltip': '<span class="demo-card mono">Voice input (Ctrl+M)</span>',
      'VoiceInputStrip': '<span class="demo-badge">Listening… 0:04</span><span class="mono dim">Cancel · Send</span>'
    };
    return demos[name] || `<span class="mono">${esc(name)} example</span>`;
  }

  function renderComponents() {
    const page = PAGES[1];
    return pageShell(page.name, 'All 36 registered components with their state vocabulary and a compact rendered example.',
      `
      <section class="section">
        <div class="filter-bar">
          <input class="search" id="componentSearch" type="search" placeholder="Filter components" aria-label="Filter components">
          <span class="stat-chip" id="componentCount">36 components</span>
        </div>
        <div class="component-grid" id="componentGrid">
          ${COMPONENTS.map(c => `
            <article class="spec-card component-card" data-component="${esc(c[0])}">
              <span class="mono dim">Component</span>
              <h3>${esc(c[0])}</h3>
              <p class="mono">${esc(c[1])}</p>
              <p class="mono dim">${esc(c[2])}</p>
              <div class="demo">${componentDemo(c[0])}</div>
            </article>`).join('')}
        </div>
      </section>
      ${boardGrid(page)}`);
  }

  function miniShell(label) {
    return `<div class="mini-shell"><div class="mini-pane">Rail</div><div class="mini-pane">Drawer</div><div class="mini-pane mini-stage">${label}<br>messages<br>composer</div><div class="mini-pane">Inspector</div></div>`;
  }

  function renderAppShell() {
    const page = PAGES[2];
    return pageShell(page.name, 'The desktop chrome, its docked and overlay layouts, and the degraded state.',
      `
      <section class="section">
        <h2>Shell boards</h2>
        <p>TitleBar 44 · TopStatusBar 28 · LeftRail 56 · LeftDrawer 260 · RightDrawer 320 · BottomTerminal 240.</p>
        <div class="grid-2">
          <article class="spec-card"><h3>App Shell / 1440x900</h3><p class="mono">Docked · reading column 720 · terminal 240</p>${miniShell('1440×900')}</article>
          <article class="spec-card"><h3>App Shell / 1024x700</h3><p class="mono">Overlay · terminal clamped to 336</p>${miniShell('1024×700')}</article>
          <article class="spec-card"><h3>App Shell / Degraded</h3><p class="mono">○ Ollama offline · No model selected · Terminal exited (1) · tab overflow</p>
            <div class="state-line"><span class="status-chip">○ Ollama offline</span><span class="status-chip warning">! No model</span><span class="status-chip error">× Terminal exited</span></div>
            <p class="mono dim">Retry · Choose · Restart · scrollable tab strip</p>
          </article>
        </div>
      </section>
      ${boardGrid(page)}`);
  }

  const CHAT_STATES = [
    ['Chat / Idle', 'idle', 'Empty state or last messages + composer'],
    ['Chat / Streaming', 'streaming', 'token_delta · caret ▌ · GPU rim · Stop'],
    ['Chat / Tool Approval', 'pendingApproval', 'dashed ToolCallCard · Approve / Deny'],
    ['Chat / Running', 'running', 'spinner 800ms · Step n/{maxToolSteps}'],
    ['Chat / Completed', 'completed', 'check draw 300ms · model · tok/s · ctx'],
    ['Chat / Denied', 'denied', 'crosshatch header · × · Denied'],
    ['Chat / Error', 'error', 'inline banner · Retry / Dismiss'],
    ['Chat / Aborting', 'aborting', 'Stopping… · frozen text · caret hidden'],
    ['Chat / Voice', 'listening', 'VoiceInputStrip · equalizer · timer'],
    ['Chat / Reduced Motion', 'reduced', 'static equivalents from §9.4'],
    ['Chat / Empty', 'empty', 'greeting · 4 chips · 3 recent · Ctrl+K'],
    ['Chat / Thinking Expanded', 'thinking', 'isComplete=false · expanded body'],
    ['Chat / Tool Error', 'isError', 'crosshatch ToolResult · Retry'],
    ['Chat / Long Conversation', 'virtualized', 'content-visibility: auto · 1px 320px']
  ];

  function renderChat() {
    const page = PAGES[3];
    return pageShell(page.name, 'Every chat, stream, tool and voice state from the Penpot board set and the stream lifecycle contract.',
      `
      <section class="section">
        <h2>State selector</h2>
        <p>These controls drive the live workspace composer, voice strip and approval card.</p>
        <div class="filter-bar">
          ${['idle', 'streaming', 'approval', 'error'].map(s => `<button class="ghost" data-action="chat-state" data-state="${s}">${s}</button>`).join('')}
          <span class="grow"></span>
          <button class="btn primary" data-action="stream">Run stream</button>
        </div>
      </section>
      <section class="section">
        <h2>Voice state machine</h2>
        <p>All eight states are reachable. Ctrl+M follows the same table as the mic button.</p>
        <div class="state-line">
          ${['idle', 'requesting', 'listening', 'transcribing', 'speaking', 'denied', 'no-device', 'error'].map(s => `<button class="ghost" data-action="voice-state" data-state="${s}">${s}</button>`).join('')}
        </div>
      </section>
      <section class="section">
        <h2>Chat boards</h2>
        <div class="state-grid">
          ${CHAT_STATES.map(s => `
            <article class="spec-card state-card" data-action="chat-state" data-state="${esc(s[1])}">
              <span class="mono dim">${esc(s[0])}</span>
              <h3>${esc(s[1])}</h3>
              <p class="mono">${esc(s[2])}</p>
              <div class="state-line"><span class="status-chip ${s[1] === 'denied' || s[1] === 'error' ? 'error' : ''}">stream.status: ${esc(s[1])}</span></div>
            </article>`).join('')}
        </div>
      </section>
      ${boardGrid(page)}`);
  }

  const DRAWER_STATES = [
    ['History', 'Search · grouped rows · rename · delete confirm', 'No conversations yet · 3 skeletons · Couldn’t load conversations'],
    ['Files', 'Tree · lazy expand · FS_CHANGED flash', 'This folder is empty · 3 skeletons · Couldn’t read this folder'],
    ['Models', 'Rows · pull progress · Unload · no-tools warning', 'No models installed · row skeletons · Couldn’t list models'],
    ['Skills', '48px rows · toggle · frontmatter', 'No skills found · 2 skeletons · Couldn’t load skills'],
    ['Preview', 'Skeleton 1200ms · iframe fade 200ms', 'No file open — pick one in Files · Open as text'],
    ['Changes', 'Grouped files · hunks · Revert', 'No changes in this session · Couldn’t load changes'],
    ['Live', 'URL bar · Reload / Stop / Pick element', 'No dev server running + Start · Dev server exited ({code})'],
    ['Checkpoints', 'Timeline · 56px rows · ↺ Safety', 'No checkpoints yet · Checkpoints need a git repository']
  ];

  function renderDrawers() {
    const page = PAGES[4];
    return pageShell(page.name, 'LeftDrawer panes and RightDrawer tabs with their empty, loading and error content.',
      `
      <section class="section">
        <h2>Drawer states</h2>
        <p>Use the rail to switch left panes and the right drawer tabs to switch inspector panels.</p>
        <div class="grid-2">
          ${DRAWER_STATES.map(d => `
            <article class="spec-card">
              <h3>${esc(d[0])}</h3>
              <p class="mono">${esc(d[1])}</p>
              <p class="mono dim">${esc(d[2])}</p>
            </article>`).join('')}
        </div>
      </section>
      ${boardGrid(page)}`);
  }

  function settingRow(label, description, control) {
    return `<div class="setting-row"><div><label>${label}</label><small>${description}</small></div><div class="setting-control">${control}</div></div>`;
  }

  function renderSettings() {
    const page = PAGES[5];
    const s = readSettings();
    const ctx = s.contextLength || '32768';
    return pageShell(page.name, 'Six settings sections with immediate persistence, inline validation and monochrome appearance controls.',
      `
      <section class="section">
        <h2>Settings boards</h2>
        <div class="grid-2">
          <article class="settings-section">
            <h3>Ollama</h3><p>Backend health, model defaults and context limits.</p>
            ${settingRow('Base URL', 'Local Ollama endpoint', '<input type="url" id="ollamaUrl" data-setting="ollamaUrl" value="' + esc(s.ollamaUrl || 'http://localhost:11434') + '"><div class="validation-note" id="urlValidation"></div>')}
            ${settingRow('Health', 'Dot + label + Test', '<span class="status-chip">● Connected</span><button class="ghost" data-action="test-health">Test</button>')}
            ${settingRow('Default model', 'Model used for new tabs', '<select data-setting="defaultModel"><option>gemma4:27b</option><option>llama3.3:70b</option><option>qwen3:14b</option></select>')}
            ${settingRow('Context length', '8192 / 16384 / 32768 / 64000 / 131072', '<input type="range" min="0" max="4" step="1" value="' + ['8192','16384','32768','64000','131072'].indexOf(ctx) + '" data-setting="contextIndex"><span class="mono" id="contextValue">' + esc(ctx) + '</span><span class="validation-note" id="contextValidation"></span>')}
            ${settingRow('Pull model', 'Download a local model', '<input type="text" placeholder="model:tag" data-setting="pullModel"><button class="ghost" data-action="pull-model">Pull</button>')}
          </article>
          <article class="settings-section">
            <h3>Permissions</h3><p>Tool approval defaults and workspace sandbox.</p>
            ${settingRow('autoApproveReads', 'Read-only tools skip the approval card', '<label><input type="checkbox" data-setting="autoApproveReads" checked> Allow</label>')}
            ${settingRow('autoApproveEdits', 'Edits still require review by default', '<label><input type="checkbox" data-setting="autoApproveEdits"> Allow</label>')}
            ${settingRow('autoApproveShell', 'Shell commands still require review', '<label><input type="checkbox" data-setting="autoApproveShell"> Allow</label>')}
            ${settingRow('allowOutsideWorkspace', 'Tools can leave the project root', '<label><input type="checkbox" data-setting="allowOutsideWorkspace"> Allow</label>')}
            <div class="inline-warning">Tools can read and write outside the workspace. Only enable for trusted projects.</div>
          </article>
          <article class="settings-section">
            <h3>Appearance</h3><p>Monochrome is fixed by contract. Only theme and font scale are editable.</p>
            ${settingRow('Theme', 'themeMode: dark | light', '<span class="segmented"><button data-action="set-theme" data-theme="dark">Dark</button><button data-action="set-theme" data-theme="light">Light</button></span>')}
            ${settingRow('Accent', 'Compatibility field; neutral by construction', '<span class="demo-badge">Monochrome</span><span class="demo-avatar" aria-hidden="true"></span>')}
            ${settingRow('Font scale', '90 / 100 / 110 / 125 percent', '<span class="segmented">' + ['90','100','110','125'].map(v => '<button data-action="font-scale" data-scale="' + v + '">' + v + '</button>').join('') + '</span>')}
          </article>
          <article class="settings-section">
            <h3>Git & PTY</h3><p>Repository checkpoints and shell host.</p>
            ${settingRow('Repository', 'Checkpoint availability', '<span class="status-chip">● git repository</span>')}
            ${settingRow('Branch', 'Current branch', '<span class="mono">main</span>')}
            ${settingRow('Worktree', 'Optional worktree path', '<input type="text" placeholder="C:/work/karen" data-setting="worktree">')}
            ${settingRow('Shell path', 'PTY executable', '<input type="text" value="pwsh" data-setting="shellPath">')}
          </article>
          <article class="settings-section">
            <h3>Shortcuts</h3><p>Capture a chord and report conflicts.</p>
            ${[['Command palette','Ctrl+K'],['Send / approve','Ctrl+Enter'],['Voice','Ctrl+M'],['Cancel / deny','Esc']].map(x => settingRow(x[0], 'Recorder row', '<span class="demo-kbd">' + x[1] + '</span><button class="ghost" data-action="record-shortcut">Press keys…</button>')).join('')}
            <div class="validation-note" id="shortcutNote">No conflicts.</div>
          </article>
          <article class="settings-section">
            <h3>MCP</h3><p>Local tool servers with start, stop and last error line.</p>
            ${settingRow('filesystem', 'command: npx · status: running', '<span class="status-chip">● running</span><button class="ghost" data-action="mcp-stop">Stop</button><button class="ghost" data-action="mcp-remove">Remove</button>')}
            ${settingRow('git', 'command: uvx · status: failed', '<span class="status-chip error">× failed</span><button class="ghost" data-action="mcp-start">Start</button>')}
            ${settingRow('Add server', 'name · command · args · env', '<input type="text" placeholder="name" data-setting="mcpName"><button class="ghost" data-action="mcp-add">Add server</button>')}
            <div class="validation-note">git failed to start · last log line: spawn uvx ENOENT</div>
          </article>
        </div>
      </section>
      ${boardGrid(page)}`);
  }

  function renderResponsive() {
    const page = PAGES[6];
    const frames = [
      ['Responsive / 1280x800', '1280×800 · docked', 'docked'],
      ['Responsive / 1024x700', '1024×700 · overlay', 'overlay'],
      ['Responsive / 1280x800 docked', '1280×800 · both drawers pinned', 'docked'],
      ['Responsive / 1024x700 overlay open', '1024×700 · one overlay open', 'overlay']
    ];
    return pageShell(page.name, 'Four width states. Drawers dock at 1280 and above, overlay below 1280, and collapse to a single column at 700.',
      `
      <section class="section">
        <h2>Responsive frames</h2>
        <div class="grid-2">
          ${frames.map(f => `
            <article class="device-frame" data-layout="${f[2]}">
              <span class="mono dim">${esc(f[0])}</span>
              <h3>${esc(f[1])}</h3>
              <div class="mini-shell">
                <div class="mini-pane">56</div>
                <div class="mini-pane mini-left">260</div>
                <div class="mini-pane mini-stage">Message column<br>stays readable</div>
                <div class="mini-pane mini-right">320</div>
              </div>
              <p class="mono dim">scrim · focus return · no horizontal scrollbar</p>
            </article>`).join('')}
        </div>
      </section>
      ${boardGrid(page)}`);
  }

  function renderPrototype() {
    const page = PAGES[7];
    return pageShell(page.name, '14 storyboard nodes and 12 interactions. The live workspace implements every runtime state, including nodes without a board.',
      `
      <section class="section">
        <div class="prototype-head">
          <strong>Flow / Prototype</strong>
          <span class="mono dim" id="flowStep">Step 01 / 14</span>
          <span class="grow"></span>
          <button class="ghost" data-action="flow-advance">Advance</button>
        </div>
        <div class="grid-3" style="margin-top:16px">
          ${page.boards.map((name, i) => `
            <article class="flow-card ${name === 'Flow / Deny' || name === 'Flow / Voice Denied' ? 'denied' : ''} ${i === 0 ? 'active' : ''}" data-flow="${i}">
              <span class="mono dim">${i === 5 ? 'VOICE BRANCH' : 'STEP ' + String(i + 1).padStart(2, '0')}</span>
              <h3>${esc(name.replace('Flow / ', ''))}</h3>
              <p class="mono">${esc(noteFor(name))}</p>
              <button class="flow-continue mono" data-action="flow-next">Click to continue  -&gt;</button>
            </article>`).join('')}
        </div>
      </section>
      <section class="section">
        <h2>Interactions</h2>
        <table class="table"><thead><tr><th>From</th><th>To</th><th>Trigger</th></tr></thead><tbody>
          ${INTERACTIONS.map(i => `<tr><td class="mono">${esc(i[0])}</td><td class="mono">${esc(i[1])}</td><td>${esc(i[2])}</td></tr>`).join('')}
        </tbody></table>
      </section>
      ${boardGrid(page)}`);
  }

  function renderMotion() {
    const page = PAGES[8];
    const samples = [
      ['shimmer', 'k-shimmer', '1400ms linear', 'Thinking, skeleton, indeterminate bar'],
      ['caret', 'k-caret', '1000ms step-end', 'Stream head'],
      ['pulse', 'k-pulse', '1400ms ease-in-out', 'Mic ring, GPU rim, health'],
      ['spinner', 'k-spin', '800ms linear', 'Tool running, voice requesting'],
      ['rise', 'k-rise', '240ms ease-out', 'Message entry, empty chips'],
      ['pop', 'k-pop', '140ms ease-out', 'Palette and menus'],
      ['shake', 'k-shake', '240ms ease-out', 'Denied / error tool call']
    ];
    return pageShell(page.name, 'Motion tokens, canonical keyframes, duration exceptions and the reduced-motion contract.',
      `
      <section class="section">
        <div class="filter-bar"><button class="btn primary" data-action="play-motion">Replay samples</button><span class="stat-chip">reduced motion honored</span></div>
        <div class="grid-2">
          ${samples.map(s => `<article class="spec-card"><h3>${esc(s[0])}</h3><p class="mono">${esc(s[1])} · ${esc(s[2])}</p><div class="motion-sample ${s[0]}">${esc(s[3])}</div></article>`).join('')}
        </div>
      </section>
      <section class="section">
        <h2>Duration tokens</h2>
        <table class="table"><thead><tr><th>Token</th><th>Value</th><th>Use</th></tr></thead><tbody>
          <tr><td class="mono">dur-instant</td><td>80ms</td><td>Token fade, caret step</td></tr>
          <tr><td class="mono">dur-fast</td><td>150ms</td><td>Hover, focus, chevron</td></tr>
          <tr><td class="mono">dur-normal</td><td>200ms</td><td>Panels, menus, overlays</td></tr>
          <tr><td class="mono">dur-slow</td><td>320ms</td><td>Docked drawers, terminal</td></tr>
          <tr><td class="mono">dur-spinner</td><td>800ms</td><td>Loading rings</td></tr>
          <tr><td class="mono">dur-shimmer</td><td>1400ms</td><td>Thinking, skeletons</td></tr>
          <tr><td class="mono">dur-pulse</td><td>1400ms</td><td>Mic rim, health dot</td></tr>
          <tr><td class="mono">dur-caret</td><td>1000ms</td><td>Caret blink</td></tr>
          <tr><td class="mono">stagger</td><td>32ms/item</td><td>Lists, chips, log lines</td></tr>
        </tbody></table>
      </section>
      ${boardGrid(page)}`);
  }

  const RENDERERS = {
    foundations: renderFoundations,
    components: renderComponents,
    appshell: renderAppShell,
    chat: renderChat,
    drawers: renderDrawers,
    settings: renderSettings,
    responsive: renderResponsive,
    prototype: renderPrototype,
    motion: renderMotion
  };

  function renderTabs() {
    const strip = $('#tabStrip');
    const tabs = [{ id: 'workspace', name: 'karen-desktop-ui' }].concat(PAGES.map(p => ({ id: p.id, name: p.name })));
    strip.innerHTML = tabs.map(t => `<button class="tab ${t.id === currentPage ? 'active' : ''}" role="tab" aria-selected="${t.id === currentPage}" data-page="${t.id}">${esc(t.name)}</button>`).join('');
  }

  $('#tabStrip').addEventListener('click', e => {
    const tab = e.target.closest('.tab[data-page]');
    if (tab) setPage(tab.dataset.page);
  });

  function setPage(id, quiet) {
    currentPage = id;
    $('#boardView').classList.remove('active');
    $('#workspaceView').classList.toggle('active', id === 'workspace');
    $('#pageView').classList.toggle('active', id !== 'workspace');
    if (id !== 'workspace') {
      const renderer = RENDERERS[id];
      if (renderer) pageContent.innerHTML = renderer();
      selectedBoard = null;
    }
    $$('.tab[data-page]').forEach(tab => {
      const on = tab.dataset.page === id;
      tab.classList.toggle('active', on);
      tab.setAttribute('aria-selected', String(on));
    });
    const page = PAGES.find(p => p.id === id);
    $('#pageStatusBtn').textContent = `page: ${page ? page.name : 'karen-desktop-ui'}`;
    if (!quiet) toast(`page: ${page ? page.name : 'karen-desktop-ui'}`);
  }

  /* Left drawer */
  const RAIL_PANES = {
    chat: ['Chat', 'Live thread · stream.status: idle', `<div class="group-label">ACTIVE THREAD</div><button class="history-row active">Context limits in Karen<span class="row-meta">09:41 · ctx 24%</span></button><button class="history-row">Fix the streaming parser<span class="row-meta">Yesterday · 14:32</span></button><div class="empty-state-row">Open a page tab to inspect Foundations, Components, Chat, Drawers, Settings, Responsive, Prototype or Motion.</div>`],
    history: ['History', '@file rows · path in mono · click to open', `<input class="search" type="search" id="historySearch" placeholder="Search conversations" aria-label="Search conversations"><div class="group-label">TODAY</div><button class="history-row active">Context limits in Karen<span class="row-meta">09:41 · ctx 24%</span></button><button class="history-row">Fix the streaming parser<span class="row-meta">08:12</span></button><button class="history-row">Draft release notes<span class="row-meta">07:40</span></button><div class="group-label">YESTERDAY</div><button class="history-row">Voice barge-in contract<span class="row-meta">Voice · 16:05</span></button><button class="history-row">Monochrome token audit<span class="row-meta">11:27</span></button><div class="group-label">PREVIOUS 7 DAYS</div><button class="history-row">Prototype flow review</button><button class="history-row">Terminal restart behavior</button>`],
    files: ['Files', 'tree rows · lazy expand · FS_CHANGED flash', `<div class="group-label">WORKSPACE</div><button class="file-row">▸ <span class="mono">src</span></button><button class="file-row">&nbsp;&nbsp;▸ <span class="mono">components</span></button><button class="file-row">&nbsp;&nbsp;&nbsp;&nbsp;· <span class="mono">ChatStage.tsx</span></button><button class="file-row">&nbsp;&nbsp;· <span class="mono">App.tsx</span></button><button class="file-row">▾ <span class="mono">src/design</span></button><button class="file-row selected">&nbsp;&nbsp;· <span class="mono">tokens.css</span></button><button class="file-row">▸ <span class="mono">tests</span></button><div class="empty-state-row">.git and node_modules are skipped.</div>`],
    models: ['Models', 'capabilities · pull progress · unload', `<input class="search" type="search" placeholder="Pull a model" aria-label="Pull a model"><div class="group-label">INSTALLED</div><button class="model-row">gemma4:27b<span class="row-meta">tools · vision · 14.2 GB</span></button><button class="model-row">qwen3:14b<span class="row-meta">tools · 8.1 GB</span></button><div class="group-label">WARNING</div><button class="model-row">Phi mini<span class="row-meta">! No tool calling · dotted border</span></button><div class="group-label">PULLING</div><button class="model-row">llama3.3:70b<span class="row-meta">40.2 / 42.1 GB · Cancel</span></button>`],
    skills: ['Skills', '48px rows · toggle · frontmatter', `<div class="group-label">ENABLED</div><button class="skill-row">code-review<span class="row-meta">Reviews diffs before commit</span></button><button class="skill-row">release-notes<span class="row-meta">Draft changelog from Git history</span></button><div class="group-label">DISABLED</div><button class="skill-row">voice-contract<span class="row-meta">Checks mic and TTS lifecycle</span></button><div class="empty-state-row">Toggle failure reverts the switch and shows a toast.</div>`],
    settings: ['Settings', 'six sections · persisted immediately', `<div class="group-label">SETTINGS</div>${PAGES[5].boards.map(b => `<button class="history-row" data-action="open-page" data-page="settings">${esc(b.replace('Settings / ', ''))}</button>`).join('')}`]
  };

  function renderDrawer(pane) {
    const data = RAIL_PANES[pane] || RAIL_PANES.history;
    $('#drawerTitle').textContent = data[0];
    $('#drawerFoot').textContent = data[1];
    drawerPane.innerHTML = data[2];
  }

  $$('.rail-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const pane = btn.dataset.rail;
      $$('.rail-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderDrawer(pane);
      app.dataset.left = 'open';
      if (pane === 'chat') setPage('workspace', true);
      if (pane === 'settings') setPage('settings', true);
      toast(`${btn.getAttribute('aria-label')} pane · leftDrawer open`);
    });
  });
  $('#collapseLeft').addEventListener('click', () => {
    app.dataset.left = app.dataset.left === 'closed' ? 'open' : 'closed';
  });
  drawerPane.addEventListener('input', e => {
    if (e.target.id !== 'historySearch') return;
    const q = e.target.value.trim().toLowerCase();
    $$('.history-row', drawerPane).forEach(row => {
      row.classList.toggle('hidden', q.length > 0 && !row.textContent.toLowerCase().includes(q));
    });
  });

  /* Right drawer tabs */
  $$('.drawer-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.panel;
      $$('.drawer-tab').forEach(b => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      $$('.panel').forEach(panel => panel.classList.toggle('active', panel.dataset.panel === name));
      toast(`rightDrawerTab: ${name}`);
    });
  });

  $('#rightDrawer').addEventListener('click', e => {
    const btn = e.target.closest('[data-action="preview-state"]');
    if (!btn) return;
    const canvas = $('#previewCanvas');
    if (btn.dataset.state === 'empty') {
      canvas.innerHTML = '<p class="mono">No file open — pick one in Files</p><button class="ghost">Open as text</button>';
    } else {
      canvas.innerHTML = '<div class="skeleton w60"></div><div class="skeleton w85"></div><div class="skeleton w40"></div><p class="mono dim">skeleton shimmer 1400ms → iframe fade 200ms</p>';
    }
    toast(`preview state: ${btn.dataset.state}`);
  });

  /* Thinking and approval */
  const thinkingToggle = $('#thinkingToggle');
  const thinkingBody = $('#thinkingBody');
  thinkingToggle.addEventListener('click', () => {
    const collapsed = thinkingBody.classList.toggle('collapsed');
    thinkingToggle.setAttribute('aria-expanded', String(!collapsed));
    $('#thinkingLabel').textContent = `${collapsed ? '›' : '⌄'} Thought for 12s`;
  });

  const approvalCard = $('#approvalCard');
  const approvalTitle = $('#approvalTitle');
  const approvalStatus = $('#approvalStatus');
  function decide(decision) {
    approvalCard.classList.remove('dashed', 'approved', 'denied');
    approvalCard.classList.add(decision === 'approve' ? 'approved' : 'denied');
    approvalTitle.textContent = decision === 'approve'
      ? '✓  approved · write_file'
      : '×  denied · write_file';
    approvalStatus.textContent = decision === 'approve'
      ? 'solid border · mutation applied · checkpoint 04'
      : 'double border · no mutation · crosshatch header';
    toast(`${decision === 'approve' ? 'Approve' : 'Deny'} · pendingApproval resolved`);
  }
  $('#approveBtn').addEventListener('click', () => decide('approve'));
  $('#denyBtn').addEventListener('click', () => decide('deny'));
  $('#resetApproval').addEventListener('click', () => {
    approvalCard.classList.remove('approved', 'denied');
    approvalCard.classList.add('dashed');
    approvalTitle.textContent = '!  pendingApproval · write_file';
    approvalStatus.textContent = 'dashed border · awaiting decision';
    toast('pendingApproval reset · awaiting decision');
  });

  /* Messages and streaming */
  const messages = $('#messages');
  const sendBtn = $('#sendBtn');
  function createMessage(role, meta, text, kind) {
    const article = document.createElement('article');
    article.className = `msg ${kind}`;
    const badge = document.createElement('span');
    badge.className = 'role';
    badge.textContent = role;
    badge.setAttribute('aria-label', kind === 'user' ? 'User' : kind === 'assistant' ? 'Assistant' : 'Tool');
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    const metaEl = document.createElement('div');
    metaEl.className = 'msg-meta';
    metaEl.textContent = meta;
    const p = document.createElement('p');
    p.textContent = text;
    bubble.append(metaEl, p);
    article.append(badge, bubble);
    return { article, p, metaEl, bubble };
  }

  const chunks = [
    'I checked the clamp path. ',
    'The Rust layer reads the model maximum, then ',
    'clamps contextLength to 32768 for this session. ',
    'The status bar keeps 24% from the live token count.',
    ' ✓ completed · stream.status: completed'
  ];

  function setStreaming(on) {
    streaming = on;
    sendBtn.textContent = on ? 'Stop' : 'Send';
    sendBtn.classList.toggle('primary', !on);
    const tab = $('.tab.active[data-page]');
    if (tab) tab.classList.toggle('streaming', on);
  }

  function runStream(promptText) {
    if (streaming) return;
    setStreaming(true);
    const user = createMessage('U', 'You · now', promptText, 'user');
    messages.appendChild(user.article);
    const bot = createMessage('A', 'Karen · stream.status: pending', '', 'assistant');
    bot.bubble.classList.add('streaming');
    messages.appendChild(bot.article);
    messages.scrollTop = messages.scrollHeight;
    let i = 0;
    const timer = setInterval(() => {
      if (!streaming) { clearInterval(timer); return; }
      bot.p.textContent += chunks[i];
      if (i === 0) bot.metaEl.textContent = 'Karen · stream.status: streaming · token_delta';
      $('#tokStatus').textContent = `${(42.1 + i * 4.2).toFixed(1)} tok/s`;
      messages.scrollTop = messages.scrollHeight;
      i += 1;
      if (i >= chunks.length) {
        clearInterval(timer);
        bot.bubble.classList.remove('streaming');
        bot.metaEl.textContent = 'Karen · stream.status: completed';
        $('#tokStatus').textContent = '58.4 tok/s';
        setStreaming(false);
        toast('Done · stream.status: completed');
      }
    }, 220);
  }

  function abortStream() {
    setStreaming(false);
    $$('.bubble.streaming', messages).forEach(b => b.classList.remove('streaming'));
    const lastMeta = $('.msg.assistant:last-of-type .msg-meta', messages);
    if (lastMeta) lastMeta.textContent = 'Karen · stream.status: idle · Stopped';
    toast('Stopped · partial text kept');
  }

  $('#composer').addEventListener('submit', e => {
    e.preventDefault();
    if (streaming) { abortStream(); return; }
    if (attachment) {
      toast('Remove the vision-mismatched image before sending');
      return;
    }
    const input = $('#prompt');
    const value = input.value.trim();
    if (!value) { input.focus(); return; }
    input.value = '';
    runStream(value);
  });

  $('#jumpPill').addEventListener('click', () => {
    messages.scrollTop = messages.scrollHeight;
    $('#jumpPill').hidden = true;
  });
  messages.addEventListener('scroll', () => {
    const distance = messages.scrollHeight - messages.scrollTop - messages.clientHeight;
    $('#jumpPill').hidden = distance < 80;
  });

  /* Attachments */
  function renderAttachment() {
    const box = $('#attachmentChips');
    const notice = $('#voiceNotice');
    if (!attachment) {
      box.innerHTML = '';
      notice.hidden = true;
      sendBtn.disabled = false;
      return;
    }
    box.innerHTML = '<span class="attachment-chip">shot.png · image/png <button class="link" data-action="remove-attachment" aria-label="Remove shot.png">×</button></span>';
    notice.hidden = false;
    notice.innerHTML = '<span>! Vision model unavailable for this attachment. Remove it before sending.</span><button class="link" data-action="remove-attachment">Remove</button>';
    sendBtn.disabled = true;
  }
  $('#attachBtn').addEventListener('click', () => {
    attachment = true;
    renderAttachment();
    toast('Attachment paste · vision mismatch');
  });
  $('#skillBtn').addEventListener('click', () => {
    const prompt = $('#prompt');
    prompt.value = '/skill code-review ' + prompt.value;
    prompt.focus();
    toast('/skill inserted');
  });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-action="remove-attachment"]')) {
      attachment = false;
      renderAttachment();
      toast('attachment removed');
    }
  });

  /* Voice */
  const voiceStrip = $('#voiceStrip');
  const levels = $('#levels');
  const voiceEvent = $('#voiceEvent');
  const voiceTimerEl = $('#voiceTimer');
  const voiceEvents = ['transcription_delta', 'speech_audio_chunk', 'audio_level'];
  for (let i = 0; i < 18; i++) levels.appendChild(document.createElement('i'));

  function stopVoiceTimers() {
    clearInterval(voiceTimer);
    clearInterval(levelTimer);
    voiceTimer = null;
    levelTimer = null;
  }
  function setVoiceState(state) {
    voiceState = state;
    stopVoiceTimers();
    const notice = $('#voiceNotice');
    const activeStrip = ['listening', 'transcribing', 'speaking'].includes(state);
    voiceStrip.hidden = !activeStrip;
    $('#voiceStripTitle').textContent = state === 'listening' ? 'Listening…' : state === 'transcribing' ? 'Transcribing…' : 'Speaking…';
    $('#speakingIndicator').hidden = state !== 'speaking';
    if (state === 'listening' || state === 'transcribing') {
      voiceSeconds = 4;
      voiceTimerEl.textContent = '0:04';
      voiceTimer = setInterval(() => {
        voiceIndex = (voiceIndex + 1) % voiceEvents.length;
        voiceEvent.textContent = voiceEvents[voiceIndex];
      }, state === 'listening' ? 900 : 1000);
      levelTimer = setInterval(() => {
        $$('i', levels).forEach((bar, i) => {
          bar.style.height = `${6 + Math.abs(Math.sin(Date.now() / 180 + i)) * 16}px`;
        });
      }, 90);
    }
    const notices = {
      requesting: 'Requesting microphone permission…',
      denied: '× Microphone access denied. Open Settings → Permissions.',
      'no-device': '! No microphone found. Retry the device check.',
      error: '× Voice worker failed. Retry to start a new session.'
    };
    if (notices[state]) {
      notice.hidden = false;
      notice.innerHTML = `<span>${notices[state]}</span><button class="link" data-action="voice-retry">Retry</button>`;
    } else if (!attachment) {
      notice.hidden = true;
      notice.innerHTML = '';
    }
    toast(`voice: ${state}`);
  }

  function toggleVoice() {
    if (['listening', 'transcribing', 'speaking'].includes(voiceState)) {
      setVoiceState('idle');
      toast('voice stopped · barge-in cancels TTS');
      return;
    }
    if (voiceState === 'denied') { setPage('settings', true); return; }
    if (voiceState === 'no-device' || voiceState === 'error') { setVoiceState('requesting'); return; }
    if (!localStorage.getItem('karen.micConsent')) {
      $('#consentSheet').hidden = false;
      return;
    }
    setVoiceState('listening');
  }
  $('#allowMic').addEventListener('click', () => {
    try { localStorage.setItem('karen.micConsent', 'granted'); } catch (e) {}
    $('#consentSheet').hidden = true;
    setVoiceState('listening');
  });
  $('#declineMic').addEventListener('click', () => {
    try { localStorage.setItem('karen.micConsent', 'declined'); } catch (e) {}
    $('#consentSheet').hidden = true;
    setVoiceState('denied');
  });
  $('#stopSpeaking').addEventListener('click', () => setVoiceState('idle'));
  $('#voiceBtn').addEventListener('click', toggleVoice);
  $('#voiceStatusBtn').addEventListener('click', toggleVoice);
  $('#stopVoice').addEventListener('click', () => setVoiceState('idle'));
  document.addEventListener('click', e => {
    if (e.target.closest('[data-action="voice-retry"]')) setVoiceState('requesting');
  });

  /* Terminal */
  const terminalOut = $('#terminalOut');
  const terminalState = $('#terminalState');
  function restartTerminal() {
    terminalState.textContent = '● restarting';
    terminalOut.textContent = '$ npm run dev';
    setTimeout(() => { terminalOut.textContent += '\nVITE ready in 412 ms'; }, 350);
    setTimeout(() => {
      terminalOut.textContent += '\n> watching for file changes…';
      terminalState.textContent = '● running';
      toast('terminal restarted');
    }, 700);
  }
  $('#restartTerminal').addEventListener('click', restartTerminal);
  $('#toggleTerminal').addEventListener('click', () => {
    terminalCollapsed = !terminalCollapsed;
    app.classList.toggle('terminal-collapsed', terminalCollapsed);
    $('#toggleTerminal').textContent = terminalCollapsed ? 'Expand' : 'Collapse';
    updateViewport();
  });

  /* Command palette */
  const palette = $('#palette');
  const paletteInput = $('#paletteInput');
  const paletteList = $('#paletteList');
  let selected = 0;
  let commands = [];

  function buildCommands() {
    return [
      { id: 'focus', label: 'Focus composer', hint: 'Ctrl+K' },
      { id: 'stream', label: 'Run streaming response', hint: 'token_delta' },
      { id: 'approval', label: 'Reset pendingApproval', hint: 'dashed' },
      { id: 'voice', label: 'Toggle voice', hint: 'Ctrl+M' },
      { id: 'theme', label: 'Toggle theme', hint: 'monochrome' },
      { id: 'terminal', label: 'Restart terminal', hint: 'pwsh' },
      { id: 'attach', label: 'Attach image', hint: 'vision mismatch' },
      { id: 'motion', label: 'Replay motion samples', hint: 'reduced motion' }
    ].concat(PAGES.map(p => ({ id: `page:${p.id}`, label: `Open ${p.name}`, hint: `${p.count} boards` })));
  }

  function renderPalette() {
    commands = buildCommands();
    const q = paletteInput.value.trim().toLowerCase();
    const visible = commands.filter(c => !q || `${c.label} ${c.hint}`.toLowerCase().includes(q));
    selected = Math.max(0, Math.min(selected, visible.length - 1));
    paletteList.innerHTML = visible.length
      ? visible.map((c, i) => `<button data-cmd="${c.id}" class="${i === selected ? 'selected' : ''}"><span>${esc(c.label)}</span><span class="mono dim">${esc(c.hint)}</span></button>`).join('')
      : '<p class="empty-state-row">No commands match “' + esc(paletteInput.value) + '”</p>';
  }
  function openPalette() {
    palette.hidden = false;
    paletteInput.value = '';
    selected = 0;
    renderPalette();
    paletteInput.focus();
  }
  function closePalette() {
    palette.hidden = true;
    $('#prompt').focus();
  }
  function runCommand(cmd) {
    closePalette();
    if (cmd.startsWith('page:')) { setPage(cmd.slice(5)); return; }
    const actions = {
      focus: () => $('#prompt').focus(),
      stream: () => { setPage('workspace', true); runStream('Explain the context limit logic.'); },
      approval: () => { setPage('workspace', true); $('#resetApproval').click(); },
      voice: toggleVoice,
      theme: () => themeToggle.click(),
      terminal: restartTerminal,
      attach: () => { setPage('workspace', true); $('#attachBtn').click(); },
      motion: () => { setPage('motion', true); playMotion(); }
    };
    if (actions[cmd]) actions[cmd]();
    toast(`command: ${cmd}`);
  }
  $('#paletteBtn').addEventListener('click', openPalette);
  $('#pageStatusBtn').addEventListener('click', openPalette);
  $('#addTab').addEventListener('click', openPalette);
  palette.addEventListener('click', e => {
    if (e.target === palette) { closePalette(); return; }
    const btn = e.target.closest('button[data-cmd]');
    if (btn) runCommand(btn.dataset.cmd);
  });
  paletteInput.addEventListener('input', () => { selected = 0; renderPalette(); });
  paletteInput.addEventListener('keydown', e => {
    const visible = commands.filter(c => {
      const q = paletteInput.value.trim().toLowerCase();
      return !q || `${c.label} ${c.hint}`.toLowerCase().includes(q);
    });
    if (e.key === 'ArrowDown') { selected = Math.min(selected + 1, visible.length - 1); renderPalette(); }
    if (e.key === 'ArrowUp') { selected = Math.max(selected - 1, 0); renderPalette(); }
    if (e.key === 'Enter' && visible[selected]) runCommand(visible[selected].id);
  });

  /* Page content interactions */
  function findBoard(pageId, name) {
    const page = PAGES.find(p => p.id === pageId);
    if (!page) return null;
    return Object.values(window.KAREN_BOARDS || {}).find(b => b.page === page.name && b.name === name) || null;
  }

  function normalizeGeneratedCss(css) {
    return css.replace(/line-height:\s*(\d+(?:\.\d+)?)\s*;/g, (match, value) => {
      return `line-height: ${Number(value) > 3 ? `${value}px` : value};`;
    });
  }

  function cleanBoardNode(frame) {
    const clone = document.importNode(frame, true);
    clone.querySelectorAll('script,link,meta,style,iframe,object,embed,form').forEach(el => el.remove());
    clone.querySelectorAll('*').forEach(el => {
      for (const attr of Array.from(el.attributes)) {
        if (/^on/i.test(attr.name) || attr.name === 'srcdoc') el.removeAttribute(attr.name);
      }
    });
    return clone;
  }

  function applyBoardZoom(mode, announce) {
    const canvas = $('#boardCanvas');
    const frameEl = $('#boardFrame');
    const stage = $('#boardStage');
    const width = Number(frameEl.dataset.w) || 900;
    const height = Number(frameEl.dataset.h) || 560;
    let scale = 1;
    if (mode === 'fit') {
      const availableWidth = Math.max(120, canvas.clientWidth - 48);
      const availableHeight = Math.max(120, canvas.clientHeight - 48);
      scale = Math.max(0.05, Math.min(1, availableWidth / width, availableHeight / height));
    }
    frameEl.style.width = `${Math.round(width * scale)}px`;
    frameEl.style.height = `${Math.round(height * scale)}px`;
    stage.style.width = `${width}px`;
    stage.style.height = `${height}px`;
    stage.style.transform = `scale(${scale})`;
    currentBoardZoom = mode;
    $('#boardZoomLabel').textContent = mode === 'fit' ? `fit ${Math.round(scale * 100)}%` : '100%';
    if (announce) toast(`board zoom: ${mode === 'fit' ? 'fit' : '100%'}`);
    return scale;
  }

  function applyBoardFixups(board, stage) {
    // Known Penpot source overlap: BottomTerminal pane tag overlaps terminal text in App Shell boards.
    if (board.page === '02 App Shell') {
      stage.querySelectorAll('.text-node').forEach(node => {
        if (node.textContent.trim() === 'BottomTerminal') {
          const shape = node.closest('.shape');
          if (shape) {
            const h = Number(board.h) || 0;
            shape.style.top = `${Math.max(0, h - 125)}px`;
            shape.style.height = '20px';
          }
        }
      });
    }
  }

  function showBoard(pageId, name) {
    const page = PAGES.find(p => p.id === pageId);
    const board = findBoard(pageId, name);
    const detail = $('#boardDetail');
    if (detail && page) {
      detail.hidden = false;
      detail.innerHTML = `
        <span class="mono dim">${esc(page.name)} · selected board</span>
        <h2>${esc(name)}</h2>
        <p>${esc(noteFor(name))}</p>
        <p class="mono dim">pageId: ${esc(page.pageId)}</p>`;
    }
    if (!board) { toast(`board render unavailable: ${name}`); return false; }
    boardStyle.textContent = normalizeGeneratedCss(board.css);
    const parsed = new DOMParser().parseFromString(board.html, 'text/html');
    const frame = parsed.querySelector('.frame');
    if (!frame) { toast(`board markup unavailable: ${name}`); return false; }
    const stage = $('#boardStage');
    stage.replaceChildren(cleanBoardNode(frame));
    applyBoardFixups(board, stage);
    const frameEl = $('#boardFrame');
    frameEl.dataset.w = String(board.w);
    frameEl.dataset.h = String(board.h);
    $('#boardViewTitle').textContent = board.name;
    $('#boardViewMeta').textContent = `${board.page} · ${board.w}×${board.h}`;
    $('#workspaceView').classList.remove('active');
    $('#pageView').classList.remove('active');
    $('#boardView').classList.add('active');
    applyBoardZoom('fit', false);
    $$('.board-card', pageContent).forEach(card => card.classList.toggle('selected', card.dataset.board === name));
    toast(`board render: ${board.name}`);
    return true;
  }

  function closeBoard() {
    $('#boardView').classList.remove('active');
    if (currentPage === 'workspace') $('#workspaceView').classList.add('active');
    else $('#pageView').classList.add('active');
  }

  function selectBoard(pageId, name) {
    return showBoard(pageId, name);
  }

  function playMotion() {
    $$('.motion-sample', pageContent).forEach(sample => {
      sample.style.animation = 'none';
      void sample.offsetWidth;
      sample.style.animation = '';
    });
    toast('motion samples replayed');
  }

  pageContent.addEventListener('click', e => {
    const tab = e.target.closest('.tab[data-page]');
    if (tab) { setPage(tab.dataset.page); return; }
    const board = e.target.closest('[data-action="board"]');
    if (tab) return;
    if (board) { selectBoard(board.dataset.page, board.dataset.board); return; }
    const openPage = e.target.closest('[data-action="open-page"]');
    if (openPage) { setPage(openPage.dataset.page); return; }
    const chatState = e.target.closest('[data-action="chat-state"]');
    if (chatState) {
      const state = chatState.dataset.state;
      setPage('workspace', true);
      if (state === 'streaming') runStream('Trace the streaming parser.');
      if (state === 'approval') $('#resetApproval').click();
      if (state === 'error') toast('stream.status: error · banner offers Retry / Dismiss');
      else toast(`chat state: ${state}`);
      return;
    }
    const voiceStateBtn = e.target.closest('[data-action="voice-state"]');
    if (voiceStateBtn) { setVoiceState(voiceStateBtn.dataset.state); return; }
    const flowNext = e.target.closest('[data-action="flow-next"], [data-action="flow-advance"]');
    if (flowNext) {
      const cards = $$('.flow-card', pageContent);
      const active = cards.findIndex(c => c.classList.contains('active'));
      const next = (active + 1) % cards.length;
      cards.forEach((c, i) => c.classList.toggle('active', i === next));
      const step = $('#flowStep');
      if (step) step.textContent = `Step ${String(next + 1).padStart(2, '0')} / ${cards.length}`;
      toast('Click to continue  ->');
      return;
    }
    const themeButton = e.target.closest('[data-action="set-theme"]');
    if (themeButton) { applyTheme(themeButton.dataset.theme, true); renderPageIfSettings(); return; }
    const scaleButton = e.target.closest('[data-action="font-scale"]');
    if (scaleButton) {
      document.documentElement.style.fontSize = `${0.01 * Number(scaleButton.dataset.scale)}em`;
      toast(`fontScale: ${scaleButton.dataset.scale}%`);
      return;
    }
    if (e.target.closest('[data-action="play-motion"]')) { playMotion(); return; }
    if (e.target.closest('[data-action="test-health"]')) { toast('health_check · connected · 14.2 GB VRAM'); return; }
    if (e.target.closest('[data-action="pull-model"]')) { toast('pull model · queued'); return; }
    if (e.target.closest('[data-action="record-shortcut"]')) { $('#shortcutNote').textContent = 'Press keys… waiting for chord.'; return; }
    if (e.target.closest('[data-action="mcp-start"]')) { toast('git · starting'); return; }
    if (e.target.closest('[data-action="mcp-stop"]')) { toast('filesystem · stopped'); return; }
    if (e.target.closest('[data-action="mcp-remove"]')) { toast('Remove filesystem? · confirm required'); return; }
    if (e.target.closest('[data-action="mcp-add"]')) { toast('Add server · name and command required'); return; }
  });

  pageContent.addEventListener('keydown', e => {
    const board = e.target.closest('[data-action="board"]');
    if (board && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      selectBoard(board.dataset.page, board.dataset.board);
    }
  });

  $('#boardBack').addEventListener('click', closeBoard);
  $('#boardView').addEventListener('click', e => {
    const zoom = e.target.closest('[data-action="board-zoom"]');
    if (zoom) applyBoardZoom(zoom.dataset.zoom, true);
  });
  window.addEventListener('resize', () => {
    if ($('#boardView').classList.contains('active') && currentBoardZoom === 'fit') applyBoardZoom('fit', false);
  });

  function renderPageIfSettings() {
    if (currentPage === 'settings') pageContent.innerHTML = renderSettings();
  }

  pageContent.addEventListener('input', e => {
    if (e.target.id === 'componentSearch') {
      const q = e.target.value.trim().toLowerCase();
      let visible = 0;
      $$('.component-card', pageContent).forEach(card => {
        const show = !q || card.dataset.component.toLowerCase().includes(q);
        card.classList.toggle('hidden', !show);
        if (show) visible += 1;
      });
      $('#componentCount').textContent = `${visible} component${visible === 1 ? '' : 's'}`;
    }
    if (e.target.id === 'ollamaUrl') {
      const valid = /^http:\/\/[^\s]+$/.test(e.target.value.trim());
      $('#urlValidation').textContent = valid ? '' : 'Enter a valid http:// URL';
    }
  });

  pageContent.addEventListener('change', e => {
    const key = e.target.dataset.setting;
    if (!key) return;
    if (key === 'contextIndex') {
      const steps = ['8192', '16384', '32768', '64000', '131072'];
      const value = steps[Number(e.target.value)];
      $('#contextValue').textContent = value;
      $('#contextValidation').textContent = value === '131072' ? 'Clamped to model maximum' : '';
      writeSettings({ contextLength: value });
    } else {
      writeSettings({ [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
    }
    toast('Saved');
  });

  /* Viewport and shortcuts */
  const viewportLabel = $('#viewportLabel');
  function updateViewport() {
    viewportLabel.textContent = `${window.innerWidth}×${window.innerHeight}`;
    app.dataset.layout = window.innerWidth >= 1280 ? 'docked' : window.innerWidth >= 1024 ? 'overlay' : 'compact';
    if (window.innerWidth >= 1280) {
      app.dataset.right = 'open';
      app.dataset.left = 'open';
    }
  }
  window.addEventListener('resize', updateViewport);

  document.addEventListener('keydown', e => {
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); return; }
    if (mod && e.key.toLowerCase() === 'm') { e.preventDefault(); toggleVoice(); return; }
    if (mod && e.key === 'Enter') {
      if (!palette.hidden) return;
      if (approvalCard.classList.contains('dashed')) { e.preventDefault(); decide('approve'); }
      return;
    }
    if (e.key === 'Escape') {
      if (!$('#consentSheet').hidden) { $('#consentSheet').hidden = true; setVoiceState('denied'); return; }
      if (!palette.hidden) { closePalette(); return; }
      if (voiceStrip.hidden === false) { setVoiceState('idle'); return; }
      if (approvalCard.classList.contains('dashed')) { decide('deny'); return; }
      if (app.dataset.layout !== 'docked') {
        app.dataset.right = 'closed';
        app.dataset.left = 'closed';
      }
    }
  });

  /* Boot */
  renderTabs();
  renderDrawer('history');
  setPage('workspace', true);
  renderAttachment();
  updateViewport();
  const initial = new URLSearchParams(location.search);
  const initialPage = initial.get('page');
  const initialBoard = initial.get('board');
  if (initialPage && initialBoard) {
    setPage(initialPage, true);
    showBoard(initialPage, initialBoard);
  } else {
    $('#prompt').focus();
  }
})();
