const $ = id => document.getElementById(id);
const clean = s => (s || '').replace(/\s+/g, ' ').trim().slice(0, 40);
const name = clean(new URLSearchParams(location.search).get('n'));
if ($('from') && name) $('from').textContent = name;

if ($('title')) {
  const now = new Date(), m = now.getMonth(), d = now.getDate();
  if ((m === 11 && d > 26) || (m === 0 && d < 8)) $('title').textContent = 'Happy New Year';
  else {
    const days = Math.ceil((new Date(now.getFullYear(), 11, 25) - now) / 864e5);
    $('count').textContent = days > 0 ? days + (days === 1 ? ' day' : ' days') + ' to Christmas' : 'It’s Christmas time! 🎉';
  }
}

if ($('form')) $('form').onsubmit = e => {
  e.preventDefault();
  const n = clean($('name').value);
  if (n) location.href = 'share.html?n=' + encodeURIComponent(n);
};

if ($('wa')) {
  if (!name) location.replace('create.html');
  const u = new URL('./', location.href);
  u.searchParams.set('n', name);
  const text = name + ' wishes you a Merry Christmas! 🎄 May this season bring joy, peace and good health to you and your beautiful family. 🎁: ';
  $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(text + u.href);
  $('fb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(u.href);
  $('view').href = u.href;
  $('cp').onclick = () => navigator.clipboard.writeText(u.href).then(() => $('cp').textContent = 'Link copied', () => prompt('Copy your link', u.href));
}

const song = $('song');
if (song) {
  const btn = $('music');
  const events = ['pointerdown', 'keydown'];
  const start = () => song.play().catch(() => {});
  const first = e => { if (e.target !== btn) start(); };
  song.onplay = () => { btn.textContent = 'Pause music'; events.forEach(v => removeEventListener(v, first)); };
  song.onpause = () => btn.textContent = 'Play music';
  events.forEach(v => addEventListener(v, first));
  btn.onclick = () => song.paused ? start() : song.pause();
  start(); // browsers may block this until the first tap
}

for (let i = 0; i < 30; i++) {
  const f = document.createElement('span');
  f.className = 'flake'; f.textContent = '❄';
  f.style.cssText = `left:${Math.random()*100}%;font-size:${8+Math.random()*14}px;animation-duration:${6+Math.random()*8}s;animation-delay:-${Math.random()*10}s`;
  document.body.appendChild(f);
}
