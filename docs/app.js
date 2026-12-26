const REPO = 'https://github.com/AlexanderPico/homegrown';
const btn = (href, text, extra = '') => `<a class="btn" href="${href}" ${extra}>${text}</a>`;
const copy = text => `<pre>${text}</pre><button type="button" class="btn copy">Copy</button>`;

// Each question has one recommended answer (rec) and the reason shown on its badge.
const QUESTIONS = {
  os: {
    title: '1. Your computer',
    rec: 'mac',
    why: () => 'It is what the author uses, so it is the path we know best. Use the computer you already have.',
    options: () => [
      ['mac', 'Mac, Apple chip', 'M1 or newer'],
      ['intel', 'Mac, Intel', 'older Macs'],
      ['win', 'Windows 11', '22H2 or newer'],
      ['oldwin', 'Older Windows', 'Windows 10 and earlier'],
      ['linux', 'Linux', 'uses the terminal'],
      ['other', 'Something else', 'tablet, phone, not sure']
    ]
  },
  app: {
    title: '2. The assistant app',
    rec: 'hermes',
    why: a => a.os === 'intel' || a.os === 'oldwin'
      ? 'Hermes Desktop does not support this computer, so Grok Bot is the better try here.'
      : 'It runs on your own computer, is free and open source, and lets you switch AI providers without starting over.',
    options: () => [
      ['hermes', 'Hermes', 'Runs on your computer. You choose the AI.'],
      ['grokbot', 'Grok Bot', 'Runs in xAI\'s cloud. Nothing to maintain; needs a Grok or X plan.']
    ]
  },
  sub: {
    title: '3. Your AI subscription',
    rec: a => a.app === 'grokbot' ? 'xpremium' : 'chatgpt',
    why: a => a.app === 'grokbot'
      ? 'Includes Grok Bot with no account linking. Individual X Premium was $30 a month when we checked.'
      : 'Plus is a low-priced plan, Hermes has a built-in sign-in for it, and OpenAI has welcomed ChatGPT plans in some outside agent apps.',
    options: a => a.app === 'grokbot'
      ? [
          ['xpremium', 'X Premium, Super or Ultra', 'The X Subscription'],
          ['linked', 'SuperGrok or X Premium+', 'linked to Grok Bot'],
          ['none', 'None of these', 'or not sure']
        ]
      : [
          ['chatgpt', 'ChatGPT', 'Plus or Pro'],
          ['grok', 'Grok', 'SuperGrok or X Premium+'],
          ['claudemax', 'Claude Max', ''],
          ['claudepro', 'Claude Pro', ''],
          ['none', 'None of these', 'or not sure']
        ]
  }
};

const HERMES = {
  mac: `<p>${btn('https://hermesagent.com/download/mac', 'Download Hermes for Mac')}</p>
    <p>The download is large (close to 900 MB). Open it, drag <strong>Hermes Agent</strong> into Applications, then open it from there. Needs macOS 13 or newer.</p>`,
  win: `<p>${btn('https://apps.microsoft.com/detail/9PMXK8CZC7KR', 'Get Hermes from the Microsoft Store')}</p>
    <p><a href="https://hermes-assets.nousresearch.com/releases/win32/stable/stable.appinstaller">Or use the direct installer</a>; either way it fetches about 3 GB. Then open Hermes from the Start menu.</p>`,
  linux: `<p>There is no one-click download for Linux yet. Open a terminal and run:</p>
    ${copy('curl -fsSL https://hermesagent.com/install.sh | bash')}
    <p>Then run <code>hermes desktop</code> for the app window.</p>`
};

const CLAUDE_INSTALL = os => os === 'win'
  ? '<p>Open <strong>PowerShell</strong> from the Start menu, paste this and press Enter:</p>' + copy('irm https://claude.ai/install.ps1 | iex')
  : `<p>Open <strong>Terminal</strong>${os === 'mac' ? ' (search for it with Spotlight)' : ''}, paste this and press Enter:</p>` + copy('curl -fsSL https://claude.ai/install.sh | bash');

const claude = os => `<p>Your Claude Pro or Max plan can power Hermes, within your plan's usage limits. You do not need an API key. In Claude's settings on the web, check that <strong>extra usage</strong> is off if you do not want charges beyond your plan.</p>
  <p class="warn">Anthropic has changed its rules for outside apps more than once, and some people have had requests refused. If that happens, your files are unaffected and you can switch.</p>
  <h3>First choice: connect through Claude's own program</h3>
  <ol>
    <li>On Hermes' sign-in screen, choose <strong>I'll choose a provider later</strong>.</li>
    <li>Install Claude Code, Anthropic's program. ${CLAUDE_INSTALL(os)}</li>
    <li>In Hermes, open <strong>Capabilities</strong>, then <strong>Plugins</strong>. Find <strong>claude-subscription-directsdk</strong> (made by Nous, marked experimental), install and enable it.</li>
    <li>In Hermes' provider settings choose <strong>Sign in with Claude</strong>, then pick a Claude model.</li>
  </ol>
  <details><summary>If that is refused: Hermes' own Claude sign-in</summary>
    <p>This is the connection the author has used on Pro and Max. In the terminal, run the line below, sign in, then pick a Claude model in Hermes.</p>${copy('hermes auth add anthropic')}
    <p><small>Hermes may label a Claude option as needing extra usage credits. On the author's Max plan it has run on plan limits with extra usage off. If your computer cannot find <code>hermes</code>, choose another subscription.</small></p>
  </details>`;

const HERMES_SUB = {
  chatgpt: `<p class="warn"><strong>Do this first:</strong> in ChatGPT, open Settings, then Security, and turn on <strong>device code login</strong>. Without it the sign-in may fail.</p>
    <p>In Hermes, choose <strong>ChatGPT or Codex Subscription</strong> (look under <em>Other providers</em> if you don't see it). A browser page opens; enter the code Hermes shows and approve.</p>
    <p><small>If a chat fails with "model is not supported", pick a different model from the list.</small></p>`,
  grok: `<p>In Hermes, choose <strong>xAI Grok</strong> (look under <em>Other providers</em> if you don't see it). A browser page opens; sign in and approve.</p>
    <p><small>If sign-in works but chats fail with error 403, your plan level may not include this kind of access.</small></p>`,
  claudemax: claude,
  claudepro: claude,
  none: `<p>Hermes offers its own account, <strong>Nous Portal</strong>, which is the first choice on the sign-in screen (it may read <strong>Nous · free tier</strong>). There is a free allowance and paid plans. <a href="https://portal.nousresearch.com">See current plans</a>.</p>
    <p>You can switch to another subscription later and keep your files.</p>`
};

const GROK_SUB = {
  xpremium: `<p>Open Grok Bot, choose <strong>Sign in</strong> and finish in your browser.</p>`,
  linked: `<p>Open Grok Bot and choose <strong>Sign in</strong>. Then add your Grok account: on the <a href="https://cursor.com/bot/onboarding">Get Started page</a> choose <strong>Link Grok Account</strong>.</p>`,
  none: `<p>Grok Bot needs a paid plan: X Premium, Super or Ultra, or a linked SuperGrok or X Premium+. <a href="https://grok.com/pricing">See plans</a>. Without one, choose Hermes above.</p>`
};

const PERM = {
  mac: '<p><small>Your Mac may ask to let the app use Downloads and Documents; allow those. If you said no earlier: System Settings, Privacy &amp; Security, Files and Folders. It does not need Full Disk Access.</small></p>'
};

const WHO = { chatgpt: 'OpenAI', grok: 'xAI', claudemax: 'Anthropic', claudepro: 'Anthropic', none: 'Nous and the company whose model you pick' };

const FIND_SPACE = {
  mac: 'Click the Apple menu, then <strong>System Settings</strong>, <strong>General</strong>, <strong>Storage</strong>.',
  intel: 'Click the Apple menu, then <strong>System Settings</strong>, <strong>General</strong>, <strong>Storage</strong>. On older Macs: Apple menu, <strong>About This Mac</strong>, <strong>Storage</strong>.',
  win: 'Open <strong>Settings</strong>, then <strong>System</strong>, then <strong>Storage</strong>.',
  oldwin: 'Open <strong>Settings</strong>, <strong>System</strong>, <strong>Storage</strong>, or open File Explorer and click <strong>This PC</strong>.',
  linux: 'Open a terminal, run <code>df -h ~</code> and read the <strong>Avail</strong> column.'
};

function space(a) {
  const need = a.app === 'hermes'
    ? `<p><strong>We suggest at least 20 GB free; 40 GB or more is comfortable.</strong> Hermes is a download of about 1 to 3 GB, takes several GB once installed, and grows with updates and use.</p>
       <p>Your own notes stay small. Chat history and imported material grow with use, and very heavy use can reach tens of GB. Running AI on your own computer, which is optional and later, needs much more.</p>`
    : `<p>Grok Bot does its work in the cloud, so it needs much less room than Hermes. We have not measured the app. Keep a few GB free.</p>`;
  return `<p>${FIND_SPACE[a.os]}</p>${need}<p><small>These are estimates. The assistant can keep watch on space for you, if you let it.</small></p>`;
}

function steps(a) {
  const unzip = a.os === 'win' || a.os === 'oldwin' ? 'Right-click it and choose <strong>Extract All</strong>.'
    : a.os === 'linux' ? 'Unpack it.' : 'Double-click it if your Mac has not already unpacked it.';
  const zip = btn('homegrown-setup.zip', 'Download setup folder', 'download');
  const hermes = a.app === 'hermes';
  const install = hermes ? HERMES[a.os]
    : `<p>${btn('https://grok.com/product/bot', 'Get Grok Bot')}</p><p>Download the app for your computer and open it.</p>`;
  const start = hermes
    ? [['Download the setup folder', `<p>${zip}</p><p>Leave it in your Downloads folder. ${unzip}</p>`],
       ['Say hello', `<p class="warn">To answer you, the assistant sends what it reads to ${WHO[a.sub]}. Point it only at files you are happy to share.</p>
          <p>Start a new chat, paste this and send:</p>${copy('I\'m new here and not technical. Please find START.md in the "homegrown-setup" folder in my Downloads (it may be one folder deeper), read it, and follow it.')}
          <p>Hermes does <em>not</em> ask before every action. Press stop if it goes somewhere you did not expect.</p>${PERM[a.os] || ''}`]]
    : [['Download the setup folder', `<p>${zip}</p><p>Keep the ZIP in your Downloads folder.</p>`],
       ['Say hello', `<p class="warn">Grok Bot stores your conversations and uploaded files on xAI's servers. Your own folder stays on your computer, but what the Bot reads from it goes to them too.</p>
          <p>In your first Bot's chat, attach the ZIP, paste this and send:</p>${copy('I\'m new here and not technical. Unpack the attached homegrown setup, read START.md, and follow it. My own record folder must live on my computer, not yours.')}
          <p>When a card asks to run something on your computer, choose <strong>Allow once</strong>. "Always allow" would apply to every Bot.</p><p><small>If attaching the ZIP does not work, unpack it in Downloads and ask the Bot to read START.md there.</small></p>${PERM[a.os] || ''}`]];
  if (!hermes && a.sub === 'none') return [['Get a plan first', GROK_SUB.none]];
  return [
    ['Check your free space', space(a)],
    ['Install the app', install],
    ['Sign in', hermes && a.sub.startsWith('claude') ? claude(a.os) : (hermes ? HERMES_SUB : GROK_SUB)[a.sub]],
    ...start,
    ['That is enough for day one', `<p>The first session is about ten minutes: a short chat, one real piece of help, then an offer to remember it. No imports, calendar or email.</p>
      <p>To check the memory, add a line to <code>MyAssistant/GOALS.md</code> yourself, start a fresh chat and ask:</p>${copy('What am I working on?')}
      <p>Later, it suggests things when they look useful for how you actually use it. You can say "not now", "never", or "just be my calendar helper". Say "update" any time to get the latest version of the setup, or "disconnect from Homegrown updates" to stop checking.</p>
      <p>In the coming days it can help you back up your folder, and later use the assistant from your phone if you want that.</p>`]
  ];
}

function blocker(a) {
  if (a.os === 'other') return 'These steps need a Mac, Windows or Linux computer.';
  if (a.app === 'hermes' && a.os === 'intel') return 'Hermes Desktop needs a Mac with an Apple chip. Choose <strong>Grok Bot</strong>, which supports Intel Macs.';
  if (a.app === 'hermes' && a.os === 'oldwin') return 'Hermes Desktop needs Windows 11. You can try <strong>Grok Bot</strong>; we have not checked which Windows versions it accepts.';
  if (a.app === 'grokbot' && a.os === 'linux') return 'Grok Bot runs on Linux, but we found nothing saying it can reach your files there. Choose <strong>Hermes</strong>.';
  return '';
}

const form = document.getElementById('pick');
const answers = {};

function drawQuestions() {
  form.innerHTML = Object.entries(QUESTIONS).map(([name, q]) => {
    const opts = q.options(answers);
    if (!opts.some(o => o[0] === answers[name])) delete answers[name];
    const rec = typeof q.rec === 'function' ? q.rec(answers)
      : name === 'app' && ['intel', 'oldwin'].includes(answers.os) ? 'grokbot' : q.rec;
    return `<fieldset><legend>${q.title}</legend>` + opts.map(([v, label, note]) => `
      <div class="opt">
        <label><input type="radio" name="${name}" value="${v}" ${answers[name] === v ? 'checked' : ''}><span>${label}<small>${note}</small></span></label>
        ${v === rec ? `<span class="tip"><button type="button" class="why" aria-expanded="false" aria-describedby="tip-${name}">★ Recommended: why?</button><span role="tooltip" id="tip-${name}">${q.why(answers)}</span></span>` : ''}
      </div>`).join('') + '</fieldset>';
  }).join('');
}

function drawGuide() {
  const el = document.getElementById('guide');
  const msg = answers.os && (answers.os === 'other' || answers.app) ? blocker(answers) : '';
  if (msg) { el.innerHTML = `<div class="step"><h2>Not this combination</h2><p>${msg}</p><p><a href="${REPO}/issues">Tell us what you have</a> (needs a GitHub account).</p></div>`; return; }
  if (!answers.os || !answers.app || !answers.sub) { el.innerHTML = '<p class="hint">Answer all three to see your steps. Not decided yet? Pick the recommended ones.</p>'; return; }
  el.innerHTML = steps(answers).map(([t, body], i) => `<div class="step"><h2>${i + 1}. ${t}</h2>${body}</div>`).join('');
}

function render() {
  const focused = document.activeElement?.matches?.('#pick input') ? [document.activeElement.name, document.activeElement.value] : null;
  drawQuestions();
  drawGuide();
  if (focused) form.querySelector(`[name="${focused[0]}"][value="${focused[1]}"]`)?.focus({ preventScroll: true });
  history.replaceState(null, '', '#' + new URLSearchParams(answers).toString());
}

form.addEventListener('change', e => { answers[e.target.name] = e.target.value; render(); });

document.addEventListener('click', async e => {
  const why = e.target.closest('.why');
  document.querySelectorAll('.why').forEach(b => b.setAttribute('aria-expanded', b === why && b.getAttribute('aria-expanded') !== 'true'));
  if (!e.target.matches('.copy')) return;
  const pre = e.target.previousElementSibling;
  try { await navigator.clipboard.writeText(pre.textContent); e.target.textContent = 'Copied'; }
  catch { getSelection().selectAllChildren(pre); e.target.textContent = 'Selected: press copy'; }
  setTimeout(() => e.target.textContent = 'Copy', 2000);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.why').forEach(b => { b.setAttribute('aria-expanded', false); b.blur(); }); });

for (const [k, v] of new URLSearchParams(location.hash.slice(1))) if (k in QUESTIONS) answers[k] = v;
render();
