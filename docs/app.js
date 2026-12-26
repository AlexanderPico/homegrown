const DOCS = 'https://hermesagent.com/docs';
const btn = (href, text, extra = '') => `<a class="btn" href="${href}" ${extra}>${text}</a>`;
const copy = text => `<pre>${text}</pre><button type="button" class="btn copy">Copy</button>`;

const OS = {
  mac: {
    folder: 'your Downloads folder',
    install: `<p>${btn('https://hermesagent.com/download/mac', 'Download Hermes for Mac')}</p>
      <p>The download is large (close to 900 MB). Open it, drag <strong>Hermes Agent</strong> into Applications, then open it from there.</p>
      <p><small>To check your chip: Apple menu, then About This Mac. It should say Apple M1, M2 or similar.</small></p>`,
    unzip: 'Double-click the downloaded file if your Mac has not already unpacked it.',
    perm: '<p><small>Your Mac may ask to let Hermes use Downloads and Documents; allow those. If you said no earlier: System Settings, Privacy &amp; Security, Files and Folders. It does not need Full Disk Access.</small></p>'
  },
  win: {
    folder: 'your Downloads folder',
    install: `<p>${btn('https://apps.microsoft.com/detail/9PMXK8CZC7KR', 'Get Hermes from the Microsoft Store')}</p>
      <p><a href="https://hermes-assets.nousresearch.com/releases/win32/stable/stable.appinstaller">Or download the installer directly</a>. Then open Hermes from the Start menu.</p>`,
    unzip: 'Right-click the downloaded file and choose <strong>Extract All</strong>.'
  },
  linux: {
    folder: 'your Downloads folder',
    install: `<p>There is no one-click download for Linux yet. Open a terminal and run:</p>
      ${copy('curl -fsSL https://hermesagent.com/install.sh | bash')}
      <p>Then run <code>hermes desktop</code> for the app window.</p>`,
    unzip: 'Unpack the downloaded ZIP.'
  }
};

const claude = `<p class="warn"><strong>Claude is not beginner-friendly in Hermes right now, so we suggest a different option if you have one.</strong></p>
    <p>Signing in with a Claude subscription needs a Max plan, <em>extra usage credits bought on top of it</em>, and a terminal command. Claude Pro does not work this way. The other route is a paid-per-use Anthropic API key, billed separately. Never paste a key into a chat.</p>
    <p><a href="${DOCS}/integrations/providers">Hermes instructions for Claude</a></p>`;

const SUB = {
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

const PROMPT = folder => `Please set up my assistant. Find START.md in the "homegrown-setup" folder in ${folder} (it may be one folder deeper), read it, and follow it. I'm not technical, so explain as you go.`;

function render() {
  const f = new FormData(document.getElementById('pick'));
  const os = f.get('os'), sub = f.get('sub'), el = document.getElementById('guide');
  history.replaceState(null, '', '#' + new URLSearchParams(f).toString());
  if (os === 'other') {
    el.innerHTML = `<div class="step"><h2>Not covered yet</h2><p>These steps need an Apple-chip Mac, Windows 11 or Linux. <a href="https://github.com/AlexanderPico/homegrown/issues">Tell us what you have</a> (needs a GitHub account).</p></div>`;
    return;
  }
  if (!os || !sub) { el.innerHTML = '<p class="hint">Choose one of each to see your steps.</p>'; return; }
  const o = OS[os];
  const step = (n, t, body) => `<div class="step"><h2>${n}. ${t}</h2>${body}</div>`;
  el.innerHTML =
    step(1, 'Install Hermes', o.install) +
    step(2, 'Connect your AI', SUB[sub]) +
    step(3, 'Download the setup folder', `<p>${btn('homegrown-setup.zip', 'Download setup folder', 'download')}</p><p>Leave it in ${o.folder}. ${o.unzip}</p>`) +
    step(4, 'Ask Hermes to set you up', `<p class="warn">Anything Hermes reads can be sent to your AI company as soon as it is read. Point it only at files you are happy to share with them.</p>
      <p>Start a new chat on this computer, paste this and send:</p>${copy(PROMPT(o.folder))}
      <p>Hermes does <em>not</em> ask before every action. Watch what it does and press stop if it goes somewhere you did not expect.</p>${o.perm || ''}`) +
    step(5, 'Check it remembers', `<p>When setup is done, start another new chat and ask:</p>${copy('What am I working on?')}<p>It should answer from what you told it. If not, tell it: "Read the troubleshooting guide in my MyAssistant folder."</p>`);
}

document.addEventListener('click', async e => {
  if (!e.target.matches('.copy')) return;
  const pre = e.target.previousElementSibling;
  try { await navigator.clipboard.writeText(pre.textContent); e.target.textContent = 'Copied'; }
  catch { getSelection().selectAllChildren(pre); e.target.textContent = 'Selected: press copy'; }
  setTimeout(() => e.target.textContent = 'Copy', 2000);
});

const form = document.getElementById('pick');
for (const [k, v] of new URLSearchParams(location.hash.slice(1))) {
  const i = [...form.elements].find(x => x.name === k && x.value === v);
  if (i) i.checked = true;
}
form.addEventListener('change', render);
render();
