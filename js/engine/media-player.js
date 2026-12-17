// =========================================================================
// FITLOGIC PRO v9.4 — UNIFIED REAL-MEDIA & CUSTOM-NO-MEDIA RENDERER
// Sources:
//  - free-exercise-db (Unlicense / Public Domain)
//  - RepDB (repdb.co — Exercise data by RepDB)
//  - workout-guide & Open-Exercise-Art (CC BY-SA 4.0)
//  - Wikimedia Commons (CC BY-SA)
//  - 4 Verified Custom Flat Illustrations (assets/custom/*.webp)
// =========================================================================

function getMediaEntry(itemId) {
  if (!itemId || typeof EXERCISE_MEDIA_MAP === 'undefined') return null;
  const entry = EXERCISE_MEDIA_MAP[itemId];
  return (entry && Array.isArray(entry.frames) && entry.frames.length > 0) ? entry : null;
}

function isFlatLightMedia(src) {
  return src === 'rp' || src === 'custom';
}

function renderCustomNoMediaThumbHTML(color = '#4f46e5') {
  return `<div class="w-full h-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold select-none" style="background:color-mix(in srgb, ${color} 11%, var(--card)); color:${color}">
    ${typeof ic === 'function' ? ic('dumbbell', 'w-4 h-4') : ''}
    <span>自訂</span>
  </div>`;
}

function handleMediaImgError(imgEl, label = '離線暫無圖示') {
  if (!imgEl || imgEl.dataset.errHandled) return;
  imgEl.dataset.errHandled = '1';
  imgEl.style.display = 'none';
  const p = imgEl.parentElement;
  if (p && !p.querySelector('.fl-media-fallback')) {
    const fb = document.createElement('div');
    fb.className = 'fl-media-fallback absolute inset-0 flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[var(--muted-foreground)] bg-[var(--secondary)]/80 select-none';
    fb.innerHTML = `${typeof ic === 'function' ? ic('dumbbell', 'w-5 h-5 opacity-60') : ''}<span>${label}</span>`;
    if (getComputedStyle(p).position === 'static') p.style.position = 'relative';
    p.appendChild(fb);
  }
}

function renderItemThumbHTML(itemId, poseKey, t = 0.72, equip = 'bodyweight', color = '#2563eb', isCustom = false) {
  const m = getMediaEntry(itemId);
  if (m) {
    const imgSrc = m.frames[0];
    const fitCls = isFlatLightMedia(m.src)
      ? 'object-contain bg-white p-0.5'
      : (m.src === 'wg' ? 'object-contain bg-[#0f172a] p-1' : 'object-cover');
    return `<img src="${imgSrc}" alt="" loading="lazy" decoding="async" onerror="handleMediaImgError(this,'')" class="w-full h-full ${fitCls} block" />`;
  }
  if (isCustom) {
    return renderCustomNoMediaThumbHTML(color);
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
  const srcLabel = m.src === 'fe' ? '實拍示範' : (m.src === 'wm' ? '動畫示範' : '插畫示範');
  const srcBadge = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)]">${srcLabel}</span>`;
  const phaseBadge = isDual
    ? `<span id="${prefix}-phase-badge" class="px-2 py-0.5 rounded-md text-[11px] font-bold text-white transition-colors" style="background:var(--accent)">1. 起始姿勢</span>`
    : `<span id="${prefix}-phase-badge" class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)]">標準姿勢</span>`;
  const lightBg = isFlatLightMedia(m.src);
  const bgStyle = lightBg ? 'background:#ffffff' : 'background:#0f172a';
  const fitCls = lightBg ? 'object-contain p-2' : 'object-contain';

  return `
    <div class="flex flex-wrap items-center justify-between gap-1.5 text-xs mb-2">
      <div class="flex items-center gap-1.5">${srcBadge}${phaseBadge}</div>
      ${extraRightHtml}
    </div>
    <div id="${prefix}-box" data-media-id="${itemId}" class="fl-media-stage relative w-full ${heightCls} max-w-md mx-auto rounded-xl overflow-hidden border border-[var(--border)] select-none" style="${bgStyle}">
      <img id="${prefix}-img-0" src="${m.frames[0]}" alt="起始姿勢" decoding="async" onerror="handleMediaImgError(this,'示範圖離線暫無法載入')" class="fl-media-frame absolute inset-0 w-full h-full ${fitCls} transition-opacity duration-300 opacity-100" />
      ${isDual ? `<img id="${prefix}-img-1" src="${m.frames[1]}" alt="頂峰姿勢" decoding="async" onerror="this.style.display='none'" class="fl-media-frame absolute inset-0 w-full h-full ${fitCls} transition-opacity duration-300 opacity-0" />` : ''}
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
