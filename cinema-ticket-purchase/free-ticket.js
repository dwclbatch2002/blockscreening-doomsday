/* free-ticket.js — shared by the free-slot pages. Draws the free ticket in the same design as the paid tickets
   (it uses drawTicketImage from common.js), plus a few helpers. Nothing here talks to the database. */
'use strict';
const ID_ART = `<svg viewBox="0 0 300 190" role="img" aria-label="Sample picture of a Senior Citizen ID card">
  <rect x="2" y="2" width="296" height="186" rx="14" fill="#f3f6ee" stroke="#9fb08a" stroke-width="2"/>
  <rect x="2" y="2" width="296" height="38" rx="14" fill="#2f6b3a"/><rect x="2" y="26" width="296" height="14" fill="#2f6b3a"/>
  <text x="150" y="26" text-anchor="middle" font-family="system-ui,sans-serif" font-size="15" font-weight="700" fill="#fff" letter-spacing="1.5">SENIOR CITIZEN ID</text>
  <rect x="18" y="56" width="82" height="100" rx="6" fill="#dfe6d6" stroke="#9fb08a"/>
  <circle cx="59" cy="92" r="17" fill="#b4c1a5"/><path d="M26 152c2-24 18-34 33-34s31 10 33 34z" fill="#b4c1a5"/>
  <rect x="116" y="62" width="150" height="9" rx="4" fill="#c5cfb9"/><rect x="116" y="82" width="110" height="9" rx="4" fill="#c5cfb9"/>
  <rect x="116" y="102" width="130" height="9" rx="4" fill="#c5cfb9"/><rect x="116" y="122" width="90" height="9" rx="4" fill="#c5cfb9"/>
  <rect x="116" y="142" width="64" height="14" rx="3" fill="#2f6b3a" opacity=".85"/>
  <text x="150" y="178" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#6b7a5c">SAMPLE ONLY &middot; bring your own valid ID</text></svg>`;
const BRING = `<div class="fs-bring"><h3>BRING YOUR VALID SENIOR CITIZEN ID</h3><p>No ID, no free seat. Show this screen <b>and</b> your valid Senior Citizen ID at the door.</p>${ID_ART}</div>`;

const ftNo = slot => 'FREE-' + String(slot).padStart(2, '0');
const ftLink = token => new URL('free-ticket.html?t=' + encodeURIComponent(token), location.href).href;

/* t = { name, slot, seat }  ->  { url (png data URL), no } */
async function drawFreeTicket(t) {
  const no = ftNo(t.slot);
  const base = await drawTicketImage(no, t.name, 'FREE SLOT', 'free', t.seat, [t.seat], false);
  const im = new Image(); im.src = base; await im.decode();
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
  const x = c.getContext('2d'); x.drawImage(im, 0, 0);
  const F = (w, s) => `${w} ${s}px Metropolis, "Trebuchet MS", Verdana, sans-serif`;
  x.fillStyle = 'rgba(255,216,58,.12)'; x.beginPath(); x.roundRect(70, 1430, 760, 250, 30); x.fill(); x.strokeStyle = '#ffd83a'; x.lineWidth = 4; x.stroke();
  x.textAlign = 'center'; x.fillStyle = '#ffd83a'; x.font = F(700, 40); x.fillText('FREE SENIOR SLOT', 450, 1495);
  x.fillStyle = '#fff'; x.font = F(700, 34); x.fillText('Bring your valid Senior Citizen ID', 450, 1560);
  x.fillStyle = '#9db3a8'; x.font = F(400, 28); x.fillText('Show this ticket and your ID at the entrance.', 450, 1608); x.fillText('Your seat is fixed and cannot be changed.', 450, 1648);
  return { url: c.toDataURL('image/png'), no };
}
function ftSave(url, no) { const a = document.createElement('a'); a.href = url; a.download = 'ticket-' + no + '.png'; document.body.appendChild(a); a.click(); a.remove(); }
async function ftCopy(text) {
  try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; } } catch (_) {}
  try { const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(t); t.select(); t.setSelectionRange(0, 9999);
        const ok = document.execCommand('copy'); t.remove(); return ok; } catch (_) { return false; }
}
