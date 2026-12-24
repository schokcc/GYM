// GrowLab v12.1 — UI Module: Train Catalog & Queue Panel
'use strict';
function renderTrainFocusStrip() {
  const meso = getMesocyclePhase();
  const todaySplit = getTodaySplitInfo();
  const activeGoal = getActiveGoalMeta();
  const totalSets = state.queue.reduce((s, q) => s + q.sets.length, 0);
  const doneSets = state.queue.reduce((s, q) => s + q.sets.filter(x => x.done).length, 0);
  const liveVolKg = state.queue.reduce((sum, q) => {
    const ex = EX_MAP[q.id];
    if (isCardioEx(ex) || q.weightUnit === 'pin') return sum;
    return sum + q.sets.reduce((s2, st) => (st.done && st.type !== 'W' && st.unit !== '秒' && st.unit !== '分')
      ? s2 + (Number(st.reps) || 0) * getEffectiveSetLoadKg(ex, st, q.weightUnit)
      : s2, 0);
  }, 0);
  const liveCardioMin = state.queue.reduce((sum, q) => isCardioEx(EX_MAP[q.id]) ? sum + q.sets.reduce((s2, st) => st.done ? s2 + (Number(st.reps) || 0) : s2, 0) : sum, 0);
  const pct = totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0;
  const hSnap = getLatestHealthSnapshot();
  const hasHealthAlert = Boolean(hSnap.bpClass?.high || hSnap.isHighSteps);

  const smartWeek = computeSmartWeekSchedule();
  const weekDays = smartWeek.days;
  const todayIdx = Math.max(0, weekDays.findIndex(d => d.isToday));
  const selIdx = (typeof state.selectedPlanDayIdx === 'number' && state.selectedPlanDayIdx >= 0 && state.selectedPlanDayIdx <= 6)
    ? state.selectedPlanDayIdx : todayIdx;
  const selDay = weekDays[selIdx] || weekDays[todayIdx];
  const trainedThisWeek = weekDays.filter(d => d.trained).length;
  const scheduledDays = weekDays.filter(d => d.sched.id !== 'rest' && d.sched.id !== 'stretch').length || 3;
  const isSmartPreset = (state.weeklySplit?.presetId || 'smart_dynamic') === 'smart_dynamic';

  return `
    <section class="surface-card rounded-2xl px-3.5 py-2.5 space-y-2">
      <div class="flex items-center justify-between gap-2 flex-nowrap">
        <div class="flex items-center gap-2 min-w-0 flex-1">
          <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${totalSets > 0 ? '#10b981' : todaySplit.meta.color}"></span>
          ${totalSets > 0 ? `
            <div class="flex items-center gap-2 flex-wrap font-mono text-xs sm:text-sm min-w-0">
              <span class="font-sans font-bold text-[#059669]">進行中</span>
              <span><strong>${doneSets}/${totalSets}</strong> 組</span>
              ${liveVolKg > 0 ? `<span><strong id="hero-live-vol">${fmtVolume(liveVolKg)}</strong>${state.volumeUnit}</span>` : ''}
              ${liveCardioMin > 0 ? `<span><strong>${liveCardioMin}</strong>分有氧</span>` : ''}
            </div>
          ` : `
            <div class="min-w-0 flex-1">
              <div class="text-xs sm:text-sm font-bold truncate">${todaySplit.weekdayLabel} · ${escapeHtml(todaySplit.meta.label)} <span class="font-mono font-normal text-[var(--muted-foreground)] text-[11px]">（本週 ${trainedThisWeek}/${scheduledDays}日 · W${meso.currentWeek}/${meso.totalWeeks}）</span></div>
            </div>
          `}
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${meso.isDeload ? `<button id="focus-go-plan-deload" class="px-2 py-1 rounded-lg text-xs font-bold text-white whitespace-nowrap" style="background:#0d9488">減量</button>` : ''}
          ${state.injuryShields.length ? `<button id="focus-go-plan-inj" class="px-2 py-1 rounded-lg text-xs font-bold text-white flex items-center gap-1 whitespace-nowrap" style="background:#e11d48">${ic('shieldAlert', 'w-3 h-3')}${state.injuryShields.length}</button>` : ''}
          ${totalSets > 0 ? `<button id="hero-abort-workout" title="取消並清空目前課表" class="px-3 py-1.5 rounded-xl text-xs font-bold text-white flex items-center gap-1 shadow-sm hover:opacity-90 transition-opacity whitespace-nowrap" style="background:#e11d48">${ic('x', 'w-3.5 h-3.5')}取消課表</button>` : ''}
          ${totalSets === 0 && todaySplit.dayCode === 'stretch' ? `<button id="hero-load-split" class="btn-ghost px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1 whitespace-nowrap" style="color:#14b8a6">${ic('sparkles', 'w-3 h-3')}去拉筋</button>` : ''}
          ${totalSets === 0 && todaySplit.dayCode !== 'rest' && todaySplit.dayCode !== 'stretch' ? `<button id="hero-load-split" class="btn-ghost px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1 whitespace-nowrap">${ic('zap', 'w-3 h-3')}載入今日</button>` : ''}
        </div>
      </div>

      <!-- Upgraded 7-Day Smart Calendar Strip (2-char labels + ✓+muscle completed badges + rollover banner) -->
      <div class="pt-1.5 border-t border-[var(--border)]/70 space-y-2">
        ${smartWeek.weekBanner ? `
          <div class="px-2.5 py-1.5 rounded-xl text-[11px] font-semibold flex items-center gap-1.5" style="background:color-mix(in srgb, ${smartWeek.wasCompressed ? '#d97706' : '#0284c7'} 12%, var(--background)); color:${smartWeek.wasCompressed ? '#d97706' : '#0284c7'}">
            ${ic('sparkles', 'w-3.5 h-3.5 shrink-0')}
            <span class="min-w-0 leading-snug">${escapeHtml(smartWeek.weekBanner)}</span>
          </div>
        ` : ''}
        <div class="grid grid-cols-7 gap-1">
          ${weekDays.map(d => {
            const isSel = state.planDayDrawerOpen && d.idx === selIdx;
            const badgeMeta = d.trained ? (d.actualMeta || d.sched) : d.smartMeta;
            const isStretchDone = !d.trained && d.stretched;
            const isPastUntrained = d.isPast && !d.trained && !isStretchDone;
            const isOff = isPastUntrained || badgeMeta.id === 'rest';
            const pillBg = d.trained
              ? '#10b981'
              : isStretchDone
                ? '#14b8a6'
                : !isOff
                  ? `color-mix(in srgb, ${badgeMeta.color} 16%, var(--background))`
                  : 'var(--secondary)';
            const pillColor = (d.trained || isStretchDone)
              ? '#ffffff'
              : !isOff
                ? badgeMeta.color
                : 'var(--muted-foreground)';
            const pillLabel = d.trained
              ? `✓ ${d.doneTag || badgeMeta.doneShort || '練'}`
              : isStretchDone
                ? '✓ 拉筋'
                : isPastUntrained
                  ? (d.missed ? '已休' : '休息')
                  : badgeMeta.short;
            return `
              <button type="button" data-plan-select-day="${d.idx}" class="relative flex flex-col items-center gap-1 px-0.5 py-1 rounded-xl border transition-all ${isSel ? 'border-[var(--accent)] bg-[var(--secondary)]' : d.isToday ? 'border-[var(--accent)]/60 bg-[var(--background)]' : 'border-transparent hover:bg-[var(--background)]'}">
                <span class="text-[10px] font-mono leading-none flex items-center gap-0.5 ${isSel || d.isToday ? 'font-bold text-[var(--foreground)]' : 'text-[var(--muted-foreground)]'}">${d.shortLbl}${d.isToday ? '<span class="w-1.5 h-1.5 rounded-full" style="background:var(--accent)"></span>' : ''}</span>
                <span class="w-full py-1 px-0.5 rounded-lg text-[10px] font-bold leading-none text-center truncate ${isPastUntrained ? 'opacity-60' : ''}" style="background:${pillBg}; color:${pillColor}">
                  ${escapeHtml(pillLabel)}
                </span>
                ${d.adapted ? `<span class="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#f59e0b]" title="${escapeHtml(d.adaptReason)}"></span>` : ''}
              </button>`;
          }).join('')}
        </div>

        ${state.planDayDrawerOpen ? `
          <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2 text-xs fade-in">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="font-bold flex items-center gap-1.5 flex-wrap">
                <span>${selDay.lbl}（${selDay.iso}）</span>
                ${selDay.isToday ? `<span class="px-1.5 py-0.5 rounded text-[10px] bg-[var(--secondary)]">今天</span>` : ''}
                ${selDay.isLocked && !selDay.trained ? `<span class="px-1.5 py-0.5 rounded text-[10px] bg-[var(--secondary)] text-[var(--muted-foreground)]">手動調整</span>` : ''}
                ${selDay.trained ? `<span class="px-1.5 py-0.5 rounded text-[10px] bg-[#10b981] text-white">已完訓 · ${escapeHtml(selDay.actualMuscles.join('、') || selDay.actualMeta?.short || '')}</span>`
                  : selDay.stretched ? `<span class="px-1.5 py-0.5 rounded text-[10px] text-white" style="background:#14b8a6">✓ 已拉筋恢復 · ${selDay.stretchMins}分</span>`
                  : selDay.adapted ? `<span class="px-1.5 py-0.5 rounded text-[10px] bg-[#f59e0b] text-white">智慧調整：${escapeHtml(selDay.smartMeta.label)}</span>`
                  : `<span class="px-1.5 py-0.5 rounded text-[10px] bg-[var(--secondary)] text-[var(--muted-foreground)]">排定：${escapeHtml(selDay.sched.label)}</span>`}
              </div>
              <div class="flex items-center gap-1.5 flex-wrap">
                ${smartWeek.hasAnyAdapt ? `<button id="plan-smart-rebalance" class="px-2 py-1 rounded-lg bg-[#f59e0b] text-white text-[11px] font-semibold">依實練重排</button>` : ''}
                ${isSmartPreset ? `<button type="button" data-smart-schedule-rebuild="1" class="btn-ghost px-2 py-1 rounded-lg text-[11px] font-semibold">↻ 一鍵重建</button>` : ''}
                ${!selDay.trained ? `
                  <select data-split-day="${selDay.idx}" class="px-2 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[11px] font-semibold">
                    ${SPLIT_DAY_OPTIONS.map(opt => `<option value="${opt.id}" ${selDay.schedCode === opt.id ? 'selected' : ''}>${opt.label}</option>`).join('')}
                  </select>
                ` : ''}
                ${selDay.iso <= formatDateISO(new Date()) ? `<button data-plan-quick-backfill="${selDay.iso}" class="px-2 py-1 rounded-lg bg-[#059669] text-white text-[11px] font-semibold hover:opacity-90">${selDay.trained ? '補記' : '30秒補錄'}</button>` : ''}
              </div>
            </div>
            ${selDay.trained ? `
              <div class="space-y-1.5">
                ${selDay.dayLogs.map(log => `
                  <div class="p-2 rounded-lg bg-[var(--card)] border border-[var(--border)] space-y-1">
                    <div class="flex items-center justify-between gap-2 flex-wrap">
                      <span class="font-bold truncate">${escapeHtml(log.title || (log.muscles || []).map(m => MUSCLE_MAP[m]?.name || m).join('＋') || '訓練紀錄')}</span>
                      <div class="flex items-center gap-1.5 shrink-0 font-mono text-[11px] flex-wrap">
                        <span>${log.effectiveSets ?? log.totalSets}組 · ${log.durationMin}分</span>
                        <button type="button" data-save-log-tpl="${log.id}" class="btn-ghost px-1.5 py-0.5 rounded font-sans font-semibold text-[#d97706]">存模版</button>
                        <button data-share-log="${log.id}" class="btn-ghost px-1.5 py-0.5 rounded font-sans font-semibold">圖卡</button>
                        <button data-edit-log="${log.id}" class="btn-ghost px-1.5 py-0.5 rounded font-sans font-semibold">編輯</button>
                        <button data-del-log="${log.id}" class="px-1.5 py-0.5 rounded bg-[#e11d48]/80 hover:bg-[#e11d48] text-white font-sans font-semibold">刪除</button>
                      </div>
                    </div>
                    <div class="text-[var(--muted-foreground)] leading-snug text-[11px]">${(log.items || []).map(it => `${escapeHtml(EX_MAP[it.id]?.name || it.customName || it.id)} (${(it.sets || []).length}組)`).join(' · ')}</div>
                  </div>
                `).join('')}
              </div>
            ` : `
              <div class="text-[var(--muted-foreground)] leading-relaxed text-[11px]">
                ${selDay.adapted ? `${escapeHtml(selDay.adaptReason)}。` : selDay.sched.id === 'rest' ? '此日排定為休息恢復日，可執行 5 分鐘動態暖身或拉筋舒緩。' : `排定目標：${escapeHtml(selDay.sched.label)}；可調整分部或點擊「30秒補錄」。`}
              </div>
            `}
          </div>
        ` : ''}
      </div>

      <!-- Compact Goal & Warmup Row -->
      <div class="pt-1.5 border-t border-[var(--border)]/70 space-y-2">
        <div class="flex items-center justify-between gap-2 text-xs">
          <button id="hero-toggle-goals" class="flex items-center gap-1.5 min-w-0 px-2.5 py-1 rounded-lg bg-[var(--background)] hover:border-[var(--accent)] border border-[var(--border)] transition-colors text-left">
            <span class="w-2 h-2 rounded-full shrink-0" style="background:${activeGoal.color}"></span>
            <span class="font-bold shrink-0">${escapeHtml(activeGoal.name)}</span>
            <span class="text-[var(--muted-foreground)] text-[11px] truncate">${activeGoal.repRange[0]}–${activeGoal.repRange[1]}下 · 休${activeGoal.restSec}s</span>
            <span class="text-[var(--muted-foreground)] shrink-0 transition-transform ${state.goalDrawerOpen ? 'rotate-180' : ''}">${ic('chevDown', 'w-3 h-3')}</span>
          </button>
          <div class="flex items-center gap-1.5 shrink-0">
            ${activeGoal.id === 'custom' ? `<button id="hero-edit-custom-goal" class="btn-ghost px-2 py-1 rounded-lg text-[11px] font-bold">參數</button>` : ''}
            <button data-open-warmup="1" title="課前動態暖身" class="px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 whitespace-nowrap ${hasWarmupToday() ? 'text-white border-[#059669]' : 'bg-[var(--background)] border-[var(--border)] text-[#0d9488]'}" style="${hasWarmupToday() ? 'background:#059669' : ''}">${ic(hasWarmupToday() ? 'check' : 'sparkles', 'w-3 h-3')}${hasWarmupToday() ? '已暖身' : '暖身'}</button>
          </div>
        </div>
        ${state.goalDrawerOpen ? `
          <div class="space-y-1.5 fade-in">
            <div class="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[var(--background)] border border-[var(--border)]">
              ${TRAINING_GOALS.map(g => {
                const gm = g.id === 'custom' ? getActiveGoalMeta('custom') : g;
                const act = activeGoal.id === g.id;
                return `<button data-set-goal="${g.id}" title="${escapeHtml(gm.desc)}" class="py-1.5 px-1.5 rounded-lg text-xs font-bold transition-all text-center truncate ${act ? 'text-white shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}" style="${act ? `background:${g.color}` : ''}">${g.short}</button>`;
              }).join('')}
            </div>
            <div class="text-[11px] text-[var(--muted-foreground)] truncate px-0.5">${escapeHtml(activeGoal.name)}：${escapeHtml(activeGoal.desc)}</div>
          </div>
        ` : ''}
      </div>

      ${hasHealthAlert ? `
        <div class="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-[var(--border)]/70 text-[11px]">
          ${hSnap.bpClass?.high ? `<button data-open-health="1" class="px-2 py-0.5 rounded-lg font-bold bg-[#e11d48]/85 text-white flex items-center gap-1">${ic('shieldAlert', 'w-3 h-3')}血壓 ${hSnap.bpSys}/${hSnap.bpDia} · 避免閉氣發力</button>` : ''}
          ${hSnap.isHighSteps ? `<button data-open-health="1" class="px-2 py-0.5 rounded-lg font-bold bg-[#d97706]/85 text-white flex items-center gap-1">${ic('activity', 'w-3 h-3')}高步數 ${hSnap.steps.toLocaleString()} 步 · 下肢微調</button>` : ''}
        </div>
      ` : ''}

      ${totalSets > 0 ? `<div class="w-full h-1.5 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full transition-all duration-300" style="width:${pct}%; background:${pct === 100 ? '#10b981' : '#38bdf8'}"></div></div>` : ''}
    </section>
  `;
}

// =========================================================================
// TAB 2 (DEDICATED PAGE): WEEKLY SPLIT + MESOCYCLE + INJURY SHIELD + 24 TEMPLATES
// =========================================================================

function matchSearchTokens(hay, qRaw) {
  const tokens = qRaw.split(/\s+/).filter(Boolean);
  return tokens.every(tok => {
    if (hay.includes(tok)) return true;
    const isAscii = /^[\x00-\x7F]+$/.test(tok);
    // Avoid 1-char ASCII tokens exploding across unrelated synonym groups (e.g. "d" matching "deadlift" & "treadmill")
    if (isAscii && tok.length < 2) return false;
    for (const grp of SEARCH_SYNONYM_GROUPS) {
      const hitGrp = grp.some(w => {
        if (w === tok) return true;
        if (tok.length >= 2 && (w.includes(tok) || tok.includes(w))) return true;
        return false;
      });
      if (hitGrp && grp.some(w => hay.includes(w))) return true;
    }
    return false;
  });
}

function computeTrainCatalogData() {
  const anchor = getAnchorExercise();
  const queueIds = state.queue.map(q => q.id);
  const wholeSug = getWholeSessionSuggestions(state.queue, anchor, state.filterEquip);
  const antIds = new Set(wholeSug.antagonist.map(a => a.ex.id));
  const surIds = new Set(wholeSug.surrounding.map(a => a.ex.id));
  const mulIds = new Set(wholeSug.multiAngle.map(a => a.ex.id));
  const forbIds = new Set(wholeSug.forbidden.map(f => f.ex.id));

  const qRaw = (state.searchQuery || '').trim().toLowerCase();
  const isSearching = qRaw.length > 0;
  const useGlobal = (isSearching && state.globalSearch) || (state.conceptFilter && state.conceptFilter !== 'all');
  const activeGymName = state.activeGym || '';
  const activeGymPreset = getGymPreset(activeGymName);
  const applyGymFilter = Boolean(activeGymName && state.gymOnlyFilter);

  const matchExercise = (ex, respectGymFilter) => {
    // When actively searching, bypass hidden favorites/concept filters so queries like "deadlift" are never silently hidden
    if (!isSearching) {
      if (state.onlyFavorites && !state.favorites.includes(ex.id)) return false;
      if (state.conceptFilter === 'antagonist' && !antIds.has(ex.id)) return false;
      if (state.conceptFilter === 'surrounding' && !surIds.has(ex.id)) return false;
      if (state.conceptFilter === 'multiAngle' && !mulIds.has(ex.id)) return false;
      if (state.conceptFilter === 'forbidden' && !forbIds.has(ex.id)) return false;
    }
    if (respectGymFilter && !isExerciseAvailableAtGym(ex, activeGymName)) return false;
    if (!useGlobal) {
      if (state.filterEquip !== 'all' && ex.equipment !== state.filterEquip) return false;
      if (state.filterMuscle !== 'all' && ex.muscle !== state.filterMuscle && !(Array.isArray(ex.altMuscles) && ex.altMuscles.includes(state.filterMuscle))) return false;
    }
    if (qRaw) {
      const gymMachines = activeGymName ? getGymMachinesForExercise(ex.id, activeGymName) : [];
      const savedVars = getVariantsForExercise(ex.id);
      const hay = [
        ex.name, ex.en, ex.id, ex.energySystem || '',
        MUSCLE_MAP[ex.muscle]?.name || '',
        EQUIP_MAP[ex.equipment]?.name || '', EQUIP_MAP[ex.equipment]?.en || '',
        ...(ex.primaryMuscles || []), ...(ex.secondaryMuscles || []),
        ...gymMachines.map(m => `${m.brand} ${m.name} ${m.cat}`),
        ...savedVars.map(v => `${v.gym} ${v.brand}`),
        getExerciseNote(ex.id)
      ].join(' ').toLowerCase();
      return matchSearchTokens(hay, qRaw);
    }
    return true;
  };

  let filtered = EXERCISES.filter(ex => matchExercise(ex, applyGymFilter));
  let hiddenByGymCount = 0;
  if (applyGymFilter && isSearching) {
    const allMatches = EXERCISES.filter(ex => matchExercise(ex, false));
    hiddenByGymCount = Math.max(0, allMatches.length - filtered.length);
  }

  const annotated = filtered.map(ex => {
    const inQueue = queueIds.includes(ex.id);
    const forbidden = checkWholeSessionConflict(state.queue, ex, anchor);
    const caution = (!inQueue && !forbidden) ? checkSessionCaution(state.queue, ex) : null;
    const conceptBadge = (!inQueue && !forbidden)
      ? (antIds.has(ex.id) ? { label: '拮抗肌超級組', icon: 'refresh', color: '#0284c7' }
        : surIds.has(ex.id) ? { label: '周圍肌穩定', icon: 'shield', color: '#059669' }
        : mulIds.has(ex.id) ? { label: '多角度強化', icon: 'layers', color: '#4f46e5' } : null)
      : null;
    const gymMachines = activeGymName ? getGymMachinesForExercise(ex.id, activeGymName) : [];
    // Direct name/en match priority when searching
    const directHit = qRaw ? (String(ex.name || '').toLowerCase().includes(qRaw) || String(ex.en || '').toLowerCase().includes(qRaw)) : false;
    return { ex, inQueue, forbidden, caution, conceptBadge, gymMachines, directHit };
  }).filter(x => isSearching || state.showForbidden || state.conceptFilter === 'forbidden' || !x.forbidden)
    .sort((a, b) => {
      if (qRaw && a.directHit !== b.directHit) return a.directHit ? -1 : 1;
      const sa = a.forbidden ? 3 : a.conceptBadge ? 0 : (a.gymMachines.length > 0 ? 0.5 : 1);
      const sb = b.forbidden ? 3 : b.conceptBadge ? 0 : (b.gymMachines.length > 0 ? 0.5 : 1);
      if (sa !== sb) return sa - sb;
      const ca = a.ex.type === 'compound' ? 0 : 1;
      const cb = b.ex.type === 'compound' ? 0 : 1;
      return ca - cb;
    });

  const baseLim = state.filterMuscle !== 'all' ? 20 : 10;
  const trainLim = isSearching ? Math.max(24, state.trainShowLimit || 24) : Math.max(baseLim, state.trainShowLimit || baseLim);
  const shownAnnotated = annotated.slice(0, trainLim);
  return { anchor, queueIds, wholeSug, qRaw, isSearching, useGlobal, activeGymName, activeGymPreset, applyGymFilter, hiddenByGymCount, annotated, trainLim, shownAnnotated };
}

function renderTrainCatalogResultsHTML(data) {
  const { annotated, trainLim, shownAnnotated, qRaw, activeGymName, activeGymPreset, applyGymFilter, hiddenByGymCount } = data;
  return `
    <div class="flex items-center justify-between px-1 text-xs text-[var(--muted-foreground)]">
      <span>顯示 <strong class="text-[var(--foreground)] font-mono">${shownAnnotated.length}</strong> / ${annotated.length} 個動作${applyGymFilter ? `（${escapeHtml(activeGymPreset?.shortName || activeGymName)}）` : ''}</span>
      <label class="flex items-center gap-1.5 cursor-pointer select-none"><input id="toggle-forbidden" type="checkbox" ${state.showForbidden ? 'checked' : ''} class="accent-[#2563eb]" /><span>顯示禁止動作</span></label>
    </div>

    ${annotated.length === 0 ? `
      <div class="surface-card rounded-2xl p-8 text-center space-y-2.5">
        <div class="font-bold text-sm">找不到符合「${escapeHtml(qRaw || '目前篩選')}」的動作</div>
        ${hiddenByGymCount > 0 ? `<p class="text-xs text-[var(--muted-foreground)]">全部場館共有 ${hiddenByGymCount} 個相關動作，但「${escapeHtml(activeGymPreset?.shortName || activeGymName)}」未配備該器械。</p>` : ''}
        <div class="flex items-center justify-center gap-2 flex-wrap">
          ${hiddenByGymCount > 0 ? `<button id="show-all-gym-search-btn" class="px-4 py-2 rounded-xl text-white text-xs font-semibold" style="background:#059669">搜尋全部場館 (${hiddenByGymCount})</button>` : ''}
          <button id="reset-filters-btn" class="px-4 py-2 rounded-xl text-white text-xs font-semibold" style="background:var(--accent)">顯示全部動作</button>
        </div>
      </div>
    ` : `
      ${hiddenByGymCount > 0 ? `
        <div class="px-3 py-1.5 rounded-xl border border-[var(--border)] bg-[var(--card)] flex items-center justify-between gap-2 text-xs">
          <span class="text-[var(--muted-foreground)]">已隱藏 ${hiddenByGymCount} 個「${escapeHtml(activeGymPreset?.shortName || activeGymName)}」未配備之動作</span>
          <button id="show-all-gym-search-btn" class="font-bold hover:underline shrink-0" style="color:var(--accent)">顯示全部</button>
        </div>
      ` : ''}
      <div class="grid sm:grid-cols-2 gap-2.5">
        ${shownAnnotated.map(({ ex, inQueue, forbidden, caution, conceptBadge, gymMachines }) => {
          const m = MUSCLE_MAP[ex.muscle], eq = EQUIP_MAP[ex.equipment];
          const mCol = typeof getMuscleBadgeColor === 'function' ? getMuscleBadgeColor(m) : m.color;
          const isGrowLabTheme = state.theme === 'growlab' || state.theme === 'growlab-day';
          const isFav = state.favorites.includes(ex.id);
          const machineLabel = gymMachines.length
            ? (gymMachines.length === 1 ? `${gymMachines[0].brand} ${gymMachines[0].name}` : `${gymMachines[0].brand} 等 ${gymMachines.length} 台機`)
            : '';
          const qPos = inQueue ? (state.queue.findIndex(q => q.id === ex.id) + 1) : 0;
          return `
            <article class="surface-card ex-card rounded-2xl p-2.5 flex flex-col justify-between gap-2 min-w-0 overflow-hidden transition-all ${forbidden ? 'forbidden-card' : 'hover:shadow-md'}" style="border-left: 3.5px solid ${forbidden ? '#94a3b8' : inQueue ? '#059669' : mCol}">
              <div class="flex gap-2.5 items-center">
                <button data-inspect="${ex.id}" class="relative w-16 h-14 rounded-xl pose-stage border border-[var(--border)] shrink-0 overflow-hidden hover:opacity-95" title="點擊查看教學與解剖圖">
                  ${renderItemThumbHTML(ex.id, ex.pose, 0.72, ex.equipment, forbidden ? '#64748b' : mCol, Boolean(ex.isCustom))}
                  ${qPos > 0 ? `<span class="absolute top-1 w-5 h-5 rounded-full text-[11px] font-extrabold font-mono text-white flex items-center justify-center shadow" style="left:4px;background:#059669">${qPos}</span>` : ''}
                </button>
                <div class="min-w-0 flex-1 space-y-0.5">
                  <div class="flex items-start justify-between gap-1">
                    <button data-inspect="${ex.id}" class="text-xs sm:text-sm font-bold text-left leading-snug line-clamp-1 hover:underline">${escapeHtml(ex.name)}</button>
                    <button data-fav="${ex.id}" class="p-0.5 shrink-0 ${isFav ? 'text-[#d97706]' : 'text-[var(--muted-foreground)] hover:text-[#d97706]'}">${ic('star', 'w-3.5 h-3.5', isFav ? 'currentColor' : 'none')}</button>
                  </div>
                  ${ex.en ? `<div class="text-[11px] text-[var(--muted-foreground)] truncate leading-tight">${escapeHtml(ex.en)}</div>` : ''}
                  <div class="flex items-center gap-1 flex-wrap pt-0.5">
                    <span class="px-1.5 py-0.5 rounded text-[11px] font-semibold" style="background:color-mix(in srgb, ${mCol} 14%, transparent); color:${mCol}">${m.name}</span>
                    <span class="px-1.5 py-0.5 rounded text-[11px] font-medium" style="${isGrowLabTheme ? 'background:var(--secondary); color:var(--muted-foreground)' : `background:color-mix(in srgb, ${eq.color} 13%, transparent); color:${eq.color}`}">${eq.name}</span>
                    ${conceptBadge ? `<span class="text-[11px] font-semibold" style="color:${conceptBadge.color}">· ${conceptBadge.label}</span>` : ''}
                  </div>
                  ${machineLabel ? `<div class="text-[11px] font-semibold truncate text-[#059669] flex items-center gap-1">${ic('building', 'w-3 h-3 shrink-0')}<span class="truncate">${escapeHtml(machineLabel)}</span></div>` : ''}
                </div>
                ${forbidden ? `<button data-add="${ex.id}" class="px-2 py-1.5 rounded-lg border border-[#e11d48]/50 text-[#e11d48] text-xs font-semibold shrink-0">原因</button>`
                  : inQueue ? `<span class="px-2 py-1.5 rounded-lg text-xs font-bold font-mono text-[#059669] shrink-0" style="background:color-mix(in srgb, #059669 12%, transparent)">#${qPos}</span>`
                  : `<button data-add="${ex.id}" class="px-2.5 py-1.5 rounded-lg text-white text-xs font-semibold shrink-0 flex items-center gap-0.5 hover:opacity-90" style="background:var(--accent)">${ic('plus', 'w-3.5 h-3.5')}加入</button>`}
              </div>
              ${forbidden ? `<div class="px-2 py-1 rounded-lg text-[11px] text-[#e11d48] leading-snug" style="background:color-mix(in srgb, #e11d48 8%, transparent)"><strong>${escapeHtml(forbidden.title)}：</strong>${escapeHtml(forbidden.reason)}</div>`
                : caution ? `<div class="px-2 py-1 rounded-lg text-[11px] text-[#b45309] leading-snug" style="background:color-mix(in srgb, #d97706 9%, transparent)">${escapeHtml(caution)}</div>` : ''}
            </article>`;
        }).join('')}
      </div>
      ${annotated.length > trainLim ? `<button id="train-load-more" class="w-full py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-xs font-bold text-[var(--muted-foreground)] hover:text-[var(--foreground)]">顯示更多動作（還有 ${annotated.length - trainLim} 個）</button>` : ''}
    `}
  `;
}

function bindTrainCatalogResultEvents() {
  const box = document.getElementById('train-catalog-results');
  if (!box) return;
  const moreExBtn = box.querySelector('#train-load-more');
  if (moreExBtn) moreExBtn.onclick = () => { state.trainShowLimit = (state.trainShowLimit || 10) + 16; updateTrainCatalogResultsOnly(); };
  const tForb = box.querySelector('#toggle-forbidden');
  if (tForb) tForb.onchange = (e) => { state.showForbidden = e.target.checked; updateTrainCatalogResultsOnly(); };
  const rst = box.querySelector('#reset-filters-btn');
  if (rst) rst.onclick = () => { state.filterEquip = 'all'; state.filterMuscle = 'all'; state.searchQuery = ''; state.onlyFavorites = false; state.conceptFilter = 'all'; state.trainShowLimit = 10; render(); };
  const showAllGym = box.querySelector('#show-all-gym-search-btn');
  if (showAllGym) showAllGym.onclick = () => { state.gymOnlyFilter = false; render(); };
  box.querySelectorAll('[data-add]').forEach(b => b.onclick = () => addToQueue(b.dataset.add));
  box.querySelectorAll('[data-fav]').forEach(b => b.onclick = () => toggleFavorite(b.dataset.fav));
  box.querySelectorAll('[data-inspect]').forEach(b => b.onclick = () => openExerciseDetailModal(b.dataset.inspect));
}

function updateTrainCatalogResultsOnly() {
  const box = document.getElementById('train-catalog-results');
  if (!box) return;
  const data = computeTrainCatalogData();
  box.innerHTML = renderTrainCatalogResultsHTML(data);
  bindTrainCatalogResultEvents();
  const clearBtn = document.getElementById('quick-clear-filters');
  const hasAny = state.filterEquip !== 'all' || state.filterMuscle !== 'all' || (state.searchQuery || '').trim() || state.onlyFavorites || state.conceptFilter !== 'all';
  if (clearBtn) clearBtn.classList.toggle('hidden', !hasAny);
}

function renderTrainJointShieldBar(prof, wholeSug, anchor, showConceptFilters = false) {
  const joints = prof?.joints || [];
  const redCnt = joints.filter(j => j.overloaded).length;
  const yelCnt = joints.filter(j => !j.overloaded && (j.softOverloaded || j.pct >= 75)).length;
  const shCnt = (state.injuryShields || []).length;
  const statusColor = redCnt > 0 ? '#e11d48' : yelCnt > 0 ? '#d97706' : '#059669';
  const statusText = state.queue.length === 0
    ? '關節監控待命'
    : redCnt > 0 ? `紅鎖 ${redCnt} 關節`
    : yelCnt > 0 ? `黃燈 ${yelCnt} 關節`
    : `5 關節安全 (${prof.totalEffectiveSets}組)`;
  const isOpen = Boolean(state.jointBarOpen);

  return `
    <section class="surface-card rounded-2xl overflow-hidden" style="border-left: 3px solid ${redCnt > 0 ? '#e11d48' : shCnt > 0 ? '#f59e0b' : 'var(--accent)'}">
      <button type="button" data-toggle-joint-bar="1" class="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[var(--secondary)]/40 transition-colors">
        <div class="flex items-center gap-2 min-w-0 flex-wrap text-xs">
          <span class="w-2 h-2 rounded-full shrink-0" style="background:${statusColor}"></span>
          <span class="font-bold whitespace-nowrap">整套監控</span>
          <span class="font-mono font-semibold" style="color:${statusColor}">${statusText}</span>
          <span class="px-1.5 py-0.5 rounded-md text-[11px] font-bold whitespace-nowrap ${shCnt > 0 ? 'text-white' : 'bg-[var(--secondary)] text-[var(--muted-foreground)]'}" style="${shCnt > 0 ? 'background:#e11d48' : ''}">護盾 ${shCnt > 0 ? shCnt : '關'}</span>
        </div>
        <span class="text-xs text-[var(--muted-foreground)] flex items-center gap-1 shrink-0 whitespace-nowrap">
          <span>${isOpen ? '收起護盾' : '護盾/篩選'}</span>
          <span class="transition-transform ${isOpen ? 'rotate-180' : ''}">${ic('chevDown', 'w-3.5 h-3.5')}</span>
        </span>
      </button>

      ${state.queue.length > 0 ? `
        <div class="px-3.5 py-2 border-t border-[var(--border)]/60">
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
            ${joints.map(j => {
              const tierLbl = j.overloaded ? '紅鎖' : (j.softOverloaded || j.pct >= 75) ? '黃燈' : '';
              return `
              <button type="button" data-joint-detail="${j.id}" title="點擊查看 ${j.name} 負荷明細與三級規則" class="text-left p-1.5 rounded-xl bg-[var(--background)] border hover:border-[var(--accent)] transition-colors ${j.overloaded ? 'border-[#e11d48]' : (j.softOverloaded || j.pct >= 75) ? 'border-[#d97706]' : 'border-[var(--border)]'} space-y-1">
                <div class="flex items-center justify-between gap-1 text-[11px]"><span class="font-semibold truncate">${j.name}</span><span class="font-mono font-bold shrink-0 ${j.overloaded ? 'text-[#e11d48]' : (j.softOverloaded || j.pct >= 75) ? 'text-[#d97706]' : ''}">${j.sets}/${j.cap}${tierLbl ? ` ${tierLbl}` : ''}</span></div>
                <div class="w-full h-1 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full transition-all" style="width:${j.pct}%; background:${j.overloaded ? '#e11d48' : (j.softOverloaded || j.pct >= 75) ? '#d97706' : j.color}"></div></div>
              </button>`;
            }).join('')}
          </div>
        </div>
      ` : ''}

      ${isOpen ? `
        <div class="p-3.5 border-t border-[var(--border)]/70 space-y-2.5 fade-in">
          ${state.queue.length === 0 ? `<div class="text-[11px] text-[var(--muted-foreground)]">加入動作後將即時顯示脊椎、肩前、肘關節、握力與膝蓋 5 關節安全上限（可在「設定 → 個人資料」自訂個人上限）。</div>` : ''}

          <!-- 1-Tap 5 Injury Shields -->
          <div class="space-y-1.5 pt-1 border-t border-[var(--border)]/60">
            <div class="flex items-center justify-between gap-2 text-[11px]">
              <span class="font-bold text-[var(--muted-foreground)] flex items-center gap-1">${ic('shieldAlert', 'w-3 h-3 text-[#e11d48]')}傷痛保護護盾（一鍵排除高風險動作）</span>
              ${shCnt > 0 ? `<button type="button" data-clear-injuries="1" class="text-[#e11d48] font-semibold hover:underline">全部解除</button>` : ''}
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${INJURY_SHIELDS.map(sh => {
                const on = state.injuryShields.includes(sh.id);
                return `<button type="button" data-injury-toggle="${sh.id}" title="${escapeHtml(sh.desc)}" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all ${on ? 'text-white shadow-sm' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}" style="${on ? `background:${sh.color}; border-color:${sh.color}` : ''}">${on ? '✓ ' : ''}${sh.name}</button>`;
              }).join('')}
            </div>
          </div>

          ${showConceptFilters && (state.queue.length > 0 || anchor) ? `
            <div class="flex flex-wrap gap-1 pt-1 border-t border-[var(--border)]/60">
              ${[
                { id: 'all', label: '全部', icon: 'layers', color: '#475569' },
                { id: 'antagonist', label: `拮抗 (${wholeSug.antagonist.length})`, icon: 'refresh', color: '#0284c7' },
                { id: 'surrounding', label: `穩定 (${wholeSug.surrounding.length})`, icon: 'shield', color: '#059669' },
                { id: 'multiAngle', label: `多角 (${wholeSug.multiAngle.length})`, icon: 'target', color: '#4f46e5' },
                { id: 'forbidden', label: `禁止 (${wholeSug.forbidden.length})`, icon: 'ban', color: '#e11d48' }
              ].map(cf => {
                const act = state.conceptFilter === cf.id;
                return `<button data-concept-filter="${cf.id}" class="px-2 py-1 rounded-lg text-[11px] font-semibold border flex items-center gap-1 transition-all ${act ? 'text-white shadow-sm' : 'bg-[var(--background)] border-[var(--border)]'}" style="${act ? `background:${cf.color}; border-color:${cf.color}` : ''}">${ic(cf.icon, 'w-3 h-3')}${cf.label}</button>`;
              }).join('')}
              ${state.queue.length === 0 && anchor ? `<button id="clear-anchor-btn" style="margin-left:auto" class="text-[11px] text-[var(--muted-foreground)] hover:text-[#e11d48]">清除基準</button>` : ''}
            </div>
          ` : ''}
        </div>
      ` : ''}
    </section>
  `;
}

function renderTrainSmartRecommendationHTML() {
  const isTemplateMode = state.smartRecMode === 'template';
  const isOpen = Boolean(state.smartRecOpen);

  if (!isTemplateMode && typeof buildDynamicSmartWorkout === 'function') {
    const dyn = buildDynamicSmartWorkout(state.smartDynSeed || 0);
    const barColor = dyn.trainedToday ? '#059669' : 'var(--accent)';
    return `
      <section class="surface-card rounded-2xl overflow-hidden" style="border-left: 3px solid ${barColor}">
        <div class="px-3.5 py-2.5 flex items-center justify-between gap-2">
          <button type="button" data-toggle-smart-rec="1" class="flex-1 min-w-0 flex items-center gap-2 text-left text-xs">
            <span class="shrink-0" style="color:${barColor}">${ic(dyn.trainedToday ? 'check' : 'sparkles', 'w-3.5 h-3.5')}</span>
            <span class="font-bold truncate">
              ${dyn.trainedToday
                ? `今日已完訓（${escapeHtml(dyn.todayMuscleNames.join('、') || '已完成')}）· 建議放鬆拉筋`
                : `今日滿血：${escapeHtml(dyn.readyNames.join('、'))} · 智慧組課 (${dyn.totalSets}組)`}
            </span>
          </button>
          <div class="flex items-center gap-1.5 shrink-0">
            ${dyn.trainedToday ? `<button type="button" data-mob-tab="stretch" class="px-2 py-1 rounded-lg text-[11px] font-bold text-white" style="background:#059669">去拉筋</button>` : ''}
            <button type="button" data-toggle-smart-rec="1" class="text-xs text-[var(--muted-foreground)] flex items-center gap-0.5 whitespace-nowrap">
              <span>${isOpen ? '收起' : '展開'}</span>
              <span class="transition-transform ${isOpen ? 'rotate-180' : ''}">${ic('chevDown', 'w-3.5 h-3.5')}</span>
            </button>
          </div>
        </div>
        ${isOpen ? `
          <div class="p-3.5 border-t border-[var(--border)]/70 space-y-2.5 fade-in">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="text-xs sm:text-sm font-bold">${escapeHtml(dyn.title)}</div>
                <p class="text-[11px] text-[var(--muted-foreground)] mt-0.5 leading-relaxed">${escapeHtml(dyn.reason)}</p>
              </div>
              <button type="button" data-smart-dyn-reroll="1" class="btn-ghost px-2.5 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1 shrink-0 whitespace-nowrap">${ic('refresh', 'w-3 h-3')}換一組</button>
            </div>
            <div class="grid sm:grid-cols-2 gap-1.5">
              ${dyn.items.map((it, idx) => {
                const eq = EQUIP_MAP[it.ex.equipment];
                const m = MUSCLE_MAP[it.ex.muscle];
                return `
                  <div class="px-2.5 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-2 text-xs">
                    <div class="min-w-0 flex items-center gap-1.5">
                      <span class="w-4 h-4 rounded text-[10px] font-mono font-bold text-white flex items-center justify-center shrink-0" style="background:${m?.color || '#475569'}">${idx + 1}</span>
                      <span class="font-bold truncate">${escapeHtml(it.ex.name)}</span>
                    </div>
                    <span class="font-mono text-[11px] text-[var(--muted-foreground)] shrink-0">${eq?.name || ''} · ${it.sets}組</span>
                  </div>`;
              }).join('')}
            </div>
            <button type="button" data-smart-dyn-apply="1" class="w-full py-2.5 px-3 rounded-xl text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 hover:opacity-95 shadow-sm" style="background:var(--accent)">${ic('play', 'w-4 h-4')}一鍵套用動態課表（${dyn.items.length} 動作 · ${dyn.totalSets} 組）</button>
          </div>
        ` : ''}
      </section>`;
  }

  const rec = getSmartDayRecommendations(state.smartPickTodayId || null);
  const activeToday = rec.todayChoices.find(c => c.tpl.id === rec.chosenTodayId) || rec.todayChoices[0];
  if (!activeToday) return '';
  const effIds = activeToday.adaptedIds || activeToday.tpl.ids || [];
  const activePreset = getGymPreset(state.activeGym);
  const previewItems = effIds.slice(0, 5).map(id => {
    const ex = EX_MAP[id]; if (!ex) return null;
    const gm = state.activeGym ? getGymMachinesForExercise(id, state.activeGym) : [];
    return { name: ex.name, brand: gm.length ? gm[0].brand : '' };
  }).filter(Boolean);

  return `
    <section class="surface-card rounded-2xl overflow-hidden" style="border-left: 3px solid var(--accent)">
      <button type="button" data-toggle-smart-rec="1" class="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left text-xs">
        <span class="flex items-center gap-2 min-w-0">
          <span class="shrink-0" style="color:var(--accent)">${ic('sparkles', 'w-3.5 h-3.5')}</span>
          <span class="font-bold truncate">推薦範本：${escapeHtml(activeToday.tpl.name)}（恢復 ${activeToday.avgRec}%）</span>
        </span>
        <span class="text-[var(--muted-foreground)] flex items-center gap-0.5 shrink-0 whitespace-nowrap">
          <span>${isOpen ? '收起' : '展開'}</span>
          <span class="transition-transform ${isOpen ? 'rotate-180' : ''}">${ic('chevDown', 'w-3.5 h-3.5')}</span>
        </span>
      </button>
      ${isOpen ? `
        <div class="p-3.5 border-t border-[var(--border)]/70 space-y-2.5 fade-in">
          ${state.activeGym ? `
            <div class="px-2.5 py-1 rounded-xl text-[11px] font-semibold flex flex-wrap items-center justify-between gap-1 text-[#059669]" style="background:color-mix(in srgb, #059669 10%, var(--background)); border:1px solid color-mix(in srgb, #059669 30%, transparent)">
              <span class="flex items-center gap-1 truncate">${ic('building', 'w-3 h-3 shrink-0')}${escapeHtml(activePreset?.shortName || state.activeGym)}</span>
              <span>${activeToday.gymAdapt?.adaptedCount ? `已適配 ${activeToday.gymAdapt.adaptedCount} 項` : '100% 符合場館器械'}</span>
            </div>
          ` : ''}
          ${rec.neglectedBanner ? `
            <div class="px-2.5 py-1 rounded-xl text-[11px] font-semibold flex items-center gap-1.5 text-[#b45309]" style="background:color-mix(in srgb, #f59e0b 14%, var(--background)); border:1px solid color-mix(in srgb, #f59e0b 35%, transparent)">
              ${ic('alert', 'w-3.5 h-3.5 shrink-0')}<span>${escapeHtml(rec.neglectedBanner)}</span>
            </div>
          ` : ''}
          <div class="grid grid-cols-3 gap-2">
            ${rec.todayChoices.map((c, idx) => {
              const sel = c.tpl.id === activeToday.tpl.id;
              const badge = idx === 0 ? '今日首選' : idx === 1 ? '肌力替換' : '有氧輕量';
              const cCol = c.tpl.color || (idx === 0 ? '#2563eb' : idx === 1 ? '#7c3aed' : '#059669');
              return `<button type="button" data-smart-today-pick="${c.tpl.id}" class="p-2.5 rounded-xl border text-left transition-all ${sel ? 'shadow-md' : 'bg-[var(--card)] border-[var(--border)] opacity-80 hover:opacity-100'}" style="${sel ? `background:color-mix(in srgb, ${cCol} 14%, var(--card)); border-color:${cCol}; border-width:2px` : ''}">
                <div class="flex items-center justify-between gap-1 text-[10px] font-bold">
                  <span class="flex items-center gap-1" style="color:${cCol}">${sel ? '✓ ' : ''}${badge}</span>
                  <span class="font-mono text-[var(--muted-foreground)]">${c.avgRec}%</span>
                </div>
                <div class="text-xs font-bold leading-snug line-clamp-2 mt-1 text-[var(--foreground)]">${escapeHtml(c.tpl.name)}</div>
              </button>`;
            }).join('')}
          </div>
          <div class="rounded-xl p-2.5 bg-[var(--secondary)]/60 border border-[var(--border)]/60 space-y-1">
            <div class="text-[11px] font-semibold text-[var(--muted-foreground)]">本課表包含 ${effIds.length} 項動作：</div>
            <div class="text-xs font-medium text-[var(--foreground)] leading-relaxed">
              ${previewItems.map(p => escapeHtml(p.name)).join(' · ')}${effIds.length > 5 ? ` <span class="text-[var(--muted-foreground)] font-normal">等共 ${effIds.length} 項</span>` : ''}
            </div>
          </div>
          <button type="button" data-smart-load-today="${activeToday.tpl.id}" class="w-full py-2.5 px-3 rounded-xl text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 hover:opacity-95 shadow-sm" style="background:var(--accent)">${ic('play', 'w-4 h-4')}一鍵套用：${escapeHtml(activeToday.tpl.name)}</button>
        </div>
      ` : ''}
    </section>`;
}

function renderTrainTab() {
  const data = computeTrainCatalogData();
  const { anchor, queueIds, wholeSug, qRaw, useGlobal, activeGymName, activeGymPreset } = data;
  const prof = wholeSug.profile;
  const hasFilterActive = state.filterEquip !== 'all' || state.filterMuscle !== 'all' || qRaw || state.onlyFavorites || state.conceptFilter !== 'all';
  const recentFavs = getRecentFrequentExercises(6);
  const ctaFg = (state.theme === 'growlab' || state.theme === 'growlab-day') ? '#141416' : '#ffffff';

  return `
    <div class="space-y-3">
      ${renderTrainFocusStrip()}

      <!-- MOBILE-FIRST (<1024px): Elevated Primary CTA + Single-Column Flow -->
      <div class="lg:hidden space-y-3">
        <div class="flex items-center gap-2">
          <button type="button" data-open-picker="exercises" class="flex-1 h-12 px-4 rounded-2xl text-sm font-extrabold flex items-center justify-center gap-2 shadow-lg hover:opacity-95 transition-all" style="background:var(--accent); color:${ctaFg}">
            ${ic('plus', 'w-4 h-4')}<span>選動作 (${EXERCISES.length})</span>
          </button>
          <button type="button" data-open-picker="templates" class="h-12 px-3.5 rounded-2xl surface-card text-xs font-bold flex items-center justify-center gap-1 border border-[var(--border)] shrink-0 hover:opacity-95 transition-all">
            ${ic('layers', 'w-3.5 h-3.5')}<span>課表</span>
          </button>
          <button type="button" id="train-open-interval-mob" title="間歇計時器" class="h-12 px-3 rounded-2xl surface-card text-xs font-bold flex items-center justify-center border border-[var(--border)] shrink-0" style="color:var(--accent)">
            ${ic('clock', 'w-4 h-4')}
          </button>
        </div>

        ${renderTrainJointShieldBar(prof, wholeSug, anchor, false)}

        ${state.queue.length === 0 ? `
          ${renderTrainSmartRecommendationHTML()}
          ${recentFavs.length > 0 ? `
            <section class="surface-card rounded-2xl p-3 space-y-2">
              <div class="text-xs font-bold text-[var(--muted-foreground)]">常練快選（點擊直接加入今日日誌）</div>
              <div class="flex flex-wrap gap-1.5">
                ${recentFavs.map(ex => `<button data-add="${ex.id}" class="px-2.5 py-1.5 rounded-xl border bg-[var(--background)] border-[var(--border)] hover:border-[var(--accent)] text-xs font-semibold">+ ${escapeHtml(ex.name)}</button>`).join('')}
              </div>
            </section>
          ` : ''}
        ` : `
          <div class="min-w-0">${renderQueuePanelHTML(false)}</div>
        `}
      </div>

      <!-- DESKTOP (>=1024px): 2-Column Catalog + Sticky Queue -->
      <div class="hidden lg:block">
      <div class="grid lg:grid-cols-12 gap-5 items-start">
        <div class="lg:col-span-7 xl:col-span-7 min-w-0 space-y-3">
          ${state.queue.length === 0 ? renderTrainSmartRecommendationHTML() : ''}
          ${renderTrainJointShieldBar(prof, wholeSug, anchor, true)}

          <section class="surface-card rounded-2xl p-3 space-y-2">
            <!-- Row 0: Search + Dual-Column Picker + Fav (+ Reset) -->
            <div class="flex items-center gap-1.5">
              <div class="relative flex-1 min-w-0">
                <span class="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]">${ic('search', 'w-4 h-4')}</span>
                <input id="ex-search" type="search" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" value="${escapeHtml(state.searchQuery)}" placeholder="搜尋中英動作、器械品牌（如 deadlift / TechnoGym）..." class="w-full h-9 pl-8 pr-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs sm:text-sm" />
              </div>
              <button type="button" data-open-picker="exercises" title="開啟全螢幕雙欄快選與課表庫" class="h-9 px-2.5 rounded-xl text-xs font-bold text-white shrink-0 flex items-center gap-1 whitespace-nowrap" style="background:var(--accent)">${ic('layers', 'w-3.5 h-3.5')}雙欄快選</button>
              <button id="toggle-fav-only" title="只看收藏動作" class="h-9 px-2.5 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1 shrink-0 ${state.onlyFavorites ? 'border-[#d97706] text-[#d97706]' : 'btn-ghost'}" style="${state.onlyFavorites ? 'background:color-mix(in srgb, #d97706 12%, transparent)' : ''}">${ic('star', 'w-3.5 h-3.5', state.onlyFavorites ? 'currentColor' : 'none')}</button>
              <button id="quick-clear-filters" title="重設所有篩選" class="h-9 px-2 rounded-xl text-xs font-semibold btn-ghost shrink-0 ${hasFilterActive ? '' : 'hidden'}">重設</button>
            </div>

            ${activeGymName ? `
              <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-xs border ${state.gymOnlyFilter ? 'border-[#059669]/45 text-[#059669]' : 'border-[var(--border)] text-[var(--muted-foreground)]'}" style="${state.gymOnlyFilter ? 'background:color-mix(in srgb, #059669 8%, var(--background))' : 'background:var(--background)'}">
                <span class="font-semibold flex items-center gap-1.5 truncate">${ic('building', 'w-3.5 h-3.5 shrink-0')}<span class="truncate">所在場館：${escapeHtml(activeGymPreset?.name || activeGymName)}</span></span>
                <button id="toggle-gym-only-filter" class="px-2 py-0.5 rounded-lg text-[11px] font-bold border shrink-0 transition-colors ${state.gymOnlyFilter ? 'text-white border-[#059669]' : 'btn-ghost'}" style="${state.gymOnlyFilter ? 'background:#059669' : ''}">${state.gymOnlyFilter ? '僅看場館器械：開' : '僅看場館器械：關'}</button>
              </div>
            ` : ''}

            <!-- Filter Row 1 (6 cols, uniform h-9): 全部 / 胸 / 背 / 肩 / 手臂 / 腿臀 -->
            <div class="grid grid-cols-6 gap-1.5">
              ${MUSCLES.slice(0, 6).map(m => {
                const act = state.filterMuscle === m.id && !useGlobal;
                const mc = typeof getMuscleBadgeColor === 'function' ? getMuscleBadgeColor(m) : m.color;
                const actFg = (mc === '#ffb300' || mc === '#e2ff00') ? '#141416' : '#ffffff';
                return `<button data-muscle="${m.id}" class="muscle-btn h-9 px-1 rounded-xl text-xs font-semibold border flex items-center justify-center transition-all truncate ${act ? 'shadow-sm' : 'bg-[var(--background)] border-[var(--border)] hover:border-[var(--foreground)]/30'}" style="${act ? `background:${mc}; border-color:${mc}; color:${actFg}` : ''}">${MUSCLE_SHORT_LABELS[m.id] || m.name}</button>`;
              }).join('')}
            </div>

            <!-- Filter Row 2 (6 cols, uniform h-9): 核心 / 爆發 / 心肺 / 間歇 + Always-Visible 器材 (2 cols) -->
            <div class="grid grid-cols-6 gap-1.5">
              ${MUSCLES.slice(6).map(m => {
                const act = state.filterMuscle === m.id && !useGlobal;
                const mc = typeof getMuscleBadgeColor === 'function' ? getMuscleBadgeColor(m) : m.color;
                const actFg = (mc === '#ffb300' || mc === '#e2ff00') ? '#141416' : '#ffffff';
                const isHybridCat = m.id === 'power' || m.id === 'cardio';
                return `<button data-muscle="${m.id}" class="muscle-btn h-9 px-1 rounded-xl text-xs font-semibold border flex items-center justify-center transition-all truncate ${act ? 'shadow-sm' : 'bg-[var(--background)] border-[var(--border)]'}" style="${act ? `background:${mc}; border-color:${mc}; color:${actFg}` : isHybridCat ? `border-color:color-mix(in srgb, ${mc} 45%, var(--border)); color:${mc}` : ''}">${MUSCLE_SHORT_LABELS[m.id] || m.name}</button>`;
              }).join('')}
              <button id="train-open-interval" title="間歇計時器" class="h-9 px-1 rounded-xl text-xs font-bold border flex items-center justify-center gap-0.5 transition-all truncate" style="background:color-mix(in srgb, var(--accent) 10%, var(--card)); border-color:color-mix(in srgb, var(--accent) 45%, var(--border)); color:var(--accent)">${ic('clock', 'w-3 h-3 shrink-0')}間歇</button>
              <div class="col-span-2 relative h-9 flex items-center justify-between gap-1 px-2.5 rounded-xl border text-xs font-semibold transition-all min-w-0 ${state.filterEquip !== 'all' ? '' : 'bg-[var(--background)] border-[var(--border)]'}" style="${state.filterEquip !== 'all' ? 'background:color-mix(in srgb, var(--accent) 11%, var(--card)); border-color:var(--accent); color:var(--accent)' : ''}">
                <span class="truncate flex items-center gap-1 min-w-0">
                  <span class="${state.filterEquip !== 'all' ? 'opacity-80' : 'text-[var(--muted-foreground)]'} shrink-0">器材</span>
                  <span class="truncate">${escapeHtml(state.filterEquip === 'all' ? '全部' : (EQUIP_MAP[state.filterEquip]?.name || '全部'))}</span>
                </span>
                <span class="shrink-0 opacity-70">${ic('chevDown', 'w-3 h-3')}</span>
                <select id="equip-select" aria-label="器材篩選" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer">
                  ${EQUIPMENT.map(eq => `<option value="${eq.id}" ${state.filterEquip === eq.id ? 'selected' : ''} style="color:#0f172a; background:#ffffff">${eq.id === 'all' ? '全部' : eq.name}</option>`).join('')}
                </select>
              </div>
            </div>

            <!-- Recent Frequent / Favorites Quick Strip -->
            ${recentFavs.length > 0 && !qRaw ? `
              <div class="pt-1 border-t border-[var(--border)]/70 flex flex-wrap items-center gap-1.5 text-xs">
                <span class="text-[11px] font-bold text-[var(--muted-foreground)] shrink-0">常練快選：</span>
                ${recentFavs.map(ex => {
                  const inQ = queueIds.includes(ex.id);
                  return `<button data-add="${ex.id}" class="px-2 py-0.5 rounded-lg border text-[11px] font-semibold transition-all ${inQ ? 'border-[#059669] text-[#059669]' : 'bg-[var(--background)] border-[var(--border)] hover:border-[var(--accent)]'}">${inQ ? '✓ ' : '+ '}${escapeHtml(ex.name)}</button>`;
                }).join('')}
              </div>
            ` : ''}
          </section>

          <div id="train-catalog-results" class="space-y-3">
            ${renderTrainCatalogResultsHTML(data)}
          </div>
        </div>

        <!-- RIGHT (Desktop): PIXEL-ALIGNED 5-COLUMN PRO LOGGER (SUPPORTS STRENGTH + CARDIO) -->
        <aside class="lg:col-span-5 xl:col-span-5 min-w-0 sticky top-20">
          ${renderQueuePanelHTML(false, true)}
        </aside>
      </div>
      </div>
    </div>
  `;
}

function renderQueuePanelHTML(isMobileSheet = false, isDesktopSticky = false) {
  const totalSets = state.queue.reduce((s, q) => s + q.sets.length, 0);
  const doneSets = state.queue.reduce((s, q) => s + q.sets.filter(x => x.done).length, 0);
  const effSets = state.queue.reduce((s, q) => s + countEffectiveSets(q.sets), 0);
  const doneEffSets = state.queue.reduce((s, q) => s + countEffectiveSets(q.sets.filter(x => x.done)), 0);
  const progressPct = totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0;
  const liveVolKg = state.queue.reduce((sum, q) => {
    const ex = EX_MAP[q.id];
    if (isCardioEx(ex) || q.weightUnit === 'pin') return sum;
    return sum + q.sets.reduce((s2, st) => (st.done && st.type !== 'W' && st.unit !== '秒' && st.unit !== '分')
      ? s2 + (Number(st.reps) || 0) * getEffectiveSetLoadKg(ex, st, q.weightUnit)
      : s2, 0);
  }, 0);
  const todayISO = formatDateISO(new Date());
  const isBackfill = state.sessionDate && state.sessionDate !== todayISO;
  const activeGymPreset = state.activeGym ? getGymPreset(state.activeGym) : null;
  const hasAnySeqWarn = state.queue.some((item, idx) => idx > 0 && Boolean(checkWholeSessionConflict(state.queue.slice(0, idx), EX_MAP[item.id])));
  const bwKg = getLatestBodyweightKg();

  return `
    <div class="surface-card rounded-2xl overflow-hidden flex flex-col min-w-0 ${isMobileSheet ? 'max-h-[88vh]' : ''}">
      <div class="px-3.5 sm:px-4 py-3 border-b border-[var(--border)] space-y-2" style="background:color-mix(in srgb, ${isBackfill ? '#0284c7' : 'var(--accent)'} 7%, var(--card))">
        <!-- Row 1: Title + Count + Primary Actions (Zero vertical wrap on 390px) -->
        <div class="flex items-center justify-between gap-2">
          <h2 class="text-sm font-bold flex items-center gap-1.5 whitespace-nowrap min-w-0">
            ${ic(isBackfill ? 'calendar' : 'dumbbell', 'w-4 h-4 shrink-0')}
            <span>${isBackfill ? '補錄歷史訓練' : '今日訓練日誌'}</span>
            <span class="px-2 py-0.5 rounded-md text-xs font-mono text-white shrink-0" style="background:${isBackfill ? '#0284c7' : 'var(--accent)'}">${state.queue.length}</span>
          </h2>
          <div class="flex items-center gap-1.5 shrink-0">
            ${state.queue.length >= 1 && !isBackfill ? `<button data-q-role="open-focus-mode" title="進入全螢幕極簡專注開練模式" class="h-9 px-3 rounded-xl text-xs font-extrabold text-[#141416] flex items-center gap-1 shadow-sm whitespace-nowrap" style="background:var(--accent)">${ic('zap', 'w-3.5 h-3.5')}專注開練</button>` : ''}
            ${state.queue.length && isBackfill ? `<button data-q-role="clear-queue" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-white whitespace-nowrap" style="background:#e11d48">✕ 取消</button>` : ''}
            ${isMobileSheet ? `<button data-q-role="close-mobile-drawer" class="p-1.5 rounded-lg hover:bg-[var(--secondary)]">${ic('x', 'w-4 h-4')}</button>` : ''}
          </div>
        </div>

        <!-- Row 2: Full-width Stats + Collapse Controls (No truncation on Desktop 1280px) -->
        <div class="flex flex-wrap items-center justify-between gap-1.5 text-xs">
          <p class="text-[var(--muted-foreground)] font-mono tabular-nums">
            ${isBackfill ? `補錄 ${state.sessionDate} · 正式 ${effSets} 組` : `完成 ${doneSets}/${totalSets} · 正式 ${doneEffSets}組 · ${fmtVolume(liveVolKg)}${state.volumeUnit}`}
          </p>
          ${state.queue.length >= 2 ? `
            <div class="flex items-center gap-1 shrink-0">
              <button data-q-role="focus-current-ex" title="摺疊已完成動作，只展開目前進度" class="px-1.5 py-0.5 rounded-md border border-[var(--border)] bg-[var(--card)] text-[11px] font-semibold hover:border-[var(--accent)] whitespace-nowrap">只看目前</button>
              <button data-q-role="toggle-all-collapse" title="全部摺疊或展開" class="px-1.5 py-0.5 rounded-md border border-[var(--border)] bg-[var(--card)] text-[11px] font-semibold hover:border-[var(--accent)] whitespace-nowrap">${state.queue.every(q => q.collapsed) ? '全展' : '全摺'}</button>
            </div>
          ` : ''}
        </div>

        ${totalSets > 0 && !isBackfill ? `<div class="w-full h-1.5 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full transition-all duration-300" style="width:${progressPct}%; background:${progressPct === 100 ? '#059669' : 'var(--accent)'}"></div></div>` : ''}

        ${state.queue.length > 0 && !isBackfill ? `
          <div class="flex flex-wrap items-center justify-between gap-1.5 text-xs pt-0.5">
            <div class="flex items-center gap-1.5">
              <button type="button" data-q-role="toggle-clock" class="px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all whitespace-nowrap ${state.workoutStartTs && !state.workoutPaused ? 'bg-[#059669] text-white' : 'bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)]'}">
                <span class="w-2 h-2 rounded-full shrink-0" style="background:${state.workoutStartTs && !state.workoutPaused ? '#ffffff' : state.workoutPaused ? '#d97706' : '#94a3b8'}"></span>
                <span>${!state.workoutStartTs ? '▶ 開始訓練計時' : state.workoutPaused ? '▶ 繼續計時' : '⏸ 訓練中'}</span>
                <span data-q-role="live-stopwatch" class="font-mono">${formatMMSS(state.workoutElapsedSec || 0)}</span>
              </button>
              ${state.workoutStartTs || (state.workoutElapsedSec || 0) > 0 ? `<button type="button" data-q-role="reset-clock" title="歸零重計" class="px-2 py-1 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[11px] font-semibold text-[var(--muted-foreground)] hover:text-[#e11d48] whitespace-nowrap">歸零</button>` : ''}
            </div>
            <span class="text-[11px] text-[var(--muted-foreground)]">${!state.workoutStartTs ? '勾選第1組也會自動開跑' : state.workoutPaused ? '已暫停' : '頂部同步顯示中'}</span>
          </div>
        ` : ''}

        <div class="flex flex-wrap items-center justify-between gap-2 text-xs pt-1.5 border-t border-[var(--border)]/60">
          <div class="flex items-center gap-1.5 min-w-0">
            ${state.activeGym ? `<span class="px-2 py-1 rounded-lg text-[11px] font-bold text-[#059669] flex items-center gap-1 max-w-[140px] truncate" style="background:color-mix(in srgb, #059669 12%, var(--card)); border:1px solid color-mix(in srgb, #059669 35%, transparent)">${ic('building', 'w-3 h-3 shrink-0')}<span class="truncate">${escapeHtml(activeGymPreset?.shortName || state.activeGym)}</span></span>` : ''}
            <input data-q-role="session-date-input" type="date" max="${todayISO}" value="${state.sessionDate || todayISO}" class="px-1.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-xs" />
          </div>
          ${isBackfill ? `<button data-q-role="reset-today-date" class="text-xs font-semibold hover:underline" style="color:var(--accent)">切回今日</button>`
            : `<div class="flex items-center gap-1">${[60, 90, 120].map(sec => `<button data-rest-preset="${sec}" class="px-1.5 py-0.5 rounded-md font-mono font-semibold border ${state.restTotalSec === sec ? 'text-white border-[#0284c7]' : 'bg-[var(--card)] border-[var(--border)]'}" style="${state.restTotalSec === sec ? 'background:#0284c7' : ''}">${sec}s</button>`).join('')}</div>`}
        </div>

        ${hasAnySeqWarn ? `
          <div class="p-2 rounded-xl border border-[#e11d48]/45 flex items-center justify-between gap-2 text-xs" style="background:color-mix(in srgb, #e11d48 8%, var(--card))">
            <span class="text-[#e11d48] font-semibold flex items-center gap-1">${ic('alert', 'w-3.5 h-3.5')}偵測到課表順序或傷痛衝突</span>
            <button data-q-role="auto-optimize-order" class="px-2.5 py-1 rounded-lg text-white font-semibold flex items-center gap-1 shrink-0" style="background:var(--accent)">${ic('sparkles', 'w-3 h-3')}智慧重排</button>
          </div>
        ` : ''}
      </div>

      <div data-keep-scroll="1" class="p-3 space-y-2.5 ${isMobileSheet ? 'flex-1 overflow-y-auto' : isDesktopSticky ? 'max-h-[58vh] overflow-y-auto' : ''}">
        ${state.queue.length === 0 ? `
          <div class="py-8 text-center space-y-2.5">
            <div class="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center" style="background:color-mix(in srgb, var(--accent) 12%, var(--background)); color:var(--accent)">${ic('dumbbell', 'w-5 h-5')}</div>
            <div class="text-sm font-bold">${isBackfill ? `正在補錄 ${state.sessionDate} 的紀錄` : '準備開始今日訓練'}</div>
            <p class="text-xs text-[var(--muted-foreground)] px-4 leading-relaxed">挑選動作或套用今日排程課表；系統將自動帶入上次同機型數據、椅高與雙重漸進升重建議。</p>
            <div class="flex flex-wrap justify-center gap-2 pt-1">
              <button data-open-picker="exercises" class="px-3.5 py-2 rounded-xl text-white text-xs font-semibold flex items-center gap-1.5" style="background:var(--accent)">${ic('plus', 'w-3.5 h-3.5')}開啟雙欄選動作</button>
              <button data-q-role="queue-load-today" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5">${ic('calendarCheck', 'w-3.5 h-3.5')}載入今日課表</button>
              <button data-q-role="queue-open-hevy" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5">${ic('upload', 'w-3.5 h-3.5')}導入 Hevy CSV</button>
            </div>
          </div>
        ` : state.queue.map((item, qIdx) => {
          const ex = EX_MAP[item.id]; if (!ex) return '';
          const m = MUSCLE_MAP[ex.muscle];
          const isCardio = isCardioEx(ex);
          const earlierQueue = state.queue.slice(0, qIdx);
          const seqWarn = checkWholeSessionConflict(earlierQueue, ex);
          const variants = getVariantsForExercise(ex.id);
          const orderedVars = variants.slice().sort((a, b) => (a.gym === state.activeGym ? 0 : 1) - (b.gym === state.activeGym ? 0 : 1) || String(a.brand).localeCompare(String(b.brand), 'zh-Hant'));
          const curVar = getVariantObj(ex.id, item.variantId);
          const specsStr = formatVariantSpecs(curVar);
          const stats = getExerciseHistoryStats(ex.id, item.variantId);
          const prog = getProgressionRecommendation(ex.id, item.variantId);
          const u = item.weightUnit || 'kg';
          const uLbl = fmtUnitLabel(u);
          const isBW = isBodyweightLoadEx(ex);
          const isSupersetPrev = qIdx > 0 && state.queue[qIdx - 1]?.supersetNext;
          const ssColors = ['#7c3aed', '#0891b2', '#ea580c', '#db2777'];
          let ssLabel = '', ssCol = '#7c3aed';
          if (item.supersetNext || isSupersetPrev) {
            let chainStart = qIdx;
            while (chainStart > 0 && state.queue[chainStart - 1]?.supersetNext) chainStart--;
            let groupIdx = 0;
            for (let k = 0; k < chainStart; k++) {
              if (state.queue[k]?.supersetNext && !(k > 0 && state.queue[k - 1]?.supersetNext)) groupIdx++;
            }
            const gChar = String.fromCharCode(65 + (groupIdx % 4));
            ssCol = ssColors[groupIdx % ssColors.length];
            ssLabel = `${gChar}${qIdx - chainStart + 1}`;
          }
          const cueNote = getExerciseNote(ex.id);

          let curBest1RM = 0;
          let topDoneSet = null;
          if (!isCardio) {
            item.sets.forEach(s => {
              const loadKg = getEffectiveSetLoadKg(ex, s, u);
              if (loadKg > 0 && item.unit !== '秒') curBest1RM = Math.max(curBest1RM, calcEpley1RM(loadKg, s.reps));
              if (s.done && (!topDoneSet || (s.weight || 0) > (topDoneSet.weight || 0) || ((s.weight || 0) === (topDoneSet.weight || 0) && (s.reps || 0) > (topDoneSet.reps || 0)))) {
                topDoneSet = s;
              }
            });
          }
          const isNewPR = !isCardio && u !== 'pin' && curBest1RM > 0 && stats.best1RM > 0 && curBest1RM > stats.best1RM;

          const doneSets = item.sets.filter(s => s.done).length;
          const totalSets = item.sets.length;
          const workSets = item.sets.filter(s => s.type !== 'W');
          const exCompleted = workSets.length > 0 ? workSets.every(s => s.done) : (totalSets > 0 && doneSets === totalSets);
          const summaryBest = isCardio
            ? `${item.sets.reduce((sum, s) => sum + (Number(s.reps) || 0), 0)}分`
            : (topDoneSet ? (topDoneSet.weight > 0 ? `${fmtWeight(topDoneSet.weight, u)}${uLbl}×${topDoneSet.reps}` : `${topDoneSet.reps}${item.unit}`) : '');
          if (item.collapsed) {
            return `
              <div class="p-2 rounded-xl border flex items-center justify-between gap-2 text-xs transition-colors ${exCompleted ? 'border-[#059669]/45' : 'bg-[var(--background)] border-[var(--border)]'}" style="${exCompleted ? 'background:color-mix(in srgb, #059669 9%, var(--background))' : ''}">
                <button data-q-toggle-collapse="${qIdx}" class="flex items-center gap-1.5 min-w-0 flex-1 text-left" title="點擊展開此動作">
                  <span class="p-0.5 rounded text-[var(--muted-foreground)] shrink-0">${ic('chevRight', 'w-3.5 h-3.5')}</span>
                  <span class="w-4 h-4 rounded text-[10px] font-bold font-mono text-white flex items-center justify-center shrink-0" style="background:${exCompleted ? '#059669' : m.color}">${exCompleted ? '✓' : qIdx + 1}</span>
                  <span class="font-semibold truncate">${escapeHtml(ex.name)}</span>
                  ${curVar ? `<span class="text-[10px] text-[var(--muted-foreground)] truncate max-w-[85px] hidden sm:inline">· ${escapeHtml(curVar.brand)}</span>` : ''}
                  <span class="font-mono text-[11px] shrink-0 ${exCompleted ? 'text-[#059669] font-bold' : 'text-[var(--muted-foreground)]'}">${doneSets}/${totalSets}組${summaryBest ? ` · ${summaryBest}` : ''}</span>
                </button>
                <button data-q-del="${qIdx}" title="移除動作" class="p-1 rounded hover:text-[#e11d48] text-[var(--muted-foreground)] shrink-0">${ic('x', 'w-3 h-3')}</button>
              </div>`;
          }
          let workSetNum = 0;
          let prevWarmIdx = 0;
          let prevWorkIdx = 0;
          const prevWarmSets = isCardio ? [] : stats.lastSets.filter(ps => ps.type === 'W');
          const prevWorkSets = isCardio ? [] : stats.lastSets.filter(ps => ps.type !== 'W');
          const specsMeta = curVar ? [specsStr, curVar.note].filter(Boolean).join(' · ') : '';
          const nextSsEx = item.supersetNext && state.queue[qIdx + 1] ? EX_MAP[state.queue[qIdx + 1].id] : null;
          return `
            <div data-q-card="${qIdx}" class="p-2.5 sm:p-3 rounded-xl bg-[var(--background)] border min-w-0 overflow-hidden ${seqWarn ? 'border-[#e11d48]' : exCompleted ? 'border-[#059669]/50' : 'border-[var(--border)]'} space-y-2" style="${ssLabel ? `border-left: 4px solid ${ssCol}; border-color: color-mix(in srgb, ${ssCol} 50%, var(--border))` : ''}">
              ${ssLabel ? `
                <div class="flex items-center justify-between gap-2 text-[11px] font-bold" style="color:${ssCol}">
                  <span class="flex items-center gap-1.5 font-mono">
                    <span class="px-1.5 py-0.5 rounded text-white" style="background:${ssCol}">SUPERSET ${ssLabel}</span>
                    ${nextSsEx ? `<span class="font-sans font-semibold truncate">免休直跳 → ${escapeHtml(nextSsEx.name)}</span>` : '<span class="font-sans font-semibold">完成本組後開始休息</span>'}
                  </span>
                  ${item.supersetNext ? `<button data-q-ss="${qIdx}" class="px-1.5 py-0.5 rounded border text-[10px] hover:opacity-90 shrink-0" style="border-color:${ssCol}">解除</button>` : ''}
                </div>
              ` : ''}
              <!-- Row 1: Full-Width Crisp Exercise Title + Compact Actions (Zero Superset Truncation) -->
              <div class="flex items-center justify-between gap-1.5 min-w-0">
                <div class="flex items-center gap-1.5 min-w-0 flex-1">
                  <button data-q-toggle-collapse="${qIdx}" class="p-1 rounded hover:bg-[var(--secondary)] text-[var(--muted-foreground)] shrink-0" title="摺疊">${ic('chevDown', 'w-3.5 h-3.5')}</button>
                  <span class="w-5 h-5 rounded-md text-xs font-bold font-mono text-white flex items-center justify-center shrink-0" style="background:${exCompleted ? '#059669' : m.color}">${exCompleted ? '✓' : qIdx + 1}</span>
                  <button data-inspect="${ex.id}" class="text-sm font-bold leading-snug line-clamp-1 flex-1 min-w-0 text-left hover:underline">${escapeHtml(ex.name)}</button>
                  ${isNewPR ? `<span class="px-1.5 py-0.5 rounded text-[11px] font-bold text-[#b45309] flex items-center gap-0.5 shrink-0" style="background:color-mix(in srgb, #d97706 16%, transparent)">${ic('trophy', 'w-3 h-3')}PR</span>` : ''}
                </div>
                <div class="flex items-center gap-0.5 shrink-0">
                  <button data-q-ss="${qIdx}" title="${item.supersetNext ? '解除與下一動作的超級組' : qIdx < state.queue.length - 1 ? '與下一動作綁定為超級組' : '挑選拮抗動作配對為超級組'}" class="p-1.5 rounded transition-colors ${item.supersetNext ? 'text-white' : 'hover:bg-[var(--secondary)] text-[var(--muted-foreground)]'}" style="${item.supersetNext ? `background:${ssCol}` : ''}">${ic('link', 'w-3.5 h-3.5')}</button>
                  <button data-q-swap="${qIdx}" title="安全替換動作" class="p-1.5 rounded hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('swap', 'w-3.5 h-3.5')}</button>
                  <button data-q-up="${qIdx}" title="上移順序" class="p-1.5 rounded hover:bg-[var(--secondary)] text-[var(--muted-foreground)] ${qIdx === 0 ? 'opacity-30 pointer-events-none' : ''}">${ic('arrowUp', 'w-3.5 h-3.5')}</button>
                  <button data-q-down="${qIdx}" title="下移順序" class="p-1.5 rounded hover:bg-[var(--secondary)] text-[var(--muted-foreground)] ${qIdx === state.queue.length - 1 ? 'opacity-30 pointer-events-none' : ''}">${ic('arrowDown', 'w-3.5 h-3.5')}</button>
                  <button data-q-del="${qIdx}" title="移除動作" class="p-1.5 rounded hover:text-[#e11d48] text-[var(--muted-foreground)]">${ic('x', 'w-3.5 h-3.5')}</button>
                </div>
              </div>

              <!-- Row 2: Decluttered Equipment + High-Frequency Bar + Collapsible Secondary Tools Drawer -->
              ${isCardio ? `
                <div class="flex items-center justify-between gap-2 text-xs">
                  <span class="h-7 px-2 rounded-lg text-xs font-bold inline-flex items-center" style="color:var(--volt); background:color-mix(in srgb, var(--volt) 14%, transparent)">心肺模式 · 時長與強度區間</span>
                  <div class="flex items-center gap-1 shrink-0">
                    <button data-open-interval="${hasTag(ex, 'hiit') ? 'hiit_40_20' : 'tabata'}" class="h-7 px-2.5 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-semibold flex items-center gap-1 shrink-0" style="color:var(--accent)">${ic('clock', 'w-3 h-3')}間歇計時</button>
                    <button type="button" data-q-tools-toggle="${qIdx}" class="h-7 px-2 rounded-lg border text-xs font-semibold flex items-center gap-1 shrink-0 ${state.openQueueTools?.[qIdx] ? 'border-[var(--accent)] text-[var(--accent)]' : 'border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)]'}">${ic('sliders', 'w-3 h-3')}<span>工具</span></button>
                  </div>
                </div>
                ${state.openQueueTools?.[qIdx] ? `
                  <div class="q-tools-drawer space-y-2 text-xs fade-in">
                    <div class="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)]">
                      <span class="text-[var(--muted-foreground)] shrink-0">${ic('bookmark', 'w-3 h-3')}</span>
                      <input data-ex-cue="${ex.id}" type="text" value="${escapeHtml(cueNote)}" placeholder="加入此有氧備忘（例：坡度 10% 速度 5.0 / 阻力檔 5）..." class="flex-1 min-w-0 bg-transparent text-xs focus:outline-none" />
                    </div>
                  </div>
                ` : (cueNote ? `<div class="px-2 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[11px] text-[var(--muted-foreground)] flex items-center gap-1.5 truncate">${ic('bookmark', 'w-3 h-3 shrink-0')}<span class="truncate">${escapeHtml(cueNote)}</span></div>` : '')}
              ` : `
                ${(() => {
                  const toolsOpen = Boolean(state.openQueueTools && state.openQueueTools[qIdx]);
                  const hasCustomToolActive = Boolean(cueNote || state.unilateralModeByEx?.[item.id] === 'per_side' || item.unit === '秒');
                  return `
                    <div class="space-y-1.5">
                      <div class="flex items-center gap-1.5 min-w-0">
                        <div class="relative flex-1 min-w-0 h-8 px-2.5 rounded-lg bg-[var(--card)] border ${curVar ? 'border-[var(--accent)]/45' : 'border-[var(--border)]'} flex items-center justify-between gap-1 text-xs font-semibold hover:border-[var(--accent)] transition-colors">
                          <span class="flex items-center gap-1 min-w-0">
                            <span class="${curVar ? 'text-[var(--accent)]' : 'text-[var(--muted-foreground)]'} shrink-0">${ic('building', 'w-3 h-3')}</span>
                            <span class="truncate">${escapeHtml(curVar ? curVar.brand : '通用機型')}</span>
                          </span>
                          <span class="text-[var(--muted-foreground)] shrink-0">${ic('chevDown', 'w-3 h-3')}</span>
                          <select data-variant-select="${qIdx}" aria-label="選擇分店或品牌器材" title="${escapeHtml(curVar ? `${curVar.brand}${specsMeta ? ' · ' + specsMeta : ''}` : '選擇分店／品牌器械')}" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer">
                            <option value="" ${!item.variantId ? 'selected' : ''} style="color:#0f172a;background:#fff">通用機型</option>
                            ${orderedVars.map(v => `<option value="${v.id}" ${item.variantId === v.id ? 'selected' : ''} style="color:#0f172a;background:#fff">${escapeHtml(v.brand)}${v.gym && v.gym !== state.activeGym ? ' · ' + escapeHtml(v.gym) : ''} (${v.unit})</option>`).join('')}
                          </select>
                        </div>
                        <button type="button" data-q-tools-toggle="${qIdx}" title="展開器械設定、熱身組、配片、單位與口訣筆記" class="h-8 px-2.5 rounded-lg border text-xs font-semibold flex items-center gap-1 shrink-0 transition-colors ${toolsOpen ? 'border-[var(--accent)] text-[var(--accent)] bg-[var(--card)]' : 'border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:border-[var(--accent)]'}">
                          ${ic('sliders', 'w-3 h-3')}<span>工具</span>${hasCustomToolActive && !toolsOpen ? '<span style="width:6px;height:6px;border-radius:9999px;background:var(--accent);display:inline-block"></span>' : ''}
                        </button>
                      </div>

                      <div class="flex items-center justify-between gap-1.5 flex-wrap text-[11px]">
                        <div class="flex items-center gap-1.5 min-w-0 flex-wrap">
                          <button data-ex-hist="${qIdx}" title="點擊速查此動作最近 5 次歷史紀錄" class="hover:underline flex items-center gap-1">
                            ${u === 'pin' ? `<span class="px-1.5 py-0.5 rounded font-mono text-[10px] font-bold bg-[var(--secondary)] text-[var(--muted-foreground)]">插銷格數 · 不計1RM</span>`
                              : stats.bestSet ? `<span class="font-mono font-semibold flex items-center gap-1" style="color:var(--accent)">${ic('trophy', 'w-3 h-3')}${fmtWeight(stats.bestSet.effectiveLoadKg || stats.bestSet.weight, u)}${uLbl}×${stats.bestSet.reps}</span>`
                              : stats.bestRepsOnly ? `<span class="font-mono font-semibold flex items-center gap-1" style="color:var(--accent)">${ic('trophy', 'w-3 h-3')}${stats.bestRepsOnly.reps}${stats.bestRepsOnly.unit || '下'}</span>`
                              : `<span class="text-[var(--muted-foreground)]">首次紀錄</span>`}
                          </button>
                          ${isBW && bwKg > 0 ? `<span class="px-1.5 py-0.5 rounded font-mono text-[#059669]" style="background:color-mix(in srgb, #059669 12%, transparent)" title="系統將自動以體重 ${fmtWeight(bwKg, u)}${uLbl} + 附加負重計算真實容量與 1RM">自重${fmtWeight(bwKg, u)}${uLbl}</span>` : ''}
                          ${typeof renderTempoPillHTML === 'function' ? renderTempoPillHTML(ex) : ''}
                          ${isUnilateralLoadEx(ex) ? `<span class="px-1.5 py-0.5 rounded font-semibold" style="color:#7c3aed; background:color-mix(in srgb, #7c3aed 12%, transparent)" title="單側動作請先練較弱側，強側配對相同下數以改善肌力不對稱">弱側先做 · 兩側同下數</span>` : ''}
                          ${specsMeta ? `<span class="text-[var(--muted-foreground)] truncate max-w-[175px]" title="${escapeHtml(specsMeta)}">· ${escapeHtml(specsMeta)}</span>` : ''}
                        </div>
                        <div class="flex items-center gap-1 flex-wrap shrink-0">
                          ${ex.type === 'compound' && !item.sets.some(s => s.type === 'W') ? `<button data-gen-warmup="${qIdx}" title="於正式組前自動插入 2 組漸進熱身 (W，不計入關節上限)" class="h-7 px-2 rounded-md bg-[var(--card)] border border-[var(--border)] hover:border-[#d97706] text-[#d97706] text-[11px] font-semibold transition-colors">＋熱身</button>` : ''}
                          ${prevWorkSets.length > 0 ? `<button data-apply-last="${qIdx}" title="一鍵填入上次同機型每組重量與下數" class="h-7 px-2 rounded-md bg-[var(--card)] border border-[var(--accent)]/45 text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white text-[11px] font-semibold transition-colors">套用上次</button>` : ''}
                          <button data-ex-rest="${qIdx}" title="點擊切換此動作專屬組間休息秒數（45/60/90/120/150/180s）" class="h-7 px-2 rounded-md bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] text-[11px] font-mono font-semibold flex items-center gap-0.5">${ic('clock', 'w-3 h-3')}休${getExRestSec(item.id)}s</button>
                        </div>
                      </div>

                      ${toolsOpen ? `
                        <div class="q-tools-drawer space-y-2 text-xs fade-in">
                          <div class="flex items-center gap-1.5 flex-wrap">
                            <button data-open-setup="${qIdx}" title="${curVar ? '編輯器械椅高與調校' : '新增此動作器械紀錄'}" class="h-8 px-2.5 rounded-lg border border-[var(--border)] bg-[var(--background)] hover:border-[var(--accent)] text-xs font-semibold flex items-center gap-1 shrink-0">${ic('sliders', 'w-3 h-3')}<span>器械設定</span></button>
                            <div class="inline-flex items-center h-8 p-0.5 rounded-lg bg-[var(--background)] border border-[var(--border)] shrink-0">
                              <button data-ex-unit="${qIdx}:kg" class="h-full px-2 rounded text-xs font-mono font-bold flex items-center ${u === 'kg' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${u === 'kg' ? 'background:var(--accent)' : ''}">kg</button>
                              <button data-ex-unit="${qIdx}:lbs" class="h-full px-2 rounded text-xs font-mono font-bold flex items-center ${u === 'lbs' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${u === 'lbs' ? 'background:var(--accent)' : ''}">lbs</button>
                              ${(ex.equipment === 'machine' || ex.equipment === 'cable') ? `<button data-ex-unit="${qIdx}:pin" title="插銷格數（±1格，不計入1RM）" class="h-full px-2 rounded text-xs font-bold flex items-center ${u === 'pin' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${u === 'pin' ? 'background:#0d9488' : ''}">格</button>` : ''}
                            </div>
                            <button data-gen-warmup="${qIdx}" title="依正式組重量自動插入漸進熱身組 (W)" class="h-8 px-2.5 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:border-[var(--accent)] text-xs font-semibold">熱身組</button>
                            ${isUnilateralLoadEx(ex) ? `<button data-unilat-mode="${qIdx}" title="切換單手／單側重量（計算容量自動×2）或總重量" class="h-8 px-2.5 rounded-lg border text-xs font-semibold transition-colors ${state.unilateralModeByEx?.[item.id] === 'per_side' ? 'text-white border-[#7c3aed]' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)]'}" style="${state.unilateralModeByEx?.[item.id] === 'per_side' ? 'background:#7c3aed' : ''}">${state.unilateralModeByEx?.[item.id] === 'per_side' ? '單側×2' : '總重'}</button>` : ''}
                            <button data-toggle-unit="${qIdx}" class="h-8 px-2.5 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:bg-[var(--secondary)] text-xs font-medium">單位：${item.unit === '秒' ? '秒' : '下'}</button>
                            ${(ex.equipment === 'barbell' || ex.equipment === 'machine') ? `<button data-open-plates="${qIdx}" class="h-8 px-2.5 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:border-[var(--accent)] text-xs font-semibold flex items-center gap-0.5">${ic('disc', 'w-3 h-3')}配片</button>` : ''}
                          </div>
                          <div class="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-xs">
                            <span class="text-[var(--muted-foreground)] shrink-0">${ic('bookmark', 'w-3 h-3')}</span>
                            <input data-ex-cue="${ex.id}" type="text" value="${escapeHtml(cueNote)}" placeholder="加入此動作常駐口訣（例：手肘內收 45°、離心 2 秒）..." class="flex-1 min-w-0 bg-transparent text-xs focus:outline-none" />
                          </div>
                          <div class="text-[10px] text-[var(--muted-foreground)] leading-snug">點組號可切換：<strong>數字</strong>正式 · <strong class="text-[#d97706]">W</strong>熱身(不計) · <strong class="text-[#db2777]">D</strong>遞減 · <strong class="text-[#e11d48]">F</strong>力竭</div>
                        </div>
                      ` : (cueNote ? `<div class="px-2 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[11px] text-[var(--muted-foreground)] flex items-center gap-1.5 truncate">${ic('bookmark', 'w-3 h-3 shrink-0')}<span class="truncate">${escapeHtml(cueNote)}</span></div>` : '')}
                    </div>
                  `;
                })()}
              `}

              <!-- Auto-Progression Coach Pill -->
              ${prog && (prog.status !== 'baseline' || isCardio) ? `
                <div class="px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-2 text-xs" style="background:color-mix(in srgb, ${prog.color} 10%, var(--card)); border:1px solid color-mix(in srgb, ${prog.color} 28%, transparent)">
                  <span class="font-semibold truncate flex items-center gap-1" style="color:${prog.color}" title="${escapeHtml(prog.detail)}">${ic(isCardio ? 'heartPulse' : 'trendingUp', 'w-3.5 h-3.5')}${escapeHtml(prog.badge)}</span>
                  ${!isCardio && prog.status !== 'baseline' ? `<button data-apply-prog="${qIdx}" class="px-2.5 py-1 rounded-md text-white font-semibold shrink-0 hover:opacity-90" style="background:${prog.color}">套用</button>` : ''}
                </div>
              ` : ''}

              ${seqWarn ? `<div class="text-xs text-[#e11d48] font-semibold flex items-center gap-1">${ic('alert', 'w-3.5 h-3.5')}${escapeHtml(seqWarn.title)}</div>` : ''}

              <!-- STREAMLINED GYM-GRADE SET GRID (Spacious Touch Targets, Zero 16px Fat-Finger Risk) -->
              <div class="set-grid px-0.5 sm:px-1.5 text-xs text-[var(--muted-foreground)] font-semibold">
                <div class="text-center">${isCardio ? '段' : '組'}</div>
                <div class="text-left">上次</div>
                <div class="text-center">${isCardio ? '強度' : (isBW ? `±${uLbl}` : uLbl)}</div>
                <div class="text-center">${isCardio ? '分鐘' : item.unit}</div>
                <div class="text-center">完成</div>
                <div></div>
              </div>

              <div class="space-y-1.5">
                ${item.sets.map((s, sIdx) => {
                  let tm;
                  if (isCardio) {
                    tm = { l: String(sIdx + 1), c: m.color, name: `第 ${sIdx + 1} 段` };
                  } else if (s.type === 'W') {
                    tm = { l: 'W', c: '#d97706', name: '熱身組（不計入正式組與升重）' };
                  } else if (s.type === 'D') {
                    tm = { l: 'D', c: '#db2777', name: '遞減組（降重續做，計入有效組）' };
                  } else if (s.type === 'F') {
                    tm = { l: 'F', c: '#e11d48', name: '力竭組（做到力竭，計入有效組）' };
                  } else {
                    workSetNum += 1;
                    tm = { l: String(workSetNum), c: m.color, name: `正式組 第 ${workSetNum} 組` };
                  }
                  const prevSet = isCardio
                    ? (stats.lastSets[sIdx] || null)
                    : (s.type === 'W' ? (prevWarmSets[prevWarmIdx++] || null) : (prevWorkSets[prevWorkIdx++] || null));
                  const prevText = prevSet
                    ? (isCardio ? `Z${prevSet.zone || ex.defaultZone || 2}·${prevSet.reps}分` : (prevSet.weight !== 0 ? `${fmtWeight(prevSet.weight, u)}×${prevSet.reps}` : `${prevSet.reps}${prevSet.unit || '下'}`))
                    : '—';
                  const beatLast = !isCardio && prevSet && ((s.weight > prevSet.weight + 0.01 && s.reps >= prevSet.reps) || (s.weight >= prevSet.weight - 0.01 && s.reps > prevSet.reps));
                  const curZone = Number(s.zone || ex.defaultZone || 2);
                  const pickerKey = `${qIdx}:${sIdx}`;
                  const isPickerOpen = !isCardio && state.openSetTypePicker === pickerKey;
                  const wStepLabel = u === 'lbs' ? '2' : '1';
                  return `
                    <div>
                      <div class="set-grid px-0.5 sm:px-1.5 py-1 rounded-xl items-center ${s.done ? 'opacity-90' : ''}" style="${s.done ? 'background:color-mix(in srgb, #059669 12%, transparent)' : ''}">
                        <div class="flex justify-center">
                          ${isCardio
                            ? `<span class="w-7 h-9 rounded-lg text-xs font-bold font-mono flex items-center justify-center" style="background:color-mix(in srgb, ${tm.c} 16%, transparent); color:${tm.c}">${tm.l}</span>`
                            : `<button data-set-type="${pickerKey}" aria-expanded="${isPickerOpen ? 'true' : 'false'}" title="${tm.name}（點擊選擇組別類型）" class="w-7 h-9 rounded-lg text-xs font-bold font-mono flex items-center justify-center transition-all ${isPickerOpen ? 'ring-2 ring-offset-1' : ''}" style="background:color-mix(in srgb, ${tm.c} 16%, transparent); color:${tm.c}; ${isPickerOpen ? `--tw-ring-color:${tm.c}` : ''}">${tm.l}</button>`}
                        </div>
                        <div class="font-mono text-[11px] sm:text-xs text-[var(--muted-foreground)] truncate flex items-center gap-0.5" title="上次同類型組：${prevText}"><span class="truncate">${prevText}</span>${beatLast ? `<span class="text-[#059669] shrink-0">${ic('trendingUp', 'w-3 h-3')}</span>` : ''}</div>
                        <div>${isCardio ? `
                          <select data-set-zone="${qIdx}:${sIdx}" class="ios-num-input w-full h-9 px-1 rounded-xl bg-[var(--card)] border border-[var(--border)] font-mono text-xs font-bold text-center cursor-pointer leading-none" style="color:${CARDIO_ZONE_MAP[curZone]?.color || '#06b6d4'}">
                            ${CARDIO_ZONES.map(z => `<option value="${z.zone}" ${curZone === z.zone ? 'selected' : ''}>Z${z.zone}</option>`).join('')}
                          </select>
                        ` : `
                          <div class="flex items-center gap-0.5 min-w-0">
                            <button type="button" data-step-weight="${qIdx}:${sIdx}:-1" aria-label="減少 ${wStepLabel}${u}" class="q-inline-step">−</button>
                            <input data-set-weight="${qIdx}:${sIdx}" type="number" inputmode="decimal" ${isBW ? 'min="-120"' : 'min="0"'} max="999" step="0.5" value="${fmtWeight(s.weight, u)}" title="${isBW ? '附加負重（可填負數代表輔助機）' : `重量（±${wStepLabel}${u}）`}" class="q-compact-num flex-1 min-w-0 h-9 px-0.5 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono font-bold text-center leading-none" />
                            <button type="button" data-step-weight="${qIdx}:${sIdx}:1" aria-label="增加 ${wStepLabel}${u}" class="q-inline-step">＋</button>
                          </div>
                        `}</div>
                        <div class="flex items-center gap-0.5 min-w-0">
                          ${!isCardio && item.unit === '秒' ? `<button data-set-timer="${qIdx}:${sIdx}" title="開啟此組正數／倒數計時器" aria-label="組內計時" class="w-7 h-9 rounded-lg bg-[var(--card)] border border-[var(--accent)]/45 text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center shrink-0">${ic('clock', 'w-3.5 h-3.5')}</button>` : ''}
                          ${!isCardio && item.unit !== '秒' ? `<button type="button" data-step-reps="${qIdx}:${sIdx}:-1" aria-label="減少 1${item.unit}" class="q-inline-step">−</button>` : ''}
                          <input data-set-reps="${qIdx}:${sIdx}" type="number" inputmode="numeric" min="1" max="600" value="${s.reps}" class="q-compact-num flex-1 min-w-0 h-9 px-0.5 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono font-bold text-center leading-none" />
                          ${!isCardio && item.unit !== '秒' ? `<button type="button" data-step-reps="${qIdx}:${sIdx}:1" aria-label="增加 1${item.unit}" class="q-inline-step">＋</button>` : ''}
                        </div>
                        <div class="flex justify-center"><button data-set-done="${qIdx}:${sIdx}" aria-label="標記第 ${sIdx + 1} 組完成" class="w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${s.done ? 'text-white border-[#059669]' : 'bg-[var(--card)] border-[var(--border)] hover:border-[#059669]'}" style="${s.done ? 'background:#059669' : ''}">${ic('check', 'w-4 h-4')}</button></div>
                        <div class="flex justify-center"><button data-set-del="${qIdx}:${sIdx}" aria-label="刪除第 ${sIdx + 1} 組" class="w-6 h-9 rounded-lg text-[var(--muted-foreground)] hover:text-[#e11d48] flex items-center justify-center">${ic('minus', 'w-3.5 h-3.5')}</button></div>
                      </div>
                    </div>
                    ${isCardio ? `
                      <div class="flex items-center justify-between gap-2 px-1.5 pb-1 text-[11px]">
                        <label class="flex items-center gap-1.5 text-[var(--muted-foreground)]">
                          <span>距離 (km)：</span>
                          <input data-set-dist="${qIdx}:${sIdx}" type="number" inputmode="decimal" min="0" max="200" step="0.1" placeholder="選填" value="${s.distanceKm || ''}" class="ios-num-input w-16 h-6 px-1.5 rounded-md bg-[var(--card)] border border-[var(--border)] font-mono text-xs text-center" />
                        </label>
                        ${(() => { const pStr = typeof formatCardioPace === 'function' ? formatCardioPace(s.reps, s.distanceKm) : ''; return pStr ? `<span class="font-mono font-bold text-[#06b6d4]">配速 ${pStr}</span>` : '<span class="text-[10px] text-[var(--muted-foreground)]">填距離自動算配速</span>'; })()}
                      </div>
                    ` : ''}
                    ${state.enableSetEffortTag && !isCardio ? `
                      <div class="flex items-center justify-end gap-1 -mt-0.5 pb-0.5 text-[10px]">
                        <span class="text-[var(--muted-foreground)] mr-0.5">體感：</span>
                        ${[{ id: 'easy', l: '輕鬆', c: '#059669' }, { id: 'good', l: '剛好', c: '#2563eb' }, { id: 'max', l: '極限', c: '#e11d48' }].map(ef => {
                          const on = s.effort === ef.id;
                          return `<button data-set-effort="${qIdx}:${sIdx}:${ef.id}" class="px-2 py-0.5 rounded-md border font-semibold transition-colors ${on ? 'text-white' : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted-foreground)]'}" style="${on ? `background:${ef.c}; border-color:${ef.c}` : ''}">${ef.l}</button>`;
                        }).join('')}
                      </div>
                    ` : ''}
                    ${isPickerOpen ? `
                      <div class="p-2 rounded-xl bg-[var(--card)] border border-[var(--accent)]/45 shadow-sm space-y-1.5 fade-in">
                        <div class="flex items-center justify-between gap-2 text-[11px]">
                          <span class="font-bold text-[var(--foreground)]">選擇第 ${sIdx + 1} 列組別類型（切換後正式組號自動順編）</span>
                          <button data-close-set-picker="1" class="p-0.5 rounded text-[var(--muted-foreground)] hover:text-[var(--foreground)]" aria-label="關閉組別選單">${ic('x', 'w-3.5 h-3.5')}</button>
                        </div>
                        <div class="grid grid-cols-2 gap-1.5">
                          ${SET_TYPE_OPTIONS.map(opt => {
                            const active = (s.type || 'N') === opt.id;
                            const badgeColor = opt.id === 'N' ? m.color : opt.color;
                            const badgeTxt = opt.id === 'N' ? ((s.type || 'N') === 'N' ? String(workSetNum) : '#') : opt.badge;
                            return `
                              <button data-pick-set-type="${qIdx}:${sIdx}:${opt.id}" class="flex items-center gap-2 px-2 py-1.5 rounded-lg border text-left transition-all ${active ? 'shadow-sm' : 'bg-[var(--background)] border-[var(--border)] hover:border-[var(--accent)]'}" style="${active ? `background:color-mix(in srgb, ${badgeColor} 12%, var(--card)); border-color:${badgeColor}` : ''}">
                                <span class="w-6 h-6 rounded-md text-xs font-bold font-mono flex items-center justify-center shrink-0" style="background:color-mix(in srgb, ${badgeColor} 18%, transparent); color:${badgeColor}">${badgeTxt}</span>
                                <span class="min-w-0 leading-tight">
                                  <span class="block text-xs font-bold truncate">${opt.name}</span>
                                  <span class="block text-[10px] text-[var(--muted-foreground)] truncate">${opt.short}</span>
                                </span>
                              </button>`;
                          }).join('')}
                        </div>
                      </div>
                    ` : ''}`;
                }).join('')}
              </div>

              <div class="flex items-center gap-1.5">
                <button data-add-set="${qIdx}" class="flex-1 py-2.5 rounded-xl border border-dashed border-[var(--border)] text-xs font-semibold text-[var(--muted-foreground)] flex items-center justify-center gap-1 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]">${ic('plus', 'w-3.5 h-3.5')}${isCardio ? '新增一段' : '新增一組'}</button>
              </div>
            </div>`;
        }).join('')}
      </div>

      ${state.queue.length > 0 ? `
        <div class="p-3.5 border-t border-[var(--border)] bg-[var(--background)]/80 space-y-2.5">
          ${isBackfill ? `<div class="grid grid-cols-2 gap-2 text-xs"><label class="flex items-center gap-1.5 bg-[var(--card)] px-2.5 py-1.5 rounded-lg border border-[var(--border)]"><span class="shrink-0 text-[var(--muted-foreground)]">時長(分)</span><input data-q-role="backfill-dur" type="number" inputmode="numeric" min="5" max="240" value="${escapeHtml(state.sessionDurationOverride || '45')}" class="w-full bg-transparent font-mono font-bold text-right" /></label><label class="flex items-center justify-center gap-1.5 bg-[var(--card)] px-2.5 py-1.5 rounded-lg border border-[var(--border)] cursor-pointer"><input data-q-role="backfill-stretched" type="checkbox" ${state.sessionStretchedBackfill ? 'checked' : ''} class="accent-[#059669]" /><span>當天已拉筋</span></label></div>` : ''}
          <div class="flex items-center justify-between gap-2 text-xs">
            <span class="font-semibold text-[var(--muted-foreground)] shrink-0">整體體感</span>
            <div class="grid grid-cols-3 gap-1 flex-1">
              ${[
                { id: 'easy', label: '輕鬆', col: '#059669' },
                { id: 'moderate', label: '剛好', col: '#2563eb' },
                { id: 'hard', label: '高強度', col: '#e11d48' }
              ].map(f => `<button data-session-feel="${f.id}" class="py-1 rounded-lg border font-semibold transition-all ${state.sessionFeel === f.id ? 'text-white' : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted-foreground)]'}" style="${state.sessionFeel === f.id ? `background:${f.col}; border-color:${f.col}` : ''}">${f.label}</button>`).join('')}
            </div>
          </div>
          <input data-q-role="session-note" type="text" value="${escapeHtml(state.sessionNote)}" placeholder="訓練筆記（選填）" class="w-full px-2.5 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs" />
          <div class="flex items-center gap-2">
            <button data-q-role="save-custom-tpl" title="將此隊列存成常用課表" class="px-3 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-xs font-semibold hover:border-[#d97706] hover:text-[#d97706] shrink-0 flex items-center gap-1">${ic('star', 'w-3.5 h-3.5')}存常用</button>
            <button data-q-role="finish-workout" class="flex-1 py-2.5 px-4 rounded-xl text-white text-sm font-semibold shadow-sm hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-1.5" style="background:${isBackfill ? '#0284c7' : 'var(--accent)'}">${ic('check', 'w-4 h-4')}${isBackfill ? `儲存補錄（${state.sessionDate}）` : '完成訓練並拉筋'}</button>
          </div>
        </div>
      ` : ''}
    </div>
  `;
}


// =========================================================================
// FITLOGIC PRO 7.0 UI PART 2 (TABS 2–5 + MASTER RENDER & EVENT WIRING)
//  - Tab 2: Stretch & Recovery (w/ Active Injury Rehab Banner)
//  - Tab 3: Smart Analytics (18-Zone Recovery Heatmap + 4-Pair Balance Ratio
//           + Bodyweight & Relative Strength Standards + 1RM SVG Curve + Mesocycle)
//  - Tab 4: Weekly/Monthly/All-Time Summary (+ Standard CSV Export, Zero Demo)
//  - Tab 5: Studio Hub (Gyms, Custom Exercises, Weekly Split, Themes & FL7 Sync)
// =========================================================================

