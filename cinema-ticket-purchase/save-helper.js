/* Saving a ticket picture. In a normal browser: a plain download.
   Inside the Messenger / Facebook / Instagram in-app browser downloads are blocked, so we show the ticket
   with "press and hold, then Save image" and steps to open the page in the phone's own browser. */
(function () {
  var UA = navigator.userAgent || '';
  function inApp() { return /FBAN|FBAV|FB_IAB|FBIOS|FB4A|Messenger|MESSENGER|Instagram|musical_ly|Line\//i.test(UA); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function plain(list) {
    list.forEach(function (t, i) { setTimeout(function () { var a = document.createElement('a'); a.href = t.url; a.download = t.name; document.body.appendChild(a); a.click(); a.remove(); }, i * 500); });
  }
  var css = '.svh-o{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.78);overflow:auto;-webkit-overflow-scrolling:touch;padding:14px;box-sizing:border-box}' +
    '.svh-c{max-width:440px;margin:0 auto;background:#0e1a14;border:1px solid #2c4a3c;border-radius:16px;padding:16px;color:#e8f1ec;font:15px/1.5 system-ui,-apple-system,sans-serif}' +
    '.svh-c h3{margin:0 0 8px;font-size:1.1rem;line-height:1.3;color:#ffd83a}.svh-c p{margin:8px 0;color:#cfe3d8;font-size:.92rem}' +
    '.svh-c img{display:block;width:72%;max-width:300px;margin:12px auto 4px;border-radius:10px;border:2px dashed #ffd83a;-webkit-touch-callout:default;-webkit-user-select:auto;user-select:auto}' +
    '.svh-hint{text-align:center;color:#ffd83a;font-size:.88rem;margin:0 0 6px!important}' +
    '.svh-b{display:block;width:100%;box-sizing:border-box;margin-top:10px;padding:12px;border-radius:10px;font:inherit;font-weight:700;text-align:center;cursor:pointer;background:transparent;color:#7dffb0;border:1px solid #39ff7a}' +
    '.svh-b.x{color:#cfe3d8;border-color:#2c4a3c;font-weight:600}' +
    '.svh-st{margin-top:10px;padding:10px 12px;border-radius:12px;background:rgba(255,216,58,.08);border:1px solid #6b5a14}' +
    '.svh-s{display:flex;gap:10px;align-items:flex-start;margin:8px 0;font-size:.9rem}.svh-n{flex:none;width:22px;height:22px;border-radius:50%;background:#ffd83a;color:#2a2000;font-weight:700;display:grid;place-items:center;font-size:.8rem}';
  function open(list) {
    if (document.getElementById('svh')) return;
    if (!document.getElementById('svh-css')) { var st = document.createElement('style'); st.id = 'svh-css'; st.textContent = css; document.head.appendChild(st); }
    var many = list.length > 1, o = document.createElement('div'); o.id = 'svh'; o.className = 'svh-o'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-labelledby', 'svh-t');
    o.innerHTML = '<div class="svh-c"><h3 id="svh-t">Messenger in-app browser can\u2019t save files</h3>' +
      '<p>This link was opened inside Messenger\u2019s in-app browser, which blocks downloads. To save ' + (many ? 'your tickets' : 'your ticket') + ', open this page in your phone\u2019s browser (Chrome or Safari), or save ' + (many ? 'each one' : 'it') + ' right here:</p>' +
      list.map(function (t) { return '<img src="' + t.url + '" alt="' + esc(t.name) + '">'; }).join('') +
      '<p class="svh-hint">Press and hold ' + (many ? 'a ticket' : 'the ticket') + ', then tap <b>Save image</b></p>' +
      '<button class="svh-b" id="svh-open" type="button">Open in my browser instead</button><div id="svh-steps" hidden></div>' +
      '<button class="svh-b x" id="svh-x" type="button">Close</button></div>';
    document.body.appendChild(o);
    var prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    function close() { o.remove(); document.body.style.overflow = prev; document.removeEventListener('keydown', key); }
    function key(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', key);
    o.querySelector('#svh-x').onclick = close; o.addEventListener('click', function (e) { if (e.target === o) close(); });
    o.querySelector('#svh-open').onclick = function () {
      var s = o.querySelector('#svh-steps'); s.hidden = false;
      s.innerHTML = '<div class="svh-st"><div class="svh-s"><span class="svh-n">1</span><span>Tap the <b>\u22EF</b> (three dots) at the top right of this screen</span></div>' +
        '<div class="svh-s"><span class="svh-n">2</span><span>Choose <b>Open in browser</b> (Chrome or Safari)</span></div>' +
        '<div class="svh-s"><span class="svh-n">3</span><span>Tap <b>Save my ticket</b> again</span></div></div>';
      s.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      if (/Android/i.test(UA)) { try { location.href = 'intent://' + location.host + location.pathname + location.search + '#Intent;scheme=https;package=com.android.chrome;end'; } catch (_) {} }   // Android: also try to jump straight to Chrome
    };
    o.querySelector('#svh-x').focus();
  }
  /* list: [{ url, name }] (name like "ticket-ABC.png") */
  window.saveTicketImages = function (list) { if (!list || !list.length) return; if (inApp()) open(list); else plain(list); };
  window.inAppBrowser = inApp;
})();
