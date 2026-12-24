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
  return src === 'rp' || src === 'custom' || src === 'gl';
}

function renderCustomNoMediaThumbHTML(color = '#4f46e5') {
  return `<div class="w-full h-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold select-none" style="background:color-mix(in srgb, ${color} 11%, var(--card)); color:${color}">
    ${typeof ic === 'function' ? ic('dumbbell', 'w-4 h-4') : ''}
    <span>自訂</span>
  </div>`;
}

function handleMediaImgError(imgEl, label = '離線暫無圖示') {
  if (!imgEl) return;
  if (imgEl.dataset.fallback && !imgEl.dataset.fallbackTried) {
    imgEl.dataset.fallbackTried = '1';
    imgEl.src = imgEl.dataset.fallback;
    return;
  }
  if (imgEl.dataset.errHandled) return;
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
    const fb = (Array.isArray(m.fallbackFrames) && m.fallbackFrames[0]) ? ` data-fallback="${m.fallbackFrames[0]}"` : '';
    return `<img src="${imgSrc}"${fb} alt="" loading="lazy" decoding="async" onerror="handleMediaImgError(this,'')" class="w-full h-full ${fitCls} block" />`;
  }
  if (isCustom) {
    return renderCustomNoMediaThumbHTML(color);
  }
  return renderPoseSVG(poseKey, t, equip, color);
}

function getMediaFrameLabel(itemId, idx, total, entry) {
  if (entry && Array.isArray(entry.frameLabels) && entry.frameLabels[idx]) return entry.frameLabels[idx];
  if (total <= 1) return '標準姿勢';
  if (idx === 0) return '1. 起始姿勢';
  const id = String(itemId || '');
  if (id.startsWith('st_')) return total === 2 ? '2. 伸展到位' : `${idx + 1}. 伸展階段`;
  if (total > 2) return `${idx + 1}. 動作階段 ${idx + 1}`;
  // Eccentric-start exercises where frame 0 is standing/top and frame 1 is bottom
  const isBottomFrame = id !== 'machine_belt_squat' && /(squat|lunge|split|rdl|good_morning|bench|dip|pushup|push_up|decline_press|incline_press)/i.test(id);
  return isBottomFrame ? '2. 動作底部' : '2. 頂峰收縮';
}

function renderMediaOrPoseStageHTML(prefix, itemId, poseKey, heightCls = 'h-48 sm:h-56', extraRightHtml = '') {
  const m = getMediaEntry(itemId);
  if (!m) {
    return typeof window.renderDualPoseStageHTML === 'function'
      ? window.renderDualPoseStageHTML(prefix, poseKey, heightCls, extraRightHtml)
      : `<div id="${prefix}-box" class="w-full ${heightCls} max-w-sm mx-auto"></div>`;
  }
  const total = m.frames.length;
  const isMulti = total >= 2;
  const srcLabel = m.src === 'gl' ? 'GrowLab 動畫' : (m.src === 'fe' ? '實拍示範' : (m.src === 'wm' ? '動畫示範' : '插畫示範'));
  const srcBadge = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)]">${srcLabel}</span>`;
  const phaseBadge = isMulti
    ? `<span id="${prefix}-phase-badge" class="px-2 py-0.5 rounded-md text-[11px] font-bold text-white transition-colors" style="background:var(--accent)">${getMediaFrameLabel(itemId, 0, total, m)}</span>`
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
      ${m.frames.map((src, i) => `
        <img id="${prefix}-img-${i}" src="${src}"${(Array.isArray(m.fallbackFrames) && m.fallbackFrames[i]) ? ` data-fallback="${m.fallbackFrames[i]}"` : ''} alt="${getMediaFrameLabel(itemId, i, total, m)}" decoding="async" onerror="handleMediaImgError(this,'示範圖離線暫無法載入')" style="transition:opacity ${m.src === 'gl' ? '520ms' : '300ms'} ease-in-out" class="fl-media-frame absolute inset-0 w-full h-full ${fitCls} ${i === 0 ? 'opacity-100' : 'opacity-0'}" />
      `).join('')}
      ${isMulti ? `
        <div class="absolute bottom-2 inset-x-0 flex justify-center gap-1.5 pointer-events-none">
          ${m.frames.map((_, i) => `<span id="${prefix}-dot-${i}" class="${i === 0 ? 'w-5' : 'w-2'} h-1.5 rounded-full transition-all" style="background:${i === 0 ? 'var(--accent)' : 'rgba(148,163,184,0.6)'}"></span>`).join('')}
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
  const total = m.frames.length;
  const isMulti = total >= 2;
  const intervalMs = isStretch ? 2200 : (total >= 3 ? 1150 : (m.src === 'gl' ? 1380 : 1450));
  const phaseColors = ['#0284c7', '#e11d48', '#d97706', '#059669'];

  let activeIdx = 0;
  let paused = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  let timerId = null;

  function applyFrame(idx) {
    const img0 = document.getElementById(`${prefix}-img-0`);
    if (!img0) {
      if (timerId) { clearInterval(timerId); timerId = null; }
      return;
    }
    const flip = mirror ? 'scaleX(-1)' : '';
    for (let i = 0; i < total; i++) {
      const im = document.getElementById(`${prefix}-img-${i}`);
      if (im) {
        im.style.transform = flip;
        if (isMulti) im.style.opacity = i === idx ? '1' : '0';
      }
      const dot = document.getElementById(`${prefix}-dot-${i}`);
      if (dot) {
        dot.style.width = i === idx ? '20px' : '8px';
        dot.style.background = i === idx ? (i === 0 ? 'var(--accent)' : phaseColors[i % phaseColors.length]) : 'rgba(148,163,184,0.6)';
      }
    }
    const badge = document.getElementById(`${prefix}-phase-badge`);
    if (badge && isMulti) {
      badge.textContent = getMediaFrameLabel(itemId, idx, total, m);
      badge.style.background = phaseColors[idx % phaseColors.length];
    }
  }

  function startLoop() {
    if (timerId) clearInterval(timerId);
    if (!isMulti) return;
    timerId = setInterval(() => {
      if (paused) return;
      activeIdx = (activeIdx + 1) % total;
      applyFrame(activeIdx);
    }, intervalMs);
  }

  window.__flStopMediaTimer = function() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  };

  const box = document.getElementById(containerId);
  if (box && isMulti) {
    box.style.cursor = 'pointer';
    box.title = total > 2 ? '點擊切換下一個動作階段' : '點擊切換起始 / 終點畫面';
    box.onclick = () => {
      activeIdx = (activeIdx + 1) % total;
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
        activeIdx = isMulti ? Math.min(total - 1, Math.max(0, Math.round(Number(val) * (total - 1)))) : 0;
        applyFrame(activeIdx);
      }
    },
    setPaused(p) {
      paused = Boolean(p);
    },
    setViewMode() {}
  };
}
