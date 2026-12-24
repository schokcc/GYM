// =========================================================================
// GROWLAB v11.0 — CLOUD SYNC (OPTIONAL PRIVATE GITHUB GIST) & iCLOUD SHARE
// Zero-backend, user-owned backup layer. Tokens stay strictly in localStorage
// and are NEVER included in exported JSON or FL7 sync codes.
// =========================================================================
'use strict';

const GIST_CFG_KEY = 'growlab_gist_cfg_v1';

function loadGistConfig() {
  try {
    const raw = localStorage.getItem(GIST_CFG_KEY);
    if (raw) {
      const c = JSON.parse(raw);
      return {
        token: String(c.token || '').trim(),
        gistId: String(c.gistId || '').trim(),
        lastSyncAt: Number(c.lastSyncAt || 0),
        tokenExpiresAt: typeof c.tokenExpiresAt === 'string' ? c.tokenExpiresAt.trim() : ''
      };
    }
  } catch (e) {}
  return { token: '', gistId: '', lastSyncAt: 0, tokenExpiresAt: '' };
}

function saveGistConfig(cfg) {
  try {
    localStorage.setItem(GIST_CFG_KEY, JSON.stringify({
      token: String(cfg.token || '').trim(),
      gistId: String(cfg.gistId || '').trim(),
      lastSyncAt: Number(cfg.lastSyncAt || 0),
      tokenExpiresAt: typeof cfg.tokenExpiresAt === 'string' ? cfg.tokenExpiresAt.trim() : ''
    }));
  } catch (e) {}
}

function getGistTokenExpiryStatus(cfg) {
  const c = cfg || loadGistConfig();
  if (!c.token || !c.tokenExpiresAt || !/^\d{4}-\d{2}-\d{2}$/.test(c.tokenExpiresAt)) {
    return { hasExpiry: false, daysLeft: null, expired: false, expiringSoon: false, label: '' };
  }
  const expMs = new Date(c.tokenExpiresAt + 'T23:59:59').getTime();
  const daysLeft = Math.ceil((expMs - Date.now()) / 86400000);
  if (daysLeft < 0) return { hasExpiry: true, daysLeft, expired: true, expiringSoon: true, label: `Token 已過期 ${Math.abs(daysLeft)} 天，請立即更新` };
  if (daysLeft <= 7) return { hasExpiry: true, daysLeft, expired: false, expiringSoon: true, label: `Token 將於 ${daysLeft} 天內到期，建議提前更新` };
  return { hasExpiry: true, daysLeft, expired: false, expiringSoon: false, label: `Token 剩餘 ${daysLeft} 天有效` };
}

async function preloadAllExerciseMediaToCache(onProgress) {
  if (typeof caches === 'undefined' || typeof EXERCISE_MEDIA_MAP === 'undefined') {
    throw new Error('目前瀏覽器不支援離線快取 API');
  }
  const urlSet = new Set();
  Object.values(EXERCISE_MEDIA_MAP).forEach(entry => {
    if (entry && Array.isArray(entry.frames)) {
      entry.frames.forEach(u => {
        if (typeof u === 'string' && /^https?:\/\//i.test(u)) urlSet.add(u);
      });
    }
  });
  const urls = Array.from(urlSet);
  const cache = await caches.open('growlab-media-cache-v2');
  let done = 0, newlyFetched = 0, alreadyCached = 0, failed = 0;
  const total = urls.length;
  const CONCURRENCY = 6;
  let cursor = 0;

  async function worker() {
    while (cursor < total) {
      const url = urls[cursor++];
      try {
        const hit = await cache.match(url);
        if (hit) {
          alreadyCached++;
        } else {
          const res = await fetch(url, { mode: 'cors' });
          if (res && res.ok) {
            await cache.put(url, res.clone());
            newlyFetched++;
          } else {
            failed++;
          }
        }
      } catch (e) {
        failed++;
      }
      done++;
      if (typeof onProgress === 'function') onProgress({ done, total, newlyFetched, alreadyCached, failed });
    }
  }

  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, total) }, () => worker()));
  return { total, newlyFetched, alreadyCached, failed };
}

function buildBackupPayloadObject() {
  return {
    v: 8,
    app: 'GrowLab',
    appVersion: typeof APP_VERSION !== 'undefined' ? APP_VERSION : '11.0',
    exportedAt: Date.now(),
    theme: state.theme,
    themeMigratedV106: true,
    trainingGoal: state.trainingGoal || 'hypertrophy',
    customGoal: state.customGoal || { ...DEFAULT_CUSTOM_GOAL },
    hrProfile: state.hrProfile || { age: 30, restHR: 60 },
    volumeUnit: state.volumeUnit || 'kg',
    history: state.history,
    stretchLogs: state.stretchLogs,
    favorites: state.favorites,
    bodyweightLogs: state.bodyweightLogs,
    healthLogs: state.healthLogs || [],
    bodyMeasurements: state.bodyMeasurements || [],
    exerciseNotes: state.exerciseNotes,
    weeklySplit: state.weeklySplit,
    machineProfiles: typeof getExportableMachineProfiles === 'function' ? getExportableMachineProfiles() : state.machineProfiles,
    exerciseUnits: state.exerciseUnits,
    lastVariantByEx: state.lastVariantByEx || {},
    customExercises: state.customExercises,
    customTemplates: state.customTemplates || [],
    activeGym: state.activeGym,
    mesocycle: state.mesocycle,
    injuryShields: state.injuryShields,
    repRanges: state.repRanges,
    exRestPrefs: state.exRestPrefs || {},
    restAlertMode: state.restAlertMode || 'both',
    unilateralModeByEx: state.unilateralModeByEx || {},
    enableSetEffortTag: Boolean(state.enableSetEffortTag),
    userProfile: state.userProfile || {},
    customJointCaps: state.customJointCaps || {},
    wakeLockEnabled: state.wakeLockEnabled !== false,
    fontScale: state.fontScale === 'large' ? 'large' : 'normal',
    ownedProps: state.ownedProps || [],
    ownedPropsTouched: Boolean(state.ownedPropsTouched),
    lastBackupAt: state.lastBackupAt || 0,
    lastBackupCount: state.lastBackupCount || 0
  };
}

// iOS Native Share Sheet -> "Save to Files / iCloud Drive" in 2 taps
async function shareJSONToICloud() {
  const payloadStr = JSON.stringify(buildBackupPayloadObject(), null, 2);
  const fileName = `growlab_backup_${formatDateISO(new Date())}.json`;
  try {
    const file = new File([payloadStr], fileName, { type: 'application/json' });
    if (typeof navigator !== 'undefined' && navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
      await navigator.share({
        title: 'GrowLab 訓練備份檔',
        text: '可點選「儲存到檔案」存進 iCloud Drive',
        files: [file]
      });
      markBackupCompleted();
      showToast('已完成分享並更新備份狀態（可存至 iCloud Drive）', 'success');
      if (typeof render === 'function') render();
      return;
    }
  } catch (err) {
    if (err && err.name === 'AbortError') {
      showToast('已取消分享，備份狀態未更新', 'info');
      return;
    }
  }
  // Desktop or browsers without File Web Share API fall back cleanly to JSON download
  if (typeof downloadJSONBackup === 'function') downloadJSONBackup();
}

async function uploadToGitHubGist() {
  const cfg = loadGistConfig();
  if (!cfg.token) {
    showToast('請先輸入具有 gist 權限的 GitHub Token', 'error');
    return;
  }
  const content = JSON.stringify(buildBackupPayloadObject(), null, 2);
  const headers = {
    'Authorization': `Bearer ${cfg.token}`,
    'Accept': 'application/vnd.github+json',
    'Content-Type': 'application/json'
  };
  const body = JSON.stringify({
    description: 'GrowLab Personal Training Backup (Private)',
    public: false,
    files: { 'growlab_backup.json': { content } }
  });

  const url = cfg.gistId
    ? `https://api.github.com/gists/${encodeURIComponent(cfg.gistId)}`
    : 'https://api.github.com/gists';
  const method = cfg.gistId ? 'PATCH' : 'POST';

  const res = await fetch(url, { method, headers, body });
  if (!res.ok) {
    const errTxt = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status}${errTxt ? ' · 請確認 Token 具備 gist 權限' : ''}`);
  }
  const data = await res.json();
  cfg.gistId = data.id || cfg.gistId;
  cfg.lastSyncAt = Date.now();
  saveGistConfig(cfg);
  markBackupCompleted();
  return { gistId: cfg.gistId, count: (state.history || []).length };
}

async function pullFromGitHubGist(mode = 'merge') {
  const cfg = loadGistConfig();
  if (!cfg.token || !cfg.gistId) {
    showToast('請先填入 GitHub Token 與 Gist ID（或先上傳一次自動建立）', 'error');
    return null;
  }
  const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(cfg.gistId)}`, {
    headers: {
      'Authorization': `Bearer ${cfg.token}`,
      'Accept': 'application/vnd.github+json'
    },
    cache: 'no-store'
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} · 無法讀取 Gist`);
  const gist = await res.json();
  const fileObj = gist.files && (gist.files['growlab_backup.json'] || Object.values(gist.files)[0]);
  if (!fileObj) throw new Error('Gist 內找不到 growlab_backup.json');
  let rawText = '';
  if (fileObj.truncated || !fileObj.content) {
    if (!fileObj.raw_url) throw new Error('Gist 備份檔已截斷且缺少 raw_url');
    // Secret Gist raw_url carries its own unguessable hash; do NOT send Authorization (avoids CORS preflight failure on gist.githubusercontent.com)
    const rawRes = await fetch(fileObj.raw_url, { cache: 'no-store' });
    if (!rawRes.ok) throw new Error(`HTTP ${rawRes.status} · 無法下載完整 Gist 備份`);
    rawText = await rawRes.text();
  } else {
    rawText = fileObj.content;
  }
  const rawData = JSON.parse(rawText);
  const result = await importSyncPayloadObject(rawData, mode);
  cfg.lastSyncAt = Date.now();
  saveGistConfig(cfg);
  return result;
}
