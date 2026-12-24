// GrowLab v12.1 — UI Core: Header, 3-Pillar Mobile Nav, Master Render, Event Binding & Bootstrap
'use strict';
// =========================================================================
// MASTER RENDER, 3-PILLAR NATIVE MOBILE BOTTOM BAR & EVENT BINDING
// =========================================================================
function renderMobileBottomNav() {
  const nav = document.getElementById('mobile-bottom-nav');
  if (!nav) return;
  const items = [
    { id: 'train', label: '訓練', icon: 'dumbbell' },
    { id: 'stretch', label: '恢復', icon: 'stretch' },
    { id: 'coach', label: '數據', icon: 'target' }
  ];
  nav.innerHTML = `
    <div class="grid grid-cols-3 gap-1 px-2 pt-1.5">
      ${items.map(it => {
        const active = state.tab === it.id;
        const col = TAB_COLORS[it.id] || 'var(--accent)';
        return `
          <button data-mob-tab="${it.id}" class="flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors ${active ? 'font-bold' : 'text-[var(--muted-foreground)]'}" style="${active ? `color:${col}; background:color-mix(in srgb, ${col} 10%, transparent)` : ''}">
            ${ic(it.icon, 'w-5 h-5')}
            <span class="text-xs mt-0.5 leading-none">${it.label}</span>
          </button>`;
      }).join('')}
    </div>`;
}

function renderMobileQueueBar() {
  const bar = document.getElementById('mobile-queue-bar'); if (!bar) return;
  // On Train tab, mobile shows Today's Queue directly inline — only float this pill on other tabs mid-workout
  if (state.tab === 'train' || state.queue.length === 0) { bar.classList.add('hidden'); return; }
  bar.classList.remove('hidden');
  const totalSets = state.queue.reduce((s, q) => s + q.sets.length, 0);
  const doneSets = state.queue.reduce((s, q) => s + q.sets.filter(x => x.done).length, 0);
  bar.innerHTML = `
    <div class="flex items-center justify-between gap-2.5 px-3.5 py-2 rounded-2xl surface-card shadow-lg" style="border-color:color-mix(in srgb, var(--accent) 40%, var(--border))">
      <button id="open-mobile-drawer" class="flex-1 text-left min-w-0">
        <div class="text-xs font-bold flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full shrink-0" style="background:#10b981"></span>
          <span>訓練進行中</span>
          <span class="font-mono text-[var(--muted-foreground)]">${state.queue.length} 動作 · ${doneSets}/${totalSets} 組</span>
        </div>
      </button>
      <button id="mobile-open-btn" class="px-3.5 py-1.5 rounded-xl text-white text-xs font-bold shrink-0" style="background:var(--accent)">回到訓練</button>
    </div>`;
  const goBack = () => { state.tab = 'train'; state._resetScroll = true; render(); };
  document.getElementById('open-mobile-drawer').onclick = goBack;
  document.getElementById('mobile-open-btn').onclick = goBack;
}

function openMobileQueueSheet() {
  openModal(`<div id="mobile-sheet-container" class="w-full max-w-md mx-auto fade-in">${renderQueuePanelHTML(true)}</div>`, true);
  bindQueueEvents();
}

function bindQueueEvents() {
  document.querySelectorAll('[data-q-toggle-collapse]').forEach(b => b.onclick = () => {
    const idx = Number(b.dataset.qToggleCollapse);
    if (state.queue[idx]) {
      state.queue[idx].collapsed = !state.queue[idx].collapsed;
      render();
    }
  });
  document.querySelectorAll('[data-q-del]').forEach(b => b.onclick = () => removeFromQueue(Number(b.dataset.qDel)));
  document.querySelectorAll('[data-q-up]').forEach(b => b.onclick = () => moveQueueItem(Number(b.dataset.qUp), -1));
  document.querySelectorAll('[data-q-down]').forEach(b => b.onclick = () => moveQueueItem(Number(b.dataset.qDown), 1));
  document.querySelectorAll('[data-q-swap]').forEach(b => b.onclick = () => openSwapExerciseModal(Number(b.dataset.qSwap)));
  document.querySelectorAll('[data-q-tools-toggle]').forEach(b => b.onclick = () => {
    const idx = Number(b.dataset.qToolsToggle);
    if (!state.openQueueTools) state.openQueueTools = {};
    state.openQueueTools[idx] = !state.openQueueTools[idx];
    render();
  });
  document.querySelectorAll('[data-open-plates]').forEach(b => b.onclick = () => {
    const item = state.queue[Number(b.dataset.openPlates)];
    const w = item ? Math.max(0, ...(item.sets || []).map(s => Number(s.weight) || 0)) : 60;
    openPlateCalcModal(w || 60, item?.weightUnit || state.volumeUnit || 'kg');
  });
  document.querySelectorAll('[data-ex-hist]').forEach(b => b.onclick = () => {
    const item = state.queue[Number(b.dataset.exHist)];
    if (item) openExQuickHistoryModal(item.id, item.variantId);
  });
  document.querySelectorAll('[data-ex-rest]').forEach(b => b.onclick = () => {
    const item = state.queue[Number(b.dataset.exRest)];
    if (!item) return;
    const presets = [45, 60, 90, 120, 150, 180];
    const cur = getExRestSec(item.id);
    const next = presets.find(p => p > cur) || presets[0];
    setExRestSec(item.id, next);
    showToast(`「${EX_MAP[item.id]?.name || item.id}」組間休息已設為 ${next} 秒`, 'default');
    render();
  });
  document.querySelectorAll('[data-gen-warmup]').forEach(b => b.onclick = () => generateWarmupSetsForQueue(Number(b.dataset.genWarmup)));
  document.querySelectorAll('[data-set-timer]').forEach(b => b.onclick = () => {
    const [q, s] = b.dataset.setTimer.split(':').map(Number);
    openSetTimerModal(q, s);
  });
  document.querySelectorAll('[data-unilat-mode]').forEach(b => b.onclick = () => {
    const item = state.queue[Number(b.dataset.unilatMode)];
    if (!item) return;
    if (!state.unilateralModeByEx) state.unilateralModeByEx = {};
    const next = state.unilateralModeByEx[item.id] === 'per_side' ? 'total' : 'per_side';
    state.unilateralModeByEx[item.id] = next;
    savePersisted();
    showToast(next === 'per_side' ? '已設為「單側重量（容量自動×2）」' : '已設為「總重量」模式', 'default');
    render();
  });
  document.querySelectorAll('[data-set-effort]').forEach(b => b.onclick = () => {
    const [q, s, ef] = b.dataset.setEffort.split(':');
    const row = state.queue[Number(q)]?.sets?.[Number(s)];
    if (!row) return;
    row.effort = row.effort === ef ? undefined : ef;
    saveWorkoutDraft();
    render();
  });
  document.querySelectorAll('[data-toggle-ss]').forEach(b => b.onclick = () => toggleSupersetWithNext(Number(b.dataset.toggleSs)));
  document.querySelectorAll('[data-apply-prog]').forEach(b => b.onclick = () => applyProgressionSuggestion(Number(b.dataset.applyProg)));
  document.querySelectorAll('[data-add-set]').forEach(b => b.onclick = () => addSetRow(Number(b.dataset.addSet)));
  document.querySelectorAll('[data-toggle-unit]').forEach(b => b.onclick = () => toggleExerciseRepUnit(Number(b.dataset.toggleUnit)));
  document.querySelectorAll('[data-ex-unit]').forEach(b => b.onclick = () => { const [q, u] = b.dataset.exUnit.split(':'); toggleExerciseWeightUnit(Number(q), u); });
  document.querySelectorAll('[data-q-ss]').forEach(b => b.onclick = () => {
    toggleSupersetWithNext(Number(b.dataset.qSs));
    saveWorkoutDraft();
  });
  document.querySelectorAll('[data-joint-detail]').forEach(b => b.onclick = () => openJointLoadBreakdownModal(b.dataset.jointDetail));
  document.querySelectorAll('[data-apply-last]').forEach(b => b.onclick = () => {
    const qIdx = Number(b.dataset.applyLast);
    const item = state.queue[qIdx]; if (!item) return;
    const stats = getExerciseHistoryStats(item.id, item.variantId);
    const prevWork = (stats.lastSets || []).filter(s => s.type !== 'W');
    if (!prevWork.length) return;
    let wi = 0;
    item.sets.forEach(s => {
      if (s.type === 'W' || s.done) return;
      const src = prevWork[Math.min(wi++, prevWork.length - 1)];
      if (src) { s.weight = Number(src.weight) || 0; s.reps = Number(src.reps) || s.reps; }
    });
    saveWorkoutDraft();
    showToast('已一鍵填入上次同機型重量與下數', 'success');
    render();
  });
  document.querySelectorAll('[data-variant-select]').forEach(sel => sel.onchange = () => switchQueueVariant(Number(sel.dataset.variantSelect), sel.value));
  document.querySelectorAll('[data-open-setup]').forEach(b => b.onclick = () => { const qIdx = Number(b.dataset.openSetup); openMachineSetupModal(qIdx, state.queue[qIdx]?.variantId || null, false); });
  document.querySelectorAll('[data-ex-cue]').forEach(inp => inp.onchange = () => { setExerciseNote(inp.dataset.exCue, inp.value); showToast('已更新動作備忘口訣', 'success'); });
  document.querySelectorAll('[data-set-del]').forEach(b => b.onclick = () => { const [q, s] = b.dataset.setDel.split(':').map(Number); removeSetRow(q, s); });
  document.querySelectorAll('[data-set-type]').forEach(b => b.onclick = () => { const [q, s] = b.dataset.setType.split(':').map(Number); toggleSetTypePicker(q, s); });
  document.querySelectorAll('[data-pick-set-type]').forEach(b => b.onclick = () => { const [q, s, t] = b.dataset.pickSetType.split(':'); setSetType(Number(q), Number(s), t); });
  document.querySelectorAll('[data-close-set-picker]').forEach(b => b.onclick = () => { state.openSetTypePicker = null; render(); });
  document.querySelectorAll('[data-set-done]').forEach(b => b.onclick = () => { const [q, s] = b.dataset.setDone.split(':').map(Number); toggleSetDone(q, s); });
  document.querySelectorAll('[data-set-weight]').forEach(inp => inp.onchange = () => { const [q, s] = inp.dataset.setWeight.split(':').map(Number); updateSetWeightCascade(q, s, inp.value, true); });
  document.querySelectorAll('[data-set-zone]').forEach(sel => sel.onchange = () => { const [q, s] = sel.dataset.setZone.split(':').map(Number); if (state.queue[q]?.sets?.[s]) { state.queue[q].sets[s].zone = Math.max(1, Math.min(5, Number(sel.value) || 2)); saveWorkoutDraft(); } });
  document.querySelectorAll('[data-set-reps]').forEach(inp => inp.onchange = () => { const [q, s] = inp.dataset.setReps.split(':').map(Number); updateSetRepsCascade(q, s, inp.value, true); });
  document.querySelectorAll('[data-open-interval]').forEach(b => b.onclick = () => openIntervalTimerModal(b.dataset.openInterval || 'tabata'));
  document.querySelectorAll('[data-rest-preset]').forEach(b => b.onclick = () => startRestTimer(Number(b.dataset.restPreset)));
  document.querySelectorAll('[data-session-feel]').forEach(b => b.onclick = () => { state.sessionFeel = b.dataset.sessionFeel; render(); });
  document.querySelectorAll('[data-inspect]').forEach(b => b.onclick = () => openExerciseDetailModal(b.dataset.inspect));

  document.querySelectorAll('[data-q-role="toggle-all-collapse"]').forEach(b => b.onclick = () => {
    const allCollapsed = state.queue.every(q => q.collapsed);
    state.queue.forEach(q => { q.collapsed = !allCollapsed; });
    render();
  });
  document.querySelectorAll('[data-q-role="focus-current-ex"]').forEach(b => b.onclick = () => {
    const firstActive = state.queue.findIndex(q => {
      const ws = q.sets.filter(s => s.type !== 'W');
      return ws.length > 0 ? ws.some(s => !s.done) : q.sets.some(s => !s.done);
    });
    const targetIdx = firstActive >= 0 ? firstActive : (state.queue.length - 1);
    state.queue.forEach((q, i) => { q.collapsed = (i !== targetIdx); });
    render();
  });
  document.querySelectorAll('[data-q-role="close-mobile-drawer"]').forEach(b => b.onclick = closeModal);
  document.querySelectorAll('[data-q-role="queue-load-today"]').forEach(b => b.onclick = () => { closeModal(); loadTodaySplitWorkout(); });
  document.querySelectorAll('[data-q-role="auto-optimize-order"]').forEach(b => b.onclick = applyAutoOptimizeOrder);
  document.querySelectorAll('[data-q-role="session-date-input"]').forEach(el => el.onchange = () => { state.sessionDate = el.value || formatDateISO(new Date()); render(); });
  document.querySelectorAll('[data-q-role="reset-today-date"]').forEach(b => b.onclick = () => { state.sessionDate = formatDateISO(new Date()); render(); });
  document.querySelectorAll('[data-q-role="backfill-dur"]').forEach(el => el.oninput = () => { state.sessionDurationOverride = el.value; });
  document.querySelectorAll('[data-q-role="backfill-stretched"]').forEach(el => el.onchange = () => { state.sessionStretchedBackfill = el.checked; });
  document.querySelectorAll('[data-q-role="queue-open-hevy"]').forEach(b => b.onclick = () => { closeModal(); openHevyImportModal(); });
  document.querySelectorAll('[data-q-role="session-note"]').forEach(el => el.oninput = () => { state.sessionNote = el.value; });
  document.querySelectorAll('[data-step-weight]').forEach(b => b.onclick = (e) => {
    e.preventDefault();
    const [q, s, dir] = b.dataset.stepWeight.split(':').map(Number);
    const item = state.queue[q]; const st = item?.sets?.[s]; if (!st) return;
    const u = item.weightUnit || 'kg';
    const step = u === 'lbs' ? 2 : 1;
    const curDisp = Number(fmtWeight(st.weight, u)) || 0;
    const nextDisp = curDisp + dir * step;
    updateSetWeightCascade(q, s, String(nextDisp), true);
  });
  document.querySelectorAll('[data-step-reps]').forEach(b => b.onclick = (e) => {
    e.preventDefault();
    const [q, s, dir] = b.dataset.stepReps.split(':').map(Number);
    const st = state.queue[q]?.sets?.[s]; if (!st) return;
    st.reps = Math.max(1, (Number(st.reps) || 1) + dir);
    saveWorkoutDraft();
    syncQueueNumberInputs(q);
  });
  document.querySelectorAll('[data-set-dist]').forEach(inp => inp.onchange = () => {
    const [q, s] = inp.dataset.setDist.split(':').map(Number);
    const st = state.queue[q]?.sets?.[s]; if (!st) return;
    const val = parseFloat(inp.value);
    st.distanceKm = (!isNaN(val) && val > 0) ? Math.round(val * 100) / 100 : 0;
    saveWorkoutDraft();
    render();
  });
  document.querySelectorAll('[data-q-role="open-focus-mode"]').forEach(b => b.onclick = () => {
    if (typeof closeModal === 'function') closeModal();
    if (typeof openFocusWorkoutMode === 'function') openFocusWorkoutMode();
  });
  document.querySelectorAll('[data-q-role="toggle-clock"]').forEach(b => b.onclick = togglePauseWorkoutClock);
  document.querySelectorAll('[data-q-role="reset-clock"]').forEach(b => b.onclick = resetWorkoutClock);
  document.querySelectorAll('[data-q-role="save-custom-tpl"]').forEach(b => b.onclick = openSaveCustomTemplateModal);
  document.querySelectorAll('[data-q-role="clear-queue"]').forEach(b => b.onclick = abortActiveWorkout);
  document.querySelectorAll('[data-q-role="finish-workout"]').forEach(b => b.onclick = finishWorkout);
}

function abortActiveWorkout() {
  const doneSets = (state.queue || []).reduce((s, q) => s + (q.sets || []).filter(x => x.done).length, 0);
  const doAbort = () => {
    state.queue = [];
    state.openSetTypePicker = null;
    state.workoutStartTs = null;
    state.workoutElapsedSec = 0;
    state.sessionNote = '';
    state.sessionDate = formatDateISO(new Date());
    state.trainFocusMode = 'catalog';
    if (typeof stopRestTimer === 'function') stopRestTimer();
    if (typeof clearWorkoutDraft === 'function') clearWorkoutDraft();
    closeModal();
    showToast('已取消並清空本次課表');
    render();
  };
  if (doneSets === 0) {
    doAbort();
    return;
  }
  openModal(`
    <div class="bg-[var(--card)] border border-[#e11d48]/45 rounded-2xl max-w-sm w-full p-5 shadow-2xl fade-in space-y-4">
      <div class="text-base font-bold text-[#e11d48] flex items-center gap-2">${ic('alert', 'w-5 h-5')}放棄本次訓練？</div>
      <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">你目前已勾選完成 <strong>${doneSets} 組</strong>，放棄將會清空目前清單與計時且不寫入歷史紀錄。</p>
      <div class="flex justify-end gap-2">
        <button id="abort-keep-btn" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold">繼續訓練</button>
        <button id="abort-confirm-btn" class="px-4 py-2 rounded-xl text-white text-xs font-semibold" style="background:#e11d48">確認放棄</button>
      </div>
    </div>
  `);
  document.getElementById('abort-keep-btn').onclick = closeModal;
  document.getElementById('abort-confirm-btn').onclick = doAbort;
}

function renderHeaderGymSelector() {
  const wrap = document.getElementById('hdr-gym-wrap');
  if (!wrap) return;
  const gyms = getAllGyms();
  const gymKey = `${state.activeGym || ''}|${gyms.length}`;
  if (wrap.dataset.gymKey === gymKey) return;
  wrap.dataset.gymKey = gymKey;
  const isAct = Boolean(state.activeGym);
  const activeLabel = isAct ? (getGymPreset(state.activeGym)?.shortName || state.activeGym) : '場館：全部';
  wrap.innerHTML = `
    <div class="relative flex items-center justify-between gap-1.5 h-9 px-2.5 rounded-xl border transition-colors min-w-0 w-full overflow-hidden cursor-pointer ${isAct ? 'border-[#059669]/60 text-[#059669]' : 'btn-ghost'}" style="${isAct ? 'background:color-mix(in srgb, #059669 10%, var(--card))' : ''}" title="切換目前所在場館，全站自動依場館器械推薦與篩選">
      <span aria-hidden="true" class="flex items-center gap-1.5 min-w-0">
        <span class="shrink-0 ${isAct ? 'text-[#059669]' : 'text-[var(--muted-foreground)]'}">${ic('building', 'w-3.5 h-3.5')}</span>
        <span class="font-bold text-xs truncate">${escapeHtml(activeLabel)}</span>
      </span>
      <span aria-hidden="true" class="shrink-0 ${isAct ? 'text-[#059669]' : 'text-[var(--muted-foreground)]'}">${ic('chevDown', 'w-3.5 h-3.5')}</span>
      <select id="hdr-active-gym-select" data-gym-count="${gyms.length}" aria-label="切換訓練場館" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer">
        <option value="" ${!isAct ? 'selected' : ''} style="color:#0f172a; background:#ffffff">場館：全部</option>
        ${gyms.map(g => {
          const preset = getGymPreset(g);
          const label = preset ? preset.shortName : g;
          return `<option value="${escapeHtml(g)}" ${state.activeGym === g ? 'selected' : ''} style="color:#0f172a; background:#ffffff">${escapeHtml(label)}</option>`;
        }).join('')}
      </select>
    </div>
  `;
  const sel = document.getElementById('hdr-active-gym-select');
  if (sel) sel.onchange = () => applyActiveGym(sel.value);
}

function renderThemeDropdown() {
  const wrap = document.getElementById('hdr-theme-wrap');
  if (!wrap) return;
  const cur = THEME_MAP[state.theme] || THEMES[0];
  wrap.innerHTML = `
    <button id="hdr-theme-btn" title="切換介面風格（目前：${cur.name}）" aria-label="切換介面風格" class="btn-ghost h-9 px-2.5 rounded-xl flex items-center gap-1.5 text-xs font-semibold">
      <span class="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0" style="background:linear-gradient(135deg, ${cur.preview[0]} 45%, ${cur.preview[2]} 55%)"></span>
      ${ic('palette', 'w-4 h-4')}
    </button>
    <div id="hdr-theme-menu" class="hidden absolute right-0 mt-2 w-48 min-w-[188px] max-w-none p-1.5 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-xl z-50 space-y-1 fade-in">
      ${THEMES.map(th => {
        const act = th.id === state.theme;
        return `
          <button data-pick-theme="${th.id}" class="w-full px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 text-xs font-semibold whitespace-nowrap transition-colors ${act ? 'text-white' : 'hover:bg-[var(--secondary)]'}" style="${act ? `background:${th.accent}` : ''}">
            <span class="flex items-center gap-2 whitespace-nowrap">
              <span class="w-4 h-4 rounded-full border border-white/40 shrink-0" style="background:linear-gradient(135deg, ${th.preview[0]} 45%, ${th.preview[2]} 55%)"></span>
              <span>${th.name}</span>
            </span>
            ${act ? ic('check', 'w-3.5 h-3.5 shrink-0') : ''}
          </button>`;
      }).join('')}
    </div>
  `;
  const btn = document.getElementById('hdr-theme-btn');
  const menu = document.getElementById('hdr-theme-menu');
  if (btn && menu) {
    btn.onclick = (e) => { e.stopPropagation(); menu.classList.toggle('hidden'); };
    menu.querySelectorAll('[data-pick-theme]').forEach(opt => {
      opt.onclick = (e) => {
        e.stopPropagation();
        state.theme = applyTheme(opt.dataset.pickTheme);
        savePersisted();
        menu.classList.add('hidden');
        showToast(`已切換風格：${THEME_MAP[state.theme].name}`, 'success');
        render();
      };
    });
  }
}

if (typeof document !== 'undefined' && !window.__flGlobalNavBound) {
  window.__flGlobalNavBound = true;
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!t || typeof t.closest !== 'function') return;

    // Close theme menu when clicking outside
    const m = document.getElementById('hdr-theme-menu');
    if (m && !m.classList.contains('hidden') && !t.closest('#hdr-theme-wrap')) {
      m.classList.add('hidden');
    }

    // 1. Mobile Gear / Studio toggle (smart toggle back to prevTab when already on studio)
    if (t.closest('#hdr-studio-btn')) {
      if (m) m.classList.add('hidden');
      closeModal();
      if (state.tab === 'studio') {
        state.tab = (state.prevTab && state.prevTab !== 'studio') ? state.prevTab : 'train';
      } else {
        state.prevTab = state.tab || 'train';
        state.tab = 'studio';
      }
      state._resetScroll = true;
      render();
      return;
    }

    // 2. Studio subtabs (場館 / 自訂 / 風格與同步)
    const stSub = t.closest('[data-studio-sub]');
    if (stSub) {
      state.studioSubTab = stSub.dataset.studioSub;
      render();
      return;
    }

    // 3. Mobile bottom nav & Desktop top nav
    const mobTab = t.closest('[data-mob-tab]');
    if (mobTab) {
      const next = mobTab.dataset.mobTab;
      if (next && next !== 'studio') state.prevTab = next;
      state.tab = next;
      state._resetScroll = true;
      render();
      return;
    }
    const navBtn = t.closest('.nav-btn[data-tab]');
    if (navBtn) {
      const next = navBtn.dataset.tab;
      if (next && next !== 'studio') state.prevTab = next;
      state.tab = next;
      state._resetScroll = true;
      render();
      return;
    }

    // 4. All page subtab switchers (Plan / Coach / Summary / Stretch)
    const planSub = t.closest('[data-plan-subtab]');
    if (planSub) { state.planSubTab = planSub.dataset.planSubtab; render(); return; }
    const coachSub = t.closest('[data-coach-subtab]');
    if (coachSub) { state.coachSubTab = coachSub.dataset.coachSubtab; render(); return; }
    const dirTog = t.closest('[data-toggle-direct-sets]');
    if (dirTog) {
      const next = dirTog.dataset.toggleDirectSets === '1';
      if (state.directSetsOnly !== next) {
        state.directSetsOnly = next;
        savePersisted();
        showToast(next ? '已切換為「僅統計直接組（×1.0）」' : '已切換為「含協同肌群貢獻（×0.35）」');
        render();
      }
      return;
    }
    const mbBtn = t.closest('[data-muscle-breakdown]');
    if (mbBtn && typeof openMuscleSetBreakdownModal === 'function') {
      const [mId, sc] = String(mbBtn.dataset.muscleBreakdown || '').split(':');
      if (mId) openMuscleSetBreakdownModal(mId, sc || '7d');
      return;
    }
    const sumSub = t.closest('[data-sum-subtab]');
    if (sumSub) { state.summarySubTab = sumSub.dataset.sumSubtab; render(); return; }
    const stretchSub = t.closest('[data-st-tab]');
    if (stretchSub) { state.stretchSubTab = stretchSub.dataset.stTab; state.stretchShowAll = false; render(); return; }

    // 5. Global Health, Warmup, Dual-Column Picker, Joint Bar & Injury Shields
    if (t.closest('[data-open-health]')) { openHealthImportModal(); return; }
    if (t.closest('[data-open-warmup]')) { openDynamicWarmupModal(); return; }
    const pickBtn = t.closest('[data-open-picker]');
    if (pickBtn && typeof openExercisePickerModal === 'function') {
      openExercisePickerModal(pickBtn.dataset.openPicker || 'exercises');
      return;
    }
    if (t.closest('[data-toggle-joint-bar]')) {
      state.jointBarOpen = !state.jointBarOpen;
      render();
      return;
    }
    const injBtn = t.closest('[data-injury-toggle]');
    if (injBtn) {
      toggleInjuryShield(injBtn.dataset.injuryToggle);
      return;
    }
    if (t.closest('[data-clear-injuries]')) {
      state.injuryShields = [];
      savePersisted();
      showToast('已解除全部傷痛保護');
      render();
      return;
    }
    const zoneExBtn = t.closest('[data-open-zone-ex]');
    if (zoneExBtn && typeof openZoneExercisesModal === 'function') {
      openZoneExercisesModal(zoneExBtn.dataset.openZoneEx, false);
      return;
    }
    const pDetBtn = t.closest('[data-posture-detail]');
    if (pDetBtn && typeof openPostureConcernModal === 'function') {
      openPostureConcernModal(pDetBtn.dataset.postureDetail);
      return;
    }
    const saveLogTplBtn = t.closest('[data-save-log-tpl]');
    if (saveLogTplBtn && typeof openSaveLogAsTemplateModal === 'function') {
      openSaveLogAsTemplateModal(saveLogTplBtn.dataset.saveLogTpl);
      return;
    }
    if (t.closest('[data-go-profile]')) {
      state.tab = 'studio';
      state.studioSubTab = 'profile';
      state._resetScroll = true;
      render();
      return;
    }
    if (t.closest('[data-open-body-record]') && typeof openBodyRecordModal === 'function') {
      openBodyRecordModal();
      return;
    }
    const pStBtn = t.closest('[data-posture-start-stretch]');
    if (pStBtn && typeof POSTURE_CONCERNS !== 'undefined' && typeof openGuidedStretchPlayer === 'function') {
      const pc = POSTURE_CONCERNS.find(x => x.id === pStBtn.dataset.postureStartStretch);
      if (pc && pc.stretchIds?.length) {
        const steps = pc.stretchIds.map(id => STRETCH_MAP[id]).filter(Boolean).map(st => ({ id: st.id, sec: st.defaultSec || 40 }));
        openGuidedStretchPlayer({ id: 'posture_' + pc.id, title: pc.title + ' · 放鬆跟練', minutes: Math.max(3, Math.round(steps.reduce((s, x) => s + x.sec, 0) / 60)), steps });
      }
      return;
    }
    const pExBtn = t.closest('[data-posture-add-ex]');
    if (pExBtn && typeof POSTURE_CONCERNS !== 'undefined') {
      const pc = POSTURE_CONCERNS.find(x => x.id === pExBtn.dataset.postureAddEx);
      if (pc && pc.exerciseIds?.length) {
        let added = 0;
        pc.exerciseIds.forEach(id => {
          if (EX_MAP[id] && !state.queue.some(q => q.id === id)) {
            state.queue.push(createQueueEntry(EX_MAP[id]));
            added++;
          }
        });
        saveWorkoutDraft();
        state.tab = 'train';
        state._resetScroll = true;
        showToast(added > 0 ? `已加入 ${added} 項「${pc.title}」啟動強化動作` : '相關強化動作已在今日課表中', 'success');
        render();
      }
      return;
    }
    const inspBtn = t.closest('[data-inspect]');
    if (inspBtn && state.tab === 'stretch' && typeof openExerciseDetailModal === 'function') {
      openExerciseDetailModal(inspBtn.dataset.inspect);
      return;
    }
    // 6. v12.5 Collapsible cards, Multi-Period selectors, Dynamic Smart Workout & Smart Rec Mode
    if (t.closest('[data-toggle-smart-rec]')) {
      state.smartRecOpen = !state.smartRecOpen;
      render();
      return;
    }
    if (t.closest('[data-smart-dyn-reroll]')) {
      state.smartDynSeed = (state.smartDynSeed || 0) + 1;
      render();
      return;
    }
    if (t.closest('[data-smart-dyn-apply]') && typeof buildDynamicSmartWorkout === 'function') {
      const dyn = buildDynamicSmartWorkout(state.smartDynSeed || 0);
      if (dyn && dyn.items?.length) {
        state.queue = dyn.items.map(it => {
          const entry = createQueueEntry(it.ex);
          while (entry.sets.length < it.sets) {
            const last = entry.sets[entry.sets.length - 1] || { weight: it.ex.defaultWeight || 0, reps: it.ex.defaultReps || 10, type: 'N', done: false };
            entry.sets.push({ ...last, done: false });
          }
          if (entry.sets.length > it.sets) entry.sets = entry.sets.slice(0, it.sets);
          return entry;
        });
        state.sessionDate = formatDateISO(new Date());
        state.smartRecOpen = false;
        saveWorkoutDraft();
        showToast(`已套用「${dyn.title}」（${dyn.items.length} 動作 · ${dyn.totalSets} 組）`, 'success');
        render();
      }
      return;
    }
    const smModeBtn = t.closest('[data-set-smart-mode]');
    if (smModeBtn) {
      state.smartRecMode = smModeBtn.dataset.setSmartMode === 'template' ? 'template' : 'dynamic';
      savePersisted();
      showToast(state.smartRecMode === 'template' ? '已切換為「固定課表範本」推薦模式' : '已切換為「智慧動態組課（優先啞鈴／徒手）」模式', 'success');
      render();
      return;
    }
    if (t.closest('[data-toggle-sum-deep]')) {
      state.sumDeepOpen = !state.sumDeepOpen;
      render();
      return;
    }
    if (t.closest('[data-toggle-sets-card]')) {
      state.setsCardOpen = state.setsCardOpen === false ? true : false;
      render();
      return;
    }
    const setsPerBtn = t.closest('[data-sets-period]');
    if (setsPerBtn) {
      state.setsPeriod = setsPerBtn.dataset.setsPeriod;
      render();
      return;
    }
    if (t.closest('[data-toggle-balance-card]')) {
      state.balanceCardOpen = state.balanceCardOpen === false ? true : false;
      render();
      return;
    }
    const balPerBtn = t.closest('[data-bal-period]');
    if (balPerBtn) {
      state.balancePeriod = balPerBtn.dataset.balPeriod;
      render();
      return;
    }
  });
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (!el || !el.id) return;
    if (el.id === 'sets-custom-start') { state.setsCustomStart = el.value; render(); }
    else if (el.id === 'sets-custom-end') { state.setsCustomEnd = el.value; render(); }
    else if (el.id === 'bal-custom-start') { state.balanceCustomStart = el.value; render(); }
    else if (el.id === 'bal-custom-end') { state.balanceCustomEnd = el.value; render(); }
  });
}

function captureScrollState() {
  return {
    y: window.scrollY || document.documentElement.scrollTop || 0,
    panels: [...document.querySelectorAll('[data-keep-scroll]')].map(el => el.scrollTop)
  };
}
function restoreScrollState(snap) {
  if (!snap) return;
  const token = (state._scrollToken || 0) + 1;
  state._scrollToken = token;
  const drop = () => { if (state._scrollToken === token) state._scrollToken = 0; };
  window.addEventListener('touchstart', drop, { once: true, passive: true });
  window.addEventListener('wheel', drop, { once: true, passive: true });
  const apply = () => {
    if (state._scrollToken !== token) return;
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    if (Math.abs(y - snap.y) > 1) window.scrollTo(0, snap.y);
    document.querySelectorAll('[data-keep-scroll]').forEach((el, i) => {
      if (typeof snap.panels[i] === 'number' && el.scrollTop !== snap.panels[i]) el.scrollTop = snap.panels[i];
    });
  };
  apply();
  requestAnimationFrame(apply);
  setTimeout(apply, 0);
  setTimeout(apply, 60);
  setTimeout(apply, 180);
}
function render() {
  const resetScroll = Boolean(state._resetScroll);
  state._resetScroll = false;
  const scrollSnap = resetScroll ? null : captureScrollState();
  let focusRestoreSel = null;
  if (typeof document !== 'undefined' && document.activeElement) {
    const ae = document.activeElement;
    if (ae.dataset?.setWeight) focusRestoreSel = `[data-set-weight="${ae.dataset.setWeight}"]`;
    else if (ae.dataset?.setReps) focusRestoreSel = `[data-set-reps="${ae.dataset.setReps}"]`;
  }

  if (state.tab === 'plan') { state.tab = 'train'; }
  if (state.tab === 'summary') { state.tab = 'coach'; state.coachSubTab = 'logs'; }
  applyTheme(state.theme);
  saveWorkoutDraft();

  const tabIcons = { train: 'dumbbell', stretch: 'stretch', coach: 'target', studio: 'settings' };
  const tabLabels = { train: '訓練', stretch: '恢復', coach: '數據', studio: '設定' };
  document.querySelectorAll('.nav-btn').forEach(btn => {
    const t = btn.dataset.tab, active = t === state.tab, col = TAB_COLORS[t] || 'var(--accent)';
    btn.className = `nav-btn px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${active ? 'text-white shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--secondary)]'}`;
    btn.style.background = active ? col : '';
    if (!btn.dataset.init) {
      btn.innerHTML = ic(tabIcons[t] || 'dumbbell', 'w-3.5 h-3.5') + (tabLabels[t] || t);
      btn.dataset.init = '1';
    }
  });

  renderHeaderGymSelector();
  renderThemeDropdown();

  const hdrClock = document.getElementById('hdr-live-clock');
  if (hdrClock) hdrClock.onclick = togglePauseWorkoutClock;
  if (typeof updateHeaderClockUI === 'function') updateHeaderClockUI();

  const unitBtn = document.getElementById('hdr-unit-btn');
  if (unitBtn) {
    unitBtn.textContent = state.volumeUnit;
    unitBtn.onclick = () => {
      state.volumeUnit = state.volumeUnit === 'kg' ? 'lbs' : 'kg';
      savePersisted();
      showToast(`統計與體重單位已切換為 ${state.volumeUnit.toUpperCase()}`);
      render();
    };
  }

  const studioBtn = document.getElementById('hdr-studio-btn');
  if (studioBtn) {
    const isStudio = state.tab === 'studio';
    studioBtn.className = `lg:hidden h-9 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${isStudio ? 'text-white shadow-sm' : 'btn-ghost'}`;
    studioBtn.style.background = isStudio ? 'var(--accent)' : '';
    if (!studioBtn.firstElementChild) {
      studioBtn.innerHTML = ic('settings', 'w-4 h-4');
    }
  }

  updateRestTimerUI();

  const main = document.getElementById('main-content');
  if (state.tab === 'train') main.innerHTML = renderTrainTab();
  else if (state.tab === 'plan') main.innerHTML = renderPlanTab();
  else if (state.tab === 'stretch') main.innerHTML = renderStretchTab();
  else if (state.tab === 'coach') main.innerHTML = renderCoachTab();
  else if (state.tab === 'summary') main.innerHTML = renderSummaryTab();
  else if (state.tab === 'studio') main.innerHTML = renderStudioTab();

  if (state.mobileSheetOpen) {
    const ms = document.getElementById('mobile-sheet-container');
    if (ms) { ms.innerHTML = renderQueuePanelHTML(true); }
  }

  renderMobileBottomNav();
  renderMobileQueueBar();
  bindTabEvents();
  if (state.mobileSheetOpen && state.tab !== 'train') bindQueueEvents();
  if (state.focusModeActive && typeof renderFocusWorkoutOverlay === 'function') renderFocusWorkoutOverlay();

  if (focusRestoreSel) {
    const target = (state.mobileSheetOpen ? document.querySelector('#mobile-sheet-container ' + focusRestoreSel) : null) || document.querySelector(focusRestoreSel);
    if (target) target.focus({ preventScroll: true });
  }
  if (resetScroll) {
    state._scrollToken = 0;
    window.scrollTo(0, 0);
  } else {
    restoreScrollState(scrollSnap);
  }
}

function downloadJSONBackup() {
  try {
    const payloadObj = typeof buildBackupPayloadObject === 'function'
      ? buildBackupPayloadObject()
      : {
        v: 8, theme: state.theme, themeMigratedV106: true,
        trainingGoal: state.trainingGoal || 'hypertrophy',
        customGoal: state.customGoal || { ...DEFAULT_CUSTOM_GOAL },
        hrProfile: state.hrProfile || { age: 30, restHR: 60 },
        volumeUnit: state.volumeUnit || 'kg',
        history: state.history, stretchLogs: state.stretchLogs, favorites: state.favorites,
        bodyweightLogs: state.bodyweightLogs, healthLogs: state.healthLogs || [],
        bodyMeasurements: state.bodyMeasurements || [],
        exerciseNotes: state.exerciseNotes, weeklySplit: state.weeklySplit,
        machineProfiles: typeof getExportableMachineProfiles === 'function' ? getExportableMachineProfiles() : state.machineProfiles,
        exerciseUnits: state.exerciseUnits, lastVariantByEx: state.lastVariantByEx || {},
        customExercises: state.customExercises, customTemplates: state.customTemplates || [], activeGym: state.activeGym,
        mesocycle: state.mesocycle, injuryShields: state.injuryShields, repRanges: state.repRanges,
        exRestPrefs: state.exRestPrefs || {}, restAlertMode: state.restAlertMode || 'both',
        unilateralModeByEx: state.unilateralModeByEx || {},
        enableSetEffortTag: Boolean(state.enableSetEffortTag),
        userProfile: state.userProfile || {},
        customJointCaps: state.customJointCaps || {},
        wakeLockEnabled: state.wakeLockEnabled !== false,
        ownedProps: state.ownedProps || [], ownedPropsTouched: Boolean(state.ownedPropsTouched),
        lastBackupAt: state.lastBackupAt || 0, lastBackupCount: state.lastBackupCount || 0
      };
    const blob = new Blob([JSON.stringify(payloadObj, null, 2)], { type: 'application/json' });
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u;
    a.download = `growlab_backup_${formatDateISO(new Date())}.json`;
    a.click();
    URL.revokeObjectURL(u);
    markBackupCompleted();
    showToast('已匯出完整 JSON 備份檔', 'success');
    render();
  } catch (e) {
    showToast('匯出 JSON 備份失敗，備份狀態未更新', 'error');
  }
}

function handleJSONRestoreFile(f, inputEl = null) {
  if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const rawData = JSON.parse(rd.result);
      if (!rawData || typeof rawData !== 'object' || Array.isArray(rawData) || !Array.isArray(rawData.history)) {
        throw new Error('Invalid JSON backup');
      }
      const data = typeof sanitizeLoadedPayload === 'function' ? sanitizeLoadedPayload(rawData) : rawData;
      const incomingCount = (data.history || []).filter(h => !h.isDemo).length;
      const currentCount = (state.history || []).length;

      openModal(`
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-4 fade-in">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="text-xs font-bold uppercase tracking-wider text-[#d97706]">RESTORE CONFIRMATION</div>
              <h3 class="text-base font-bold mt-0.5">確認還原 JSON 備份？</h3>
            </div>
            <button id="json-rst-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
          </div>
          <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs space-y-1.5 leading-relaxed">
            <div>備份檔包含：<strong class="font-mono">${incomingCount}</strong> 筆訓練紀錄（檔案：${escapeHtml(f.name || 'backup.json')}）</div>
            <div>目前本機有：<strong class="font-mono">${currentCount}</strong> 筆訓練紀錄</div>
            <div class="text-[var(--muted-foreground)] pt-1">還原將覆蓋現有紀錄，系統會先自動把目前資料保存為還原前快照（<code class="font-mono">fitlogic_v7_pre_restore</code>）並過濾不安全的照片欄位。</div>
          </div>
          <div class="flex justify-end gap-2">
            <button id="json-rst-cancel" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold">取消</button>
            <button id="json-rst-confirm" class="px-4 py-2 rounded-xl text-white text-xs font-semibold" style="background:var(--accent)">確認還原覆蓋</button>
          </div>
        </div>
      `);

      document.getElementById('json-rst-close').onclick = closeModal;
      document.getElementById('json-rst-cancel').onclick = closeModal;
      document.getElementById('json-rst-confirm').onclick = async () => {
        const confirmBtn = document.getElementById('json-rst-confirm');
        if (confirmBtn) { confirmBtn.disabled = true; confirmBtn.textContent = '建立快照中…'; }
        let prevRaw = null;
        try { prevRaw = localStorage.getItem(STORAGE_KEY); } catch (_) {}
        const snapOk = typeof savePreRestoreSnapshot === 'function'
          ? await savePreRestoreSnapshot(prevRaw, state.history)
          : false;
        if (!snapOk) {
          if (confirmBtn) { confirmBtn.disabled = false; confirmBtn.textContent = '確認還原覆蓋'; }
          showToast('⚠️ 還原前快照寫入驗證失敗，已中止覆蓋還原以保護現有紀錄', 'error');
          return;
        }
        state.history = (data.history || []).filter(h => !h.isDemo);
        if (Array.isArray(data.stretchLogs)) state.stretchLogs = data.stretchLogs;
        if (Array.isArray(data.favorites)) state.favorites = data.favorites;
        if (Array.isArray(data.bodyweightLogs)) state.bodyweightLogs = data.bodyweightLogs;
        if (Array.isArray(data.healthLogs)) state.healthLogs = data.healthLogs;
        if (Array.isArray(data.bodyMeasurements)) state.bodyMeasurements = data.bodyMeasurements;
        if (data.exerciseNotes) state.exerciseNotes = data.exerciseNotes;
        if (data.weeklySplit) state.weeklySplit = data.weeklySplit;
        if (data.machineProfiles) state.machineProfiles = data.machineProfiles;
        if (data.exerciseUnits) state.exerciseUnits = data.exerciseUnits;
        if (data.lastVariantByEx) state.lastVariantByEx = data.lastVariantByEx;
        if (data.repRanges) state.repRanges = data.repRanges;
        if (data.exRestPrefs) state.exRestPrefs = data.exRestPrefs;
        if (data.restAlertMode && ['both', 'vibrate', 'sound', 'silent'].includes(data.restAlertMode)) state.restAlertMode = data.restAlertMode;
        if (data.unilateralModeByEx) state.unilateralModeByEx = data.unilateralModeByEx;
        if (typeof data.enableSetEffortTag === 'boolean') state.enableSetEffortTag = data.enableSetEffortTag;
        if (Array.isArray(data.ownedProps)) state.ownedProps = data.ownedProps;
        if (typeof data.ownedPropsTouched === 'boolean') state.ownedPropsTouched = data.ownedPropsTouched;
        if (data.volumeUnit === 'kg' || data.volumeUnit === 'lbs') state.volumeUnit = data.volumeUnit;
        if (Array.isArray(data.customExercises)) { state.customExercises = data.customExercises; syncExerciseRegistry(); }
        if (Array.isArray(data.customTemplates)) state.customTemplates = data.customTemplates;
        if (typeof data.activeGym === 'string') {
          state.activeGym = data.activeGym;
          if (state.activeGym && getGymPreset(state.activeGym)) seedGymPresetProfiles(state.activeGym, true);
        }
        if (data.mesocycle) state.mesocycle = data.mesocycle;
        if (Array.isArray(data.injuryShields)) state.injuryShields = data.injuryShields;
        if (data.theme && THEME_MAP[data.theme]) state.theme = applyTheme(data.theme);
        if (data.trainingGoal && GOAL_MAP[data.trainingGoal]) state.trainingGoal = data.trainingGoal;
        if (data.customGoal && typeof data.customGoal === 'object') state.customGoal = { ...DEFAULT_CUSTOM_GOAL, ...data.customGoal };
        if (data.hrProfile && data.hrProfile.age) state.hrProfile = data.hrProfile;
        if (data.userProfile && typeof data.userProfile === 'object') state.userProfile = { ...(state.userProfile || {}), ...data.userProfile };
        if (data.customJointCaps && typeof data.customJointCaps === 'object') state.customJointCaps = { ...(state.customJointCaps || {}), ...data.customJointCaps };
        if (typeof data.wakeLockEnabled === 'boolean') state.wakeLockEnabled = data.wakeLockEnabled;
        if (data.fontScale === 'large' || data.fontScale === 'normal') state.fontScale = typeof applyFontScale === 'function' ? applyFontScale(data.fontScale) : data.fontScale;
        if (data.lastBackupAt) state.lastBackupAt = Number(data.lastBackupAt);
        repairLegacyHevyData();
        savePersisted();
        if (typeof hydrateMachinePhotosFromIDB === 'function') {
          hydrateMachinePhotosFromIDB().then(() => render()).catch(() => {});
        }
        closeModal();
        showToast(`成功還原 ${state.history.length} 筆紀錄（已保留還原前快照，7 日內可於同步頁復原）`, 'success');
        render();
      };
    } catch { showToast('JSON 格式無效', 'error'); }
    if (inputEl) inputEl.value = '';
  };
  rd.readAsText(f);
}

function openTieredDeleteDataModal() {
  const hevyCnt = state.history.filter(h => h.source === 'hevy').length;
  const totalCnt = state.history.length;
  const healthCnt = (state.healthLogs || []).length;
  openModal(`
    <div class="bg-[var(--card)] border border-[#e11d48]/45 rounded-2xl max-w-md w-full p-5 shadow-2xl fade-in space-y-4">
      <div class="flex items-start justify-between gap-2">
        <div>
          <div class="text-xs font-bold uppercase tracking-wider text-[#e11d48]">DATA MANAGEMENT</div>
          <h2 class="text-base font-bold mt-0.5">選擇要刪除的數據範圍</h2>
        </div>
        <button id="delm-close" class="p-1 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="space-y-2.5 text-xs">
        <button id="delm-hevy" class="w-full p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] hover:border-[#0284c7] text-left flex items-center justify-between gap-2 ${hevyCnt === 0 ? 'opacity-45 pointer-events-none' : ''}">
          <div><div class="font-bold">僅刪除 Hevy 匯入紀錄</div><div class="text-[var(--muted-foreground)] mt-0.5">保留手動訓練、體重與場館器械設定</div></div>
          <span class="px-2 py-0.5 rounded font-mono font-bold bg-[#0284c7]/15 text-[#0284c7] shrink-0">${hevyCnt} 筆</span>
        </button>
        <button id="delm-workouts" class="w-full p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] hover:border-[#d97706] text-left flex items-center justify-between gap-2 ${totalCnt === 0 ? 'opacity-45 pointer-events-none' : ''}">
          <div><div class="font-bold">清空全部訓練歷史</div><div class="text-[var(--muted-foreground)] mt-0.5">保留體態紀錄、場館器械設定與自訂動作</div></div>
          <span class="px-2 py-0.5 rounded font-mono font-bold bg-[#d97706]/15 text-[#d97706] shrink-0">${totalCnt} 筆</span>
        </button>
        <button id="delm-health" class="w-full p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] hover:border-[#e11d48] text-left flex items-center justify-between gap-2 ${healthCnt === 0 ? 'opacity-45 pointer-events-none' : ''}">
          <div><div class="font-bold">僅清空健康同步數據（步數／心率／血壓）</div><div class="text-[var(--muted-foreground)] mt-0.5">不影響重訓日誌與場館設定</div></div>
          <span class="px-2 py-0.5 rounded font-mono font-bold bg-[#e11d48]/15 text-[#e11d48] shrink-0">${healthCnt} 天</span>
        </button>
        <button id="delm-all" class="w-full p-3 rounded-xl border border-[#e11d48]/45 text-left flex items-center justify-between gap-2 hover:bg-[#e11d48]/10" style="background:color-mix(in srgb, #e11d48 6%, var(--card))">
          <div><div class="font-bold text-[#e11d48]">完全清空本機所有資料</div><div class="text-[var(--muted-foreground)] mt-0.5">重置訓練、圍度、體重、場館調校與自訂動作</div></div>
          <span class="px-2 py-0.5 rounded font-bold bg-[#e11d48] text-white shrink-0">全部</span>
        </button>
      </div>
    </div>
  `);
  document.getElementById('delm-close').onclick = closeModal;
  document.getElementById('delm-hevy').onclick = () => { const n = deleteHevyImportedLogs(); closeModal(); showToast(`已刪除 ${n} 筆 Hevy 匯入紀錄`, 'success'); render(); };
  document.getElementById('delm-workouts').onclick = () => { const n = clearAllWorkoutHistory(); closeModal(); showToast(`已清空 ${n} 筆訓練紀錄`, 'success'); render(); };
  document.getElementById('delm-health').onclick = () => { state.healthLogs = []; savePersisted(); closeModal(); showToast('已清空健康同步數據', 'success'); render(); };
  document.getElementById('delm-all').onclick = () => { clearAllUserData(); closeModal(); showToast('已清空本機全部資料', 'success'); render(); };
}

function bindTabEvents() {
  if (state.tab === 'train') {
    const loadSp = document.getElementById('hero-load-split'); if (loadSp) loadSp.onclick = loadTodaySplitWorkout;
    const abortBtn = document.getElementById('hero-abort-workout'); if (abortBtn) abortBtn.onclick = abortActiveWorkout;
    const heroDrawer = document.getElementById('hero-open-drawer'); if (heroDrawer) heroDrawer.onclick = openMobileQueueSheet;
    const toggleGymOnly = document.getElementById('toggle-gym-only-filter');
    if (toggleGymOnly) toggleGymOnly.onclick = () => { state.gymOnlyFilter = !state.gymOnlyFilter; render(); };
    const fDel = document.getElementById('focus-go-plan-deload');
    if (fDel) fDel.onclick = () => { state.tab = 'studio'; state.studioSubTab = 'schedule'; state._resetScroll = true; render(); };
    const fInj = document.getElementById('focus-go-plan-inj');
    if (fInj) fInj.onclick = () => { state.jointBarOpen = true; render(); };
    document.querySelectorAll('[data-train-focus]').forEach(b => b.onclick = () => { state.trainFocusMode = b.dataset.trainFocus; render(); });
    const toggleGoalsBtn = document.getElementById('hero-toggle-goals');
    if (toggleGoalsBtn) toggleGoalsBtn.onclick = () => { state.goalDrawerOpen = !state.goalDrawerOpen; render(); };
    document.querySelectorAll('[data-set-goal]').forEach(b => b.onclick = () => {
      const gid = b.dataset.setGoal;
      state.goalDrawerOpen = false;
      if (gid === 'custom') {
        openCustomGoalModal();
        return;
      }
      setTrainingGoal(gid);
      const gm = getActiveGoalMeta(state.trainingGoal);
      showToast(`已切換目標：${gm.name}（${gm.desc}）`, 'success');
      render();
    });
    const editCg = document.getElementById('hero-edit-custom-goal');
    if (editCg) editCg.onclick = openCustomGoalModal;
    const trainIv = document.getElementById('train-open-interval'); if (trainIv) trainIv.onclick = () => openIntervalTimerModal('tabata');
    const trainIvMob = document.getElementById('train-open-interval-mob'); if (trainIvMob) trainIvMob.onclick = () => openIntervalTimerModal('tabata');

    // 7-Day Smart Calendar Strip & Day Detail Drawer inside Train Hero
    document.querySelectorAll('[data-plan-select-day]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.planSelectDay);
      if (state.planDayDrawerOpen && state.selectedPlanDayIdx === idx) { state.planDayDrawerOpen = false; }
      else { state.selectedPlanDayIdx = idx; state.planDayDrawerOpen = true; }
      render();
    });
    const smartRebal = document.getElementById('plan-smart-rebalance');
    if (smartRebal) smartRebal.onclick = () => {
      applySmartWeekSchedule();
      showToast('已依本週實練紀錄智慧重排剩餘行程！', 'success');
      render();
    };
    document.querySelectorAll('[data-smart-schedule-rebuild]').forEach(b => b.onclick = () => {
      if (typeof rebuildSmartWeeklySchedule === 'function') rebuildSmartWeeklySchedule();
      showToast('已依所選元素與近期恢復度一鍵重建本週排程！', 'success');
      render();
    });
    document.querySelectorAll('[data-split-day]').forEach(sel => sel.onchange = () => {
      const idx = Number(sel.dataset.splitDay);
      if (!state.weeklySplit || !Array.isArray(state.weeklySplit.days)) state.weeklySplit = getDefaultWeeklySplit();
      state.weeklySplit.days[idx] = sel.value;
      if (state.weeklySplit.presetId === 'smart_dynamic') {
        state.weeklySplit.lockedDays = { ...(state.weeklySplit.lockedDays || {}), [idx]: true };
      } else {
        state.weeklySplit.presetId = 'custom';
      }
      savePersisted(); showToast(`已更新${WEEKDAY_LABELS[idx]}排程`, 'success'); render();
    });
    document.querySelectorAll('[data-plan-quick-backfill]').forEach(b => b.onclick = () => {
      openQuickBackfillModal(b.dataset.planQuickBackfill);
    });
    document.querySelectorAll('[data-share-log]').forEach(b => b.onclick = () => openShareWorkoutCardModal(b.dataset.shareLog));
    document.querySelectorAll('[data-edit-log]').forEach(b => b.onclick = () => openEditHistoryModal(b.dataset.editLog));
    document.querySelectorAll('[data-del-log]').forEach(b => b.onclick = () => {
      state.history = state.history.filter(h => h.id !== b.dataset.delLog);
      savePersisted(); showToast('已刪除此筆訓練紀錄'); render();
    });

    // Today Smart Recommendation Card inside Train Tab
    document.querySelectorAll('[data-smart-today-pick]').forEach(b => b.onclick = () => {
      state.smartPickTodayId = b.dataset.smartTodayPick;
      render();
    });
    document.querySelectorAll('[data-smart-load-today]').forEach(b => b.onclick = () => {
      state.trainFocusMode = 'queue';
      loadTemplate(b.dataset.smartLoadToday);
    });

    const eqSel = document.getElementById('equip-select');
    if (eqSel) eqSel.onchange = () => { state.filterEquip = eqSel.value; state.searchQuery = ''; state.conceptFilter = 'all'; state.trainShowLimit = 10; render(); };
    document.querySelectorAll('.muscle-btn').forEach(b => b.onclick = () => { state.filterMuscle = b.dataset.muscle; state.searchQuery = ''; state.conceptFilter = 'all'; state.trainShowLimit = 10; render(); });
    document.querySelectorAll('[data-concept-filter]').forEach(b => b.onclick = () => { state.conceptFilter = b.dataset.conceptFilter; render(); });
    const favOnly = document.getElementById('toggle-fav-only'); if (favOnly) favOnly.onclick = () => { state.onlyFavorites = !state.onlyFavorites; render(); };
    const searchEl = document.getElementById('ex-search');
    if (searchEl) {
      let isComposing = false;
      searchEl.addEventListener('compositionstart', () => { isComposing = true; });
      searchEl.addEventListener('compositionend', (e) => {
        isComposing = false;
        state.searchQuery = e.target.value;
        updateTrainCatalogResultsOnly();
      });
      searchEl.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        if (isComposing || e.isComposing) return;
        updateTrainCatalogResultsOnly();
      });
    }
    const clrAnc = document.getElementById('clear-anchor-btn'); if (clrAnc) clrAnc.onclick = () => { state.selectedAnchorId = null; state.conceptFilter = 'all'; render(); };
    const resetAllFilters = () => { state.filterEquip = 'all'; state.filterMuscle = 'all'; state.searchQuery = ''; state.onlyFavorites = false; state.conceptFilter = 'all'; state.trainShowLimit = 10; render(); };
    const qRst = document.getElementById('quick-clear-filters'); if (qRst) qRst.onclick = resetAllFilters;
    document.querySelectorAll('[data-add]').forEach(b => b.onclick = () => addToQueue(b.dataset.add));
    document.querySelectorAll('[data-fav]').forEach(b => b.onclick = () => toggleFavorite(b.dataset.fav));
    bindTrainCatalogResultEvents();
    bindQueueEvents();
  }

  if (state.tab === 'plan') {
    const planIv = document.getElementById('plan-open-interval'); if (planIv) planIv.onclick = () => openIntervalTimerModal('tabata');
    document.querySelectorAll('[data-open-interval]').forEach(b => b.onclick = () => openIntervalTimerModal(b.dataset.openInterval || 'tabata'));
    document.querySelectorAll('[data-plan-tpl-cat]').forEach(b => b.onclick = () => { state.planTplCat = b.dataset.planTplCat; state.planShowAllTpls = false; render(); });
    document.querySelectorAll('[data-smart-today-pick]').forEach(b => b.onclick = () => {
      state.smartPickTodayId = b.dataset.smartTodayPick;
      render();
    });
    document.querySelectorAll('[data-smart-load-today]').forEach(b => b.onclick = () => {
      state.tab = 'train'; state.trainFocusMode = 'queue';
      loadTemplate(b.dataset.smartLoadToday);
    });
    const loadTd = document.getElementById('plan-load-today');
    if (loadTd) loadTd.onclick = () => {
      const today = getTodaySplitInfo();
      if (today.dayCode === 'rest') { state.tab = 'stretch'; render(); return; }
      state.tab = 'train'; state.trainFocusMode = 'queue';
      loadTodaySplitWorkout();
    };
    document.querySelectorAll('[data-split-preset]').forEach(b => b.onclick = () => {
      const p = WEEKLY_SPLIT_PRESETS.find(x => x.id === b.dataset.splitPreset);
      if (!p) return;
      if (p.id === 'smart_dynamic' && typeof rebuildSmartWeeklySchedule === 'function') {
        rebuildSmartWeeklySchedule();
      } else {
        state.weeklySplit = { ...(state.weeklySplit || {}), presetId: p.id, days: [...p.days], lockedDays: {} };
        savePersisted();
      }
      showToast(`已套用「${p.name}」週排程`, 'success'); render();
    });
    document.querySelectorAll('[data-split-day]').forEach(sel => sel.onchange = () => {
      const idx = Number(sel.dataset.splitDay);
      if (!state.weeklySplit || !Array.isArray(state.weeklySplit.days)) state.weeklySplit = getDefaultWeeklySplit();
      state.weeklySplit.days[idx] = sel.value;
      if (state.weeklySplit.presetId === 'smart_dynamic') {
        state.weeklySplit.lockedDays = { ...(state.weeklySplit.lockedDays || {}), [idx]: true };
      } else {
        state.weeklySplit.presetId = 'custom';
      }
      savePersisted(); showToast(`已更新${WEEKDAY_LABELS[idx]}排程`, 'success'); render();
    });
    const mesoLen = document.getElementById('meso-len-select');
    if (mesoLen) mesoLen.onchange = () => { state.mesocycle.totalWeeks = Number(mesoLen.value); state.mesocycle.currentWeek = Math.min(state.mesocycle.currentWeek, state.mesocycle.totalWeeks); savePersisted(); render(); };
    document.querySelectorAll('[data-meso-week]').forEach(b => b.onclick = () => { state.mesocycle.currentWeek = Number(b.dataset.mesoWeek); state.mesocycle.forceDeload = false; savePersisted(); render(); });
    const delBtn = document.getElementById('meso-deload-toggle');
    if (delBtn) delBtn.onclick = () => { state.mesocycle.forceDeload = !state.mesocycle.forceDeload; savePersisted(); showToast(state.mesocycle.forceDeload ? '已提前啟動減量週模式' : '已取消強制減量週', 'success'); render(); };
    const nextWk = document.getElementById('meso-next-week');
    if (nextWk) nextWk.onclick = () => {
      state.mesocycle.forceDeload = false;
      state.mesocycle.currentWeek = state.mesocycle.currentWeek >= state.mesocycle.totalWeeks ? 1 : state.mesocycle.currentWeek + 1;
      savePersisted(); showToast(`週期進度已更新為第 ${state.mesocycle.currentWeek}/${state.mesocycle.totalWeeks} 週`, 'success'); render();
    };
    document.querySelectorAll('[data-injury-toggle]').forEach(b => b.onclick = () => toggleInjuryShield(b.dataset.injuryToggle));
    const goRehab = document.getElementById('plan-go-rehab');
    if (goRehab) goRehab.onclick = () => { state.tab = 'stretch'; state._resetScroll = true; render(); };
    const clrInj = document.getElementById('plan-clear-injuries');
    if (clrInj) clrInj.onclick = () => { state.injuryShields = []; savePersisted(); showToast('已解除全部傷痛保護'); render(); };
    document.querySelectorAll('[data-plan-select-day]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.planSelectDay);
      if (state.planDayDrawerOpen && state.selectedPlanDayIdx === idx) { state.planDayDrawerOpen = false; }
      else { state.selectedPlanDayIdx = idx; state.planDayDrawerOpen = true; }
      render();
    });
    const smartRebal = document.getElementById('plan-smart-rebalance');
    if (smartRebal) smartRebal.onclick = () => {
      applySmartWeekSchedule();
      showToast('已依本週實練紀錄智慧重排剩餘行程！', 'success');
      render();
    };
    document.querySelectorAll('[data-plan-subtab]').forEach(b => b.onclick = () => {
      state.planSubTab = b.dataset.planSubtab;
      render();
    });
    document.querySelectorAll('[data-plan-quick-backfill]').forEach(b => b.onclick = () => {
      openQuickBackfillModal(b.dataset.planQuickBackfill);
    });
    const toggleTpls = document.getElementById('plan-toggle-all-tpls');
    if (toggleTpls) toggleTpls.onclick = () => { state.planShowAllTpls = !state.planShowAllTpls; render(); };
    document.querySelectorAll('[data-load-custom-tpl]').forEach(b => b.onclick = () => {
      const ct = (state.customTemplates || []).find(t => t.id === b.dataset.loadCustomTpl);
      if (!ct) return;
      const doLoad = () => {
        state.queue = (ct.ids || []).map((id, i) => {
          const ex = EX_MAP[id];
          if (!ex) return null;
          const entry = createQueueEntry(ex);
          if (Array.isArray(ct.supersets) && ct.supersets[i]) entry.supersetNext = true;
          return entry;
        }).filter(Boolean);
        state.sessionDate = formatDateISO(new Date());
        state.workoutStartTs = null; state.workoutPaused = false; state.workoutElapsedSec = 0;
        if (typeof syncLiveTickTimer === 'function') syncLiveTickTimer();
        saveWorkoutDraft();
        state.tab = 'train'; state.trainFocusMode = 'queue';
        showToast(`已載入我的課表「${ct.name}」`, 'success'); render();
      };
      if (typeof confirmQueueOverwriteIfNeeded === 'function') confirmQueueOverwriteIfNeeded(doLoad);
      else doLoad();
    });
    document.querySelectorAll('[data-edit-custom-tpl]').forEach(b => b.onclick = () => openEditCustomTemplateModal(b.dataset.editCustomTpl));
    document.querySelectorAll('[data-del-custom-tpl]').forEach(b => b.onclick = () => {
      deleteCustomTemplate(b.dataset.delCustomTpl);
      showToast('已刪除常用課表'); render();
    });
    document.querySelectorAll('[data-share-log]').forEach(b => b.onclick = () => openShareWorkoutCardModal(b.dataset.shareLog));
    document.querySelectorAll('[data-edit-log]').forEach(b => b.onclick = () => openEditHistoryModal(b.dataset.editLog));
    document.querySelectorAll('[data-del-log]').forEach(b => b.onclick = () => {
      state.history = state.history.filter(h => h.id !== b.dataset.delLog);
      savePersisted(); showToast('已刪除此筆訓練紀錄'); render();
    });
    document.querySelectorAll('[data-plan-load-tpl]').forEach(b => b.onclick = () => { state.tab = 'train'; state.trainFocusMode = 'queue'; loadTemplate(b.dataset.planLoadTpl); });
  }

  if (state.tab === 'stretch') {
    document.querySelectorAll('[data-st-tab]').forEach(b => b.onclick = () => { state.stretchSubTab = b.dataset.stTab; state.stretchShowAll = false; render(); });
    document.querySelectorAll('[data-st-dur]').forEach(b => b.onclick = () => { state.stretchDuration = b.dataset.stDur; state.stretchShowAll = false; render(); });
    document.querySelectorAll('[data-st-focus]').forEach(b => b.onclick = () => { state.stretchFocus = b.dataset.stFocus; state.stretchShowAll = false; render(); });
    document.querySelectorAll('[data-st-part]').forEach(b => b.onclick = () => { state.stretchPart = b.dataset.stPart; state.stretchShowAll = false; render(); });
    document.querySelectorAll('[data-st-prop]').forEach(b => b.onclick = () => { state.stretchPropFilter = b.dataset.stProp; state.stretchShowAll = false; render(); });
    const stAll = document.getElementById('stretch-toggle-all');
    if (stAll) stAll.onclick = () => { state.stretchShowAll = !state.stretchShowAll; render(); };
    document.querySelectorAll('[data-plan-preview]').forEach(b => b.onclick = () => openPlanPreviewModal(b.dataset.planPreview));
    document.querySelectorAll('[data-plan-start]').forEach(b => b.onclick = () => {
      const p = STRETCH_PLANS.find(x => x.id === b.dataset.planStart);
      if (!p) return;
      const effProps = getEffectiveOwnedProps();
      const resolvedSteps = p.steps.map(s => { const st = resolveStretchForProps(s.id, effProps); return { id: st ? st.id : s.id, sec: s.sec }; });
      openGuidedStretchPlayer({ ...p, steps: resolvedSteps });
    });
    document.querySelectorAll('[data-st-detail]').forEach(b => b.onclick = () => openStretchDetailModal(b.dataset.stDetail));
    const rehabBtn = document.getElementById('start-rehab-player');
    if (rehabBtn) rehabBtn.onclick = () => {
      const list = getActiveRehabStretches();
      if (!list.length) return;
      const steps = list.map(st => ({ id: st.id, sec: st.sides ? st.duration * 2 : st.duration }));
      const mins = Math.max(1, Math.round(steps.reduce((a, b) => a + b.sec, 0) / 60));
      openGuidedStretchPlayer({ title: '傷痛保護專屬復健伸展', minutes: mins, steps });
    };
  }

  if (state.tab === 'coach') {
    document.querySelectorAll('[data-coach-subtab]').forEach(b => b.onclick = () => { state.coachSubTab = b.dataset.coachSubtab; render(); });
    const hmBox = document.getElementById('recovery-heatmap-box');
    if (hmBox) hmBox.querySelectorAll('[data-zone]').forEach(el => el.onclick = () => {
      const z = el.getAttribute('data-zone');
      state.focusedRecoveryZone = state.focusedRecoveryZone === z ? null : z;
      render();
    });
    const hrSave = document.getElementById('hr-save-btn');
    if (hrSave) hrSave.onclick = () => {
      const a = document.getElementById('hr-age-input')?.value || state.userProfile?.age || state.hrProfile?.age || 30;
      const r = document.getElementById('hr-rest-input')?.value;
      const calc = updateHRProfile(a, r);
      showToast(`已更新個人心率區間（最大心率 ${calc.maxHR} bpm · Zone 2: ${calc.zones[1].minBpm}–${calc.zones[1].maxBpm} bpm）`, 'success');
      render();
    };
    const bwBtn = document.getElementById('coach-bw-save');
    if (bwBtn) bwBtn.onclick = () => {
      const v = document.getElementById('coach-bw-input')?.value;
      const bf = document.getElementById('coach-bf-input')?.value;
      const waist = document.getElementById('coach-waist-input')?.value;
      const targetDate = bwBtn.dataset.editDate || formatDateISO(new Date());
      if (addBodyweightLog(v, state.volumeUnit, targetDate, { bodyFatPct: bf, waistCm: waist })) {
        delete bwBtn.dataset.editDate;
        showToast(`已記錄 ${targetDate} 體態數據（${v} ${state.volumeUnit}${bf ? ` · 體脂 ${bf}%` : ''}${waist ? ` · 腰圍 ${waist}cm` : ''}）`, 'success');
        render();
      } else showToast('請輸入有效體重數值', 'error');
    };
    document.querySelectorAll('[data-bw-del]').forEach(b => b.onclick = () => {
      const d = b.dataset.bwDel;
      if (deleteBodyweightLog(d)) { showToast(`已刪除 ${d} 體態紀錄`); render(); }
    });
    document.querySelectorAll('[data-bw-edit]').forEach(b => b.onclick = () => {
      const d = b.dataset.bwEdit;
      const rec = (state.bodyweightLogs || []).find(x => x.date === d);
      if (!rec) return;
      const bwIn = document.getElementById('coach-bw-input');
      const bfIn = document.getElementById('coach-bf-input');
      const wIn = document.getElementById('coach-waist-input');
      const saveB = document.getElementById('coach-bw-save');
      if (bwIn) bwIn.value = fmtWeight(rec.weightKg, state.volumeUnit);
      if (bfIn) bfIn.value = typeof rec.bodyFatPct === 'number' ? rec.bodyFatPct : '';
      if (wIn) wIn.value = typeof rec.waistCm === 'number' ? rec.waistCm : '';
      if (saveB) { saveB.dataset.editDate = d; saveB.textContent = '更新'; }
      showToast(`已帶入 ${d} 體態數據，修改後點擊「更新」`);
    });
    document.querySelectorAll('[data-radar-axis]').forEach(el => el.onclick = () => {
      const axis = el.getAttribute('data-radar-axis');
      if (axis === 'mobility') { openDynamicWarmupModal(); return; }
      if (axis === 'cardio') { state.filterMuscle = 'cardio'; state.filterEquip = 'all'; state.tab = 'train'; showToast('已切至心肺有氧動作庫，立即安排 Zone 2 或 HIIT', 'success'); render(); return; }
      if (axis === 'power') { setTrainingGoal('power'); state.filterMuscle = 'power'; state.filterEquip = 'all'; state.tab = 'train'; showToast('已切至爆發力模式與動作庫', 'success'); render(); return; }
      if (['strength', 'hypertrophy', 'endurance'].includes(axis)) {
        setTrainingGoal(axis);
        state.tab = 'train';
        showToast(`已切至「${GOAL_MAP[axis]?.name || axis}」模式，請挑選推薦課表`, 'success');
        render();
        if (typeof openExercisePickerModal === 'function') openExercisePickerModal('templates');
      }
    });
    document.querySelectorAll('[data-pr-inspect]').forEach(b => b.onclick = () => openExerciseDetailModal(b.dataset.prInspect));
    const chartSel = document.getElementById('coach-chart-select');
    if (chartSel) chartSel.onchange = () => { state.coachChartKey = chartSel.value; render(); };
    const mesoLen = document.getElementById('meso-len-select');
    if (mesoLen) mesoLen.onchange = () => { state.mesocycle.totalWeeks = Number(mesoLen.value); state.mesocycle.currentWeek = Math.min(state.mesocycle.currentWeek, state.mesocycle.totalWeeks); savePersisted(); render(); };
    document.querySelectorAll('[data-meso-week]').forEach(b => b.onclick = () => { state.mesocycle.currentWeek = Number(b.dataset.mesoWeek); state.mesocycle.forceDeload = false; savePersisted(); render(); });
    const delBtn = document.getElementById('meso-deload-toggle');
    if (delBtn) delBtn.onclick = () => { state.mesocycle.forceDeload = !state.mesocycle.forceDeload; savePersisted(); showToast(state.mesocycle.forceDeload ? '已提前啟動減量週模式' : '已取消強制減量週', 'success'); render(); };
    const nextWk = document.getElementById('meso-next-week');
    if (nextWk) nextWk.onclick = () => {
      state.mesocycle.forceDeload = false;
      state.mesocycle.currentWeek = state.mesocycle.currentWeek >= state.mesocycle.totalWeeks ? 1 : state.mesocycle.currentWeek + 1;
      savePersisted(); showToast(`週期進度已更新為第 ${state.mesocycle.currentWeek}/${state.mesocycle.totalWeeks} 週`, 'success'); render();
    };
  }

  if (state.tab === 'coach') {
    document.querySelectorAll('[data-sum-subtab]').forEach(b => b.onclick = () => { state.summarySubTab = b.dataset.sumSubtab; render(); });
    document.querySelectorAll('[data-sum-goto-coach]').forEach(b => b.onclick = () => {
      state.coachSubTab = b.dataset.sumGotoCoach;
      state.tab = 'coach';
      state._resetScroll = true;
      render();
    });
    const moreLogsBtn = document.getElementById('sum-load-more');
    if (moreLogsBtn) moreLogsBtn.onclick = () => { state.summaryLogLimit = (state.summaryLogLimit || 10) + 10; render(); };
    const bkJson = document.getElementById('backup-banner-json'); if (bkJson) bkJson.onclick = downloadJSONBackup;
    const bkSync = document.getElementById('backup-banner-sync');
    if (bkSync) bkSync.onclick = () => {
      state.tab = 'studio'; state.studioSubTab = 'sync'; state._resetScroll = true; render();
    };
    document.querySelectorAll('[data-sum-period]').forEach(b => b.onclick = () => { state.summaryPeriod = b.dataset.sumPeriod; state.summaryOffset = 0; state.summaryLogLimit = 10; render(); });
    const prev = document.getElementById('sum-prev'); if (prev) prev.onclick = () => { state.summaryOffset--; render(); };
    const next = document.getElementById('sum-next'); if (next) next.onclick = () => { if (state.summaryOffset < 0) { state.summaryOffset++; render(); } };
    const bfBtn = document.getElementById('sum-backfill-btn'); if (bfBtn) bfBtn.onclick = () => openQuickBackfillModal(formatDateISO(new Date()));
    const bmBtn = document.getElementById('sum-open-bm'); if (bmBtn) bmBtn.onclick = openBodyMeasurementsModal;
    const wrBtn = document.getElementById('sum-open-wrapped'); if (wrBtn) wrBtn.onclick = () => openWrappedReportModal('month');
    const hvBtn = document.getElementById('sum-hevy-btn'); if (hvBtn) hvBtn.onclick = openHevyImportModal;
    const clrDataBtn = document.getElementById('sum-clear-data-btn');
    if (clrDataBtn) clrDataBtn.onclick = () => {
      const hevyCnt = state.history.filter(h => h.source === 'hevy').length;
      const totalCnt = state.history.length;
      const healthCnt = (state.healthLogs || []).length;
      openModal(`
        <div class="bg-[var(--card)] border border-[#e11d48]/45 rounded-2xl max-w-md w-full p-5 shadow-2xl fade-in space-y-4">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="text-xs font-bold uppercase tracking-wider text-[#e11d48]">DATA MANAGEMENT</div>
              <h2 class="text-base font-bold mt-0.5">選擇要刪除的數據範圍</h2>
            </div>
            <button id="delm-close" class="p-1 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
          </div>
          <div class="space-y-2.5 text-xs">
            <button id="delm-hevy" class="w-full p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] hover:border-[#0284c7] text-left flex items-center justify-between gap-2 ${hevyCnt === 0 ? 'opacity-45 pointer-events-none' : ''}">
              <div>
                <div class="font-bold text-sm">只刪除 Hevy 匯入紀錄</div>
                <div class="text-[var(--muted-foreground)] mt-0.5">保留手動訓練、體重與場館器械設定</div>
              </div>
              <span class="px-2 py-0.5 rounded font-mono font-bold bg-[#0284c7]/15 text-[#0284c7] shrink-0">${hevyCnt} 筆</span>
            </button>
            <button id="delm-health" class="w-full p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] hover:border-[#e11d48] text-left flex items-center justify-between gap-2 ${healthCnt === 0 ? 'opacity-45 pointer-events-none' : ''}">
              <div>
                <div class="font-bold text-sm text-[#e11d48]">只清空 iOS 健康 / Garmin 同步紀錄</div>
                <div class="text-[var(--muted-foreground)] mt-0.5">清除步數、血壓與心率同步資料，保留訓練與體重</div>
              </div>
              <span class="px-2 py-0.5 rounded font-mono font-bold bg-[#e11d48]/15 text-[#e11d48] shrink-0">${healthCnt} 天</span>
            </button>
            <button id="delm-workouts" class="w-full p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] hover:border-[#f59e0b] text-left flex items-center justify-between gap-2 ${totalCnt === 0 && state.stretchLogs.length === 0 ? 'opacity-45 pointer-events-none' : ''}">
              <div>
                <div class="font-bold text-sm text-[#d97706]">清空全部訓練與暖身拉筋紀錄</div>
                <div class="text-[var(--muted-foreground)] mt-0.5">保留體態紀錄、場館器械設定與自訂動作</div>
              </div>
              <span class="px-2 py-0.5 rounded font-mono font-bold bg-[#f59e0b]/15 text-[#d97706] shrink-0">${totalCnt} 筆</span>
            </button>
            <button id="delm-all" class="w-full p-3 rounded-xl border border-[#e11d48]/45 text-left flex items-center justify-between gap-2 hover:bg-[#e11d48]/10" style="background:color-mix(in srgb, #e11d48 6%, var(--card))">
              <div>
                <div class="font-bold text-sm text-[#e11d48]">清空本機全部資料（完整重置）</div>
                <div class="text-[var(--muted-foreground)] mt-0.5">永久清除所有訓練、體態、健康、草稿與設定</div>
              </div>
              <span class="px-2 py-0.5 rounded font-bold bg-[#e11d48] text-white shrink-0">全部清空</span>
            </button>
          </div>
          <div class="flex justify-end"><button id="delm-cancel" class="btn-ghost px-3.5 py-1.5 rounded-xl text-xs font-semibold">取消</button></div>
        </div>
      `);
      document.getElementById('delm-close').onclick = closeModal;
      document.getElementById('delm-cancel').onclick = closeModal;
      document.getElementById('delm-hevy').onclick = () => { const n = deleteHevyImportedLogs(); closeModal(); showToast(`已刪除 ${n} 筆 Hevy 匯入紀錄`, 'success'); render(); };
      document.getElementById('delm-health').onclick = () => { const n = deleteAllHealthLogs(); closeModal(); showToast(`已清空 ${n} 天健康同步紀錄`, 'success'); render(); };
      document.getElementById('delm-workouts').onclick = () => { const n = deleteAllWorkoutHistory(); closeModal(); showToast(`已清空 ${n} 筆訓練與伸展紀錄`, 'success'); render(); };
      document.getElementById('delm-all').onclick = () => { clearAllUserData(); closeModal(); showToast('已清空本機全部資料', 'success'); render(); };
    };
    document.querySelectorAll('[data-cal-backfill]').forEach(b => b.onclick = () => { const d = b.dataset.calBackfill; if (d <= formatDateISO(new Date())) startBackfillMode(d); });
    const hvStrongBtn = document.getElementById('export-hevy-strong-btn'); if (hvStrongBtn) hvStrongBtn.onclick = exportHevyStrongCSV;
    const csvBtn = document.getElementById('export-csv-btn'); if (csvBtn) csvBtn.onclick = exportWorkoutsCSV;
    const expBtn = document.getElementById('export-json-btn'); if (expBtn) expBtn.onclick = downloadJSONBackup;
    const impIn = document.getElementById('import-json-input');
    if (impIn) impIn.onchange = (e) => handleJSONRestoreFile(e.target.files?.[0], e.target);
    document.querySelectorAll('[data-replay-log]').forEach(b => b.onclick = () => {
      const log = state.history.find(h => h.id === b.dataset.replayLog); if (!log) return;
      const doReplay = () => {
        state.queue = log.items.filter(it => EX_MAP[it.id]).map(it => ({
          id: it.id, variantId: it.variantId || null, weightUnit: it.weightUnit || getPreferredUnit(it.id, it.variantId),
          unit: it.sets?.[0]?.unit || EX_MAP[it.id]?.unit || '下', supersetNext: Boolean(it.supersetNext),
          sets: (it.sets || []).map(s => ({ weight: s.weight, reps: s.reps, zone: s.zone, type: s.type || 'N', done: false }))
        }));
        state.sessionDate = formatDateISO(new Date());
        state.workoutStartTs = null; state.workoutPaused = false; state.workoutElapsedSec = 0;
        if (typeof syncLiveTickTimer === 'function') syncLiveTickTimer();
        saveWorkoutDraft();
        state.tab = 'train'; state.trainFocusMode = 'queue'; showToast('已載入歷史課表至今日日誌', 'success'); render();
      };
      if (typeof confirmQueueOverwriteIfNeeded === 'function') confirmQueueOverwriteIfNeeded(doReplay);
      else doReplay();
    });
    document.querySelectorAll('[data-empty-start-train]').forEach(b => b.onclick = () => {
      state.tab = 'train';
      if (state.queue.length === 0 && typeof loadTodaySplitWorkout === 'function') {
        loadTodaySplitWorkout();
      } else {
        render();
      }
    });
    document.querySelectorAll('[data-share-log]').forEach(b => b.onclick = () => openShareWorkoutCardModal(b.dataset.shareLog));
    document.querySelectorAll('[data-edit-log]').forEach(b => b.onclick = () => openEditHistoryModal(b.dataset.editLog));
    document.querySelectorAll('[data-del-log]').forEach(b => b.onclick = () => { state.history = state.history.filter(h => h.id !== b.dataset.delLog); savePersisted(); showToast('已刪除該筆紀錄'); render(); });
  }

  if (state.tab === 'studio') {
    document.querySelectorAll('[data-studio-sub]').forEach(b => b.onclick = () => { state.studioSubTab = b.dataset.studioSub; render(); });
    const profSave = document.getElementById('prof-save-basic');
    if (profSave) profSave.onclick = () => {
      const ageRaw = parseInt(document.getElementById('prof-age')?.value, 10);
      const age = Number.isFinite(ageRaw) ? Math.max(14, Math.min(85, ageRaw)) : (state.hrProfile?.age || 30);
      const gender = document.getElementById('prof-gender')?.value || 'unspecified';
      const numOrEmpty = (id) => { const v = parseFloat(document.getElementById(id)?.value); return Number.isFinite(v) && v > 0 ? v : ''; };
      const heightCm = numOrEmpty('prof-height');
      const weightKg = numOrEmpty('prof-weight');
      const bodyFat = numOrEmpty('prof-bf');
      state.userProfile = { ...(state.userProfile || {}), age, gender, heightCm, weightKg, bodyFat };
      state.hrProfile = { ...(state.hrProfile || { restHR: 60 }), age };
      if (weightKg) {
        const todayISO = formatDateISO(new Date());
        if (!Array.isArray(state.bodyweightLogs)) state.bodyweightLogs = [];
        const exBw = state.bodyweightLogs.find(b => b.date === todayISO);
        if (exBw) {
          exBw.weightKg = weightKg;
          if (bodyFat) exBw.bodyFatPct = bodyFat;
        } else {
          const rec = { id: 'bw_' + Date.now(), date: todayISO, weightKg };
          if (bodyFat) rec.bodyFatPct = bodyFat;
          state.bodyweightLogs.push(rec);
        }
        state.bodyweightLogs.sort((a, b) => a.date.localeCompare(b.date));
      }
      savePersisted();
      showToast('已更新個人基本資料與身體報表', 'success');
      render();
    };
    document.querySelectorAll('[data-del-bm]').forEach(b => b.onclick = () => {
      const key = String(b.dataset.delBm);
      state.bodyMeasurements = (state.bodyMeasurements || []).filter((r, i) => String(r.id || i) !== key);
      savePersisted();
      showToast('已刪除該筆身體紀錄');
      render();
    });
    document.querySelectorAll('[data-joint-cap-in]').forEach(inp => inp.onchange = () => {
      const k = inp.dataset.jointCapIn;
      const def = DEFAULT_JOINT_CAPS[k];
      if (!def) return;
      const raw = Math.round(Number(inp.value) || def.cap);
      const clamped = Math.max(def.min, Math.min(def.max, raw));
      if (!state.customJointCaps || typeof state.customJointCaps !== 'object') state.customJointCaps = {};
      state.customJointCaps[k] = clamped;
      savePersisted();
      showToast(`已更新「${def.name}」單次上限為 ${clamped} 組`, 'success');
      render();
    });
    const resetJointBtn = document.getElementById('prof-reset-joint-caps');
    if (resetJointBtn) resetJointBtn.onclick = () => {
      state.customJointCaps = {};
      savePersisted();
      showToast('已一鍵回復運動科學預設關節上限', 'success');
      render();
    };
    const wlToggle = document.getElementById('sys-wakelock-toggle');
    if (wlToggle) wlToggle.onclick = () => {
      state.wakeLockEnabled = state.wakeLockEnabled === false;
      if (!state.wakeLockEnabled) releaseWakeLock();
      else if (state.restRunning || state.focusModeActive || (state.workoutStartTs && !state.workoutPaused)) requestWakeLock();
      savePersisted();
      showToast(state.wakeLockEnabled ? '已開啟訓練螢幕常亮（Wake Lock）' : '已關閉訓練螢幕常亮', 'success');
      render();
    };
    document.querySelectorAll('button[data-font-scale]').forEach(b => b.onclick = () => {
      state.fontScale = typeof applyFontScale === 'function' ? applyFontScale(b.dataset.fontScale) : b.dataset.fontScale;
      savePersisted();
      showToast(state.fontScale === 'large' ? '已切換為大字體模式' : '已切換為標準字體', 'success');
      render();
    });
    const preloadBtn = document.getElementById('sys-preload-media-btn');
    if (preloadBtn) preloadBtn.onclick = async () => {
      if (typeof preloadAllExerciseMediaToCache !== 'function') return;
      const statusEl = document.getElementById('sys-preload-status');
      preloadBtn.disabled = true;
      preloadBtn.textContent = '預載中…';
      try {
        const res = await preloadAllExerciseMediaToCache(({ done, total }) => {
          preloadBtn.textContent = `${done}/${total}`;
          if (statusEl) statusEl.textContent = `正在快取離線動作圖：${done} / ${total} 張…`;
        });
        if (statusEl) statusEl.textContent = `✅ 離線圖庫已就緒：共 ${res.total} 張（新下載 ${res.newlyFetched}、已快取 ${res.alreadyCached}${res.failed ? `、失敗 ${res.failed}` : ''}）`;
        preloadBtn.textContent = '已完成 ✓';
        showToast(`離線動作圖預載完成（${res.total - res.failed}/${res.total} 張）`, 'success');
      } catch (err) {
        if (statusEl) statusEl.textContent = '離線預載失敗：' + (err && err.message ? err.message : '請確認網路連線');
        preloadBtn.textContent = '重試預載';
        showToast('離線預載失敗', 'error');
      } finally {
        preloadBtn.disabled = false;
      }
    };
    document.querySelectorAll('[data-studio-theme]').forEach(b => b.onclick = () => {
      state.theme = applyTheme(b.dataset.studioTheme);
      savePersisted();
      showToast(`已切換風格：${THEME_MAP[state.theme].name}`, 'success');
      render();
    });
    document.querySelectorAll('[data-split-preset]').forEach(b => b.onclick = () => {
      const p = WEEKLY_SPLIT_PRESETS.find(x => x.id === b.dataset.splitPreset);
      if (!p) return;
      if (p.id === 'smart_dynamic' && typeof rebuildSmartWeeklySchedule === 'function') {
        rebuildSmartWeeklySchedule();
      } else {
        state.weeklySplit = { ...(state.weeklySplit || {}), presetId: p.id, days: [...p.days], lockedDays: {} };
        savePersisted();
      }
      showToast(`已套用「${p.name}」週排程`, 'success'); render();
    });
    document.querySelectorAll('[data-smart-schedule-rebuild]').forEach(b => b.onclick = () => {
      if (typeof rebuildSmartWeeklySchedule === 'function') rebuildSmartWeeklySchedule();
      showToast('已依所選元素與近期恢復度一鍵重建本週排程！', 'success');
      render();
    });
    document.querySelectorAll('[data-smart-cfg]').forEach(cb => cb.onchange = () => {
      const key = cb.dataset.smartCfg;
      if (typeof rebuildSmartWeeklySchedule === 'function') {
        rebuildSmartWeeklySchedule({ [key]: cb.checked });
      }
      render();
    });
    document.querySelectorAll('[data-smart-cfg-num]').forEach(sel => sel.onchange = () => {
      const key = sel.dataset.smartCfgNum;
      if (typeof rebuildSmartWeeklySchedule === 'function') {
        rebuildSmartWeeklySchedule({ [key]: Number(sel.value) });
      }
      render();
    });
    document.querySelectorAll('[data-smart-cfg-style]').forEach(b => b.onclick = () => {
      const style = b.dataset.smartCfgStyle;
      if (typeof rebuildSmartWeeklySchedule === 'function') {
        rebuildSmartWeeklySchedule({ strengthStyle: style });
      }
      render();
    });
    document.querySelectorAll('[data-smart-cfg-compress]').forEach(b => b.onclick = () => {
      const mode = b.dataset.smartCfgCompress;
      if (!state.weeklySplit) state.weeklySplit = getDefaultWeeklySplit();
      state.weeklySplit.smartConfig = { ...getSmartScheduleConfig(), compressPriority: mode };
      savePersisted();
      showToast(mode === 'keep_run' ? '已切換為「剩餘天數不足時至少保留 1 天跑步」' : '已切換為「剩餘天數不足時重訓優先（略過跑步）」', 'success');
      render();
    });
    document.querySelectorAll('[data-split-day]').forEach(sel => sel.onchange = () => {
      const idx = Number(sel.dataset.splitDay);
      if (!state.weeklySplit || !Array.isArray(state.weeklySplit.days)) state.weeklySplit = getDefaultWeeklySplit();
      state.weeklySplit.days[idx] = sel.value;
      if (state.weeklySplit.presetId === 'smart_dynamic') {
        state.weeklySplit.lockedDays = { ...(state.weeklySplit.lockedDays || {}), [idx]: true };
      } else {
        state.weeklySplit.presetId = 'custom';
      }
      savePersisted(); showToast(`已更新${WEEKDAY_LABELS[idx]}排程`, 'success'); render();
    });
    const mesoLen = document.getElementById('meso-len-select');
    if (mesoLen) mesoLen.onchange = () => { state.mesocycle.totalWeeks = Number(mesoLen.value); state.mesocycle.currentWeek = Math.min(state.mesocycle.currentWeek, state.mesocycle.totalWeeks); savePersisted(); render(); };
    document.querySelectorAll('[data-meso-week]').forEach(b => b.onclick = () => { state.mesocycle.currentWeek = Number(b.dataset.mesoWeek); state.mesocycle.forceDeload = false; savePersisted(); render(); });
    const delBtn = document.getElementById('meso-deload-toggle');
    if (delBtn) delBtn.onclick = () => { state.mesocycle.forceDeload = !state.mesocycle.forceDeload; savePersisted(); showToast(state.mesocycle.forceDeload ? '已提前啟動減量週模式' : '已取消強制減量週', 'success'); render(); };
    const nextWk = document.getElementById('meso-next-week');
    if (nextWk) nextWk.onclick = () => {
      state.mesocycle.forceDeload = false;
      state.mesocycle.currentWeek = state.mesocycle.currentWeek >= state.mesocycle.totalWeeks ? 1 : state.mesocycle.currentWeek + 1;
      savePersisted(); showToast(`週期進度已更新為第 ${state.mesocycle.currentWeek}/${state.mesocycle.totalWeeks} 週`, 'success'); render();
    };
    const clrInj = document.getElementById('plan-clear-injuries');
    if (clrInj) clrInj.onclick = () => { state.injuryShields = []; savePersisted(); showToast('已解除全部傷痛保護'); render(); };
    document.querySelectorAll('[data-studio-gym-cat]').forEach(b => b.onclick = () => { state.studioGymCat = b.dataset.studioGymCat; render(); });
    const brandSel = document.getElementById('studio-gym-brand-sel');
    if (brandSel) brandSel.onchange = () => { state.studioGymBrand = brandSel.value; render(); };
    document.querySelectorAll('[data-preset-add-ex]').forEach(b => b.onclick = () => {
      const [gymName, machineId, exId] = b.dataset.presetAddEx.split('||');
      if (gymName && state.activeGym !== gymName) {
        state.activeGym = gymName;
        state.gymOnlyFilter = true;
      }
      if (gymName) seedGymPresetProfiles(gymName, true);
      const ex = EX_MAP[exId];
      if (!ex) return;
      const v = ensurePresetMachineVariant(gymName, machineId, exId);
      if (v) state.lastVariantByEx[exId] = v.id;
      savePersisted();
      const existingIdx = state.queue.findIndex(q => q.id === exId);
      state.tab = 'train';
      state.trainFocusMode = 'queue';
      state._resetScroll = true;
      if (existingIdx >= 0 && v) {
        switchQueueVariant(existingIdx, v.id);
        return;
      }
      addToQueue(exId, false, v ? v.id : undefined);
    });
    const addMp = document.getElementById('studio-add-mp-btn');
    if (addMp) addMp.onclick = () => { const exId = document.getElementById('studio-new-mp-ex')?.value; if (exId) openMachineSetupModal(exId, null, true); };
    document.querySelectorAll('[data-studio-edit-mp]').forEach(b => b.onclick = () => { const [exId, vId] = b.dataset.studioEditMp.split(':'); openMachineSetupModal(exId, vId, true); });
    document.querySelectorAll('[data-set-active-gym]').forEach(b => b.onclick = () => applyActiveGym(state.activeGym === b.dataset.setActiveGym ? '' : b.dataset.setActiveGym));
    const sHevy = document.getElementById('sync-open-hevy'); if (sHevy) sHevy.onclick = openHevyImportModal;
    const dlHevyStrong = document.getElementById('sync-dl-hevy-strong'); if (dlHevyStrong) dlHevyStrong.onclick = exportHevyStrongCSV;

    // Custom Exercise Creator
    const ceBtn = document.getElementById('ce-create-btn');
    if (ceBtn) ceBtn.onclick = () => {
      const name = document.getElementById('ce-name').value.trim();
      if (!name) { showToast('請輸入自訂動作名稱', 'error'); return; }
      const muscle = document.getElementById('ce-muscle').value;
      const equipment = document.getElementById('ce-equip').value;
      const type = document.getElementById('ce-type').value;
      const defaultSets = Math.max(1, Number(document.getElementById('ce-sets').value) || 3);
      const minR = Math.max(1, Number(document.getElementById('ce-minrep').value) || 8);
      const maxR = Math.max(minR, Number(document.getElementById('ce-maxrep').value) || 12);
      const defaultWeight = Math.max(0, Number(document.getElementById('ce-weight').value) || 0);
      const primary = document.getElementById('ce-primary').value.split(/[,，、]/).map(s => s.trim()).filter(Boolean);
      const secondary = document.getElementById('ce-secondary').value.split(/[,，、]/).map(s => s.trim()).filter(Boolean);
      const tags = Array.from(document.querySelectorAll('.ce-tag:checked')).map(c => c.value);
      const cue = document.getElementById('ce-cue').value.trim() || '保持核心收緊與動作軌道平穩，離心控制 2–3 秒。';
      const defaultPoseByMuscle = { chest: 'machine_chest_press', back: 'machine_row', shoulders: 'ohp_seated', arms: 'bicep_curl', legs: 'hack_squat', core: 'cable_crunch', power: 'plyo_box_jump', cardio: 'cardio_run' };
      const isCardioNew = muscle === 'cardio';
      const id = 'custom_' + Date.now();
      const newEx = {
        id, name, en: document.getElementById('ce-en').value.trim() || name,
        muscle, secondary: [], equipment, type: isCardioNew ? 'cardio' : (muscle === 'power' ? 'power' : type), mode: isCardioNew ? 'cardio' : undefined, defaultZone: isCardioNew ? 2 : undefined,
        difficulty: '自訂', pose: defaultPoseByMuscle[muscle] || 'back_squat',
        defaultSets, defaultReps: Math.round((minR + maxR) / 2), defaultWeight: isCardioNew ? 0 : defaultWeight, unit: isCardioNew ? '分' : '下',
        primaryMuscles: primary.length ? primary : [MUSCLE_MAP[muscle].name],
        secondaryMuscles: secondary.length ? secondary : ['核心穩定'],
        tags: tags.length ? tags : [type === 'compound' ? (muscle === 'back' ? 'pull' : 'push') : 'coreStability'],
        breathing: '離心吸氣 · 用力呼氣',
        guide: { setup: cue, concentric: '穩定發力至頂峰收縮停留 1 秒。', eccentric: '控制 2–3 秒慢放回起始位置。' },
        mistakes: ['避免重量過重導致身體代償借力。', '保持呼吸節奏切勿憋氣過久。', '維持關節對位與全程張力控制。'],
        concepts: { antagonist: [], surrounding: ['cable_face_pull', 'bw_plank'], multiAngle: [] },
        stretches: ['st_child_pose'], isCustom: true
      };
      state.customExercises.push(newEx);
      state.repRanges[id] = [minR, maxR];
      syncExerciseRegistry(); savePersisted();
      showToast(`已建立自訂動作「${name}」並同步至動作庫`, 'success'); render();
    };
    document.querySelectorAll('[data-ce-add]').forEach(b => b.onclick = () => { state.tab = 'train'; addToQueue(b.dataset.ceAdd); });
    document.querySelectorAll('[data-ce-edit]').forEach(b => b.onclick = () => openEditCustomExerciseModal(b.dataset.ceEdit));
    document.querySelectorAll('[data-ce-del]').forEach(b => b.onclick = () => {
      state.customExercises = state.customExercises.filter(c => c.id !== b.dataset.ceDel);
      syncExerciseRegistry(); savePersisted(); showToast('已刪除自訂動作'); render();
    });

    // Sync, CSV, JSON, Notification & Wipe Data
    const copyBtn = document.getElementById('sync-copy-btn');
    if (copyBtn) copyBtn.onclick = () => {
      const code = exportSyncCode();
      const box = document.getElementById('sync-code-box'); if (box) box.value = code;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(code).then(() => {
          markBackupCompleted();
          showToast('FL7 同步碼已複製至剪貼簿！', 'success');
          render();
        }).catch(() => showToast('已產生同步碼，請手動全選複製（複製後即完成備份）', 'info'));
      } else {
        showToast('已產生同步碼，請手動全選複製', 'info');
      }
    };
    const dlCsv = document.getElementById('sync-dl-csv'); if (dlCsv) dlCsv.onclick = exportWorkoutsCSV;
    const dlJson = document.getElementById('sync-dl-json'); if (dlJson) dlJson.onclick = downloadJSONBackup;
    const icloudBtn = document.getElementById('sync-icloud-btn');
    if (icloudBtn) icloudBtn.onclick = () => { if (typeof shareJSONToICloud === 'function') shareJSONToICloud(); };
    const syncImpIn = document.getElementById('sync-import-json-input');
    if (syncImpIn) syncImpIn.onchange = (e) => handleJSONRestoreFile(e.target.files?.[0], e.target);
    const gistSaveBtn = document.getElementById('gist-save-btn');
    if (gistSaveBtn) gistSaveBtn.onclick = () => {
      const token = document.getElementById('gist-token-in')?.value || '';
      const gistId = document.getElementById('gist-id-in')?.value || '';
      const tokenExpiresAt = document.getElementById('gist-exp-in')?.value || '';
      const prev = loadGistConfig();
      saveGistConfig({ token, gistId, lastSyncAt: prev.lastSyncAt, tokenExpiresAt });
      showToast('已儲存本機 Gist 連線設定', 'success');
      render();
    };
    const gistUpBtn = document.getElementById('gist-upload-btn');
    if (gistUpBtn) gistUpBtn.onclick = async () => {
      const token = document.getElementById('gist-token-in')?.value || '';
      const gistId = document.getElementById('gist-id-in')?.value || '';
      const tokenExpiresAt = document.getElementById('gist-exp-in')?.value || '';
      saveGistConfig({ token, gistId, lastSyncAt: loadGistConfig().lastSyncAt, tokenExpiresAt });
      gistUpBtn.textContent = '上傳中…';
      try {
        const res = await uploadToGitHubGist();
        if (res) { showToast(`已備份 ${res.count} 筆紀錄至私人 Gist (${res.gistId.slice(0, 7)})`, 'success'); render(); }
      } catch (err) { showToast('Gist 上傳失敗：' + err.message, 'error'); gistUpBtn.textContent = '上傳至私人 Gist'; }
    };
    const gistPullBtn = document.getElementById('gist-pull-btn');
    if (gistPullBtn) gistPullBtn.onclick = async () => {
      const token = document.getElementById('gist-token-in')?.value || '';
      const gistId = document.getElementById('gist-id-in')?.value || '';
      const tokenExpiresAt = document.getElementById('gist-exp-in')?.value || '';
      saveGistConfig({ token, gistId, lastSyncAt: loadGistConfig().lastSyncAt, tokenExpiresAt });
      gistPullBtn.textContent = '拉取中…';
      try {
        const res = await pullFromGitHubGist('merge');
        if (res) { showToast(`雲端合併成功：新增 ${res.mergedLogs} 筆（總計 ${res.totalHistory} 筆）`, 'success'); render(); }
      } catch (err) { showToast('Gist 拉取失敗：' + err.message, 'error'); gistPullBtn.textContent = '從雲端拉取合併'; }
    };
    const syncClrBtn = document.getElementById('sync-clear-data-btn');
    if (syncClrBtn) syncClrBtn.onclick = openTieredDeleteDataModal;
    const doSyncImport = async (mode) => {
      const txt = document.getElementById('sync-code-box')?.value || '';
      try {
        const res = await importSyncCode(txt, mode);
        showToast(mode === 'merge' ? `智慧合併成功：新增 ${res.mergedLogs} 筆訓練（總計 ${res.totalHistory} 筆）` : `已完整還原 ${res.totalHistory} 筆紀錄（已保留還原前快照，7 日內可一鍵復原）`, 'success');
        render();
      } catch (err) { showToast('同步碼無效或覆寫中止：' + err.message, 'error'); }
    };
    const mergeBtn = document.getElementById('sync-merge-btn'); if (mergeBtn) mergeBtn.onclick = () => doSyncImport('merge');
    const repBtn = document.getElementById('sync-replace-btn'); if (repBtn) repBtn.onclick = () => doSyncImport('replace');
    const undoSnapBtn = document.getElementById('sync-undo-restore-btn');
    if (undoSnapBtn) undoSnapBtn.onclick = async () => {
      if (typeof undoPreRestoreSnapshot !== 'function') return;
      undoSnapBtn.disabled = true;
      undoSnapBtn.textContent = '復原中…';
      try {
        const res = await undoPreRestoreSnapshot();
        if (res && res.ok) {
          showToast(`已復原至覆蓋前狀態（共 ${res.count} 筆訓練紀錄）`, 'success');
          render();
        } else {
          showToast('⚠️ 無法復原：' + (res && res.reason ? res.reason : '快照已過期或讀取失敗'), 'error');
          render();
        }
      } catch (err) {
        showToast('復原失敗：' + (err && err.message ? err.message : err), 'error');
        render();
      }
    };
    const uKgBtn = document.getElementById('studio-unit-kg');
    if (uKgBtn) uKgBtn.onclick = () => {
      if (state.volumeUnit !== 'kg') { state.volumeUnit = 'kg'; savePersisted(); showToast('統計與體重單位已切換為 KG'); render(); }
    };
    const uLbsBtn = document.getElementById('studio-unit-lbs');
    if (uLbsBtn) uLbsBtn.onclick = () => {
      if (state.volumeUnit !== 'lbs') { state.volumeUnit = 'lbs'; savePersisted(); showToast('統計與體重單位已切換為 LBS'); render(); }
    };
    const effBtn = document.getElementById('studio-toggle-effort');
    if (effBtn) effBtn.onclick = () => {
      state.enableSetEffortTag = !state.enableSetEffortTag;
      savePersisted();
      showToast(state.enableSetEffortTag ? '已開啟每組體感標籤（輕鬆／剛好／極限）' : '已關閉每組體感標籤', 'default');
      render();
    };
    const chkUpdBtn = document.getElementById('studio-check-update-btn');
    if (chkUpdBtn) chkUpdBtn.onclick = async () => {
      if (typeof window.__flCheckForAppUpdate === 'function') {
        chkUpdBtn.textContent = '檢查中…';
        const res = await window.__flCheckForAppUpdate(true);
        chkUpdBtn.textContent = '檢查更新';
        if (res && res.hasUpdate) showToast(`發現新版本 ${res.remoteVersion ? 'v' + res.remoteVersion : ''}，請點擊上方更新列立即升級！`, 'success');
        else if (res && res.offline) showToast('目前離線或無法連線，請連線後再試', 'error');
        else showToast(`目前已是最新版本（v${APP_VERSION}）`, 'success');
      } else {
        showToast(`目前版本 v${APP_VERSION}`, 'default');
      }
    };
    const notifBtn = document.getElementById('toggle-notif-btn');
    if (notifBtn) notifBtn.onclick = async () => {
      if (typeof Notification === 'undefined') { showToast('目前瀏覽器不支援系統通知', 'error'); return; }
      if (state.notifyRestEnd) { state.notifyRestEnd = false; savePersisted(); showToast('已關閉組間休息通知'); render(); return; }
      try {
        const perm = await Notification.requestPermission();
        if (perm === 'granted') { state.notifyRestEnd = true; savePersisted(); showToast('已開啟組間休息系統通知', 'success'); }
        else showToast('通知權限未允許', 'error');
      } catch { showToast('此預覽環境暫不允許彈出系統通知權限', 'error'); }
      render();
    };
    const wipeBtn = document.getElementById('wipe-all-data-btn');
    if (wipeBtn) wipeBtn.onclick = () => {
      openModal(`
        <div class="bg-[var(--card)] border border-[#e11d48]/50 rounded-2xl max-w-sm w-full p-5 shadow-2xl fade-in space-y-4">
          <div class="text-base font-bold text-[#e11d48] flex items-center gap-2">${ic('alert', 'w-5 h-5')}確認清空本機所有資料？</div>
          <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">此操作將永久清除所有訓練紀錄、體重、場館器械設定與自訂動作。建議先匯出 JSON 備份或複製同步碼。</p>
          <div class="flex justify-end gap-2">
            <button id="wipe-cancel" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold">取消</button>
            <button id="wipe-confirm" class="px-4 py-2 rounded-xl text-white text-xs font-semibold" style="background:#e11d48">確認全部清空</button>
          </div>
        </div>
      `);
      document.getElementById('wipe-cancel').onclick = closeModal;
      document.getElementById('wipe-confirm').onclick = () => { clearAllUserData(); closeModal(); showToast('已清空本機所有資料'); render(); };
    };
  }
}

// Active-workout accidental tab-close / refresh protection (draft is still saved, this prevents jarring loss of live timer)
if (typeof window !== 'undefined') {
  window.addEventListener('beforeunload', (e) => {
    const hasActiveProgress = Array.isArray(state.queue) && state.queue.length > 0 && (
      state.queue.some(q => (q.sets || []).some(s => s.done)) || (state.workoutElapsedSec || 0) >= 60
    );
    if (hasActiveProgress) {
      saveWorkoutDraft();
      e.preventDefault();
      e.returnValue = '';
    }
  });
}

// Initial boot (with IndexedDB history hydration/migration, automatic draft restoration, photo hydration, font scale & confirmed health link receiver)
(async () => {
  if (typeof applyFontScale === 'function') applyFontScale(state.fontScale || 'normal');
  if (typeof hydrateAndMigrateHistoryFromIDB === 'function') {
    try { await hydrateAndMigrateHistoryFromIDB(); } catch (_) {}
  }
  const syncedHealth = typeof parseHealthShortcutURL === 'function' ? parseHealthShortcutURL() : null;
  const draft = loadWorkoutDraft();
  if (draft && state.queue.length === 0) {
    state.queue = draft.queue;
    if (draft.sessionDate) state.sessionDate = draft.sessionDate;
    if (draft.sessionNote) state.sessionNote = draft.sessionNote;
    if (draft.sessionFeel) state.sessionFeel = draft.sessionFeel;
    if (draft.workoutStartTs) state.workoutStartTs = draft.workoutStartTs;
    if (draft.workoutElapsedSec) state.workoutElapsedSec = draft.workoutElapsedSec;
    render();
    if (typeof syncLiveTickTimer === 'function') syncLiveTickTimer();
    showToast(`已自動還原上次未完成課表（${draft.queue.length} 個動作）`, 'success');
  } else {
    render();
    if (typeof syncLiveTickTimer === 'function') syncLiveTickTimer();
  }
  if (typeof hydrateMachinePhotosFromIDB === 'function') {
    hydrateMachinePhotosFromIDB().then(() => { if (typeof render === 'function') render(); }).catch(() => {});
  }
  if (typeof window !== 'undefined' && window._corruptedDataQuarantined) {
    showToast('⚠️ 偵測到本機舊資料格式損毀，已安全隔離至 fitlogic_v7_corrupted_backup 並以乾淨狀態啟動，未覆蓋原始資料。', 'error');
  }
  if (typeof getGistTokenExpiryStatus === 'function') {
    const exp = getGistTokenExpiryStatus();
    if (exp.expiringSoon) showToast('🔑 GitHub Gist ' + exp.label, exp.expired ? 'error' : 'info');
  }
  if (syncedHealth && syncedHealth.pendingConfirmation && syncedHealth.payload && typeof openConfirmHealthURLModal === 'function') {
    openConfirmHealthURLModal(syncedHealth.payload);
  }
})();

