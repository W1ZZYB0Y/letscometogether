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
  const text = name + ' sent you a Christmas surprise 🎄 Open it: ';
  $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(text + u.href);
  $('fb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(u.href);
  $('view').href = u.href;
  $('cp').onclick = () => navigator.clipboard.writeText(u.href).then(() => $('cp').textContent = 'Link copied', () => prompt('Copy your link', u.href));
}

if ($('music')) $('music').onclick = () => {
  const ac = new AudioContext(); let t = ac.currentTime;
  const N = {C:523,D:587,E:659,F:698,G:784};
  'E E E- E E E- E G C D E---'.split(' ').forEach(x => {
    const len = .22 * x.length, o = ac.createOscillator(), g = ac.createGain();
    o.type = 'triangle'; o.frequency.value = N[x[0]];
    g.gain.setValueAtTime(.2, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); t += len;
  });
};
