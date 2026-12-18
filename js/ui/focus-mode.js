// =========================================================================
// GROWLAB v11.0 — FULL-SCREEN GYM FOCUS WORKOUT MODE (專注開練模式)
// Designed from an athlete's perspective: zero clutter, one-hand thumb controls,
// giant ±2.5kg / ±1 rep steppers, live rest progress bar, Tempo & last-session cue.
// =========================================================================
'use strict';

function openFocusWorkoutMode(startIdx = null) {
  if (!state.queue || state.queue.length === 0) {
    showToast('請先加入至少 1 個動作再進入專注開練', 'error');
    return;
  }
  state.focusModeActive = true;
  if (typeof startIdx === 'number' && startIdx >= 0 && startIdx < state.queue.length) {
    state.focusExIdx = startIdx;
  } else {
    // Auto-select first exercise with an incomplete set
    const firstOpen = state.queue.findIndex(q => (q.sets || []).some(s => !s.done));
    state.focusExIdx = firstOpen >= 0 ? firstOpen : 0;
  }
  if (!state.workoutStartTs && state.sessionDate === formatDateISO(new Date())) {
    state.workoutStartTs = Date.now();
  }
  renderFocusWorkoutOverlay();
}

function closeFocusWorkoutMode() {
  state.focusModeActive = false;
  const root = document.getElementById('focus-root');
  if (root) {
    root.classList.add('hidden');
    root.innerHTML = '';
  }
  if (typeof render === 'function') render();
}

function updateFocusRestBar() {
  const bar = document.getElementById('focus-rest-banner');
  if (!bar) return;
  if (!state.restRunning && state.restRemainSec <= 0) {
    bar.classList.add('hidden');
    return;
  }
  bar.classList.remove('hidden');
  const total = Math.max(1, state.restTotalSec || 90);
  const rem = Math.max(0, state.restRemainSec || 0);
  const pct = Math.max(0, Math.min(100, Math.round(((total - rem) / total) * 100)));
  const clk = document.getElementById('focus-rest-clock');
  const fill = document.getElementById('focus-rest-fill');
  if (clk) clk.textContent = formatMMSS(rem);
  if (fill) fill.style.width = pct + '%';
}

function renderFocusWorkoutOverlay() {
  const root = document.getElementById('focus-root');
  if (!root) return;
  if (!state.focusModeActive || !state.queue || state.queue.length === 0) {
    state.focusModeActive = false;
    root.classList.add('hidden');
    root.innerHTML = '';
    return;
  }
  const qIdx = Math.max(0, Math.min(state.queue.length - 1, Number(state.focusExIdx) || 0));
  state.focusExIdx = qIdx;
  const item = state.queue[qIdx];
  const ex = EX_MAP[item.id];
  if (!ex) { closeFocusWorkoutMode(); return; }

  const m = MUSCLE_MAP[ex.muscle] || { name: '訓練', color: '#ffb300' };
  const isCardio = isCardioEx(ex);
  const isBW = isBodyweightLoadEx(ex);
  const u = item.weightUnit || 'kg';
  const weightStep = u === 'lbs' ? 5 : 2.5;
  const repStep = item.unit === '秒' ? 5 : 1;
  const curVar = getVariantObj(ex.id, item.variantId);
  const specsStr = formatVariantSpecs(curVar);
  const stats = getExerciseHistoryStats(ex.id, item.variantId);
  const prog = getProgressionRecommendation(ex.id, item.variantId);
  const tempo = typeof getExerciseTempo === 'function' ? getExerciseTempo(ex) : null;
  const cueNote = getExerciseNote(ex.id);
  const totalSetsAll = state.queue.reduce((s, q) => s + q.sets.length, 0);
  const doneSetsAll = state.queue.reduce((s, q) => s + q.sets.filter(x => x.done).length, 0);
  const overallPct = totalSetsAll > 0 ? Math.round((doneSetsAll / totalSetsAll) * 100) : 0;
  const prevWorkSets = isCardio ? [] : stats.lastSets.filter(ps => ps.type !== 'W');
  const prevWarmSets = isCardio ? [] : stats.lastSets.filter(ps => ps.type === 'W');
  let workNum = 0, pW = 0, pN = 0;

  root.classList.remove('hidden');
  root.innerHTML = `
    <div class="min-h-screen flex flex-col max-w-xl mx-auto pb-24" style="padding-top: env(safe-area-inset-top, 0px)">
      <!-- Sticky Top Focus Bar -->
      <header class="sticky top-0 z-20 px-4 py-3 border-b border-[var(--border)] bg-[var(--card)]/95 backdrop-blur space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <button id="fm-exit" class="btn-ghost px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1">${ic('chevLeft', 'w-4 h-4')}退出專注</button>
          <div class="text-center">
            <div class="text-[11px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">專注開練 · ${qIdx + 1} / ${state.queue.length}</div>
            <div class="font-mono text-xs font-bold text-[var(--foreground)]"><span data-q-role="live-stopwatch">${formatMMSS(state.workoutElapsedSec)}</span> · 完成 ${doneSetsAll}/${totalSetsAll} 組</div>
          </div>
          <button id="fm-finish" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold text-white" style="background:#059669">完訓</button>
        </div>
        <div class="w-full h-1.5 rounded-full bg-[var(--secondary)] overflow-hidden">
          <div class="h-full rounded-full transition-all duration-300" style="width:${overallPct}%; background:${overallPct === 100 ? '#059669' : 'var(--accent)'}"></div>
        </div>
        <!-- Exercise Quick Switcher Strip -->
        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          ${state.queue.map((q, i) => {
            const qEx = EX_MAP[q.id];
            const qDone = q.sets.length > 0 && q.sets.every(s => s.done);
            const active = i === qIdx;
            return `<button data-fm-jump="${i}" class="shrink-0 whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${active ? 'text-[#141416] shadow-sm' : qDone ? 'border-[#059669]/45 text-[#059669] bg-[var(--background)]' : 'border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]'}" style="${active ? 'background:var(--accent); border-color:var(--accent)' : ''}">${qDone ? '✓ ' : `${i + 1}. `}${escapeHtml(qEx?.name || q.id)}</button>`;
          }).join('')}
        </div>
      </header>

      <!-- Live Rest Countdown Progress Banner (Auto-Visible When Resting) -->
      <div id="focus-rest-banner" class="${state.restRunning || state.restRemainSec > 0 ? '' : 'hidden'} mx-4 mt-3 p-3.5 rounded-2xl border shadow-md space-y-2" style="border-color:color-mix(in srgb, var(--accent) 60%, var(--border)); background:color-mix(in srgb, var(--accent) 12%, var(--card))">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full animate-pulse" style="background:var(--accent)"></span>
            <span class="text-xs font-bold text-[var(--muted-foreground)]">組間休息倒數</span>
            <span id="focus-rest-clock" class="font-mono text-2xl font-extrabold tabular-nums" style="color:var(--accent)">${formatMMSS(state.restRemainSec)}</span>
          </div>
          <div class="flex items-center gap-1.5">
            <button id="fm-rest-plus" class="px-2.5 py-1.5 rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs font-mono font-bold">+15s</button>
            <button id="fm-rest-skip" class="px-2.5 py-1.5 rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs font-bold text-[#e11d48]">跳過</button>
          </div>
        </div>
        <div class="w-full h-2 rounded-full bg-[var(--secondary)] overflow-hidden">
          <div id="focus-rest-fill" class="h-full rounded-full transition-all duration-300" style="width:0%; background:var(--accent)"></div>
        </div>
      </div>

      <!-- Main Hero Exercise Card -->
      <div class="p-4 space-y-4 flex-1">
        <section class="surface-card rounded-2xl p-4 space-y-3" style="border-top: 3.5px solid ${m.color}">
          <div class="flex items-start gap-3">
            <button id="fm-inspect" class="w-20 h-16 rounded-xl pose-stage border border-[var(--border)] overflow-hidden shrink-0" title="點擊查看示範動圖與 29 區解剖圖">${renderItemThumbHTML(ex.id, ex.pose, 0.72, ex.equipment, m.color, Boolean(ex.isCustom))}</button>
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="px-2 py-0.5 rounded-md text-[11px] font-bold text-white" style="background:${m.color}">${m.name}</span>
                ${curVar ? `<span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[var(--secondary)] text-[var(--foreground)] truncate max-w-[160px]">${escapeHtml(curVar.brand)}</span>` : ''}
                ${tempo ? `<span class="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]" title="${escapeHtml(tempo.desc)}">節奏 ${tempo.code}</span>` : ''}
              </div>
              <h1 class="text-lg font-extrabold mt-1 leading-snug">${escapeHtml(ex.name)}</h1>
              <div class="text-xs text-[var(--muted-foreground)] mt-0.5 flex items-center gap-2 flex-wrap">
                ${stats.bestSet ? `<span class="font-mono font-bold text-[#ffb300]">最佳 ${fmtWeight(stats.bestSet.effectiveLoadKg || stats.bestSet.weight, u)}${u} × ${stats.bestSet.reps}</span>` : '<span>首次紀錄</span>'}
                ${specsStr ? `<span class="truncate">· ${escapeHtml(specsStr)}</span>` : ''}
              </div>
            </div>
          </div>

          ${prog && prog.status !== 'baseline' && !isCardio ? `
            <div class="px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-xs" style="background:color-mix(in srgb, ${prog.color} 12%, var(--background)); border:1px solid color-mix(in srgb, ${prog.color} 35%, transparent)">
              <span class="font-bold flex items-center gap-1.5" style="color:${prog.color}">${ic('trendingUp', 'w-4 h-4')}${escapeHtml(prog.badge)}</span>
              <button id="fm-apply-prog" class="px-2.5 py-1 rounded-lg text-white font-bold shrink-0" style="background:${prog.color}">套用建議</button>
            </div>
          ` : ''}

          ${cueNote ? `<div class="px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs text-[var(--muted-foreground)] flex items-center gap-1.5">${ic('bookmark', 'w-3.5 h-3.5 shrink-0')}<span>${escapeHtml(cueNote)}</span></div>` : ''}
        </section>

        <!-- Giant One-Hand Thumb-Friendly Set Rows -->
        <section class="space-y-2.5">
          ${item.sets.map((s, sIdx) => {
            const isWarm = !isCardio && s.type === 'W';
            if (!isCardio && !isWarm) workNum++;
            const badgeLabel = isCardio ? `第 ${sIdx + 1} 段` : (isWarm ? '熱身 W' : (s.type === 'D' ? '遞減 D' : s.type === 'F' ? '力竭 F' : `第 ${workNum} 組`));
            const prevSet = isCardio
              ? (stats.lastSets[sIdx] || null)
              : (isWarm ? (prevWarmSets[pW++] || null) : (prevWorkSets[pN++] || null));
            const prevText = prevSet
              ? (isCardio
                ? `上次 Z${prevSet.zone || ex.defaultZone || 2} · ${prevSet.reps}分${prevSet.distanceKm ? ` · ${prevSet.distanceKm}km` : ''}`
                : `上次 ${fmtWeight(prevSet.weight, u)}${u} × ${prevSet.reps}${prevSet.unit || item.unit}`)
              : '';
            const curZone = Number(s.zone || ex.defaultZone || 2);
            const paceStr = isCardio && typeof formatCardioPace === 'function' ? formatCardioPace(s.reps, s.distanceKm) : '';

            return `
              <div class="surface-card rounded-2xl p-3.5 border transition-all space-y-2.5 ${s.done ? 'border-[#059669]/60' : 'border-[var(--border)]'}" style="${s.done ? 'background:color-mix(in srgb, #059669 10%, var(--card))' : ''}">
                <div class="flex items-center justify-between gap-2 text-xs">
                  <div class="flex items-center gap-2">
                    <span class="px-2 py-0.5 rounded-lg font-mono font-bold ${isWarm ? 'bg-[#d97706]/20 text-[#d97706]' : 'bg-[var(--secondary)] text-[var(--foreground)]'}">${badgeLabel}</span>
                    ${prevText ? `<span class="font-mono text-[11px] text-[var(--muted-foreground)]">${prevText}</span>` : ''}
                    ${paceStr ? `<span class="px-1.5 py-0.5 rounded-md font-mono text-[11px] font-bold text-[#06b6d4]" style="background:color-mix(in srgb, #06b6d4 14%, transparent)">配速 ${paceStr}</span>` : ''}
                  </div>
                  <button data-fm-del="${sIdx}" class="text-[var(--muted-foreground)] hover:text-[#e11d48] p-1" aria-label="刪除此組">${ic('x', 'w-3.5 h-3.5')}</button>
                </div>

                ${isCardio ? `
                  <div class="grid grid-cols-12 gap-2 items-center">
                    <div class="col-span-4 space-y-1">
                      <div class="text-[10px] font-bold text-[var(--muted-foreground)] text-center">分鐘</div>
                      <div class="flex items-center gap-1">
                        <button data-fm-rstep="${sIdx}:-5" class="w-8 h-11 rounded-xl bg-[var(--background)] border border-[var(--border)] font-bold text-sm">−</button>
                        <input data-fm-reps="${sIdx}" type="number" inputmode="numeric" min="1" max="600" value="${s.reps}" class="ios-num-input flex-1 min-w-0 h-11 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-base font-extrabold text-center" />
                        <button data-fm-rstep="${sIdx}:5" class="w-8 h-11 rounded-xl bg-[var(--background)] border border-[var(--border)] font-bold text-sm">＋</button>
                      </div>
                    </div>
                    <div class="col-span-4 space-y-1">
                      <div class="text-[10px] font-bold text-[var(--muted-foreground)] text-center">距離 (km)</div>
                      <input data-fm-dist="${sIdx}" type="number" inputmode="decimal" min="0" max="200" step="0.1" placeholder="選填" value="${s.distanceKm || ''}" class="ios-num-input w-full h-11 px-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-base font-extrabold text-center" />
                    </div>
                    <div class="col-span-2 space-y-1">
                      <div class="text-[10px] font-bold text-[var(--muted-foreground)] text-center">區間</div>
                      <select data-fm-zone="${sIdx}" class="w-full h-11 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-xs font-extrabold text-center">
                        ${CARDIO_ZONES.map(z => `<option value="${z.zone}" ${curZone === z.zone ? 'selected' : ''}>Z${z.zone}</option>`).join('')}
                      </select>
                    </div>
                    <div class="col-span-2 flex justify-end pt-4">
                      <button data-fm-done="${sIdx}" class="w-12 h-11 rounded-xl border-2 flex items-center justify-center transition-all ${s.done ? 'border-[#059669] text-white' : 'border-[var(--border)] bg-[var(--background)]'}" style="${s.done ? 'background:#059669' : ''}">${ic('check', 'w-5 h-5')}</button>
                    </div>
                  </div>
                ` : `
                  <div class="grid grid-cols-12 gap-2 items-center">
                    <div class="col-span-5 space-y-1">
                      <div class="text-[10px] font-bold text-[var(--muted-foreground)] text-center">${isBW ? `附加 ±${u}` : `重量 (${u})`}</div>
                      <div class="flex items-center gap-1">
                        <button data-fm-wstep="${sIdx}:-${weightStep}" class="w-9 h-11 rounded-xl bg-[var(--background)] border border-[var(--border)] font-bold text-base active:scale-95">−</button>
                        <input data-fm-weight="${sIdx}" type="number" inputmode="decimal" ${isBW ? 'min="-120"' : 'min="0"'} max="999" step="0.5" value="${fmtWeight(s.weight, u)}" class="ios-num-input flex-1 min-w-0 h-11 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-base font-extrabold text-center" />
                        <button data-fm-wstep="${sIdx}:${weightStep}" class="w-9 h-11 rounded-xl bg-[var(--background)] border border-[var(--border)] font-bold text-base active:scale-95">＋</button>
                      </div>
                    </div>
                    <div class="col-span-5 space-y-1">
                      <div class="text-[10px] font-bold text-[var(--muted-foreground)] text-center">${item.unit === '秒' ? '停留秒數' : '次數 (下)'}</div>
                      <div class="flex items-center gap-1">
                        <button data-fm-rstep="${sIdx}:-${repStep}" class="w-9 h-11 rounded-xl bg-[var(--background)] border border-[var(--border)] font-bold text-base active:scale-95">−</button>
                        <input data-fm-reps="${sIdx}" type="number" inputmode="numeric" min="1" max="600" value="${s.reps}" class="ios-num-input flex-1 min-w-0 h-11 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-base font-extrabold text-center" />
                        <button data-fm-rstep="${sIdx}:${repStep}" class="w-9 h-11 rounded-xl bg-[var(--background)] border border-[var(--border)] font-bold text-base active:scale-95">＋</button>
                      </div>
                    </div>
                    <div class="col-span-2 flex justify-end pt-4">
                      <button data-fm-done="${sIdx}" aria-label="完成此組" class="w-12 h-11 rounded-xl border-2 flex items-center justify-center transition-all active:scale-95 ${s.done ? 'border-[#059669] text-white' : 'border-[var(--border)] bg-[var(--background)] hover:border-[#059669]'}" style="${s.done ? 'background:#059669' : ''}">${ic('check', 'w-5 h-5')}</button>
                    </div>
                  </div>
                  ${item.unit === '秒' ? `
                    <button data-fm-timer="${sIdx}" class="w-full py-2 rounded-xl bg-[var(--background)] border border-[var(--accent)]/45 text-[var(--accent)] text-xs font-bold flex items-center justify-center gap-1.5">${ic('clock', 'w-3.5 h-3.5')}開啟此組 ${s.reps} 秒靜態倒數計時</button>
                  ` : ''}
                `}
              </div>`;
          }).join('')}

          <!-- Quick Add / Duplicate Last Set -->
          <div class="grid grid-cols-2 gap-2 pt-1">
            <button id="fm-dup-set" class="py-3 rounded-xl border border-[var(--border)] bg-[var(--card)] text-xs font-bold hover:border-[var(--accent)] flex items-center justify-center gap-1.5">${ic('copy', 'w-3.5 h-3.5')}複製上一組</button>
            <button id="fm-add-set" class="py-3 rounded-xl border border-dashed border-[var(--border)] bg-[var(--card)] text-xs font-bold hover:border-[var(--accent)] flex items-center justify-center gap-1.5">${ic('plus', 'w-3.5 h-3.5')}新增空白組</button>
          </div>
        </section>
      </div>

      <!-- Sticky Bottom Exercise Navigation -->
      <footer class="fixed bottom-0 inset-x-0 z-20 border-t border-[var(--border)] bg-[var(--card)]/95 backdrop-blur px-4 py-3" style="padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px))">
        <div class="max-w-xl mx-auto grid grid-cols-2 gap-2.5">
          <button id="fm-prev-ex" class="py-3 rounded-xl btn-ghost text-sm font-bold flex items-center justify-center gap-1 ${qIdx === 0 ? 'opacity-40 pointer-events-none' : ''}">${ic('chevLeft', 'w-4 h-4')}上一動作</button>
          <button id="fm-next-ex" class="py-3 rounded-xl text-sm font-extrabold text-[#141416] flex items-center justify-center gap-1" style="background:var(--accent)">${qIdx === state.queue.length - 1 ? '完成全部訓練 ✓' : '下一動作 →'}</button>
        </div>
      </footer>
    </div>
  `;

  updateFocusRestBar();

  // Bind Focus Mode events
  document.getElementById('fm-exit').onclick = closeFocusWorkoutMode;
  document.getElementById('fm-finish').onclick = () => { closeFocusWorkoutMode(); finishWorkout(); };
  document.getElementById('fm-inspect').onclick = () => openExerciseDetailModal(ex.id);
  const restPlus = document.getElementById('fm-rest-plus');
  if (restPlus) restPlus.onclick = () => {
    state.restRemainSec += 15;
    state.restTotalSec = Math.max(state.restTotalSec, state.restRemainSec);
    if (state.restRunning) state.restEndAt = Math.max(Date.now(), state.restEndAt || Date.now()) + 15000;
    updateRestTimerUI();
    updateFocusRestBar();
  };
  const restSkip = document.getElementById('fm-rest-skip');
  if (restSkip) restSkip.onclick = () => { stopRestTimer(); updateFocusRestBar(); };

  const applyProg = document.getElementById('fm-apply-prog');
  if (applyProg && prog) applyProg.onclick = () => {
    const newW = prog.suggestedWeightKg != null ? prog.suggestedWeightKg : null;
    const newR = prog.suggestedReps || null;
    item.sets.forEach(s => {
      if (s.done || s.type === 'W') return;
      if (newW !== null) s.weight = newW;
      if (newR !== null) s.reps = newR;
    });
    saveWorkoutDraft();
    showToast('已套用漸進超負荷建議', 'success');
    renderFocusWorkoutOverlay();
  };

  root.querySelectorAll('[data-fm-jump]').forEach(b => b.onclick = () => {
    state.focusExIdx = Number(b.dataset.fmJump);
    renderFocusWorkoutOverlay();
  });

  root.querySelectorAll('[data-fm-wstep]').forEach(b => b.onclick = () => {
    const [sIdx, delta] = b.dataset.fmWstep.split(':').map(Number);
    const s = item.sets[sIdx]; if (!s) return;
    const curDisp = u === 'lbs' ? s.weight * 2.20462 : s.weight;
    const nextDisp = isBW ? Math.max(-120, curDisp + delta) : Math.max(0, curDisp + delta);
    s.weight = Math.round((u === 'lbs' ? nextDisp / 2.20462 : nextDisp) * 100) / 100;
    saveWorkoutDraft();
    renderFocusWorkoutOverlay();
  });

  root.querySelectorAll('[data-fm-weight]').forEach(inp => inp.onchange = () => {
    const sIdx = Number(inp.dataset.fmWeight);
    const s = item.sets[sIdx]; if (!s) return;
    const raw = parseFloat(inp.value);
    if (!isNaN(raw)) {
      const clamped = isBW ? Math.max(-120, raw) : Math.max(0, raw);
      s.weight = Math.round((u === 'lbs' ? clamped / 2.20462 : clamped) * 100) / 100;
      saveWorkoutDraft();
    }
  });

  root.querySelectorAll('[data-fm-rstep]').forEach(b => b.onclick = () => {
    const [sIdx, delta] = b.dataset.fmRstep.split(':').map(Number);
    const s = item.sets[sIdx]; if (!s) return;
    s.reps = Math.max(1, Math.min(600, (Number(s.reps) || 1) + delta));
    saveWorkoutDraft();
    renderFocusWorkoutOverlay();
  });

  root.querySelectorAll('[data-fm-reps]').forEach(inp => inp.onchange = () => {
    const sIdx = Number(inp.dataset.fmReps);
    const s = item.sets[sIdx]; if (!s) return;
    s.reps = Math.max(1, Math.min(600, parseInt(inp.value, 10) || 1));
    saveWorkoutDraft();
    if (isCardio) renderFocusWorkoutOverlay();
  });

  root.querySelectorAll('[data-fm-dist]').forEach(inp => inp.onchange = () => {
    const sIdx = Number(inp.dataset.fmDist);
    const s = item.sets[sIdx]; if (!s) return;
    const val = parseFloat(inp.value);
    s.distanceKm = (!isNaN(val) && val > 0) ? Math.round(val * 100) / 100 : 0;
    saveWorkoutDraft();
    renderFocusWorkoutOverlay();
  });

  root.querySelectorAll('[data-fm-zone]').forEach(sel => sel.onchange = () => {
    const sIdx = Number(sel.dataset.fmZone);
    const s = item.sets[sIdx]; if (!s) return;
    s.zone = Number(sel.value) || 2;
    saveWorkoutDraft();
  });

  root.querySelectorAll('[data-fm-done]').forEach(b => b.onclick = () => {
    const sIdx = Number(b.dataset.fmDone);
    const s = item.sets[sIdx]; if (!s) return;
    s.done = !s.done;
    saveWorkoutDraft();
    if (s.done && !isCardio && state.autoRestOnCheck) {
      startRestTimer(getExRestSec(item.id));
    }
    renderFocusWorkoutOverlay();
  });

  root.querySelectorAll('[data-fm-del]').forEach(b => b.onclick = () => {
    const sIdx = Number(b.dataset.fmDel);
    if (item.sets.length <= 1) { showToast('每個動作至少需保留 1 組'); return; }
    item.sets.splice(sIdx, 1);
    saveWorkoutDraft();
    renderFocusWorkoutOverlay();
  });

  root.querySelectorAll('[data-fm-timer]').forEach(b => b.onclick = () => {
    const sIdx = Number(b.dataset.fmTimer);
    if (typeof openSetTimerModal === 'function') openSetTimerModal(qIdx, sIdx);
  });

  document.getElementById('fm-dup-set').onclick = () => {
    const last = item.sets[item.sets.length - 1] || { weight: ex.defaultWeight || 0, reps: ex.defaultReps || 10, type: 'N' };
    item.sets.push({ ...last, done: false });
    saveWorkoutDraft();
    showToast('已複製上一組設定', 'success');
    renderFocusWorkoutOverlay();
  };

  document.getElementById('fm-add-set').onclick = () => {
    item.sets.push({
      weight: ex.defaultWeight || 0,
      reps: ex.defaultReps || 10,
      zone: isCardio ? (ex.defaultZone || 2) : undefined,
      type: 'N',
      done: false
    });
    saveWorkoutDraft();
    renderFocusWorkoutOverlay();
  };

  document.getElementById('fm-prev-ex').onclick = () => {
    if (qIdx > 0) { state.focusExIdx = qIdx - 1; renderFocusWorkoutOverlay(); }
  };
  document.getElementById('fm-next-ex').onclick = () => {
    if (qIdx < state.queue.length - 1) { state.focusExIdx = qIdx + 1; renderFocusWorkoutOverlay(); }
    else { closeFocusWorkoutMode(); finishWorkout(); }
  };
}
