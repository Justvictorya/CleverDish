const keyInput = document.getElementById('key');
const status = document.getElementById('status');
const rows = document.getElementById('rows');
const saved = localStorage.getItem('cleverdish_analytics_key');
if (saved) keyInput.value = saved;

function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

async function load() {
  const key = keyInput.value.trim();
  if (!key) { status.textContent = 'Enter your analytics key.'; status.className = 'err'; return; }
  status.textContent = 'Loading...'; status.className = 'muted';
  try {
    const res = await fetch('/api/tap', { headers: { 'Authorization': 'Bearer ' + key } });
    const data = await res.json();
    if (!res.ok || !data.ok) { status.textContent = 'Could not load stats (wrong key or server error).'; status.className = 'err'; return; }
    const s = data.stats || {};
    document.getElementById('stats').style.display = 'grid';
    document.getElementById('visits').textContent = s.visits ?? 0;
    document.getElementById('taps').textContent = s.findNearbyTaps ?? 0;
    document.getElementById('results').textContent = s.resultViews ?? 0;
    document.getElementById('total').textContent = s.totalEvents ?? 0;
    const countries = s.byCountry || [];
    document.getElementById('countries').innerHTML = countries.length
      ? '<strong style="color:#7A1C2C;">Top countries:</strong> ' + countries.map(c => `${esc(c.country)} (${esc(c.count)})`).join(' · ')
      : '';
    const recent = s.recent || [];
    rows.innerHTML = recent.length ? recent.map(r => `<tr>
      <td>${esc(r.created_at)}</td>
      <td>${esc(r.kind)}</td>
      <td>${esc(r.meal)}</td>
      <td>${esc(r.goal)}</td>
      <td>${esc(r.time_of_day)}</td>
      <td>${esc(r.country || '')}</td>
    </tr>`).join('') : '<tr><td colspan="6" class="muted">No events yet.</td></tr>';
    status.textContent = 'Stats loaded.'; status.className = 'ok';
  } catch (e) {
    status.textContent = 'Network error loading stats.'; status.className = 'err';
  }
}

document.getElementById('load').addEventListener('click', load);
document.getElementById('save').addEventListener('click', () => {
  const key = keyInput.value.trim();
  if (!key) return;
  localStorage.setItem('cleverdish_analytics_key', key);
  status.textContent = 'Key saved on this device.'; status.className = 'ok';
});
keyInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') load(); });
if (saved) load();
