// Reads the health endpoint and keeps the status on the page up to date.

const REFRESH_MS = 15000;

const els = {
  pill: document.getElementById('status-pill'),
  pillText: document.getElementById('status-text'),
  serverStatus: document.getElementById('server-status'),
  uptime: document.getElementById('uptime'),
  lastChecked: document.getElementById('last-checked'),
  refreshBtn: document.getElementById('refresh-btn'),
};

function formatUptime(totalSeconds) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

function setOnline(data) {
  els.pill.classList.remove('is-error');
  els.pill.classList.add('is-ok');
  els.pillText.textContent = 'Online';
  els.serverStatus.textContent = data.status === 'ok' ? 'Healthy' : data.status;
  els.uptime.textContent = formatUptime(data.uptimeSeconds);
}

function setOffline() {
  els.pill.classList.remove('is-ok');
  els.pill.classList.add('is-error');
  els.pillText.textContent = 'Offline';
  els.serverStatus.textContent = 'Unreachable';
  els.uptime.textContent = '—';
}

async function checkHealth() {
  els.refreshBtn.disabled = true;
  try {
    const response = await fetch('/api/health', { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    setOnline(await response.json());
  } catch (error) {
    console.error('Health check failed:', error);
    setOffline();
  } finally {
    els.lastChecked.textContent = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    els.refreshBtn.disabled = false;
  }
}

els.refreshBtn.addEventListener('click', checkHealth);
checkHealth();
setInterval(checkHealth, REFRESH_MS);
