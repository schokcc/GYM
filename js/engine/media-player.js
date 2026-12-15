// =========================================================================
// FITLOGIC PRO v9.0 — UNIFIED REAL-MEDIA & FALLBACK POSE PLAYER
// Primary: yuhonas/free-exercise-db (real human dual-frame photos, Unlicense)
// Gap-filler: RepDB (repdb.co) flat WebP illustrations
// Fallback (~14 unmatched items): existing SVG / RIG3D pose renderer
// =========================================================================

function getMediaEntry(itemId) {
  if (!itemId || typeof EXERCISE_MEDIA_MAP === 'undefined') return null;
  const entry = EXERCISE_MEDIA_MAP[itemId];
  return (entry && Array.isArray(entry.frames) && entry.frames.length > 0) ? entry : null;
}

function renderItemThumbHTML(itemId, poseKey, t = 0.72, equip = 'bodyweight', color = '#2563eb') {
  const m = getMediaEntry(itemId);
  if (m) {
    const imgSrc = m.frames[0];
    const fitCls = m.src === 'rp' ? 'object-contain bg-white p-0.5' : 'object-cover';
    return `<img src="${imgSrc}" alt="" loading="lazy" decoding="async" class="w-full h-full ${fitCls} block" />`;
  }
  return renderPoseSVG(poseKey, t, equip, color);
}

function renderMediaOrPoseStageHTML(prefix, itemId, poseKey, heightCls = 'h-48 sm:h-56', extraRightHtml = '') {
  const m = getMediaEntry(itemId);
  if (!m) {
    return typeof window.renderDualPoseStageHTML === 'function'
      ? window.renderDualPoseStageHTML(prefix, poseKey, heightCls, extraRightHtml)
      : `<div id="${prefix}-box" class="w-full ${heightCls} max-w-sm mx-auto"></div>`;
  }
  const isDual = m.frames.length >= 2;
  const srcBadge = m.src === 'rp'
    ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)]">插畫示範</span>`
    : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)]">實拍示範</span>`;
  const phaseBadge = isDual
    ? `<span id="${prefix}-phase-badge" class="px-2 py-0.5 rounded-md text-[11px] font-bold text-white transition-colors" style="background:var(--accent)">1. 起始姿勢</span>`
    : `<span id="${prefix}-phase-badge" class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)]">標準姿勢</span>`;
  const bgStyle = m.src === 'rp' ? 'background:#ffffff' : 'background:#0f172a';
  const fitCls = m.src === 'rp' ? 'object-contain p-2' : 'object-contain';

  return `
    <div class="flex flex-wrap items-center justify-between gap-1.5 text-xs mb-2">
      <div class="flex items-center gap-1.5">${srcBadge}${phaseBadge}</div>
      ${extraRightHtml}
    </div>
    <div id="${prefix}-box" data-media-id="${itemId}" class="fl-media-stage relative w-full ${heightCls} max-w-md mx-auto rounded-xl overflow-hidden border border-[var(--border)] select-none" style="${bgStyle}">
      <img id="${prefix}-img-0" src="${m.frames[0]}" alt="起始姿勢" decoding="async" class="fl-media-frame absolute inset-0 w-full h-full ${fitCls} transition-opacity duration-300 opacity-100" />
      ${isDual ? `<img id="${prefix}-img-1" src="${m.frames[1]}" alt="頂峰姿勢" decoding="async" class="fl-media-frame absolute inset-0 w-full h-full ${fitCls} transition-opacity duration-300 opacity-0" />` : ''}
      ${isDual ? `
        <div class="absolute bottom-2 inset-x-0 flex justify-center gap-1.5 pointer-events-none">
          <span id="${prefix}-dot-0" class="w-5 h-1.5 rounded-full transition-all" style="background:var(--accent)"></span>
          <span id="${prefix}-dot-1" class="w-2 h-1.5 rounded-full bg-slate-400/60 transition-all"></span>
        </div>
      ` : ''}
    </div>`;
}

function startMediaOrPoseAnim(containerId, itemId, poseKey, equip, color, animOpts) {
  const m = getMediaEntry(itemId);
  if (!m) {
    return typeof window.startLivePoseAnim === 'function'
      ? window.startLivePoseAnim(containerId, poseKey, equip, color, animOpts)
      : { setPhase() {}, setPaused() {}, setViewMode() {} };
  }
  // Cancel any previous SVG animation frame
  if (typeof window.__flStopMediaTimer === 'function') window.__flStopMediaTimer();

  const prefix = containerId.replace(/-box$/, '');
  const mirror = Boolean(animOpts && animOpts.mirror);
  const isStretch = String(itemId || '').startsWith('st_');
  const isDual = m.frames.length >= 2;
  const intervalMs = isStretch ? 2200 : 1450;

  let activeIdx = 0;
  let paused = false;
  let timerId = null;

  function applyFrame(idx) {
    const img0 = document.getElementById(`${prefix}-img-0`);
    const img1 = document.getElementById(`${prefix}-img-1`);
    const badge = document.getElementById(`${prefix}-phase-badge`);
    const dot0 = document.getElementById(`${prefix}-dot-0`);
    const dot1 = document.getElementById(`${prefix}-dot-1`);
    if (!img0) {
      if (timerId) { clearInterval(timerId); timerId = null; }
      return;
    }
    const flip = mirror ? 'scaleX(-1)' : '';
    img0.style.transform = flip;
    if (img1) img1.style.transform = flip;
    if (isDual && img1) {
      img0.style.opacity = idx === 0 ? '1' : '0';
      img1.style.opacity = idx === 1 ? '1' : '0';
      if (badge) {
        badge.textContent = idx === 0 ? '1. 起始姿勢' : (isStretch ? '2. 伸展到位' : '2. 頂峰收縮');
        badge.style.background = idx === 0 ? '#0284c7' : '#e11d48';
      }
      if (dot0 && dot1) {
        dot0.style.width = idx === 0 ? '20px' : '8px';
        dot0.style.background = idx === 0 ? 'var(--accent)' : 'rgba(148,163,184,0.6)';
        dot1.style.width = idx === 1 ? '20px' : '8px';
        dot1.style.background = idx === 1 ? '#e11d48' : 'rgba(148,163,184,0.6)';
      }
    }
  }

  function startLoop() {
    if (timerId) clearInterval(timerId);
    if (!isDual) return;
    timerId = setInterval(() => {
      if (paused) return;
      activeIdx = activeIdx === 0 ? 1 : 0;
      applyFrame(activeIdx);
    }, intervalMs);
  }

  window.__flStopMediaTimer = function() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  };

  // Allow tapping the image to toggle frame manually
  const box = document.getElementById(containerId);
  if (box && isDual) {
    box.style.cursor = 'pointer';
    box.title = '點擊切換起始 / 頂峰畫面';
    box.onclick = () => {
      activeIdx = activeIdx === 0 ? 1 : 0;
      applyFrame(activeIdx);
    };
  }

  applyFrame(0);
  startLoop();

  return {
    setPhase(val) {
      if (val === 'play') {
        paused = false;
        startLoop();
      } else {
        paused = true;
        activeIdx = Number(val) >= 0.5 && isDual ? 1 : 0;
        applyFrame(activeIdx);
      }
    },
    setPaused(p) {
      paused = Boolean(p);
    },
    setViewMode() {}
  };
}
