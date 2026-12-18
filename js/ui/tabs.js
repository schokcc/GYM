// FitLogic Pro v10.0 — UI: Tabs, Queue Panel, Event Binding & App Bootstrap
'use strict';
// =========================================================================
// TAB 1: FOCUSED WORKOUT BUILDER (ZERO HORIZONTAL SCROLL · CLEAR FOCUS)
// =========================================================================
function renderTrainFocusStrip() {
  const meso = getMesocyclePhase();
  const todaySplit = getTodaySplitInfo();
  const activeGoal = getActiveGoalMeta();
  const totalSets = state.queue.reduce((s, q) => s + q.sets.length, 0);
  const doneSets = state.queue.reduce((s, q) => s + q.sets.filter(x => x.done).length, 0);
  const liveVolKg = state.queue.reduce((sum, q) => {
    const ex = EX_MAP[q.id];
    return sum + q.sets.reduce((s2, st) => s2 + (st.reps || 0) * getEffectiveSetLoadKg(ex, st), 0);
  }, 0);
  const liveCardioMin = state.queue.reduce((sum, q) => isCardioEx(EX_MAP[q.id]) ? sum + q.sets.reduce((s2, st) => s2 + (Number(st.reps) || 0), 0) : sum, 0);
  const pct = totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0;
  const hSnap = getLatestHealthSnapshot();
  const hasHealthAlert = Boolean(hSnap.bpClass?.high || hSnap.isHighSteps);

  return `
    <section class="hero-panel rounded-2xl px-3.5 sm:px-4 py-3 space-y-2.5">
      <div class="flex items-center justify-between gap-2 flex-nowrap">
        <div class="flex items-center gap-2 min-w-0 flex-1">
          <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${totalSets > 0 ? '#10b981' : todaySplit.meta.color}"></span>
          ${totalSets > 0 ? `
            <div class="flex items-center gap-2.5 flex-wrap font-mono text-xs sm:text-sm min-w-0">
              <span class="font-sans font-bold">進行中</span>
              <span><strong>${doneSets}/${totalSets}</strong> 組</span>
              ${liveVolKg > 0 ? `<span><strong id="hero-live-vol">${fmtVolume(liveVolKg)}</strong>${state.volumeUnit}</span>` : ''}
              ${liveCardioMin > 0 ? `<span><strong>${liveCardioMin}</strong>分有氧</span>` : ''}
              <span id="hero-stopwatch" class="font-bold">${formatMMSS(state.workoutElapsedSec)}</span>
            </div>
          ` : `
            <div class="min-w-0 flex-1">
              <div class="text-xs sm:text-sm font-bold truncate">${todaySplit.weekdayLabel} · ${escapeHtml(todaySplit.meta.label)} <span class="font-normal opacity-75 hidden sm:inline">（${EXERCISES.length} 項全能動作）</span></div>
            </div>
          `}
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${meso.isDeload ? `<button id="focus-go-plan-deload" class="px-2 py-1 rounded-lg text-xs font-bold text-white" style="background:#0d9488">減量</button>` : ''}
          ${state.injuryShields.length ? `<button id="focus-go-plan-inj" class="px-2 py-1 rounded-lg text-xs font-bold text-white flex items-center gap-1" style="background:#e11d48">${ic('shieldAlert', 'w-3 h-3')}${state.injuryShields.length}</button>` : ''}
          ${totalSets > 0 ? `<button id="hero-abort-workout" title="取消並清空目前課表" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-white/25 hover:bg-[#e11d48]/85 hover:border-[#e11d48] text-white flex items-center gap-1 transition-colors">${ic('x', 'w-3.5 h-3.5')}取消</button>` : ''}
          ${totalSets === 0 && todaySplit.dayCode !== 'rest' ? `<button id="hero-load-split" class="px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold text-white flex items-center gap-1" style="background:var(--accent)">${ic('zap', 'w-3.5 h-3.5')}載入課表</button>` : ''}
          ${totalSets === 0 ? `<button id="hero-open-drawer" class="lg:hidden px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-white/25 hover:bg-white/10">日誌</button>` : ''}
          ${totalSets === 0 ? `<button id="hero-edit-split" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-white/25 hover:bg-white/10">排程</button>` : ''}
        </div>
      </div>

      <!-- Compact Collapsible Personal Goal Prescription (7 Presets + 1 Custom) -->
      <div class="pt-1.5 border-t border-white/15 space-y-2">
        <div class="flex items-center justify-between gap-2 text-xs">
          <button id="hero-toggle-goals" class="flex items-center gap-1.5 min-w-0 px-2.5 py-1 rounded-lg bg-black/25 hover:bg-black/35 border border-white/15 transition-colors text-left">
            <span class="w-2 h-2 rounded-full shrink-0" style="background:${activeGoal.color}"></span>
            <span class="font-bold shrink-0">${escapeHtml(activeGoal.name)}</span>
            <span class="opacity-80 text-[11px] truncate">${activeGoal.repRange[0]}–${activeGoal.repRange[1]}下 · 休${activeGoal.restSec}s</span>
            <span class="opacity-75 shrink-0 transition-transform ${state.goalDrawerOpen ? 'rotate-180' : ''}">${ic('chevDown', 'w-3 h-3')}</span>
          </button>
          <div class="flex items-center gap-1.5 shrink-0">
            ${activeGoal.id === 'custom' ? `<button id="hero-edit-custom-goal" class="px-2 py-1 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-[11px] font-bold">參數</button>` : ''}
          </div>
        </div>
        ${state.goalDrawerOpen ? `
          <div class="space-y-1.5 fade-in">
            <div class="grid grid-cols-4 gap-1 p-1 rounded-xl bg-black/25 border border-white/10">
              ${TRAINING_GOALS.map(g => {
                const gm = g.id === 'custom' ? getActiveGoalMeta('custom') : g;
                const act = activeGoal.id === g.id;
                return `<button data-set-goal="${g.id}" title="${escapeHtml(gm.desc)}" class="py-1.5 px-1.5 rounded-lg text-xs font-bold transition-all text-center truncate ${act ? 'text-white shadow-sm' : 'opacity-75 hover:opacity-100 hover:bg-white/10'}" style="${act ? `background:${g.color}` : ''}">${g.short}</button>`;
              }).join('')}
            </div>
            <div class="text-[11px] opacity-85 truncate px-0.5">${escapeHtml(activeGoal.name)}：${escapeHtml(activeGoal.desc)}</div>
          </div>
        ` : ''}
      </div>

      ${hasHealthAlert ? `
        <div class="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-white/15 text-[11px]">
          ${hSnap.bpClass?.high ? `<button data-open-health="1" class="px-2 py-0.5 rounded-lg font-bold bg-[#e11d48]/85 text-white flex items-center gap-1">${ic('shieldAlert', 'w-3 h-3')}血壓 ${hSnap.bpSys}/${hSnap.bpDia} · 避免閉氣發力</button>` : ''}
          ${hSnap.isHighSteps ? `<button data-open-health="1" class="px-2 py-0.5 rounded-lg font-bold bg-[#d97706]/85 text-white flex items-center gap-1">${ic('activity', 'w-3 h-3')}高步數 ${hSnap.steps.toLocaleString()} 步 · 下肢微調</button>` : ''}
        </div>
      ` : ''}

      ${totalSets > 0 ? `<div class="w-full h-1.5 rounded-full bg-white/15 overflow-hidden"><div class="h-full rounded-full transition-all duration-300" style="width:${pct}%; background:${pct === 100 ? '#10b981' : '#38bdf8'}"></div></div>` : ''}
    </section>
  `;
}

// =========================================================================
// TAB 2 (DEDICATED PAGE): WEEKLY SPLIT + MESOCYCLE + INJURY SHIELD + 24 TEMPLATES
// =========================================================================
const PLAN_TPL_CATS = [
  { id: 'all', label: '全部課表' },
  { id: 'strength', label: '肌力增肌' },
  { id: 'power', label: '爆發力' },
  { id: 'cardio', label: '心肺 HIIT' },
  { id: 'endurance', label: '肌耐力' },
  { id: 'hybrid', label: '混合體能' }
];

function renderPlanTab() {
  const meso = getMesocyclePhase();
  const todaySplit = getTodaySplitInfo();
  const split = state.weeklySplit || getDefaultWeeklySplit();
  const smartWeek = computeSmartWeekSchedule();
  const weekDays = smartWeek.days;
  const todayIdx = Math.max(0, weekDays.findIndex(d => d.isToday));
  const selIdx = (typeof state.selectedPlanDayIdx === 'number' && state.selectedPlanDayIdx >= 0 && state.selectedPlanDayIdx <= 6)
    ? state.selectedPlanDayIdx : todayIdx;
  const selDay = weekDays[selIdx] || weekDays[todayIdx];
  const trainedThisWeek = weekDays.filter(d => d.trained).length;
  const scheduledDays = weekDays.filter(d => d.sched.id !== 'rest').length || 3;
  const ringPct = Math.min(100, Math.round((trainedThisWeek / scheduledDays) * 100));
  const ringR = 23, ringCirc = 2 * Math.PI * ringR, ringOffset = ringCirc * (1 - ringPct / 100);
  const activeSub = state.planSubTab || 'templates';
  const shownTpls = state.planTplCat === 'all' ? WORKOUT_TEMPLATES : WORKOUT_TEMPLATES.filter(t => t.cat === state.planTplCat);

  return `
    <div class="space-y-4 fade-in">
      <!-- 1. Interactive History-Aware Smart Weekly Calendar Hero -->
      <section class="hero-panel rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3.5 min-w-0">
            <div class="relative w-14 h-14 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 56 56" class="w-14 h-14 -rotate-90">
                <circle cx="28" cy="28" r="${ringR}" fill="none" stroke="currentColor" stroke-opacity="0.16" stroke-width="5" />
                <circle cx="28" cy="28" r="${ringR}" fill="none" stroke="#10b981" stroke-width="5" stroke-linecap="round" stroke-dasharray="${ringCirc.toFixed(1)}" stroke-dashoffset="${ringOffset.toFixed(1)}" />
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center font-mono">
                <span class="text-xs font-bold leading-none">${ringPct}%</span>
                <span class="opacity-70 leading-none mt-0.5" style="font-size:9px">本週</span>
              </div>
            </div>
            <div class="min-w-0 space-y-0.5">
              <div class="text-xs opacity-75 font-semibold">本週智慧排程（點擊任一日檢視實練）</div>
              <h2 class="text-base sm:text-lg font-bold leading-snug">${todaySplit.weekdayLabel}：${escapeHtml(todaySplit.meta.label)}</h2>
              <div class="text-xs font-mono opacity-85">本週完訓 ${trainedThisWeek}/${scheduledDays} 日 · W${meso.currentWeek}/${meso.totalWeeks}${meso.isDeload ? '（減量週）' : ''}</div>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-1.5 shrink-0">
            ${smartWeek.hasAnyAdapt ? `<button id="plan-smart-rebalance" class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#f59e0b] text-white flex items-center gap-1">${ic('sparkles', 'w-3.5 h-3.5')}依實練智慧重排</button>` : ''}
            <button id="plan-open-interval" class="px-3 py-1.5 rounded-xl text-xs font-semibold border border-white/25 hover:bg-white/10 flex items-center gap-1">${ic('flame', 'w-3.5 h-3.5')}間歇計時</button>
            <button id="plan-load-today" class="px-3.5 py-1.5 rounded-xl text-white text-xs font-semibold flex items-center gap-1 bg-white/15 hover:bg-white/25 border border-white/30 transition-colors">${ic('calendarCheck', 'w-3.5 h-3.5')}${todaySplit.dayCode === 'rest' ? '放鬆拉筋' : '載入今日'}</button>
          </div>
        </div>

        <!-- Clickable Mon-Sun Smart Grid -->
        <div class="grid grid-cols-7 gap-1.5 pt-2 border-t border-current/15">
          ${weekDays.map(d => {
            const isSel = d.idx === selIdx;
            const badgeMeta = d.trained ? (d.actualMeta || d.sched) : d.smartMeta;
            return `
              <button data-plan-select-day="${d.idx}" class="relative flex flex-col items-center gap-1 py-1.5 rounded-xl transition-all ${isSel ? 'ring-2 ring-white bg-white/15' : d.isToday ? 'ring-1 ring-white/50 bg-white/10' : 'bg-white/5 hover:bg-white/10'}">
                <span class="text-[11px] font-mono ${isSel ? 'font-bold' : 'opacity-75'}">${d.shortLbl}</span>
                <span class="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold" style="background:${d.trained ? '#10b981' : badgeMeta.id !== 'rest' ? `color-mix(in srgb, ${badgeMeta.color} 55%, rgba(148,163,184,0.2))` : 'rgba(148,163,184,0.16)'}; color:#ffffff">
                  ${d.trained ? ic('check', 'w-3.5 h-3.5') : badgeMeta.short}
                </span>
                ${d.adapted ? `<span class="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#f59e0b]" title="${escapeHtml(d.adaptReason)}"></span>` : ''}
              </button>`;
          }).join('')}
        </div>

        <!-- Selected Day Detail Drawer (Collapsible for ultra-clean height) -->
        ${state.planDayDrawerOpen ? `
        <div class="p-3 rounded-xl bg-black/20 border border-white/15 space-y-2 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="font-bold flex items-center gap-1.5">
              <span>${selDay.lbl}（${selDay.iso}）</span>
              ${selDay.isToday ? `<span class="px-1.5 py-0.5 rounded text-[10px] bg-white/20">今天</span>` : ''}
              ${selDay.trained ? `<span class="px-1.5 py-0.5 rounded text-[10px] bg-[#10b981] text-white">已完訓 · ${escapeHtml(selDay.actualMuscles.join('、') || selDay.actualMeta?.short || '')}</span>`
                : selDay.adapted ? `<span class="px-1.5 py-0.5 rounded text-[10px] bg-[#f59e0b] text-white">智慧順延：${escapeHtml(selDay.smartMeta.label)}</span>`
                : `<span class="px-1.5 py-0.5 rounded text-[10px] bg-white/15">排定：${escapeHtml(selDay.sched.label)}</span>`}
            </div>
            <div class="flex items-center gap-1.5">
              ${!selDay.trained ? `
                <select data-split-day="${selDay.idx}" class="px-2 py-1 rounded-lg bg-black/30 border border-white/20 text-xs font-semibold text-white">
                  ${SPLIT_DAY_OPTIONS.map(opt => `<option value="${opt.id}" ${selDay.schedCode === opt.id ? 'selected' : ''} style="color:#0f172a">${opt.label}</option>`).join('')}
                </select>
              ` : ''}
              ${selDay.iso <= formatDateISO(new Date()) ? `<button data-plan-quick-backfill="${selDay.iso}" class="px-2.5 py-1 rounded-lg bg-[#059669] text-white font-semibold hover:opacity-90">${selDay.trained ? '快速補記' : '30秒快速補錄'}</button>` : ''}
            </div>
          </div>

          ${selDay.trained ? `
            <div class="space-y-1.5">
              ${selDay.dayLogs.map(log => `
                <div class="p-2.5 rounded-lg bg-black/25 border border-white/10 space-y-1">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-bold truncate">${escapeHtml(log.title || (log.muscles || []).map(m => MUSCLE_MAP[m]?.name || m).join('＋') || '訓練紀錄')}</span>
                    <div class="flex items-center gap-2 shrink-0 font-mono text-[11px]">
                      <span>${log.effectiveSets ?? log.totalSets}組 · ${log.durationMin}分</span>
                      <button data-share-log="${log.id}" class="px-1.5 py-0.5 rounded bg-white/20 hover:bg-white/30 text-white font-sans font-semibold">圖卡</button>
                      <button data-edit-log="${log.id}" class="px-1.5 py-0.5 rounded bg-white/20 hover:bg-white/30 text-white font-sans font-semibold">編輯</button>
                      <button data-del-log="${log.id}" class="px-1.5 py-0.5 rounded bg-[#e11d48]/80 hover:bg-[#e11d48] text-white font-sans font-semibold">刪除</button>
                    </div>
                  </div>
                  <div class="opacity-85 leading-snug">${(log.items || []).map(it => `${escapeHtml(EX_MAP[it.id]?.name || it.customName || it.id)} (${(it.sets || []).length}組)`).join(' · ')}</div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="opacity-85 leading-relaxed">
              ${selDay.adapted ? `${escapeHtml(selDay.adaptReason)}。` : selDay.sched.id === 'rest' ? '此日排定為休息恢復日，可執行 5 分鐘動態暖身或拉筋舒緩。' : `排定目標：${escapeHtml(selDay.sched.label)}；可由右上角直接調整或點擊「30秒快速補錄」紀錄混合訓練。`}
            </div>
          `}
        </div>
        ` : `<div class="text-[11px] opacity-75 text-center">點擊上方任一日方塊即可檢視當天實練紀錄或 30 秒快速補錄</div>`}
      </section>

      <!-- 2. Today Smart Recommendation (Compact + Neglected Muscle Alert + Gym-Aware Adaptation) -->
      ${(() => {
        const rec = getSmartDayRecommendations(state.smartPickTodayId || null);
        const activeToday = rec.todayChoices.find(c => c.tpl.id === rec.chosenTodayId) || rec.todayChoices[0];
        const effIds = activeToday.adaptedIds || activeToday.tpl.ids || [];
        const activePreset = getGymPreset(state.activeGym);
        const previewItems = effIds.slice(0, 5).map(id => {
          const ex = EX_MAP[id]; if (!ex) return null;
          const gm = state.activeGym ? getGymMachinesForExercise(id, state.activeGym) : [];
          return { name: ex.name, brand: gm.length ? gm[0].brand : '' };
        }).filter(Boolean);
        return `
        <section class="surface-card rounded-2xl p-4 space-y-3" style="border-top: 3px solid var(--accent)">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('sparkles', 'w-4 h-4')}今日智慧推薦（${rec.todayLabel}）</h3>
              <p class="text-xs text-[var(--muted-foreground)] mt-0.5">
                ${rec.yestTrained
                  ? `昨日（${rec.yestLabel}）已練：<span class="font-semibold text-[var(--foreground)]">${escapeHtml(rec.yestMuscleNames.join('、'))}</span>`
                  : `依肌群恢復度、久未練部位與傷痛保護為你動態推薦今日方案`}
              </p>
            </div>
            <span class="px-2 py-0.5 rounded-full text-xs font-mono font-bold text-[#059669] shrink-0" style="background:color-mix(in srgb, #059669 12%, transparent)">恢復 ${activeToday.avgRec}%</span>
          </div>
          ${state.activeGym ? `
            <div class="px-3 py-1.5 rounded-xl text-xs font-semibold flex flex-wrap items-center justify-between gap-1.5 text-[#059669]" style="background:color-mix(in srgb, #059669 10%, var(--background)); border:1px solid color-mix(in srgb, #059669 30%, transparent)">
              <span class="flex items-center gap-1.5">${ic('building', 'w-3.5 h-3.5 shrink-0')}已鎖定「${escapeHtml(activePreset?.name || state.activeGym)}」器械清單推薦</span>
              ${activeToday.gymAdapt?.adaptedCount ? `<span class="text-[11px] opacity-90">已自動替換 ${activeToday.gymAdapt.adaptedCount} 項分店未配備動作</span>` : `<span class="text-[11px] opacity-90">100% 符合分店器械</span>`}
            </div>
          ` : ''}
          ${rec.neglectedBanner ? `
            <div class="px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 text-[#b45309]" style="background:color-mix(in srgb, #f59e0b 14%, var(--background)); border:1px solid color-mix(in srgb, #f59e0b 35%, transparent)">
              ${ic('alert', 'w-3.5 h-3.5 shrink-0')}<span>${escapeHtml(rec.neglectedBanner)}</span>
            </div>
          ` : ''}
          ${(() => {
            const hSnap = getLatestHealthSnapshot();
            if (!hSnap.bpClass?.high && !hSnap.isHighSteps) return '';
            return `<div class="flex flex-wrap gap-1.5 text-xs">
              ${hSnap.bpClass?.high ? `<button data-open-health="1" class="px-2.5 py-1 rounded-xl font-semibold flex items-center gap-1 text-[#be123c]" style="background:color-mix(in srgb, #e11d48 10%, var(--background)); border:1px solid color-mix(in srgb, #e11d48 32%, transparent)">${ic('shieldAlert', 'w-3.5 h-3.5 shrink-0')}血壓 ${hSnap.bpSys}/${hSnap.bpDia} · 避免閉氣發力</button>` : ''}
              ${hSnap.isHighSteps ? `<button data-open-health="1" class="px-2.5 py-1 rounded-xl font-semibold flex items-center gap-1 text-[#b45309]" style="background:color-mix(in srgb, #f59e0b 12%, var(--background)); border:1px solid color-mix(in srgb, #f59e0b 35%, transparent)">${ic('activity', 'w-3.5 h-3.5 shrink-0')}高步數日 ${hSnap.steps.toLocaleString()} 步 · 已微調下肢恢復</button>` : ''}
            </div>`;
          })()}

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            ${rec.todayChoices.map((c, idx) => {
              const sel = c.tpl.id === activeToday.tpl.id;
              const badge = idx === 0 ? '今日首選' : idx === 1 ? '肌力替換' : '有氧 / 輕量';
              const cCol = c.tpl.color || (idx === 0 ? '#2563eb' : idx === 1 ? '#7c3aed' : '#059669');
              return `<button data-smart-today-pick="${c.tpl.id}" class="p-2.5 rounded-xl border text-left transition-all ${sel ? 'shadow-sm' : 'bg-[var(--background)] border-[var(--border)] hover:border-[var(--foreground)]/30'}" style="${sel ? `background:color-mix(in srgb, ${cCol} 10%, var(--card)); border-color:${cCol}; border-left:3.5px solid ${cCol}` : `border-left:3px solid color-mix(in srgb, ${cCol} 45%, transparent)`}">
                <div class="flex items-center justify-between gap-1 text-[11px] font-bold">
                  <span style="color:${cCol}">${badge}</span>
                  <span class="font-mono text-[var(--muted-foreground)]">${c.avgRec}%</span>
                </div>
                <div class="text-xs sm:text-sm font-bold truncate mt-0.5 text-[var(--foreground)]">${escapeHtml(c.tpl.name)}</div>
              </button>`;
            }).join('')}
          </div>
          <div class="flex flex-wrap items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
            ${previewItems.map(p => `<span class="px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)]">${escapeHtml(p.name)}${p.brand ? ` <span class="text-[10px] font-semibold" style="color:var(--accent)">· ${escapeHtml(p.brand)}</span>` : ''}</span>`).join('')}
            ${effIds.length > 5 ? `<span>＋${effIds.length - 5} 項</span>` : ''}
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button data-smart-load-today="${activeToday.tpl.id}" class="flex-1 py-2 px-3 rounded-xl text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 hover:opacity-95 shadow-sm" style="background:var(--accent)">${ic('play', 'w-4 h-4')}套用今日課表：${escapeHtml(activeToday.tpl.name)}</button>
            <button data-open-warmup="1" class="py-2 px-3 rounded-xl text-xs font-semibold border border-[var(--border)] bg-[var(--background)] hover:border-[#0d9488] hover:text-[#0d9488] flex items-center gap-1 shrink-0">${ic('sparkles', 'w-3.5 h-3.5 text-[#0d9488]')}${hasWarmupToday() ? '已暖身' : '5分暖身'}</button>
          </div>
        </section>`;
      })()}

      <!-- 3. Compact 4-Subtab Switcher (Elevated Card Pills — Zero Solid-Blue Overload) -->
      <section class="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div class="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-[var(--background)] border border-[var(--border)]">
          ${[
            { id: 'templates', label: `課表庫 (${WORKOUT_TEMPLATES.length})` },
            { id: 'split', label: '一週範本' },
            { id: 'meso', label: '週期減量' },
            { id: 'injury', label: `傷痛護盾${state.injuryShields.length ? ` (${state.injuryShields.length})` : ''}` }
          ].map(t => `<button data-plan-subtab="${t.id}" class="py-2 px-1.5 rounded-lg text-xs font-bold transition-all text-center ${activeSub === t.id ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] border border-transparent'}">${t.label}</button>`).join('')}
        </div>

        ${activeSub === 'templates' ? `
          <div class="space-y-3">
            ${(state.customTemplates || []).length > 0 ? `
              <div class="space-y-2">
                <div class="text-xs font-bold text-[#d97706] flex items-center gap-1">${ic('star', 'w-3.5 h-3.5')}我的常用課表 (${state.customTemplates.length})</div>
                <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  ${state.customTemplates.map(ct => `
                    <div class="p-3 rounded-xl bg-[var(--background)] border border-[#d97706]/40 flex flex-col justify-between gap-2">
                      <div class="space-y-0.5">
                        <div class="flex items-center justify-between gap-1">
                          <span class="text-xs sm:text-sm font-bold truncate">${escapeHtml(ct.name)}</span>
                          <div class="flex items-center gap-2 shrink-0">
                            <button data-edit-custom-tpl="${ct.id}" class="text-[11px] text-[var(--accent)] hover:underline font-semibold">編輯</button>
                            <button data-del-custom-tpl="${ct.id}" class="text-[11px] text-[var(--muted-foreground)] hover:text-[#e11d48]">刪除</button>
                          </div>
                        </div>
                        <div class="text-xs text-[var(--muted-foreground)] line-clamp-1">${(ct.ids || []).map(id => EX_MAP[id]?.name || id).join(' · ')}</div>
                        <div class="text-[11px] font-mono text-[var(--muted-foreground)]">${estimateTemplatePreview(ct.ids).summaryText}</div>
                      </div>
                      <button data-load-custom-tpl="${ct.id}" class="w-full py-1.5 rounded-lg text-xs font-bold border transition-colors" style="background:color-mix(in srgb, #d97706 13%, var(--card)); color:#d97706; border-color:color-mix(in srgb, #d97706 40%, transparent)">套用我的課表</button>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              ${(() => {
                const catColors = { all: '#475569', hypertrophy: '#2563eb', power: '#f97316', cardio: '#06b6d4', endurance: '#059669', hybrid: '#7c3aed' };
                return PLAN_TPL_CATS.map(c => {
                  const act = state.planTplCat === c.id;
                  const cc = catColors[c.id] || '#475569';
                  return `<button data-plan-tpl-cat="${c.id}" class="py-1.5 px-2 rounded-xl text-xs font-bold border transition-all text-center ${act ? 'shadow-sm' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}" style="${act ? `background:color-mix(in srgb, ${cc} 13%, var(--card)); border-color:${cc}; color:${cc}` : ''}">${c.label}</button>`;
                }).join('');
              })()}
            </div>
            ${(() => {
              const lim = state.planShowAllTpls ? shownTpls.length : 6;
              const visTpls = shownTpls.slice(0, lim);
              return `
                <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  ${visTpls.map(t => {
                    const adapted = state.activeGym ? adaptTemplateForGym(t, state.activeGym) : null;
                    const previewIds = (adapted && adapted.ids.length) ? adapted.ids : t.ids;
                    const activeGymPreset = state.activeGym ? getGymPreset(state.activeGym) : null;
                    const estPrev = estimateTemplatePreview(previewIds);
                    return `
                    <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] flex flex-col justify-between gap-2 min-w-0 overflow-hidden" style="border-left: 3.5px solid ${t.color}">
                      <div class="space-y-1">
                        <div class="flex items-center justify-between gap-1.5">
                          <div class="text-xs sm:text-sm font-bold leading-snug">${escapeHtml(t.name)}</div>
                          ${t.goal && GOAL_MAP[t.goal] ? `<span class="px-1.5 py-0.5 rounded text-[11px] font-bold shrink-0" style="background:color-mix(in srgb, ${GOAL_MAP[t.goal].color} 14%, transparent); color:${GOAL_MAP[t.goal].color}">${GOAL_MAP[t.goal].short}</span>` : ''}
                        </div>
                        <div class="text-xs text-[var(--muted-foreground)] leading-snug line-clamp-2">${previewIds.map(id => EX_MAP[id]?.name || id).join(' · ')}</div>
                        ${estPrev.summaryText ? `<div class="text-[11px] font-mono text-[var(--muted-foreground)]">${estPrev.summaryText}</div>` : ''}
                        ${adapted && adapted.replacements.length > 0 ? `<div class="text-[11px] font-semibold text-[#059669] truncate">${ic('building', 'w-3 h-3 inline')} 已依 ${escapeHtml(activeGymPreset?.shortName || state.activeGym)} 適配 ${adapted.replacements.length} 項</div>` : ''}
                      </div>
                      <div class="flex items-center gap-1.5">
                        <button data-plan-load-tpl="${t.id}" class="flex-1 py-1.5 rounded-lg text-xs font-bold border transition-colors" style="background:color-mix(in srgb, ${t.color} 12%, var(--card)); color:${t.color}; border-color:color-mix(in srgb, ${t.color} 35%, transparent)">套用課表</button>
                        ${t.intervalPreset ? `<button data-open-interval="${t.intervalPreset}" class="btn-ghost px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 shrink-0">${ic('flame', 'w-3.5 h-3.5 text-[#f97316]')}計時</button>` : ''}
                      </div>
                    </div>`;
                  }).join('')}
                </div>
                ${shownTpls.length > 6 ? `<button id="plan-toggle-all-tpls" class="w-full py-2 rounded-xl border border-[var(--border)] bg-[var(--background)] text-xs font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)]">${state.planShowAllTpls ? '收起課表庫（只看精選 6 套）' : `展開全部課表（剩餘 ${shownTpls.length - 6} 套）`}</button>` : ''}
              `;
            })()}
          </div>
        ` : activeSub === 'split' ? `
          <div class="space-y-3.5">
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
              ${WEEKLY_SPLIT_PRESETS.map(p => `<button data-split-preset="${p.id}" class="px-3 py-2 rounded-xl text-xs font-bold border transition-all text-center ${split.presetId === p.id ? 'shadow-sm' : 'btn-ghost'}" style="${split.presetId === p.id ? 'background:color-mix(in srgb, var(--accent) 12%, var(--card)); border-color:var(--accent); color:var(--accent)' : ''}">${p.name}</button>`).join('')}
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              ${WEEKDAY_LABELS.map((wlbl, idx) => {
                const code = split.days?.[idx] || 'rest';
                const meta = SPLIT_DAY_MAP[code] || SPLIT_DAY_MAP.rest;
                return `
                  <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5" style="border-top: 3px solid ${meta.color}">
                    <div class="flex items-center justify-between">
                      <span class="text-xs font-bold">${wlbl}</span>
                      <span class="px-1.5 py-0.5 rounded text-[11px] font-bold text-white" style="background:${meta.color}">${meta.short}</span>
                    </div>
                    <select data-split-day="${idx}" class="w-full px-1.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-semibold">
                      ${SPLIT_DAY_OPTIONS.map(opt => `<option value="${opt.id}" ${code === opt.id ? 'selected' : ''}>${opt.label}</option>`).join('')}
                    </select>
                  </div>`;
              }).join('')}
            </div>
          </div>
        ` : activeSub === 'meso' ? `
          <div class="space-y-3.5">
            <div class="flex items-center justify-between gap-2">
              <div>
                <div class="text-sm font-bold">週期化與減量週排程</div>
                <div class="text-xs font-semibold mt-0.5" style="color:${meso.isDeload ? '#0d9488' : 'var(--accent)'}">${escapeHtml(meso.phaseLabel)}</div>
              </div>
              <select id="meso-len-select" class="px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] text-xs font-mono font-bold">
                ${[4, 5, 6, 8].map(n => `<option value="${n}" ${meso.totalWeeks === n ? 'selected' : ''}>${n} 週</option>`).join('')}
              </select>
            </div>
            <div class="grid gap-1.5" style="grid-template-columns: repeat(${meso.totalWeeks}, minmax(0, 1fr))">
              ${Array.from({ length: meso.totalWeeks }, (_, idx) => {
                const wk = idx + 1, isCur = wk === meso.currentWeek, isDel = wk === meso.totalWeeks;
                return `<button data-meso-week="${wk}" class="p-2 rounded-xl border text-center transition-all ${isCur ? 'text-white shadow-sm' : 'bg-[var(--background)] border-[var(--border)]'}" style="${isCur ? `background:${isDel ? '#0d9488' : 'var(--accent)'}; border-color:${isDel ? '#0d9488' : 'var(--accent)'}` : ''}">
                  <div class="text-xs font-mono font-bold">W${wk}</div>
                  <div class="text-xs ${isCur ? 'opacity-90' : 'text-[var(--muted-foreground)]'}">${isDel ? '減量' : wk === 1 ? '基準' : `+${wk - 1}`}</div>
                </button>`;
              }).join('')}
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)] text-xs">
              <button id="meso-deload-toggle" class="px-3 py-1.5 rounded-xl font-semibold border ${meso.forceDeload ? 'text-white border-[#0d9488]' : 'btn-ghost'}" style="${meso.forceDeload ? 'background:#0d9488' : ''}">${meso.forceDeload ? '已開啟減量週' : '提前啟動減量週'}</button>
              <button id="meso-next-week" class="px-3.5 py-1.5 rounded-xl text-white font-semibold" style="background:var(--accent)">${meso.currentWeek >= meso.totalWeeks ? '開啟新一輪 (W1)' : `推進至 W${meso.currentWeek + 1}`}</button>
            </div>
          </div>
        ` : `
          <div class="grid sm:grid-cols-2 gap-2.5">
            ${INJURY_SHIELDS.map(sh => {
              const on = state.injuryShields.includes(sh.id);
              return `
                <button data-injury-toggle="${sh.id}" class="text-left p-3 rounded-xl border transition-all space-y-1 ${on ? 'shadow-sm' : 'bg-[var(--background)] border-[var(--border)]'}" style="${on ? `border-color:${sh.color}; background:color-mix(in srgb, ${sh.color} 10%, var(--card))` : ''}">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs sm:text-sm font-bold" style="${on ? `color:${sh.color}` : ''}">${sh.name}</span>
                    <span class="px-2 py-0.5 rounded text-xs font-bold ${on ? 'text-white' : 'bg-[var(--secondary)] text-[var(--muted-foreground)]'}" style="${on ? `background:${sh.color}` : ''}">${on ? '保護中' : '未開啟'}</span>
                  </div>
                  <p class="text-xs text-[var(--muted-foreground)] leading-snug">${escapeHtml(sh.desc)}</p>
                </button>`;
            }).join('')}
            <div class="p-3 rounded-xl border border-dashed border-[var(--border)] bg-[var(--background)] flex flex-col justify-between gap-2">
              <div class="text-xs font-bold text-[#059669]">復健伸展與關節保健</div>
              <div class="flex items-center gap-1.5">
                <button id="plan-go-rehab" class="flex-1 py-1.5 px-2.5 rounded-lg text-white text-xs font-semibold text-center" style="background:#059669">前往拉筋復健</button>
                ${state.injuryShields.length ? `<button id="plan-clear-injuries" class="btn-ghost py-1.5 px-2.5 rounded-lg text-xs font-semibold shrink-0">全部解除</button>` : ''}
              </div>
            </div>
          </div>
        `}
      </section>
    </div>
  `;
}

const MUSCLE_SHORT_LABELS = { all: '全部', chest: '胸', back: '背', shoulders: '肩', arms: '手臂', legs: '腿臀', core: '核心', power: '爆發', cardio: '心肺' };

// Bilingual HK / TW / EN Fitness Synonym Expansion for Instant Search
const SEARCH_SYNONYM_GROUPS = [
  ['跑步', '慢跑', '路跑', '緩跑', '平跑', '跑步機', 'jog', 'jogging', 'run', 'running', 'treadmill'],
  ['跳繩', '跳神', '雙迴旋', 'jump rope', 'skipping'],
  ['引體上升', '引體向上', '拉單槓', '單槓', 'pullup', 'pull-up', 'chinup'],
  ['掌上壓', '伏地挺身', '俯臥撐', 'pushup', 'push-up'],
  ['行山', '爬山', '遠足', '健行', '登山', 'hiking', 'hike', 'trail'],
  ['健走', '快走', '散步', '步行', 'walking', 'walk'],
  ['單車', '腳踏車', '踩單車', '騎車', '公路車', '飛輪', '健身車', 'bike', 'cycling'],
  ['游泳', '游水', '自由式', '蛙式', '蛙泳', 'swim', 'swimming'],
  ['平板支撐', '棒式', '平板', 'plank'],
  ['硬拉', '硬舉', '六角槓', 'deadlift', 'rdl', 'dl'],
  ['卧推', '臥推', '推胸', '胸推', 'bench', 'chest press'],
  ['深蹲', '蹲舉', '空氣深蹲', '靠牆蹲', 'squat'],
  ['哈克', 'hack', 'v字下蹲', '皮帶深蹲', 'belt squat'],
  ['臀推', '臀橋', 'hip thrust', 'glute bridge', 'booty'],
  ['蹬腿', '腿推', 'leg press'],
  ['腿伸展', '踢腿', 'leg extension'],
  ['腿屈伸', '腿後勾', 'leg curl', 'hamstring'],
  ['外展', 'abduction', 'abductor'],
  ['樓梯機', '登階機', 'stairmaster', 'stair'],
  ['蝴蝶機', '夾胸', 'pec deck', 'fly'],
  ['史密斯', 'smith'],
  ['划船', '划艇', 't型杆', 't-bar', 'row'],
  ['下拉', '高拉', 'pulldown', 'lat'],
  ['推肩', '肩推', 'shoulder press', 'ohp'],
  ['二頭', '彎舉', 'bicep', 'curl'],
  ['三頭', '下壓', 'tricep', 'pushdown'],
  ['捲腹', '仰臥起坐', '腹肌', '馬甲線', 'crunch', 'abs'],
  ['山羊挺身', '羅馬椅', '背部伸展', 'hyperextension', 'back extension'],
  ['開合跳', 'jumping jack'],
  ['高抬腿', 'high knee'],
  ['波比', '波比跳', 'burpee'],
  ['保加利亞', '分腿蹲', '單腳蹲', 'bgss', 'bulgarian', 'split squat'],
  ['引體', '單槓', '拉單槓', 'pullup', 'pull-up', 'chinup', 'chin-up'],
  ['雙槓', '撐體', 'dip', 'dips'],
  ['側平舉', '飛鳥', '中束', 'lateral raise'],
  ['臉拉', '面拉', '後束', 'face pull'],
  ['拉背', '練背', '背闊', 'back', 'lat'],
  ['啞鈴', 'db', 'dumbbell'],
  ['槓鈴', 'bb', 'barbell'],
  ['壺鈴', 'kb', 'kettlebell'],
  ['彈力帶', '阻力帶', '橡筋帶', 'band'],
  ['北歐', '腿後防傷', 'nordic'],
  ['手槍', '單腳深蹲', 'pistol'],
  ['哥本哈根', '內收肌', 'copenhagen'],
  ['龍旗', 'dragon flag'],
  ['土耳其', 'tgu', 'turkish'],
  ['拳擊', '打拳', '沙包', 'boxing', 'shadow'],
  ['熊爬', 'bear crawl'],
  ['哥薩克', '側蹲', 'cossack'],
  ['蜘蛛彎舉', 'spider curl'],
  ['佐特曼', 'zottman']
];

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
      if (state.filterMuscle !== 'all' && ex.muscle !== state.filterMuscle) return false;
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
          const isFav = state.favorites.includes(ex.id);
          const machineLabel = gymMachines.length
            ? (gymMachines.length === 1 ? `${gymMachines[0].brand} ${gymMachines[0].name}` : `${gymMachines[0].brand} 等 ${gymMachines.length} 台機`)
            : '';
          return `
            <article class="surface-card ex-card rounded-2xl p-2.5 flex flex-col justify-between gap-2 min-w-0 overflow-hidden transition-all ${forbidden ? 'forbidden-card' : 'hover:shadow-md'}" style="border-left: 3.5px solid ${forbidden ? '#94a3b8' : m.color}">
              <div class="flex gap-2.5 items-center">
                <button data-inspect="${ex.id}" class="w-16 h-14 rounded-xl pose-stage border border-[var(--border)] shrink-0 overflow-hidden hover:opacity-95" title="點擊查看教學與解剖圖">
                  ${renderItemThumbHTML(ex.id, ex.pose, 0.72, ex.equipment, forbidden ? '#64748b' : m.color, Boolean(ex.isCustom))}
                </button>
                <div class="min-w-0 flex-1 space-y-0.5">
                  <div class="flex items-start justify-between gap-1">
                    <button data-inspect="${ex.id}" class="text-xs sm:text-sm font-bold text-left leading-snug line-clamp-1 hover:underline">${escapeHtml(ex.name)}</button>
                    <button data-fav="${ex.id}" class="p-0.5 shrink-0 ${isFav ? 'text-[#d97706]' : 'text-[var(--muted-foreground)] hover:text-[#d97706]'}">${ic('star', 'w-3.5 h-3.5', isFav ? 'currentColor' : 'none')}</button>
                  </div>
                  ${ex.en ? `<div class="text-[11px] text-[var(--muted-foreground)] truncate leading-tight">${escapeHtml(ex.en)}</div>` : ''}
                  <div class="flex items-center gap-1 flex-wrap pt-0.5">
                    <span class="px-1.5 py-0.5 rounded text-[11px] font-semibold" style="background:color-mix(in srgb, ${m.color} 14%, transparent); color:${m.color}">${m.name}</span>
                    <span class="px-1.5 py-0.5 rounded text-[11px] font-medium" style="background:color-mix(in srgb, ${eq.color} 13%, transparent); color:${eq.color}">${eq.name}</span>
                    ${conceptBadge ? `<span class="text-[11px] font-semibold" style="color:${conceptBadge.color}">· ${conceptBadge.label}</span>` : ''}
                  </div>
                  ${machineLabel ? `<div class="text-[11px] font-semibold truncate text-[#059669] flex items-center gap-1">${ic('building', 'w-3 h-3 shrink-0')}<span class="truncate">${escapeHtml(machineLabel)}</span></div>` : ''}
                </div>
                ${forbidden ? `<button data-add="${ex.id}" class="px-2 py-1.5 rounded-lg border border-[#e11d48]/50 text-[#e11d48] text-xs font-semibold shrink-0">原因</button>`
                  : inQueue ? `<span class="px-2 py-1.5 rounded-lg text-xs font-semibold text-[#059669] shrink-0" style="background:color-mix(in srgb, #059669 12%, transparent)">${ic('check', 'w-3.5 h-3.5')}</span>`
                  : `<button data-add="${ex.id}" class="px-2.5 py-1.5 rounded-lg text-white text-xs font-semibold shrink-0 flex items-center gap-0.5 hover:opacity-90" style="background:var(--accent)">${ic('plus', 'w-3.5 h-3.5')}加入</button>`}
              </div>
              ${forbidden ? `<div class="px-2 py-1 rounded-lg text-[11px] text-[#e11d48] leading-snug" style="background:color-mix(in srgb, #e11d48 8%, transparent)"><strong>${escapeHtml(forbidden.title)}：</strong>${escapeHtml(forbidden.reason)}</div>`
                : caution ? `<div class="px-2 py-1 rounded-lg text-[11px] text-[#b45309] truncate" style="background:color-mix(in srgb, #d97706 9%, transparent)">${escapeHtml(caution)}</div>` : ''}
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

function renderTrainTab() {
  const data = computeTrainCatalogData();
  const { anchor, queueIds, wholeSug, qRaw, useGlobal, activeGymName, activeGymPreset } = data;
  const prof = wholeSug.profile;
  const hasFilterActive = state.filterEquip !== 'all' || state.filterMuscle !== 'all' || qRaw || state.onlyFavorites || state.conceptFilter !== 'all';
  const recentFavs = getRecentFrequentExercises(6);
  const focusQueueMobile = state.queue.length > 0 && state.trainFocusMode === 'queue';

  return `
    <div class="space-y-3">
      ${renderTrainFocusStrip()}

      ${state.queue.length > 0 ? `
        <div class="lg:hidden grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[var(--background)] border border-[var(--border)]">
          <button data-train-focus="queue" class="py-2 rounded-lg text-xs font-bold transition-all ${focusQueueMobile ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">專注今日清單 (${state.queue.length})</button>
          <button data-train-focus="catalog" class="py-2 rounded-lg text-xs font-bold transition-all ${!focusQueueMobile ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">＋ 瀏覽動作庫</button>
        </div>
      ` : ''}

      <div class="grid lg:grid-cols-12 gap-5 items-start">
        ${focusQueueMobile ? `<div class="lg:hidden min-w-0">${renderQueuePanelHTML(false)}</div>` : ''}

        <!-- LEFT: COMPACT SEARCH, 2-ROW MUSCLE+EQUIP FILTER & PAGINATED CATALOG -->
        <div class="lg:col-span-7 xl:col-span-7 min-w-0 space-y-3 ${focusQueueMobile ? 'hidden lg:block' : ''}">
          <section class="surface-card rounded-2xl p-3 space-y-2">
            <!-- Row 0: Search + Warmup + Fav (+ Reset) -->
            <div class="flex items-center gap-1.5">
              <div class="relative flex-1 min-w-0">
                <span class="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]">${ic('search', 'w-4 h-4')}</span>
                <input id="ex-search" type="search" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" value="${escapeHtml(state.searchQuery)}" placeholder="搜尋中英動作、器械品牌（如 deadlift / TechnoGym）..." class="w-full h-9 pl-8 pr-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs sm:text-sm" />
              </div>
              <button data-open-warmup="1" title="課前 5 分鐘動態暖身" class="h-9 px-2.5 rounded-xl text-xs font-bold border shrink-0 flex items-center gap-1 ${hasWarmupToday() ? 'text-white border-[#059669]' : 'text-[#0d9488]'}" style="${hasWarmupToday() ? 'background:#059669' : 'background:color-mix(in srgb, #0d9488 10%, var(--card)); border-color:color-mix(in srgb, #0d9488 45%, var(--border))'}">${ic(hasWarmupToday() ? 'check' : 'sparkles', 'w-3.5 h-3.5')}${hasWarmupToday() ? '已暖身' : '暖身'}</button>
              <button id="toggle-fav-only" title="只看收藏動作" class="h-9 px-2.5 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1 shrink-0 ${state.onlyFavorites ? 'border-[#d97706] text-[#d97706]' : 'btn-ghost'}" style="${state.onlyFavorites ? 'background:color-mix(in srgb, #d97706 12%, transparent)' : ''}">${ic('star', 'w-3.5 h-3.5', state.onlyFavorites ? 'currentColor' : 'none')}</button>
              <button id="quick-clear-filters" title="重設所有篩選" class="h-9 px-2 rounded-xl text-xs font-semibold btn-ghost shrink-0 ${hasFilterActive ? '' : 'hidden'}">重設</button>
            </div>

            ${activeGymName ? `
              <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-xs border ${state.gymOnlyFilter ? 'border-[#059669]/45 text-[#059669]' : 'border-[var(--border)] text-[var(--muted-foreground)]'}" style="${state.gymOnlyFilter ? 'background:color-mix(in srgb, #059669 8%, var(--background))' : 'background:var(--background)'}">
                <span class="font-semibold flex items-center gap-1.5 truncate">${ic('building', 'w-3.5 h-3.5 shrink-0')}<span class="truncate">所在場館：${escapeHtml(activeGymPreset?.name || activeGymName)}</span></span>
                <button id="toggle-gym-only-filter" class="px-2 py-0.5 rounded-lg text-[11px] font-bold border shrink-0 transition-colors ${state.gymOnlyFilter ? 'text-white border-[#059669]' : 'btn-ghost'}" style="${state.gymOnlyFilter ? 'background:#059669' : ''}">${state.gymOnlyFilter ? '僅看分店器械：開' : '僅看分店器械：關'}</button>
              </div>
            ` : ''}

            <!-- Filter Row 1 (6 cols, uniform h-9): 全部 / 胸 / 背 / 肩 / 手臂 / 腿臀 -->
            <div class="grid grid-cols-6 gap-1.5">
              ${MUSCLES.slice(0, 6).map(m => {
                const act = state.filterMuscle === m.id && !useGlobal;
                return `<button data-muscle="${m.id}" class="muscle-btn h-9 px-1 rounded-xl text-xs font-semibold border flex items-center justify-center transition-all truncate ${act ? 'text-white shadow-sm' : 'bg-[var(--background)] border-[var(--border)] hover:border-[var(--foreground)]/30'}" style="${act ? `background:${m.color}; border-color:${m.color}` : ''}">${MUSCLE_SHORT_LABELS[m.id] || m.name}</button>`;
              }).join('')}
            </div>

            <!-- Filter Row 2 (6 cols, uniform h-9): 核心 / 爆發 / 心肺 / 間歇 + Always-Visible 器材 (2 cols) -->
            <div class="grid grid-cols-6 gap-1.5">
              ${MUSCLES.slice(6).map(m => {
                const act = state.filterMuscle === m.id && !useGlobal;
                const isHybridCat = m.id === 'power' || m.id === 'cardio';
                return `<button data-muscle="${m.id}" class="muscle-btn h-9 px-1 rounded-xl text-xs font-semibold border flex items-center justify-center transition-all truncate ${act ? 'text-white shadow-sm' : 'bg-[var(--background)] border-[var(--border)]'}" style="${act ? `background:${m.color}; border-color:${m.color}` : isHybridCat ? `border-color:color-mix(in srgb, ${m.color} 45%, var(--border)); color:${m.color}` : ''}">${MUSCLE_SHORT_LABELS[m.id] || m.name}</button>`;
              }).join('')}
              <button id="train-open-interval" title="間歇計時器" class="h-9 px-1 rounded-xl text-xs font-bold border flex items-center justify-center gap-0.5 transition-all truncate text-[#f97316]" style="background:color-mix(in srgb, #f97316 10%, var(--card)); border-color:color-mix(in srgb, #f97316 45%, var(--border))">${ic('flame', 'w-3 h-3 shrink-0')}間歇</button>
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

          <!-- WHOLE-SESSION FATIGUE & BIOMECHANICS MONITOR -->
          ${(state.queue.length > 0 || anchor) ? `
            <section class="surface-card rounded-2xl p-3.5 space-y-2.5" style="border-left: 3px solid var(--accent)">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="px-2 py-0.5 rounded-md text-xs font-bold text-white flex items-center gap-1" style="background:var(--accent)">${ic('activity', 'w-3 h-3')}${state.queue.length > 0 ? `整套監控 (${state.queue.length} 動作 · ${prof.totalEffectiveSets} 組)` : '動作銜接基準'}</span>
                  <span class="text-xs font-bold">${escapeHtml(anchor?.name || '')}</span>
                </div>
                ${state.queue.length === 0 ? `<button id="clear-anchor-btn" class="text-xs text-[var(--muted-foreground)] hover:text-[#e11d48]">清除基準</button>` : ''}
              </div>

              ${state.queue.length > 0 ? `
                <div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                  ${prof.joints.map(j => `
                    <div class="p-1.5 rounded-xl bg-[var(--background)] border ${j.overloaded ? 'border-[#e11d48]' : j.pct >= 75 ? 'border-[#d97706]' : 'border-[var(--border)]'} space-y-1">
                      <div class="flex items-center justify-between text-[11px]"><span class="font-semibold truncate">${j.name}</span><span class="font-mono font-bold ${j.overloaded ? 'text-[#e11d48]' : j.pct >= 75 ? 'text-[#d97706]' : ''}">${j.sets}/${j.cap}</span></div>
                      <div class="w-full h-1 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full transition-all" style="width:${j.pct}%; background:${j.overloaded ? '#e11d48' : j.pct >= 75 ? '#d97706' : j.color}"></div></div>
                    </div>`).join('')}
                </div>
              ` : ''}

              <div class="flex flex-wrap gap-1">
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
              </div>
            </section>
          ` : ''}

          <div id="train-catalog-results" class="space-y-3">
            ${renderTrainCatalogResultsHTML(data)}
          </div>
        </div>

        <!-- RIGHT (Desktop): PIXEL-ALIGNED 5-COLUMN PRO LOGGER (SUPPORTS STRENGTH + CARDIO) -->
        <aside class="hidden lg:block lg:col-span-5 xl:col-span-5 min-w-0 sticky top-20">
          ${renderQueuePanelHTML()}
        </aside>
      </div>
    </div>
  `;
}

function renderQueuePanelHTML(isMobileSheet = false) {
  const totalSets = state.queue.reduce((s, q) => s + q.sets.length, 0);
  const doneSets = state.queue.reduce((s, q) => s + q.sets.filter(x => x.done).length, 0);
  const effSets = state.queue.reduce((s, q) => s + countEffectiveSets(q.sets), 0);
  const progressPct = totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0;
  const liveVolKg = state.queue.reduce((sum, q) => {
    const ex = EX_MAP[q.id];
    return sum + q.sets.reduce((s2, st) => s2 + (st.reps || 0) * getEffectiveSetLoadKg(ex, st), 0);
  }, 0);
  const todayISO = formatDateISO(new Date());
  const isBackfill = state.sessionDate && state.sessionDate !== todayISO;
  const activeGymPreset = state.activeGym ? getGymPreset(state.activeGym) : null;
  const hasAnySeqWarn = state.queue.some((item, idx) => idx > 0 && Boolean(checkWholeSessionConflict(state.queue.slice(0, idx), EX_MAP[item.id])));
  const bwKg = getLatestBodyweightKg();

  return `
    <div class="surface-card rounded-2xl overflow-hidden flex flex-col min-w-0 ${isMobileSheet ? 'max-h-[88vh]' : ''}">
      <div class="px-4 py-3.5 border-b border-[var(--border)] space-y-2.5" style="background:color-mix(in srgb, ${isBackfill ? '#0284c7' : 'var(--accent)'} 7%, var(--card))">
        <div class="flex items-center justify-between gap-2">
          <div class="min-w-0">
            <h2 class="text-sm font-bold flex items-center gap-2">
              ${ic(isBackfill ? 'calendar' : 'dumbbell', 'w-4 h-4')}
              <span>${isBackfill ? '補錄歷史訓練' : '今日訓練日誌'}</span>
              <span class="px-2 py-0.5 rounded-md text-xs font-mono text-white" style="background:${isBackfill ? '#0284c7' : 'var(--accent)'}">${state.queue.length}</span>
            </h2>
            <p class="text-xs text-[var(--muted-foreground)] font-mono tabular-nums mt-0.5 truncate">
              ${isBackfill ? `補錄 ${state.sessionDate} · 正式 ${effSets} 組` : `完成 ${doneSets}/${totalSets} · 正式 ${effSets}組 · ${fmtVolume(liveVolKg)}${state.volumeUnit} · <span data-q-role="live-stopwatch" class="font-bold text-[var(--foreground)]">${formatMMSS(state.workoutElapsedSec)}</span>`}
            </p>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            ${state.queue.length >= 1 && !isBackfill ? `<button data-q-role="open-focus-mode" title="進入全螢幕極簡專注開練模式" class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-[#141416] flex items-center gap-1 shadow-sm" style="background:var(--accent)">${ic('zap', 'w-3 h-3')}專注開練</button>` : ''}
            ${state.queue.length >= 2 ? `
              <button data-q-role="focus-current-ex" title="摺疊已完成動作，只展開目前進度" class="px-1.5 py-0.5 rounded-md border border-[var(--border)] bg-[var(--card)] text-[11px] font-semibold hover:border-[var(--accent)]">只看目前</button>
              <button data-q-role="toggle-all-collapse" title="全部摺疊或展開" class="px-1.5 py-0.5 rounded-md border border-[var(--border)] bg-[var(--card)] text-[11px] font-semibold hover:border-[var(--accent)]">${state.queue.every(q => q.collapsed) ? '全展' : '全摺'}</button>
            ` : ''}
            ${state.queue.length ? `<button data-q-role="clear-queue" class="text-xs font-medium text-[var(--muted-foreground)] hover:text-[#e11d48]">清空</button>` : ''}
            ${isMobileSheet ? `<button data-q-role="close-mobile-drawer" class="p-1.5 rounded-lg hover:bg-[var(--secondary)]">${ic('x', 'w-4 h-4')}</button>` : ''}
          </div>
        </div>

        ${totalSets > 0 && !isBackfill ? `<div class="w-full h-1.5 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full transition-all duration-300" style="width:${progressPct}%; background:${progressPct === 100 ? '#059669' : 'var(--accent)'}"></div></div>` : ''}

        <div class="flex flex-wrap items-center justify-between gap-2 text-xs pt-2 border-t border-[var(--border)]/60">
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

      <div data-keep-scroll="1" class="p-3 space-y-2.5 overflow-y-auto ${isMobileSheet ? 'flex-1' : 'max-h-[58vh]'}">
        ${state.queue.length === 0 ? `
          <div class="py-8 text-center space-y-2.5">
            <div class="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center" style="background:color-mix(in srgb, var(--accent) 12%, var(--background)); color:var(--accent)">${ic('dumbbell', 'w-5 h-5')}</div>
            <div class="text-sm font-bold">${isBackfill ? `正在補錄 ${state.sessionDate} 的紀錄` : '準備開始今日訓練'}</div>
            <p class="text-xs text-[var(--muted-foreground)] px-4 leading-relaxed">從左側挑選動作或套用今日排程課表；系統將自動帶入上次同機型數據、椅高與雙重漸進升重建議。</p>
            <div class="flex flex-wrap justify-center gap-2 pt-1">
              <button data-q-role="queue-load-today" class="px-3.5 py-2 rounded-xl text-white text-xs font-semibold flex items-center gap-1.5" style="background:var(--accent)">${ic('calendarCheck', 'w-3.5 h-3.5')}載入今日排定課表</button>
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
              const loadKg = getEffectiveSetLoadKg(ex, s);
              if (loadKg > 0 && item.unit !== '秒') curBest1RM = Math.max(curBest1RM, calcEpley1RM(loadKg, s.reps));
              if (s.done && (!topDoneSet || (s.weight || 0) > (topDoneSet.weight || 0) || ((s.weight || 0) === (topDoneSet.weight || 0) && (s.reps || 0) > (topDoneSet.reps || 0)))) {
                topDoneSet = s;
              }
            });
          }
          const isNewPR = !isCardio && curBest1RM > 0 && stats.best1RM > 0 && curBest1RM > stats.best1RM;

          const doneSets = item.sets.filter(s => s.done).length;
          const totalSets = item.sets.length;
          const workSets = item.sets.filter(s => s.type !== 'W');
          const exCompleted = workSets.length > 0 ? workSets.every(s => s.done) : (totalSets > 0 && doneSets === totalSets);
          const summaryBest = isCardio
            ? `${item.sets.reduce((sum, s) => sum + (Number(s.reps) || 0), 0)}分`
            : (topDoneSet ? (topDoneSet.weight > 0 ? `${fmtWeight(topDoneSet.weight, u)}${u}×${topDoneSet.reps}` : `${topDoneSet.reps}${item.unit}`) : '');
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
          return `
            <div class="p-2.5 sm:p-3 rounded-xl bg-[var(--background)] border min-w-0 overflow-hidden ${seqWarn ? 'border-[#e11d48]' : exCompleted ? 'border-[#059669]/50' : 'border-[var(--border)]'} space-y-2" style="${ssLabel ? `border-left: 4px solid ${ssCol}; border-color: color-mix(in srgb, ${ssCol} 50%, var(--border))` : ''}">
              <!-- Row 1: Crisp Single-Line Title + Compact Actions -->
              <div class="flex items-center justify-between gap-1.5 min-w-0">
                <div class="flex items-center gap-1.5 min-w-0 flex-1">
                  <button data-q-toggle-collapse="${qIdx}" class="p-0.5 rounded hover:bg-[var(--secondary)] text-[var(--muted-foreground)] shrink-0" title="摺疊">${ic('chevDown', 'w-3.5 h-3.5')}</button>
                  <span class="w-5 h-5 rounded-md text-xs font-bold font-mono text-white flex items-center justify-center shrink-0" style="background:${exCompleted ? '#059669' : m.color}">${exCompleted ? '✓' : qIdx + 1}</span>
                  ${ssLabel ? `<span class="px-1.5 py-0.5 rounded text-[11px] font-bold font-mono text-white shrink-0" style="background:${ssCol}">超級組 ${ssLabel}</span>` : ''}
                  <button data-inspect="${ex.id}" class="text-sm font-bold truncate flex-1 min-w-0 text-left hover:underline">${escapeHtml(ex.name)}</button>
                  ${isNewPR ? `<span class="px-1.5 py-0.5 rounded text-[11px] font-bold text-[#b45309] flex items-center gap-0.5 shrink-0" style="background:color-mix(in srgb, #d97706 16%, transparent)">${ic('trophy', 'w-3 h-3')}PR</span>` : ''}
                </div>
                <div class="flex items-center gap-0.5 shrink-0">
                  ${qIdx < state.queue.length - 1 ? `<button data-q-ss="${qIdx}" title="${item.supersetNext ? '解除與下一動作的超級組' : '與下一動作綁定為超級組'}" class="p-1 rounded transition-colors ${item.supersetNext ? 'text-white' : 'hover:bg-[var(--secondary)] text-[var(--muted-foreground)]'}" style="${item.supersetNext ? `background:${ssCol}` : ''}">${ic('link', 'w-3.5 h-3.5')}</button>` : ''}
                  <button data-q-swap="${qIdx}" title="安全替換動作" class="p-1 rounded hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('swap', 'w-3.5 h-3.5')}</button>
                  <button data-q-up="${qIdx}" title="上移順序" class="p-1 rounded hover:bg-[var(--secondary)] text-[var(--muted-foreground)] ${qIdx === 0 ? 'opacity-30 pointer-events-none' : ''}">${ic('arrowUp', 'w-3.5 h-3.5')}</button>
                  <button data-q-down="${qIdx}" title="下移順序" class="p-1 rounded hover:bg-[var(--secondary)] text-[var(--muted-foreground)] ${qIdx === state.queue.length - 1 ? 'opacity-30 pointer-events-none' : ''}">${ic('arrowDown', 'w-3.5 h-3.5')}</button>
                  <button data-q-del="${qIdx}" title="移除動作" class="p-1 rounded hover:text-[#e11d48] text-[var(--muted-foreground)]">${ic('x', 'w-3.5 h-3.5')}</button>
                </div>
              </div>

              <!-- Row 2: Unified h-7 / 12px Equipment & Unit Control Bar (Zero iOS Select Bloat) -->
              ${isCardio ? `
                <div class="flex items-center justify-between gap-2 text-xs">
                  <span class="h-7 px-2 rounded-lg text-xs font-bold text-[#0891b2] inline-flex items-center" style="background:color-mix(in srgb, #06b6d4 14%, transparent)">心肺模式 · 時長與強度區間</span>
                  <button data-open-interval="${hasTag(ex, 'hiit') ? 'hiit_40_20' : 'tabata'}" class="h-7 px-2.5 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[#f97316] text-[#f97316] text-xs font-semibold flex items-center gap-1 shrink-0">${ic('flame', 'w-3 h-3')}間歇計時</button>
                </div>
              ` : `
                <div class="space-y-1.5">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <div class="relative flex-1 min-w-0 h-7 px-2 rounded-lg bg-[var(--card)] border ${curVar ? 'border-[var(--accent)]/45' : 'border-[var(--border)]'} flex items-center justify-between gap-1 text-xs font-semibold hover:border-[var(--accent)] transition-colors">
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
                    <button data-open-setup="${qIdx}" title="${curVar ? '編輯器械椅高與調校' : '新增此動作器械紀錄'}" class="h-7 px-2 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent)] text-xs font-semibold flex items-center gap-1 shrink-0">${ic('sliders', 'w-3 h-3')}<span>設定</span></button>
                    <div class="inline-flex items-center h-7 p-0.5 rounded-lg bg-[var(--card)] border border-[var(--border)] shrink-0">
                      <button data-ex-unit="${qIdx}:kg" class="h-full px-1.5 rounded text-xs font-mono font-bold flex items-center ${u === 'kg' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${u === 'kg' ? 'background:var(--accent)' : ''}">kg</button>
                      <button data-ex-unit="${qIdx}:lbs" class="h-full px-1.5 rounded text-xs font-mono font-bold flex items-center ${u === 'lbs' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${u === 'lbs' ? 'background:var(--accent)' : ''}">lbs</button>
                    </div>
                  </div>
                  <div class="flex items-center justify-between gap-1.5 flex-wrap text-[11px]">
                    <div class="flex items-center gap-1.5 min-w-0 flex-wrap">
                      <button data-ex-hist="${qIdx}" title="點擊速查此動作最近 5 次歷史紀錄" class="hover:underline flex items-center gap-1">
                        ${stats.bestSet ? `<span class="font-mono text-[#b45309] font-semibold flex items-center gap-1">${ic('trophy', 'w-3 h-3')}${fmtWeight(stats.bestSet.effectiveLoadKg || stats.bestSet.weight, u)}${u}×${stats.bestSet.reps}</span>`
                          : stats.bestRepsOnly ? `<span class="font-mono text-[#b45309] font-semibold flex items-center gap-1">${ic('trophy', 'w-3 h-3')}${stats.bestRepsOnly.reps}${stats.bestRepsOnly.unit || '下'}</span>`
                          : `<span class="text-[var(--muted-foreground)]">首次紀錄</span>`}
                      </button>
                      ${isBW && bwKg > 0 ? `<span class="px-1.5 py-0.5 rounded font-mono text-[#059669]" style="background:color-mix(in srgb, #059669 12%, transparent)" title="系統將自動以體重 ${fmtWeight(bwKg, u)}${u} + 附加負重計算真實容量與 1RM">自重${fmtWeight(bwKg, u)}${u}</span>` : ''}
                      ${(() => { const tp = typeof getExerciseTempo === 'function' ? getExerciseTempo(ex) : null; return tp ? `<span class="px-1.5 py-0.5 rounded font-mono text-[10px] font-semibold border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)]" title="${escapeHtml(tp.desc)}">節奏 ${tp.code}</span>` : ''; })()}
                      ${specsMeta ? `<span class="text-[var(--muted-foreground)] truncate max-w-[175px]" title="${escapeHtml(specsMeta)}">· ${escapeHtml(specsMeta)}</span>` : ''}
                    </div>
                    <div class="flex items-center gap-1 flex-wrap shrink-0">
                      ${prevWorkSets.length > 0 ? `<button data-apply-last="${qIdx}" title="一鍵填入上次同機型每組重量與下數" class="h-6 px-2 rounded-md bg-[var(--card)] border border-[var(--accent)]/45 text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white text-[11px] font-semibold transition-colors">套用上次</button>` : ''}
                      <button data-ex-rest="${qIdx}" title="點擊切換此動作專屬組間休息秒數（45/60/90/120/150/180s）" class="h-6 px-1.5 rounded-md bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] text-[11px] font-mono font-semibold flex items-center gap-0.5">${ic('clock', 'w-3 h-3')}休${getExRestSec(item.id)}s</button>
                      <button data-gen-warmup="${qIdx}" title="依正式組重量自動插入漸進熱身組 (W)" class="h-6 px-1.5 rounded-md bg-[var(--card)] border border-[var(--border)] hover:border-[#f97316] hover:text-[#ea580c] text-[11px] font-semibold">熱身組</button>
                      ${isUnilateralLoadEx(ex) ? `<button data-unilat-mode="${qIdx}" title="切換單手／單側重量（計算容量自動×2）或總重量" class="h-6 px-1.5 rounded-md border text-[11px] font-semibold transition-colors ${state.unilateralModeByEx?.[item.id] === 'per_side' ? 'text-white border-[#7c3aed]' : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted-foreground)]'}" style="${state.unilateralModeByEx?.[item.id] === 'per_side' ? 'background:#7c3aed' : ''}">${state.unilateralModeByEx?.[item.id] === 'per_side' ? '單側×2' : '總重'}</button>` : ''}
                      <button data-toggle-unit="${qIdx}" class="h-6 px-1.5 rounded-md bg-[var(--card)] border border-[var(--border)] hover:bg-[var(--secondary)] text-[11px] font-medium">${item.unit === '秒' ? '秒' : '下'}</button>
                      ${(ex.equipment === 'barbell' || ex.equipment === 'machine') ? `<button data-open-plates="${qIdx}" class="h-6 px-1.5 rounded-md bg-[var(--card)] border border-[var(--border)] hover:border-[#0284c7] hover:text-[#0284c7] text-[11px] font-semibold flex items-center gap-0.5">${ic('disc', 'w-3 h-3')}配片</button>` : ''}
                    </div>
                  </div>
                </div>
              `}

              <!-- Auto-Progression Coach Pill -->
              ${prog && (prog.status !== 'baseline' || isCardio) ? `
                <div class="px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-2 text-xs" style="background:color-mix(in srgb, ${prog.color} 10%, var(--card)); border:1px solid color-mix(in srgb, ${prog.color} 28%, transparent)">
                  <span class="font-semibold truncate flex items-center gap-1" style="color:${prog.color}" title="${escapeHtml(prog.detail)}">${ic(isCardio ? 'heartPulse' : 'trendingUp', 'w-3.5 h-3.5')}${escapeHtml(prog.badge)}</span>
                  ${!isCardio && prog.status !== 'baseline' ? `<button data-apply-prog="${qIdx}" class="px-2 py-0.5 rounded-md text-white font-semibold shrink-0 hover:opacity-90" style="background:${prog.color}">套用</button>` : ''}
                </div>
              ` : ''}

              <!-- Inline Persistent Cue Note Bar -->
              <div class="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs">
                <span class="text-[var(--muted-foreground)] shrink-0">${ic('bookmark', 'w-3 h-3')}</span>
                <input data-ex-cue="${ex.id}" type="text" value="${escapeHtml(cueNote)}" placeholder="${isCardio ? '加入此有氧備忘（例：坡度 10% 速度 5.0 / 阻力檔 5）...' : '加入此動作常駐口訣（例：手肘內收 45°、離心 2 秒）...'}" class="flex-1 min-w-0 bg-transparent text-xs focus:outline-none" />
              </div>

              ${seqWarn ? `<div class="text-xs text-[#e11d48] font-semibold flex items-center gap-1">${ic('alert', 'w-3.5 h-3.5')}${escapeHtml(seqWarn.title)}</div>` : ''}

              ${!isCardio ? `<div class="px-1 text-[10px] text-[var(--muted-foreground)] leading-snug">點組號：<strong>數字</strong>正式 · <strong class="text-[#d97706]">W</strong>熱身(不計) · <strong class="text-[#db2777]">D</strong>遞減 · <strong class="text-[#e11d48]">F</strong>力竭</div>` : ''}

              <!-- PIXEL-ALIGNED 5-COL (+ DELETE) SET GRID: AUTO-ADAPTS FOR CARDIO vs STRENGTH -->
              <div class="set-grid px-0.5 sm:px-1.5 text-xs text-[var(--muted-foreground)] font-semibold">
                <div class="text-center">${isCardio ? '段' : '組'}</div>
                <div class="text-left">上次</div>
                <div class="text-center">${isCardio ? '強度' : (isBW ? `±${u}` : u)}</div>
                <div class="text-center">${isCardio ? '分鐘' : item.unit}</div>
                <div class="text-center">完成</div>
                <div></div>
              </div>

              <div class="space-y-1">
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
                  return `
                    <div class="set-grid px-0.5 sm:px-1.5 py-1 rounded-lg items-center ${s.done ? 'opacity-90' : ''}" style="${s.done ? 'background:color-mix(in srgb, #059669 12%, transparent)' : ''}">
                      <div class="flex justify-center">
                        ${isCardio
                          ? `<span class="w-6 sm:w-7 h-9 rounded-lg text-xs font-bold font-mono flex items-center justify-center" style="background:color-mix(in srgb, ${tm.c} 16%, transparent); color:${tm.c}">${tm.l}</span>`
                          : `<button data-set-type="${pickerKey}" aria-expanded="${isPickerOpen ? 'true' : 'false'}" title="${tm.name}（點擊選擇組別類型）" class="w-6 sm:w-7 h-9 rounded-lg text-xs font-bold font-mono flex items-center justify-center transition-all ${isPickerOpen ? 'ring-2 ring-offset-1' : ''}" style="background:color-mix(in srgb, ${tm.c} 16%, transparent); color:${tm.c}; ${isPickerOpen ? `--tw-ring-color:${tm.c}` : ''}">${tm.l}</button>`}
                      </div>
                      <div class="font-mono text-[11px] sm:text-xs text-[var(--muted-foreground)] truncate flex items-center gap-0.5" title="上次同類型組：${prevText}"><span class="truncate">${prevText}</span>${beatLast ? `<span class="text-[#059669] shrink-0">${ic('trendingUp', 'w-3 h-3')}</span>` : ''}</div>
                      <div>${isCardio ? `
                        <select data-set-zone="${qIdx}:${sIdx}" class="ios-num-input w-full h-9 px-1 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-xs font-bold text-center cursor-pointer leading-none" style="color:${CARDIO_ZONE_MAP[curZone]?.color || '#06b6d4'}">
                          ${CARDIO_ZONES.map(z => `<option value="${z.zone}" ${curZone === z.zone ? 'selected' : ''}>Z${z.zone}</option>`).join('')}
                        </select>
                      ` : `
                        <div class="flex items-center gap-0.5">
                          <button data-step-weight="${qIdx}:${sIdx}:-1" aria-label="減重" class="w-4 sm:w-5 h-9 rounded-md bg-[var(--card)] border border-[var(--border)] text-xs font-bold hover:border-[var(--accent)] shrink-0">−</button>
                          <input data-set-weight="${qIdx}:${sIdx}" type="number" inputmode="decimal" ${isBW ? 'min="-120"' : 'min="0"'} max="999" step="0.5" value="${fmtWeight(s.weight, u)}" title="${isBW ? '附加負重（可填負數代表輔助機）' : '修改將同步套用至後續未完成組'}" class="ios-num-input w-full min-w-0 h-9 px-0.5 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-center leading-none" />
                          <button data-step-weight="${qIdx}:${sIdx}:1" aria-label="加重" class="w-4 sm:w-5 h-9 rounded-md bg-[var(--card)] border border-[var(--border)] text-xs font-bold hover:border-[var(--accent)] shrink-0">＋</button>
                        </div>
                      `}</div>
                      <div class="flex items-center gap-0.5">
                        ${!isCardio && item.unit === '秒' ? `<button data-set-timer="${qIdx}:${sIdx}" title="開啟此組正數／倒數計時器" aria-label="組內計時" class="w-6 h-9 rounded-md bg-[var(--card)] border border-[var(--accent)]/45 text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center shrink-0">${ic('clock', 'w-3.5 h-3.5')}</button>` : `<button data-step-reps="${qIdx}:${sIdx}:-1" aria-label="減次" class="w-4 sm:w-5 h-9 rounded-md bg-[var(--card)] border border-[var(--border)] text-xs font-bold hover:border-[var(--accent)] shrink-0">−</button>`}
                        <input data-set-reps="${qIdx}:${sIdx}" type="number" inputmode="numeric" min="1" max="600" value="${s.reps}" class="ios-num-input w-full min-w-0 h-9 px-0.5 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-center leading-none" />
                        <button data-step-reps="${qIdx}:${sIdx}:1" aria-label="加次" class="w-4 sm:w-5 h-9 rounded-md bg-[var(--card)] border border-[var(--border)] text-xs font-bold hover:border-[var(--accent)] shrink-0">＋</button>
                      </div>
                      <div class="flex justify-center"><button data-set-done="${qIdx}:${sIdx}" aria-label="標記第 ${sIdx + 1} 組完成" class="w-8 sm:w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${s.done ? 'text-white border-[#059669]' : 'bg-[var(--card)] border-[var(--border)] hover:border-[#059669]'}" style="${s.done ? 'background:#059669' : ''}">${ic('check', 'w-4 h-4')}</button></div>
                      <div class="flex justify-center"><button data-set-del="${qIdx}:${sIdx}" aria-label="刪除第 ${sIdx + 1} 組" class="w-5 sm:w-6 h-9 rounded text-[var(--muted-foreground)] hover:text-[#e11d48] flex items-center justify-center">${ic('minus', 'w-3.5 h-3.5')}</button></div>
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
                <button data-add-set="${qIdx}" class="flex-1 py-1.5 rounded-lg border border-dashed border-[var(--border)] text-xs font-semibold text-[var(--muted-foreground)] flex items-center justify-center gap-1 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]">${ic('plus', 'w-3.5 h-3.5')}${isCardio ? '新增一段' : '新增一組'}</button>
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

// =========================================================================
// TAB 2: STRETCH & RECOVERY
// =========================================================================
function renderStretchTab() {
  const durationBuckets = [
    { id: 'all', label: `全部時長 (${STRETCH_PLANS.length})`, col: '#059669' },
    { id: '5', label: `5 分鐘 (${STRETCH_PLANS.filter(p => p.durationCat === '5').length})`, col: '#0284c7' },
    { id: '10', label: `10 分鐘 (${STRETCH_PLANS.filter(p => p.durationCat === '10').length})`, col: '#059669' },
    { id: '15', label: `15 分鐘 (${STRETCH_PLANS.filter(p => p.durationCat === '15').length})`, col: '#d97706' },
    { id: '20+', label: `20+ 分鐘 (${STRETCH_PLANS.filter(p => p.durationCat === '20+').length})`, col: '#4f46e5' }
  ];
  const focusTags = ['all', '練後恢復', '筋膜放鬆', '久坐辦公', '體態改善', '睡前助眠', '全身活動'];
  const filteredPlans = STRETCH_PLANS.filter(p => (state.stretchDuration === 'all' || p.durationCat === state.stretchDuration) && (state.stretchFocus === 'all' || p.focus === state.stretchFocus));
  const pf = state.stretchPropFilter || 'all';
  const filteredStretches = STRETCHES.filter(s => {
    const okPart = state.stretchPart === 'all' || s.part === state.stretchPart;
    if (!okPart) return false;
    if (pf === 'all') return true;
    return getStretchProp(s) === pf;
  });
  const rehabList = getActiveRehabStretches();

  return `
    <div class="space-y-4 fade-in">
      <div class="grid grid-cols-2 gap-1.5 p-1 rounded-2xl surface-card border border-[var(--border)]">
        <button data-st-tab="library" class="py-2 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${state.stretchSubTab === 'library' ? 'text-white shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}" style="${state.stretchSubTab === 'library' ? 'background:#059669' : ''}">動作庫 (${STRETCHES.length})</button>
        <button data-st-tab="plans" class="py-2 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${state.stretchSubTab === 'plans' ? 'text-white shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}" style="${state.stretchSubTab === 'plans' ? 'background:#059669' : ''}">推介計劃 (${STRETCH_PLANS.length})</button>
      </div>

      ${rehabList.length ? `
        <section class="surface-card rounded-2xl p-3.5 space-y-2.5" style="border-left: 3.5px solid #e11d48">
          <div class="flex flex-wrap items-center justify-between gap-2.5">
            <div>
              <div class="text-xs font-bold text-[#e11d48] flex items-center gap-1.5">${ic('shieldAlert', 'w-4 h-4')}傷痛保護復健流程（${state.injuryShields.map(id => INJURY_MAP[id]?.name).join('＋')}）</div>
              <p class="text-[11px] text-[var(--muted-foreground)] mt-0.5">已優先配置 ${rehabList.length} 個低張力舒緩伸展動作。</p>
            </div>
            <button id="start-rehab-player" class="px-3.5 py-1.5 rounded-xl text-white text-xs font-semibold flex items-center gap-1.5 shrink-0" style="background:#e11d48">${ic('play', 'w-3.5 h-3.5')}開始跟練</button>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${rehabList.map(st => `<button data-st-detail="${st.id}" class="px-2.5 py-1 rounded-xl bg-[var(--background)] border border-[var(--border)] hover:border-[#e11d48] text-xs font-semibold">${escapeHtml(st.name)}</button>`).join('')}
          </div>
        </section>
      ` : ''}

      ${state.stretchSubTab === 'plans' ? `
        ${(() => {
          const recSt = typeof getSmartStretchRecommendation === 'function' ? getSmartStretchRecommendation() : null;
          if (!recSt) return '';
          return `
          <section class="surface-card rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3" style="border-left: 3.5px solid ${recSt.color}">
            <div class="space-y-1 min-w-0 flex-1">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2 py-0.5 rounded-md text-[11px] font-bold" style="background:color-mix(in srgb, ${recSt.color} 14%, transparent); color:${recSt.color}">${escapeHtml(recSt.badge)}</span>
                <span class="text-xs sm:text-sm font-bold truncate">今日推薦：${escapeHtml(recSt.plan.title)}</span>
              </div>
              <p class="text-xs text-[var(--muted-foreground)] leading-snug">${escapeHtml(recSt.reason)}</p>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button data-plan-preview="${recSt.plan.id}" class="btn-ghost px-3 py-1.5 rounded-xl text-xs font-semibold">清單</button>
              <button data-plan-start="${recSt.plan.id}" class="px-3.5 py-1.5 rounded-xl text-white text-xs font-semibold flex items-center gap-1" style="background:${recSt.color}">${ic('play', 'w-3.5 h-3.5')}跟練 (${recSt.plan.minutes}分)</button>
            </div>
          </section>`;
        })()}
        <section class="space-y-2">
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">${durationBuckets.map(b => `<button data-st-dur="${b.id}" class="shrink-0 whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-semibold border ${state.stretchDuration === b.id ? 'text-white' : 'surface-card'}" style="${state.stretchDuration === b.id ? `background:${b.col}; border-color:${b.col}` : ''}">${b.label}</button>`).join('')}</div>
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">${focusTags.map(f => `<button data-st-focus="${f}" class="shrink-0 whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-medium border ${state.stretchFocus === f ? 'border-[#059669] font-semibold text-[#059669] bg-[var(--card)]' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)]'}">${f === 'all' ? '全部情境' : f}</button>`).join('')}</div>
        </section>
        ${(() => {
          const vis = state.stretchShowAll ? filteredPlans : filteredPlans.slice(0, 6);
          return `
            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              ${vis.map(plan => {
                const durCol = plan.durationCat === '5' ? '#0284c7' : plan.durationCat === '10' ? '#059669' : plan.durationCat === '15' ? '#d97706' : '#4f46e5';
                const previewPose = STRETCH_MAP[plan.steps[0].id]?.pose || 'st_child';
                return `
                  <article class="surface-card rounded-2xl p-3.5 flex flex-col justify-between gap-2.5 hover:shadow-md transition-shadow" style="border-top: 3px solid ${durCol}">
                    <div class="space-y-2">
                      <div class="flex items-center justify-between gap-2"><span class="px-2 py-0.5 rounded-md text-xs font-bold text-white font-mono" style="background:${durCol}">${plan.minutes} 分鐘</span><span class="px-2 py-0.5 rounded-md text-xs font-semibold" style="background:color-mix(in srgb, ${durCol} 12%, transparent); color:${durCol}">${escapeHtml(plan.focus)}</span></div>
                      <div class="flex gap-2.5 items-center"><div class="w-16 h-12 rounded-xl pose-stage border border-[var(--border)] shrink-0 overflow-hidden">${renderItemThumbHTML(plan.steps[0]?.id, previewPose, 0.8, 'bodyweight', durCol)}</div><div class="min-w-0"><h3 class="text-sm font-bold leading-snug line-clamp-1">${escapeHtml(plan.title)}</h3><div class="text-xs text-[var(--muted-foreground)] mt-0.5">${plan.steps.length} 個動作</div></div></div>
                    </div>
                    <div class="flex items-center gap-2 pt-2 border-t border-[var(--border)]">
                      <button data-plan-preview="${plan.id}" class="btn-ghost flex-1 py-1.5 px-2.5 rounded-xl text-xs font-semibold">動作清單</button>
                      <button data-plan-start="${plan.id}" class="flex-1 py-1.5 px-2.5 rounded-xl text-white text-xs font-semibold flex items-center justify-center gap-1" style="background:${durCol}">${ic('play', 'w-3 h-3')}開始跟練</button>
                    </div>
                  </article>`;
              }).join('')}
            </div>
            ${filteredPlans.length > 6 ? `<button id="stretch-toggle-all" class="w-full py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-xs font-bold text-[var(--muted-foreground)] hover:text-[var(--foreground)]">${state.stretchShowAll ? '收起（只看前 6 套）' : `展開全部拉筋計畫（還有 ${filteredPlans.length - 6} 套）`}</button>` : ''}
          `;
        })()}
      ` : `
        <div class="space-y-2">
          <div class="stretch-part-grid">${STRETCH_PARTS.map(p => `<button data-st-part="${p.id}" class="py-1.5 px-1 rounded-xl text-xs font-semibold border text-center truncate transition-all ${state.stretchPart === p.id ? 'text-white shadow-sm' : 'surface-card'}" style="${state.stretchPart === p.id ? `background:${p.color}; border-color:${p.color}` : ''}">${p.name}</button>`).join('')}</div>
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 text-xs">
            ${[{ id: 'all', name: '全部方式', color: '#475569' }, { id: 'none', name: '純徒手', color: '#059669' }, ...STRETCH_PROPS].map(pr => {
              const on = pf === pr.id;
              return `<button data-st-prop="${pr.id}" class="shrink-0 whitespace-nowrap px-2.5 py-1 rounded-lg border text-xs font-semibold transition-all ${on ? 'text-white shadow-sm' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)]'}" style="${on ? `background:${pr.color}; border-color:${pr.color}` : ''}">${pr.name}</button>`;
            }).join('')}
          </div>
        </div>
        ${(() => {
          const vis = state.stretchShowAll ? filteredStretches : filteredStretches.slice(0, 6);
          return `
            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              ${vis.map(st => {
                const pc = STRETCH_PART_MAP[st.part]?.color || '#059669';
                return `
                  <article class="surface-card rounded-2xl p-3 flex flex-col justify-between gap-2.5 hover:shadow-md transition-shadow" style="border-left: 3.5px solid ${pc}">
                    <div class="flex gap-2.5 items-center"><button data-st-detail="${st.id}" class="w-16 h-12 rounded-xl pose-stage border border-[var(--border)] shrink-0 overflow-hidden">${renderItemThumbHTML(st.id, st.pose, st.motion === 'flow' ? 0.35 : 0.9, 'bodyweight', pc)}</button><div class="min-w-0 flex-1"><span class="px-1.5 py-0.5 rounded-md text-[11px] font-semibold" style="background:color-mix(in srgb, ${pc} 14%, transparent); color:${pc}">${STRETCH_PART_MAP[st.part]?.name}</span><button data-st-detail="${st.id}" class="text-sm font-bold text-left hover:underline block mt-0.5 truncate w-full">${escapeHtml(st.name)}</button><div class="text-xs text-[var(--muted-foreground)] font-mono">${formatStretchDose(st)} · ${st.level}</div></div></div>
                    <div class="flex items-center justify-between pt-2 border-t border-[var(--border)]"><span class="text-xs truncate flex items-center gap-1" style="color:${pc}">${ic('wind', 'w-3 h-3')}${escapeHtml(st.breathing)}</span><button data-st-detail="${st.id}" class="px-2.5 py-1 rounded-lg text-white text-xs font-semibold shrink-0 ml-2" style="background:${pc}">圖解計時</button></div>
                  </article>`;
              }).join('')}
            </div>
            ${filteredStretches.length > 6 ? `<button id="stretch-toggle-all" class="w-full py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-xs font-bold text-[var(--muted-foreground)] hover:text-[var(--foreground)]">${state.stretchShowAll ? '收起（只看前 6 項）' : `展開全部拉筋動作（還有 ${filteredStretches.length - 6} 項）`}</button>` : ''}
          `;
        })()}
      `}
    </div>
  `;
}

// =========================================================================
// TAB 3: SMART ANALYTICS (RECOVERY HEATMAP + BALANCE RATIO + BW STRENGTH + 1RM)
// =========================================================================
function renderCoachTab() {
  const { nextPlan, insights, deficits, recovery, recov, lastTrainedDays, meso } = analyzeCoachFeedback();
  const prList = Object.values(computeAllPRs()).sort((a, b) => b.est1RM - a.est1RM).slice(0, 8);
  const balances = computeBalanceRatios();
  const relStrength = computeRelativeStrengthStandards();
  const focusedZoneInfo = state.focusedRecoveryZone ? recov.zoneMap[state.focusedRecoveryZone] : null;
  const radar = computeFiveAxisFitness();
  const weeklyCardio = computeWeeklyCardioStats(7);
  const hrData = computeHRZones(state.hrProfile?.age || 30, state.hrProfile?.restHR || 60);

  const trainedKeys = new Map();
  state.history.forEach(log => (log.items || []).forEach(it => {
    const key = it.variantId ? `${it.id}__${it.variantId}` : it.id;
    if (!trainedKeys.has(key) && EX_MAP[it.id] && !isCardioEx(EX_MAP[it.id])) {
      const v = getVariantObj(it.id, it.variantId);
      trainedKeys.set(key, { key, id: it.id, variantId: it.variantId || null, label: EX_MAP[it.id].name + (v ? ` (${v.brand})` : '') });
    }
  }));
  const chartOptions = Array.from(trainedKeys.values());
  const activeOpt = chartOptions.find(o => o.key === state.coachChartKey) || chartOptions[0] || null;
  const chartSeries = activeOpt ? getExerciseProgressionSeries(activeOpt.id, activeOpt.variantId) : [];
  const chartUnit = activeOpt ? getPreferredUnit(activeOpt.id, activeOpt.variantId) : state.volumeUnit;
  const chartProg = activeOpt ? getProgressionRecommendation(activeOpt.id, activeOpt.variantId) : null;
  const chartColor = activeOpt ? (MUSCLE_MAP[EX_MAP[activeOpt.id]?.muscle]?.color || '#2563eb') : '#2563eb';
  const latestBw = getLatestBodyweightKg();
  const coachSub = state.coachSubTab || 'overview';

  return `
    <div class="space-y-4 fade-in">
      <!-- Unified Analytics + Overview 4-Subtab Switcher -->
      <div class="p-1.5 rounded-2xl bg-[var(--background)] border border-[var(--border)] grid grid-cols-4 gap-1">
        ${[
          { id: 'overview', label: '總覽' },
          { id: 'fitness', label: '體能恢復' },
          { id: 'strength', label: '力量體態' },
          { id: 'balance', label: '平衡心率' }
        ].map(t => `<button data-coach-subtab="${t.id}" class="py-2 px-1 rounded-xl text-xs sm:text-sm font-bold transition-all text-center truncate ${coachSub === t.id ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] border border-transparent'}">${t.label}</button>`).join('')}
      </div>

      ${coachSub === 'overview' ? renderSummaryTab() : ''}

      ${coachSub === 'fitness' ? `
      <!-- Row 1: 6-AXIS ALL-AROUND FITNESS RADAR + 18-ZONE MUSCLE RECOVERY HEATMAP (Zero Duplication w/ Plan Tab) -->
      <div class="grid lg:grid-cols-12 gap-5 items-stretch">
        <section class="lg:col-span-6 surface-card rounded-2xl p-5 flex flex-col justify-between gap-3.5" style="border-top: 3px solid #f97316">
          <div class="flex items-start justify-between gap-2">
            <div>
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('activity', 'w-4 h-4 text-[#f97316]')}六軸全能體能雷達圖</h3>
              <p class="text-xs text-[var(--muted-foreground)] mt-0.5">近 28 天含推拉平衡、極化心肺與活動恢復 · 點擊任一軸線一鍵補強</p>
            </div>
          </div>
          <div class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-2">
            ${renderSixAxisRadarSVG(radar.axes)}
          </div>
          <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2 text-xs">
            <div class="flex items-center justify-between gap-2">
              <span class="font-bold flex items-center gap-1 text-[#0891b2]">${ic('heartPulse', 'w-3.5 h-3.5')}WHO 本週心肺 (目標 150分)</span>
              <span class="font-mono font-bold text-[#0891b2]">${weeklyCardio.equivMin}/${weeklyCardio.target} (${weeklyCardio.pct}%)</span>
            </div>
            <div class="w-full h-2 rounded-full bg-[var(--secondary)] overflow-hidden">
              <div class="h-full rounded-full transition-all" style="width:${weeklyCardio.pct}%; background:#06b6d4"></div>
            </div>
            ${weeklyCardio.totalKm > 0 ? `<div class="flex items-center justify-between text-[11px] font-mono text-[#0891b2]"><span>本週累計距離：<strong>${weeklyCardio.totalKm} km</strong></span>${weeklyCardio.avgPace ? `<span>平均配速：<strong>${weeklyCardio.avgPace}</strong></span>` : ''}</div>` : ''}
            <p class="text-[var(--muted-foreground)] leading-snug pt-0.5">${escapeHtml(radar.diagnosis)}</p>
            ${radar.weakestAxisId ? `
              <button data-radar-axis="${radar.weakestAxisId}" class="w-full py-2 rounded-lg text-white font-semibold flex items-center justify-center gap-1.5 hover:opacity-90" style="background:${radar.weakestAxisId === 'mobility' ? '#0d9488' : 'var(--accent)'}">
                ${ic('zap', 'w-3.5 h-3.5')}一鍵補強弱項：${escapeHtml(radar.weakestAxisLabel)}
              </button>
            ` : ''}
          </div>
        </section>

        <section class="lg:col-span-6 surface-card rounded-2xl p-5 flex flex-col justify-between gap-3.5" style="border-top: 3px solid #10b981">
          <div class="flex items-start justify-between gap-2">
            <div>
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('heartPulse', 'w-4 h-4 text-[#10b981]')}29 區肌群恢復熱力圖（含重訓＋心肺負荷）</h3>
              <p class="text-xs text-[var(--muted-foreground)] mt-0.5">綜合重訓組數、爆發力與心肺衝擊推算各肌群即時就緒度，點擊部位檢視詳情</p>
            </div>
          </div>

          <div id="recovery-heatmap-box" class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-2.5">
            ${renderAnatomicalBodyMap([], [], state.focusedRecoveryZone, false, recov.zoneColors)}
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-3 font-medium">
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full" style="background:#e11d48"></span>修復中 (&lt;45%)</span>
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full" style="background:#f59e0b"></span>恢復中 (45–84%)</span>
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full" style="background:#10b981"></span>滿血可練 (≥85%)</span>
            </div>
          </div>

          <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs space-y-1">
            ${focusedZoneInfo ? `
              <div class="flex items-center justify-between font-bold">
                <span>${escapeHtml(focusedZoneInfo.name)} — <span style="color:${focusedZoneInfo.color}">${focusedZoneInfo.label} (${focusedZoneInfo.pct}%)</span></span>
                <span class="font-mono text-[var(--muted-foreground)]">${focusedZoneInfo.hoursAgo !== null ? `${focusedZoneInfo.hoursAgo} 小時前練過 (${focusedZoneInfo.recentSets} 組)` : '近期未練 · 完全恢復'}</span>
              </div>
            ` : `
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="font-bold text-[#059669]">今日滿血推薦：</span>
                ${recov.readyGroups.length ? recov.readyGroups.map(n => `<span class="px-2 py-0.5 rounded-md font-semibold" style="background:color-mix(in srgb, #10b981 14%, transparent); color:#059669">${n}</span>`).join('') : '<span class="text-[var(--muted-foreground)]">全身修復中，建議安排伸展</span>'}
              </div>
              ${recov.fatiguedGroups.length ? `<div class="text-[var(--muted-foreground)] pt-0.5">尚在深度恢復：${recov.fatiguedGroups.join('、')}</div>` : ''}
            `}
          </div>
        </section>
      </div>
      ` : ''}

      ${coachSub === 'balance' ? `
      <!-- Row 2: 4-PAIR PUSH / PULL & ANTAGONIST BALANCE RATIO -->
      <section class="surface-card rounded-2xl p-5 space-y-3.5">
        <div>
          <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('scale', 'w-4 h-4 text-[#0284c7]')}推拉與拮抗肌群平衡儀表（近 28 天）</h3>
          <p class="text-xs text-[var(--muted-foreground)] mt-0.5">綠＝落在理想區間、琥珀＝略高、紅＝明顯偏離。顏色看偏多少，不看是哪一側。各列理想比例不同（垂直拉本來就可以多於肩推），兩條實線標記之間才是基準，不是正中 1:1。</p>
        </div>
        <div class="grid md:grid-cols-2 gap-3">
          ${balances.map(b => `
            <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5 text-xs">
              <div class="flex items-start justify-between gap-2">
                <span class="font-bold leading-snug">${b.leftLabel} vs ${b.rightLabel}</span>
                <span class="px-2 py-0.5 rounded font-bold shrink-0" style="background:color-mix(in srgb, ${b.color} 15%, transparent); color:${b.color}">${b.badge}</span>
              </div>
              <div class="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--muted-foreground)]">
                <span class="font-bold text-[var(--foreground)]">${b.a} : ${b.b} 組</span>
                <span>現況 ${b.ratioText} · 理想 ${b.idealText}</span>
              </div>
              <div class="relative w-full h-3.5 rounded-full overflow-hidden bg-[var(--secondary)]">
                ${b.status === 'empty' ? '' : `
                  <div class="absolute inset-y-0 left-0" style="width:${b.leftPct}%; background:var(--accent)"></div>
                  <div class="absolute inset-y-0" style="left:${b.leftPct}%; width:${100 - b.leftPct}%; background:#059669"></div>
                `}
                <div class="absolute inset-y-0 pointer-events-none" style="left:${b.bandLeft}%; width:${Math.max(b.bandWidth, 1.5)}%; background:color-mix(in srgb, var(--foreground) 12%, transparent); border-left:2.5px solid var(--foreground); border-right:2.5px solid var(--foreground)" title="理想區間"></div>
              </div>
              <div class="flex justify-between text-[10px] text-[var(--muted-foreground)]">
                <span>${b.shortL}</span>
                <span>兩條實線之間＝理想</span>
                <span>${b.shortR}</span>
              </div>
              <p class="text-[var(--muted-foreground)] leading-snug">${escapeHtml(b.tip)}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- APPLE HEALTH / GARMIN CONNECT VITALS DASHBOARD -->
      ${(() => {
        const hSnap = getLatestHealthSnapshot();
        const isHighSteps = typeof hSnap?.steps === 'number' && hSnap.steps >= HIGH_STEPS_THRESHOLD;
        const bpCls = hSnap?.bpClass || null;
        return `
        <section class="surface-card rounded-2xl p-5 space-y-3.5" style="border-top: 3px solid #e11d48">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('heartPulse', 'w-4 h-4 text-[#e11d48]')}iOS 健康 / Garmin 生理儀表</h3>
              <p class="text-xs text-[var(--muted-foreground)] mt-0.5">
                ${hSnap.hasData ? `最新同步：${hSnap.date} · 來源：${escapeHtml(hSnap.sourceLabel)}（已自動連動心率區間、體態與下肢恢復）` : '匯入 Apple Health / Garmin 數據或設定 iPhone 捷徑，自動連動心率、血壓安全與高步數恢復'}
              </p>
            </div>
            <button data-open-health="1" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 shrink-0" style="background:color-mix(in srgb, #e11d48 11%, var(--card)); color:#e11d48; border-color:color-mix(in srgb, #e11d48 35%, transparent)">${ic('activity', 'w-3.5 h-3.5')}同步 iOS 健康 / Garmin</button>
          </div>
          ${hSnap.hasData ? `
            <div class="grid grid-cols-3 gap-2 text-xs">
              <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex flex-col justify-between gap-1">
                <div class="text-[11px] text-[var(--muted-foreground)] font-medium">日步數</div>
                <div class="font-mono font-bold text-sm sm:text-base leading-tight">${typeof hSnap.steps === 'number' ? hSnap.steps.toLocaleString() : '—'} <span class="text-[10px] font-normal text-[var(--muted-foreground)]">步</span></div>
                ${isHighSteps ? `<span class="self-start px-1.5 py-0.5 rounded text-[10px] font-bold text-[#b45309] leading-none" style="background:color-mix(in srgb, #f59e0b 16%, transparent)">高步數 ≥13,500</span>` : `<span class="text-[10px] text-[var(--muted-foreground)]">門檻 13,500</span>`}
              </div>
              <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex flex-col justify-between gap-1">
                <div class="text-[11px] text-[var(--muted-foreground)] font-medium">靜息心率</div>
                <div class="font-mono font-bold text-sm sm:text-base text-[#0284c7] leading-tight">${hSnap.restingHR ? `${hSnap.restingHR}` : '—'} <span class="text-[10px] font-normal text-[var(--muted-foreground)]">bpm</span></div>
                <span class="text-[10px] text-[var(--muted-foreground)] font-mono">${hSnap.age ? `年齡 ${hSnap.age} 歲` : '已連動心率'}</span>
              </div>
              <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex flex-col justify-between gap-1">
                <div class="text-[11px] text-[var(--muted-foreground)] font-medium">血壓</div>
                <div class="font-mono font-bold text-sm sm:text-base leading-tight" style="${bpCls ? `color:${bpCls.color}` : ''}">${hSnap.bpSys && hSnap.bpDia ? `${hSnap.bpSys}/${hSnap.bpDia}` : '—'}</div>
                ${bpCls ? `<span class="self-start px-1.5 py-0.5 rounded text-[10px] font-bold leading-none" style="background:color-mix(in srgb, ${bpCls.color} 14%, transparent); color:${bpCls.color}">${bpCls.label}</span>` : `<span class="text-[10px] text-[var(--muted-foreground)]">mmHg</span>`}
              </div>
            </div>
            ${bpCls?.high ? `
              <div class="p-3 rounded-xl text-xs font-semibold flex items-start gap-2 text-[#be123c]" style="background:color-mix(in srgb, #e11d48 10%, var(--background)); border:1px solid color-mix(in srgb, #e11d48 35%, transparent)">
                ${ic('shieldAlert', 'w-4 h-4 shrink-0 mt-0.5')}
                <span>血壓偏高提醒（${hSnap.bpSys}/${hSnap.bpDia} mmHg）：${escapeHtml(bpCls.tip)}</span>
              </div>
            ` : ''}
            ${isHighSteps ? `
              <div class="p-2.5 rounded-xl text-xs flex items-center gap-2 text-[#b45309]" style="background:color-mix(in srgb, #f59e0b 10%, var(--background)); border:1px solid color-mix(in srgb, #f59e0b 32%, transparent)">
                ${ic('info', 'w-3.5 h-3.5 shrink-0')}
                <span>偵測到高步數日（${hSnap.steps.toLocaleString()} 步 ≥ 13,500 步門檻），已自動微調小腿與股四頭肌的恢復熱力圖就緒度。</span>
              </div>
            ` : ''}
          ` : `
            <div class="p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] text-center space-y-2 text-xs">
              <div class="font-bold">尚未同步穿戴裝置生理數據</div>
              <p class="text-[var(--muted-foreground)] leading-relaxed">支援 Apple Health 匯出檔（XML/JSON/CSV）、Garmin Connect CSV、iPhone「捷徑」一鍵傳送，或手動快記步數、血壓與靜息心率。</p>
            </div>
          `}
        </section>`;
      })()}

      <!-- KARVONEN HR ZONES CALCULATOR -->
      <section class="surface-card rounded-2xl p-5 flex flex-col justify-between gap-3.5">
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('flame', 'w-4 h-4 text-[#e11d48]')}心率區間百科計算機（Karvonen）</h3>
              <p class="text-xs text-[var(--muted-foreground)] mt-0.5">推估最大心率 <strong class="font-mono text-[var(--foreground)]">${hrData.maxHR} bpm</strong> · Z2–3 有氧 ${weeklyCardio.zone23Min}分 · HIIT ${weeklyCardio.hiitMin}分</p>
            </div>
            <div class="flex items-center gap-1.5 text-xs">
              <label class="flex items-center gap-1 px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)]">
                <span class="text-[var(--muted-foreground)]">年齡</span>
                <input id="hr-age-input" type="number" inputmode="numeric" min="14" max="85" value="${hrData.age}" class="ios-num-input w-11 bg-transparent font-mono font-bold text-center" />
              </label>
              <label class="flex items-center gap-1 px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)]">
                <span class="text-[var(--muted-foreground)]">靜息</span>
                <input id="hr-rest-input" type="number" inputmode="numeric" min="38" max="110" value="${hrData.restHR}" class="ios-num-input w-11 bg-transparent font-mono font-bold text-center" />
              </label>
              <button id="hr-save-btn" class="px-2.5 py-1.5 rounded-lg text-white font-semibold shrink-0" style="background:var(--accent)">計算</button>
            </div>
          </div>

          <div class="space-y-2 flex-1">
            ${hrData.zones.map(z => `
              <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1 text-xs" style="border-left: 3.5px solid ${z.color}">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-bold" style="color:${z.color}">${z.name}</span>
                  <span class="font-mono font-bold px-2 py-0.5 rounded" style="background:color-mix(in srgb, ${z.color} 14%, transparent); color:${z.color}">${z.minBpm}–${z.maxBpm} bpm</span>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-1 text-[var(--muted-foreground)]">
                  <span>${z.energy}</span>
                  <span class="font-mono">建議 ${z.recMin}</span>
                </div>
                <div class="text-[var(--muted-foreground)] opacity-90">體感：${z.talkTest}</div>
              </div>
            `).join('')}
          </div>
      </section>
      ` : ''}

      ${coachSub === 'strength' ? `
      <div class="space-y-5">
        <section class="surface-card rounded-2xl p-5 flex flex-col justify-between gap-3.5">
          ${(() => {
            const bm = computeBodyMetricsTrend();
            return `
            <div class="space-y-2.5">
              <div>
                <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('award', 'w-4 h-4 text-[#d97706]')}體態追蹤與相對肌力基準</h3>
                <p class="text-xs text-[var(--muted-foreground)] mt-0.5">記錄體重／體脂／腰圍，自動連動自體重負荷、7 日均線與五大力量等級</p>
              </div>
              <div class="grid grid-cols-4 gap-1.5">
                <input id="coach-bw-input" type="number" inputmode="decimal" step="0.1" min="25" max="260" value="${latestBw ? fmtWeight(latestBw, state.volumeUnit) : ''}" placeholder="體重(${state.volumeUnit})" class="ios-num-input h-9 px-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono text-xs text-center" />
                <input id="coach-bf-input" type="number" inputmode="decimal" step="0.1" min="3" max="60" value="${bm.latestBf !== null ? bm.latestBf : ''}" placeholder="體脂%" class="ios-num-input h-9 px-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono text-xs text-center" />
                <input id="coach-waist-input" type="number" inputmode="decimal" step="0.5" min="45" max="180" value="${bm.latestWaist !== null ? bm.latestWaist : ''}" placeholder="腰圍cm" class="ios-num-input h-9 px-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono text-xs text-center" />
                <button id="coach-bw-save" class="h-9 px-2 rounded-lg text-white text-xs font-semibold" style="background:#d97706">記錄</button>
              </div>
              ${bm.hasData ? `
                <div class="grid grid-cols-3 gap-1.5 text-xs">
                  <div class="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                    <div class="text-[11px] text-[var(--muted-foreground)]">7 日均線體重</div>
                    <div class="font-mono font-bold text-sm">${fmtWeight(bm.ma7Kg, state.volumeUnit)} ${state.volumeUnit}</div>
                  </div>
                  <div class="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                    <div class="text-[11px] text-[var(--muted-foreground)]">${bm.latestBf !== null ? '體脂 / 瘦體重' : '體脂率'}</div>
                    <div class="font-mono font-bold text-sm">${bm.latestBf !== null ? `${bm.latestBf}% · ${fmtWeight(bm.leanMassKg, state.volumeUnit)}` : '未填'}</div>
                  </div>
                  <div class="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                    <div class="text-[11px] text-[var(--muted-foreground)]">最新腰圍</div>
                    <div class="font-mono font-bold text-sm">${bm.latestWaist !== null ? `${bm.latestWaist} cm` : '未填'}</div>
                  </div>
                </div>
                ${renderBodyMetricsChartSVG(bm.entries, state.volumeUnit)}
                <div class="space-y-1">
                  ${[...bm.entries].reverse().slice(0, 4).map(e => `
                    <div class="px-2.5 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-2 text-xs">
                      <button data-bw-edit="${e.date}" class="flex items-center gap-2 font-mono text-left hover:underline truncate" title="點此帶入修改">
                        <span class="text-[var(--muted-foreground)]">${e.date.slice(5)}</span>
                        <span class="font-bold">${fmtWeight(e.weightKg, state.volumeUnit)}${state.volumeUnit}</span>
                        ${typeof e.bodyFatPct === 'number' ? `<span class="text-[#059669]">${e.bodyFatPct}%</span>` : ''}
                        ${typeof e.waistCm === 'number' ? `<span class="text-[var(--muted-foreground)]">${e.waistCm}cm</span>` : ''}
                      </button>
                      <button data-bw-del="${e.date}" class="text-[11px] text-[var(--muted-foreground)] hover:text-[#e11d48] px-1.5 py-0.5 rounded shrink-0">刪除</button>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>`;
          })()}

          ${!relStrength.hasBodyweight ? `
            <div class="p-6 rounded-xl bg-[var(--background)] border border-[var(--border)] text-center space-y-1.5 text-xs flex-1 flex flex-col justify-center">
              <div class="font-bold">尚未登錄體態數據</div>
              <p class="text-[var(--muted-foreground)] leading-relaxed">在上方輸入目前體重（可選填體脂％與腰圍）並點擊「記錄」，即可立即計算 7 日均線、瘦體重、相對體重倍率（如臥推 1.0× 體重）並啟用引體上升／雙槓自體重負荷計算。</p>
            </div>
          ` : `
            <div class="space-y-2 flex-1">
              ${relStrength.items.map(it => {
                const col = !it.hasData ? '#64748b' : it.tierIdx >= 3 ? '#059669' : it.tierIdx >= 2 ? '#0284c7' : '#d97706';
                return `
                  <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1 text-xs">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-bold">${it.label} ${it.hasData ? `<span class="font-normal text-[var(--muted-foreground)]">(${fmtWeight(it.est1RMKg, state.volumeUnit)}${state.volumeUnit})</span>` : ''}</span>
                      <div class="flex items-center gap-1.5 font-mono">
                        <span class="font-bold">${it.hasData ? `${it.ratio}× 體重` : '尚無紀錄'}</span>
                        <span class="px-1.5 py-0.5 rounded font-sans font-bold" style="background:color-mix(in srgb, ${col} 14%, transparent); color:${col}">${it.tierName}</span>
                      </div>
                    </div>
                    <div class="w-full h-1.5 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full" style="width:${it.pctToNext}%; background:${col}"></div></div>
                  </div>`;
              }).join('')}
            </div>
          `}
        </section>
      </div>

      <!-- Row 4: 1RM GROWTH CURVE + PR HALL OF FAME -->
      <div class="grid lg:grid-cols-12 gap-5 items-stretch">
        <section class="lg:col-span-7 surface-card rounded-2xl p-5 flex flex-col justify-between gap-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('trendingUp', 'w-4 h-4')}單動作 1RM 成長曲線</h3>
              <p class="text-xs text-[var(--muted-foreground)] mt-0.5">各場館器械獨立繪製，掌握雙重漸進升重時機</p>
            </div>
            ${chartOptions.length ? `
              <select id="coach-chart-select" class="px-2.5 py-1.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs font-semibold max-w-[200px] truncate">
                ${chartOptions.map(o => `<option value="${escapeHtml(o.key)}" ${activeOpt?.key === o.key ? 'selected' : ''}>${escapeHtml(o.label)}</option>`).join('')}
              </select>
            ` : ''}
          </div>
          ${chartProg ? `
            <div class="px-3 py-2 rounded-xl text-xs flex flex-wrap items-center justify-between gap-2" style="background:color-mix(in srgb, ${chartProg.color} 9%, var(--background)); border:1px solid color-mix(in srgb, ${chartProg.color} 30%, transparent)">
              <span class="font-bold" style="color:${chartProg.color}">${escapeHtml(chartProg.badge)}</span>
              <span class="text-[var(--muted-foreground)]">${escapeHtml(chartProg.detail)}</span>
            </div>
          ` : ''}
          <div class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-3 flex-1 flex items-center">
            ${renderLineChartSVG(chartSeries, chartUnit, chartColor, 'est1RM', '完成任意負重動作訓練後，這裡將自動繪製 1RM 成長曲線')}
          </div>
        </section>

        <section class="lg:col-span-5 surface-card rounded-2xl p-5 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('trophy', 'w-4 h-4 text-[#d97706]')}個人最佳紀錄牆 PR Hall of Fame</h3>
            <span class="text-[11px] text-[var(--muted-foreground)]">點擊檢視動圖</span>
          </div>
          <div class="space-y-2">${prList.map((p, idx) => {
            const ex = EX_MAP[p.id], mc = ex ? MUSCLE_MAP[ex.muscle].color : '#d97706';
            const relStr = latestBw > 0 ? `${(p.est1RM / latestBw).toFixed(2)}×體重` : '';
            return `<button data-pr-inspect="${p.id}" class="w-full text-left p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--accent)] transition-all flex items-center justify-between gap-2 text-xs">
              <div class="min-w-0">
                <div class="font-bold truncate flex items-center gap-1.5"><span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold text-white shrink-0" style="background:${idx < 3 ? '#d97706' : mc}">#${idx + 1}</span>${escapeHtml(p.name)}</div>
                <div class="text-[var(--muted-foreground)] font-mono mt-0.5">${p.date} · ${fmtWeight(p.maxWeight, p.unit)}${p.unit} × ${p.reps}${relStr ? ` · <span class="text-[#059669] font-semibold">${relStr}</span>` : ''}</div>
              </div>
              <div class="text-right shrink-0">
                <div class="font-mono font-bold text-sm text-[#d97706]">${fmtWeight(p.est1RM, p.unit)} ${p.unit}</div>
                <div class="text-[var(--muted-foreground)]">估算 1RM</div>
              </div>
            </button>`;
          }).join('') || '<div class="p-6 rounded-xl bg-[var(--background)] border border-[var(--border)] text-center text-xs text-[var(--muted-foreground)]">完成負重訓練或導入 Hevy 紀錄後將自動建立個人 PR 榮譽牆</div>'}</div>
        </section>
      </div>
      </div>
      ` : ''}

      ${coachSub === 'fitness' ? `
      <!-- Row 5: Weekly Sets Diagnostics -->
      <section class="surface-card rounded-2xl p-5 space-y-4">
        <h3 class="text-sm sm:text-base font-bold flex items-center gap-2">${ic('target', 'w-4 h-4 text-[#0284c7]')}近 7 日正式組數與週期診斷</h3>
        <div class="grid lg:grid-cols-12 gap-5 items-start">
          <div class="lg:col-span-5 space-y-2.5">
            ${insights.map(ins => {
              const col = ins.type === 'alert' ? '#e11d48' : ins.type === 'warning' ? '#d97706' : ins.type === 'success' ? '#059669' : '#0284c7';
              const iconName = ins.type === 'alert' || ins.type === 'warning' ? 'alert' : ins.type === 'success' ? 'check' : 'info';
              return `<div class="p-3.5 rounded-xl border border-[var(--border)] flex gap-3 items-start" style="border-left: 3px solid ${col}; background:color-mix(in srgb, ${col} 5%, var(--background))"><span class="mt-0.5 shrink-0" style="color:${col}">${ic(iconName, 'w-4 h-4')}</span><div><div class="text-xs sm:text-sm font-bold">${escapeHtml(ins.title)}</div><p class="text-xs text-[var(--muted-foreground)] mt-0.5 leading-relaxed">${escapeHtml(ins.detail)}</p></div></div>`;
            }).join('')}
          </div>
          <div class="lg:col-span-7 space-y-2">
            <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">上條是本週正式組相對週期目標，滿格即達標，超出會另標。下條是恢復度，跟組數不是同一件事：近 5 日疲勞按恢復窗口消退，100% 代表目前沒有殘餘疲勞（包含還沒練過）。≥85% 可練、45–84% 恢復中、低於 45% 深度修復。部位順序固定。</p>
            ${['chest', 'back', 'shoulders', 'arms', 'legs', 'core'].map(id => {
              const d = deficits.find(x => x.id === id);
              if (!d) return '';
              const rec = Number.isFinite(recovery[id]) ? recovery[id] : 100;
              const days = lastTrainedDays[id];
              const setPct = Math.round(d.ratio * 100);
              const barW = d.done > 0 ? Math.max(4, Math.min(100, setPct)) : 0;
              const over = d.done > d.target;
              const recColor = rec >= 85 ? '#059669' : rec < 45 ? '#e11d48' : '#d97706';
              const recLabel = rec >= 85 ? '可練' : rec < 45 ? '深度修復' : '恢復中';
              const dayTxt = days >= 99 ? '近期未練' : days === 0 ? '今日練過' : `${days} 天前`;
              return `<div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5">
                <div class="flex items-center justify-between gap-2 text-xs">
                  <span class="font-bold flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${d.color}"></span>${d.name}</span>
                  <span class="text-[var(--muted-foreground)]">${dayTxt}</span>
                </div>
                <div class="space-y-0.5">
                  <div class="flex justify-between gap-2 text-[11px]"><span class="text-[var(--muted-foreground)]">本週正式組 / 目標</span><span class="font-mono font-bold">${d.done} / ${d.target}${over ? ' · 已超出' : (setPct > 0 ? ' · ' + setPct + '%' : '')}</span></div>
                  <div class="w-full h-2 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full" style="width:${barW}%; background:${d.color}"></div></div>
                </div>
                <div class="space-y-0.5">
                  <div class="flex justify-between gap-2 text-[11px]"><span class="text-[var(--muted-foreground)]">恢復度</span><span class="font-mono font-bold" style="color:${recColor}">${rec}% ${recLabel}</span></div>
                  <div class="w-full h-2 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full" style="width:${Math.max(0, Math.min(100, rec))}%; background:${recColor}"></div></div>
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>
      </section>
      ` : ''}
    </div>
  `;
}

// =========================================================================
// TAB 4: WEEKLY / MONTHLY / ALL-TIME SUMMARY (+ STANDARD CSV EXPORT)
// =========================================================================
function getPeriodBounds() {
  const now = new Date(); now.setHours(12, 0, 0, 0);
  if (state.summaryPeriod === 'week') {
    const start = getStartOfWeek(now); start.setDate(start.getDate() + state.summaryOffset * 7);
    const end = new Date(start); end.setDate(end.getDate() + 6);
    return { startISO: formatDateISO(start), endISO: formatDateISO(end), start, end, label: state.summaryOffset === 0 ? `本週 (${formatDateISO(start).slice(5)} ~ ${formatDateISO(end).slice(5)})` : `${formatDateISO(start)} ~ ${formatDateISO(end)}` };
  }
  if (state.summaryPeriod === 'month') {
    const t = new Date(now.getFullYear(), now.getMonth() + state.summaryOffset, 1, 12, 0, 0);
    const start = new Date(t.getFullYear(), t.getMonth(), 1, 12, 0, 0);
    const end = new Date(t.getFullYear(), t.getMonth() + 1, 0, 12, 0, 0);
    return { startISO: formatDateISO(start), endISO: formatDateISO(end), start, end, label: `${start.getFullYear()} 年 ${start.getMonth() + 1} 月${state.summaryOffset === 0 ? '（當月）' : ''}` };
  }
  return { startISO: '1970-01-01', endISO: '2999-12-31', start: null, end: null, label: '全部累計紀錄' };
}

function renderWeeklyChart(logs, startDate) {
  const buckets = WEEKDAY_LABELS.map((label, i) => {
    const d = new Date(startDate); d.setDate(d.getDate() + i);
    const iso = formatDateISO(d), dl = logs.filter(l => l.date === iso);
    return { label, iso, sets: dl.reduce((s, l) => s + (l.effectiveSets ?? l.totalSets), 0), muscles: Array.from(new Set(dl.flatMap(l => l.muscles || []))) };
  });
  const maxSets = Math.max(12, ...buckets.map(b => b.sets));
  return `<div class="grid grid-cols-7 gap-2 items-end h-40 pt-4">${buckets.map(b => {
    const hPct = b.sets > 0 ? Math.max(14, Math.round((b.sets / maxSets) * 100)) : 4;
    const col = b.muscles[0] ? MUSCLE_MAP[b.muscles[0]]?.color || 'var(--accent)' : 'var(--border)';
    return `<div class="flex flex-col items-center justify-end h-full gap-1.5"><span class="text-xs font-mono font-bold ${b.sets ? '' : 'text-[var(--muted-foreground)]'}">${b.sets || '-'}</span><div class="w-full max-w-[40px] rounded-t-lg" style="height:${hPct}%; background:${col}; opacity:${b.sets ? '0.92' : '0.3'}"></div><span class="text-xs text-[var(--muted-foreground)]">${b.label}</span></div>`;
  }).join('')}</div>`;
}

function renderMonthlyCalendar(logs, stretchLogs, monthStart, monthEnd) {
  const firstDow = (monthStart.getDay() + 6) % 7, totalDays = monthEnd.getDate(), todayISO = formatDateISO(new Date());
  const highStepDates = new Set((state.healthLogs || []).filter(h => typeof h.steps === 'number' && h.steps >= HIGH_STEPS_THRESHOLD).map(h => h.date));
  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(`<div class="h-12 sm:h-14"></div>`);
  for (let day = 1; day <= totalDays; day++) {
    const iso = formatDateISO(new Date(monthStart.getFullYear(), monthStart.getMonth(), day, 12, 0, 0));
    const dw = logs.filter(l => l.date === iso), ds = stretchLogs.filter(s => s.date === iso);
    const isHighSt = highStepDates.has(iso);
    const isToday = iso === todayISO, pm = dw[0]?.muscles?.[0], col = pm ? MUSCLE_MAP[pm]?.color : null;
    cells.push(`
      <button data-cal-backfill="${iso}" title="${iso <= todayISO ? `點擊補錄 ${iso} 訓練` : ''}" class="h-12 sm:h-14 rounded-xl border text-left ${isToday ? 'ring-2' : 'border-[var(--border)]'} bg-[var(--background)] p-1.5 flex flex-col justify-between transition-colors" style="${isToday ? 'border-color:var(--accent); --tw-ring-color:var(--accent);' : ''}${col ? `background:color-mix(in srgb, ${col} 15%, var(--background)); border-color:color-mix(in srgb, ${col} 45%, var(--border))` : ''}">
        <div class="flex items-center justify-between w-full"><span class="text-xs font-mono ${isToday ? 'font-bold' : 'text-[var(--muted-foreground)]'}" style="${isToday ? 'color:var(--accent)' : ''}">${day}</span><span class="flex items-center gap-0.5">${isHighSt ? `<span class="w-1.5 h-1.5 rounded-full" style="background:#f59e0b" title="高步數日 ≥13,500步"></span>` : ''}${ds.length ? `<span class="w-1.5 h-1.5 rounded-full" style="background:#059669" title="已完成拉筋"></span>` : ''}</span></div>
        ${dw.length ? `<div class="text-xs font-bold truncate leading-none" style="color:${col}">${MUSCLE_MAP[pm]?.name || ''}</div>` : ''}
      </button>`);
  }
  return `<div class="space-y-2"><div class="text-xs text-[var(--muted-foreground)]">點擊過往日期可補錄訓練 · 綠點＝已拉筋 · 琥珀點＝高步數日(≥13,500步)。</div><div class="grid grid-cols-7 gap-1.5 text-center text-xs text-[var(--muted-foreground)] font-semibold"><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span></div><div class="grid grid-cols-7 gap-1.5">${cells.join('')}</div></div>`;
}

function renderAllTimeTrend(logs) {
  const recent = logs.slice(0, 8).reverse();
  if (!recent.length) return `<div class="py-8 text-center text-xs text-[var(--muted-foreground)]">尚無訓練紀錄</div>`;
  const maxVol = Math.max(1000, ...recent.map(r => r.totalVolume));
  return `<div class="grid grid-cols-8 gap-2 items-end h-40 pt-4">${recent.map(r => {
    const hPct = Math.max(15, Math.round((r.totalVolume / maxVol) * 100));
    const col = r.muscles[0] ? MUSCLE_MAP[r.muscles[0]]?.color || 'var(--accent)' : 'var(--accent)';
    return `<div class="flex flex-col items-center justify-end h-full gap-1.5"><span class="text-xs font-mono font-bold">${fmtVolume(r.totalVolume)}</span><div class="w-full max-w-[36px] rounded-t-lg" style="height:${hPct}%; background:${col}; opacity:0.88"></div><span class="text-xs font-mono text-[var(--muted-foreground)]">${r.date.slice(5)}</span></div>`;
  }).join('')}</div>`;
}

function renderFourWeekTrendHTML() {
  const weeks = getFourWeekMuscleTrends();
  const maxEff = Math.max(1, ...weeks.map(w => w.totalEff || 0));
  const maxVol = Math.max(1, ...weeks.map(w => w.totalVol || 0));
  const plot = 108;
  const any = weeks.some(w => (w.totalEff || 0) > 0 || (w.totalVol || 0) > 0);
  if (!any) return `<div class="py-8 text-center text-xs text-[var(--muted-foreground)]">近 4 週尚無訓練紀錄</div>`;
  const isLab = state.theme === 'growlab';
  const effCol = isLab ? '#ffb300' : '#0284c7';
  const volCol = isLab ? '#e2ff00' : '#4f46e5';
  return `
    <div class="space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] text-[var(--muted-foreground)]">
        <div class="flex items-center gap-3">
          <span class="flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-sm" style="background:${effCol}"></span>正式組</span>
          <span class="flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-sm" style="background:${volCol}"></span>容量（${state.volumeUnit}）</span>
        </div>
        <span>兩組柱各自對比，不共用刻度</span>
      </div>
      <div class="grid grid-cols-4 gap-1.5">
        ${weeks.map((w, idx) => {
          const effPx = w.totalEff > 0 ? Math.max(4, Math.round((w.totalEff / maxEff) * plot)) : 0;
          const volPx = w.totalVol > 0 ? Math.max(4, Math.round((w.totalVol / maxVol) * plot)) : 0;
          const isNow = idx === weeks.length - 1;
          const volStr = fmtVolume(w.totalVol);
          return `
            <div class="min-w-0" title="${escapeHtml(`${w.label} ${w.range} · ${w.workouts} 次訓練 · ${w.totalEff} 正式組 · ${volStr}${state.volumeUnit}${w.cardioMins ? ` · 有氧 ${w.cardioMins} 分` : ''}${w.incomplete ? ' · 本週尚未結束' : ''}`)}">
              <div class="flex items-end justify-center gap-1 border-b border-[var(--border)]" style="height:${plot + 18}px">
                <div class="flex flex-col items-center justify-end w-[46%] h-full">
                  <span class="text-[10px] font-mono font-bold leading-none mb-0.5" style="color:${effCol}">${w.totalEff}</span>
                  <div class="w-full rounded-t-md" style="height:${effPx}px; background:${effCol}; opacity:${w.totalEff ? (isNow ? 1 : 0.62) : 0.2}"></div>
                </div>
                <div class="flex flex-col items-center justify-end w-[46%] h-full">
                  <span class="text-[10px] font-mono font-bold leading-none mb-0.5 truncate max-w-full" style="color:${volCol}">${volStr}</span>
                  <div class="w-full rounded-t-md" style="height:${volPx}px; background:${volCol}; opacity:${w.totalVol ? (isNow ? 1 : 0.62) : 0.2}"></div>
                </div>
              </div>
              <div class="pt-1 text-center leading-tight">
                <div class="text-[11px] font-semibold" style="${isNow ? 'color:var(--accent)' : ''}">${w.label}<span class="text-[10px] font-mono font-normal text-[var(--muted-foreground)] ml-0.5">${w.workouts}次</span></div>
                <div class="text-[10px] font-mono text-[var(--muted-foreground)]">${w.range}${w.incomplete ? ' 未結束' : ''}</div>
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>`;
}

function renderMuscleShareHTML(mEffSets, workoutCount) {
  const ids = ['chest', 'back', 'shoulders', 'arms', 'legs', 'core'];
  const rows = ids.map(mid => {
    const m = MUSCLE_MAP[mid];
    return { id: mid, name: m.name, color: m.color, val: Math.round(mEffSets[mid] || 0) };
  });
  const sum = rows.reduce((s, r) => s + r.val, 0);
  if (!workoutCount || sum <= 0) {
    return `<div class="py-6 text-center text-xs text-[var(--muted-foreground)]">此期間尚無正式組。有紀錄後會合成一條佔比橫條。</div>`;
  }
  const raw = rows.map(r => (r.val / sum) * 100);
  const pcts = raw.map(x => Math.floor(x));
  let remain = 100 - pcts.reduce((a, b) => a + b, 0);
  raw.map((x, i) => ({ i, frac: x - Math.floor(x) })).sort((a, b) => b.frac - a.frac).forEach(o => {
    if (remain > 0) { pcts[o.i]++; remain--; }
  });
  return `
    <div class="space-y-3">
      <div class="flex h-9 rounded-xl overflow-hidden border border-[var(--border)]" role="img" aria-label="各部位正式組佔比">
        ${rows.map((r, i) => r.val > 0 ? `<div class="h-full min-w-0 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden" style="width:${(r.val / sum) * 100}%; background:${r.color}" title="${escapeHtml(r.name)} ${r.val} 組 · ${pcts[i]}%">${(r.val / sum) * 100 >= 6 ? pcts[i] + '%' : ''}</div>` : '').join('')}
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
        ${rows.map((r, i) => `<div class="flex items-center justify-between gap-2 text-xs px-2 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)]"><span class="flex items-center gap-1.5 font-semibold min-w-0"><span class="w-2.5 h-2.5 rounded-sm shrink-0" style="background:${r.color}"></span><span class="truncate">${r.name}</span></span><span class="font-mono text-[var(--muted-foreground)] shrink-0">${r.val} 組 · ${pcts[i]}%</span></div>`).join('')}
      </div>
    </div>`;
}

function renderSummaryTab() {
  const bounds = getPeriodBounds();
  const periodLogs = state.history.filter(h => h.date >= bounds.startISO && h.date <= bounds.endISO);
  const periodStretch = state.stretchLogs.filter(s => s.date >= bounds.startISO && s.date <= bounds.endISO);
  const workoutCount = periodLogs.length;
  const totalSets = periodLogs.reduce((s, h) => s + h.totalSets, 0);
  const effSets = periodLogs.reduce((s, h) => s + (h.effectiveSets ?? h.totalSets), 0);
  const totalVol = periodLogs.reduce((s, h) => s + (h.totalVolume || 0), 0);
  const periodCardioMins = periodLogs.reduce((s, h) => s + (h.cardioMins || 0), 0);
  const stretchMins = periodStretch.reduce((s, x) => s + x.minutes, 0);
  const stretchAdherence = workoutCount ? Math.round((periodLogs.filter(h => h.stretched).length / workoutCount) * 100) : 0;
  const { effectiveSets: mEffSets } = computeMuscleSets(periodLogs);
  const totalM = Object.values(mEffSets).reduce((a, b) => a + b, 0) || 1;
  const streakInfo = computeWeeklyStreak();
  const backupHealth = getBackupHealthStatus();
  const sumSub = state.summarySubTab || 'overview';
  const logLim = state.summaryLogLimit || 10;
  const visLogs = periodLogs.slice(0, logLim);

  let effSetsUnit = `/ ${totalSets} 總組`;
  if (state.summaryPeriod === 'week' && bounds.start && bounds.end) {
    const pStart = new Date(bounds.start); pStart.setDate(pStart.getDate() - 7);
    const pEnd = new Date(bounds.end); pEnd.setDate(pEnd.getDate() - 7);
    const pStartISO = formatDateISO(pStart), pEndISO = formatDateISO(pEnd);
    const prevEff = state.history
      .filter(h => h.date >= pStartISO && h.date <= pEndISO)
      .reduce((s, h) => s + (h.effectiveSets ?? h.totalSets ?? 0), 0);
    if (prevEff > 0) {
      if (state.summaryOffset === 0 && effSets === 0) {
        effSetsUnit = `本週待開練（上週 ${prevEff} 組）`;
      } else {
        const delta = Math.round(((effSets - prevEff) / prevEff) * 100);
        effSetsUnit = `${state.summaryOffset === 0 ? '較上週' : '較前週'} ${delta >= 0 ? '+' : ''}${delta}%`;
      }
    }
  } else if (state.summaryPeriod === 'month' && bounds.start) {
    const pStart = new Date(bounds.start.getFullYear(), bounds.start.getMonth() - 1, 1, 12, 0, 0);
    const pEnd = new Date(bounds.start.getFullYear(), bounds.start.getMonth(), 0, 12, 0, 0);
    const pStartISO = formatDateISO(pStart), pEndISO = formatDateISO(pEnd);
    const prevEff = state.history
      .filter(h => h.date >= pStartISO && h.date <= pEndISO)
      .reduce((s, h) => s + (h.effectiveSets ?? h.totalSets ?? 0), 0);
    if (prevEff > 0) {
      if (state.summaryOffset === 0 && effSets === 0) {
        effSetsUnit = `本月待開練（上月 ${prevEff} 組）`;
      } else {
        const delta = Math.round(((effSets - prevEff) / prevEff) * 100);
        effSetsUnit = `${state.summaryOffset === 0 ? '較上月' : '較前月'} ${delta >= 0 ? '+' : ''}${delta}%`;
      }
    }
  }

  return `
    <div class="space-y-4 fade-in">
      ${backupHealth.needsBackup ? `
        <section class="p-3.5 rounded-2xl border border-[#f59e0b]/45 flex flex-wrap items-center justify-between gap-2.5 text-xs" style="background:color-mix(in srgb, #f59e0b 10%, var(--card))">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-[#d97706] shrink-0">${ic('shieldAlert', 'w-4 h-4')}</span>
            <div class="min-w-0">
              <div class="font-bold text-[#b45309]">備份健康提醒</div>
              <div class="text-[var(--muted-foreground)]">${escapeHtml(backupHealth.reason)}，建議匯出 JSON 或複製同步碼防止本機資料遺失。</div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button id="backup-banner-json" class="px-3 py-1.5 rounded-lg text-white font-semibold" style="background:#d97706">立即備份 JSON</button>
            <button id="backup-banner-sync" class="btn-ghost px-2.5 py-1.5 rounded-lg font-semibold">複製同步碼</button>
          </div>
        </section>
      ` : ''}

      <section class="surface-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2 flex-wrap">
          <div class="inline-flex p-1 rounded-xl bg-[var(--background)] border border-[var(--border)]">
            <button data-sum-period="week" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${state.summaryPeriod === 'week' ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">當週</button>
            <button data-sum-period="month" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${state.summaryPeriod === 'month' ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">當月</button>
            <button data-sum-period="all" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${state.summaryPeriod === 'all' ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">全部</button>
          </div>
          ${state.summaryPeriod !== 'all' ? `<div class="flex items-center gap-1"><button id="sum-prev" class="btn-ghost p-1.5 rounded-lg">${ic('chevLeft', 'w-4 h-4')}</button><span class="text-xs sm:text-sm font-bold px-1.5 font-mono">${bounds.label}</span><button id="sum-next" class="btn-ghost p-1.5 rounded-lg ${state.summaryOffset >= 0 ? 'opacity-40 pointer-events-none' : ''}">${ic('chevRight', 'w-4 h-4')}</button></div>` : `<span class="text-sm font-bold px-2">${bounds.label}</span>`}
        </div>
        <div class="flex items-center gap-1.5 flex-wrap text-xs">
          <button id="sum-backfill-btn" class="px-3 py-1.5 rounded-xl text-white font-semibold flex items-center gap-1.5 shadow-sm" style="background:var(--accent)">${ic('calendar', 'w-3.5 h-3.5')}30秒快錄</button>
          <button id="sum-open-bm" class="px-3 py-1.5 rounded-xl font-bold border flex items-center gap-1.5 transition-colors" style="background:color-mix(in srgb, #7c3aed 11%, var(--card)); color:#7c3aed; border-color:color-mix(in srgb, #7c3aed 35%, transparent)">${ic('activity', 'w-3.5 h-3.5')}圍度/體脂</button>
          <button id="sum-open-wrapped" class="px-3 py-1.5 rounded-xl font-bold border flex items-center gap-1.5 transition-colors" style="background:color-mix(in srgb, #059669 11%, var(--card)); color:#059669; border-color:color-mix(in srgb, #059669 35%, transparent)">${ic('sparkles', 'w-3.5 h-3.5')}月/年回顧</button>
        </div>
      </section>

      <!-- Summary 2-Subtab Switcher (Elevated Card Pills) -->
      <div class="p-1.5 rounded-2xl bg-[var(--background)] border border-[var(--border)] grid grid-cols-2 gap-1.5">
        <button data-sum-subtab="overview" class="py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${sumSub === 'overview' ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">數據總覽與趨勢</button>
        <button data-sum-subtab="logs" class="py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${sumSub === 'logs' ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">完整訓練日誌 (${periodLogs.length})</button>
      </div>

      ${sumSub === 'overview' ? `
      <div class="grid grid-cols-2 lg:grid-cols-6 gap-3">
        ${[
          { label: '連續達標週數', val: streakInfo.streak, unit: `週（目標 ${streakInfo.targetDays}日/週）`, col: '#f59e0b' },
          { label: '正式有效組', val: effSets, unit: effSetsUnit, col: '#0284c7' },
          { label: '訓練次數', val: workoutCount, unit: '次', col: 'var(--accent)' },
          { label: '重訓總容量', val: fmtVolume(totalVol), unit: state.volumeUnit, col: '#4f46e5' },
          { label: '心肺有氧', val: periodCardioMins, unit: '分鐘', col: '#06b6d4' },
          { label: '拉筋恢復', val: stretchMins, unit: `分 · ${stretchAdherence}%`, col: '#059669' }
        ].map(k => `<div class="surface-card rounded-2xl p-3.5" style="border-top: 3px solid ${k.col}"><div class="text-xs text-[var(--muted-foreground)] font-medium">${k.label}</div><div class="text-xl sm:text-2xl font-bold font-mono mt-1" style="color:${k.col}">${k.val} <span class="text-xs font-normal text-[var(--muted-foreground)]">${k.unit}</span></div></div>`).join('')}
      </div>

      ${renderWeeklyVolumeLandmarksHTML(state.history, state.trainingGoal)}
      ${renderAnnualHeatmapHTML(state.history)}

      ${(() => {
        const bm = computeBodyMetricsTrend();
        const hSnap = getLatestHealthSnapshot();
        const pHealth = (state.healthLogs || []).filter(h => h.date >= bounds.startISO && h.date <= bounds.endISO);
        const stepDays = pHealth.filter(h => typeof h.steps === 'number');
        const avgSteps = stepDays.length ? Math.round(stepDays.reduce((a, b) => a + b.steps, 0) / stepDays.length) : null;
        const highStepCnt = stepDays.filter(h => h.steps >= HIGH_STEPS_THRESHOLD).length;
        if (!bm.hasData && !hSnap.hasData) return '';
        return `
        <section class="surface-card rounded-2xl p-4 space-y-2.5" style="border-left: 3.5px solid #e11d48">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-xs sm:text-sm font-bold flex items-center gap-1.5">${ic('heartPulse', 'w-4 h-4 text-[#e11d48]')}體態與生理健康摘要（與分析頁共用同步）</div>
            <div class="flex items-center gap-1.5 text-xs">
              <button data-sum-goto-coach="strength" class="btn-ghost px-2.5 py-1 rounded-lg font-semibold">體態曲線</button>
              <button data-sum-goto-coach="balance" class="btn-ghost px-2.5 py-1 rounded-lg font-semibold">生理儀表</button>
            </div>
          </div>
          <div class="grid grid-cols-3 gap-2 text-xs">
            <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
              <div class="text-[11px] text-[var(--muted-foreground)]">7日均線體重</div>
              <div class="font-mono font-bold text-sm sm:text-base mt-0.5">${bm.hasData ? `${fmtWeight(bm.ma7Kg, state.volumeUnit)} ${state.volumeUnit}` : '—'}</div>
              ${bm.latestBf !== null ? `<div class="text-[10px] text-[#059669] font-mono">體脂 ${bm.latestBf}%</div>` : ''}
            </div>
            <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
              <div class="text-[11px] text-[var(--muted-foreground)]">期間日均步數</div>
              <div class="font-mono font-bold text-sm sm:text-base mt-0.5">${avgSteps !== null ? avgSteps.toLocaleString() : (typeof hSnap.steps === 'number' ? hSnap.steps.toLocaleString() : '—')}</div>
              <div class="text-[10px] font-mono ${highStepCnt > 0 ? 'text-[#b45309] font-bold' : 'text-[var(--muted-foreground)]'}">${highStepCnt > 0 ? `高步數日 ${highStepCnt} 天` : '門檻 13,500 步'}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
              <div class="text-[11px] text-[var(--muted-foreground)]">靜息心率 / 血壓</div>
              <div class="font-mono font-bold text-sm sm:text-base mt-0.5 text-[#0284c7]">${hSnap.restingHR ? `${hSnap.restingHR} bpm` : '—'}</div>
              <div class="text-[10px] font-mono" style="${hSnap.bpClass ? `color:${hSnap.bpClass.color}` : 'color:var(--muted-foreground)'}">${hSnap.bpSys && hSnap.bpDia ? `${hSnap.bpSys}/${hSnap.bpDia} ${hSnap.bpClass?.label || ''}` : '尚無血壓'}</div>
            </div>
          </div>
        </section>`;
      })()}

      <div class="grid lg:grid-cols-12 gap-5 items-start">
        <section class="lg:col-span-7 surface-card rounded-2xl p-5 space-y-3">
          <h3 class="text-sm sm:text-base font-bold">${state.summaryPeriod === 'week' ? '當週每日正式組分布' : state.summaryPeriod === 'month' ? '當月訓練與拉筋月曆' : '近期容量趨勢'}</h3>
          ${state.summaryPeriod === 'week' ? renderWeeklyChart(periodLogs, bounds.start) : state.summaryPeriod === 'month' ? renderMonthlyCalendar(periodLogs, periodStretch, bounds.start, bounds.end) : renderAllTimeTrend(periodLogs)}
        </section>
        <section class="lg:col-span-5 surface-card rounded-2xl p-5 space-y-3">
          <h3 class="text-sm sm:text-base font-bold">近 4 週容量與正式組趨勢</h3>
          ${renderFourWeekTrendHTML()}
        </section>
      </div>

      <section class="surface-card rounded-2xl p-5 space-y-3.5">
        <div>
          <h3 class="text-sm sm:text-base font-bold">期間各部位正式組數佔比</h3>
          <p class="text-xs text-[var(--muted-foreground)] mt-0.5">六個部位合成同一條橫條，長度就是正式組佔比。</p>
        </div>
        ${renderMuscleShareHTML(mEffSets, workoutCount)}
      </section>
      ` : `
      <section class="surface-card rounded-2xl p-5 space-y-3">
        <h3 class="text-sm sm:text-base font-bold">完整訓練紀錄（顯示 ${visLogs.length} / ${periodLogs.length} 筆）</h3>
        ${periodLogs.length === 0 ? `
          <div class="py-10 text-center space-y-2.5">
            <div class="text-sm font-bold">此期間尚無訓練紀錄</div>
            <p class="text-xs text-[var(--muted-foreground)]">前往「訓練」挑選動作或套用課表，或點擊上方「30秒快錄 / 導入 Hevy」建立你的訓練資料庫。</p>
          </div>
        ` : `
          <div class="space-y-3">
            ${visLogs.map(log => {
              const feelLbl = log.feel === 'easy' ? '輕鬆' : log.feel === 'hard' ? '高強度' : '';
              return `
                <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2.5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="text-xs font-mono font-bold">${log.date}</span>
                      ${log.gym ? `<span class="px-2 py-0.5 rounded text-xs font-semibold text-[#059669] flex items-center gap-1" style="background:color-mix(in srgb, #059669 12%, transparent)">${ic('building', 'w-3 h-3')}${escapeHtml(getGymPreset(log.gym)?.shortName || log.gym)}</span>` : ''}
                      ${log.source === 'hevy' ? `<span class="px-2 py-0.5 rounded text-xs font-bold text-white" style="background:#0284c7">Hevy</span>` : ''}
                      ${log.source === 'quick' ? `<span class="px-2 py-0.5 rounded text-xs font-semibold text-[#059669]" style="background:color-mix(in srgb, #059669 14%, transparent)">快錄</span>` : ''}
                      ${log.source === 'backfill' ? `<span class="px-2 py-0.5 rounded text-xs font-semibold text-[#4f46e5]" style="background:color-mix(in srgb, #4f46e5 14%, transparent)">補錄</span>` : ''}
                      ${(log.muscles || []).map(mid => `<span class="px-2 py-0.5 rounded text-xs font-semibold" style="background:color-mix(in srgb, ${MUSCLE_MAP[mid]?.color || '#475569'} 14%, transparent); color:${MUSCLE_MAP[mid]?.color || '#475569'}">${MUSCLE_MAP[mid]?.name || mid}</span>`).join('')}
                      <span class="px-2 py-0.5 rounded text-xs font-mono bg-[var(--secondary)]">正式 ${log.effectiveSets ?? log.totalSets} 組</span>
                      ${log.cardioMins ? `<span class="px-2 py-0.5 rounded text-xs font-mono font-semibold text-[#0891b2]" style="background:color-mix(in srgb, #06b6d4 14%, transparent)">有氧 ${log.cardioMins}分</span>` : ''}
                      ${feelLbl ? `<span class="px-2 py-0.5 rounded text-xs bg-[var(--secondary)] text-[var(--muted-foreground)]">${feelLbl}</span>` : ''}
                      ${log.stretched ? `<span class="px-2 py-0.5 rounded text-xs font-semibold text-[#059669]" style="background:color-mix(in srgb, #059669 12%, transparent)">已拉筋 ${log.stretchMins}分</span>` : ''}
                    </div>
                    <div class="flex items-center gap-2 text-xs">
                      <span class="font-mono text-[var(--muted-foreground)]">${log.totalVolume > 0 ? `${fmtVolume(log.totalVolume)}${state.volumeUnit} · ` : ''}${log.durationMin}分</span>
                      <button data-replay-log="${log.id}" class="btn-ghost px-2.5 py-1 rounded-lg font-semibold">再練一次</button>
                      <button data-share-log="${log.id}" class="btn-ghost px-2.5 py-1 rounded-lg font-semibold">圖卡</button>
                      <button data-edit-log="${log.id}" class="btn-ghost px-2.5 py-1 rounded-lg font-semibold">編輯</button>
                      <button data-del-log="${log.id}" class="px-2 py-1 rounded-lg border border-[#e11d48]/40 text-[#e11d48] hover:bg-[#e11d48]/10 font-semibold">刪除</button>
                    </div>
                  </div>
                  ${log.note ? `<div class="text-xs text-[var(--muted-foreground)]">${escapeHtml(log.note)}</div>` : ''}
                  <div class="grid sm:grid-cols-2 gap-2 text-xs">
                    ${(log.items || []).map(it => {
                      const ex = EX_MAP[it.id];
                      const isCardio = isCardioEx(ex);
                      const name = ex?.name || it.customName || it.id;
                      const u = it.weightUnit || 'kg';
                      let logWorkNum = 0;
                      return `<div class="p-2.5 rounded-lg bg-[var(--card)] border border-[var(--border)]"><div class="font-bold flex items-center justify-between gap-1"><span>${escapeHtml(name)}</span>${it.variantLabel ? `<span class="text-xs font-normal truncate" style="color:var(--accent)">${escapeHtml(it.variantLabel)}</span>` : ''}</div><div class="flex flex-wrap gap-1 mt-1 font-mono text-[var(--muted-foreground)]">${(it.sets || []).map(s => {
                        const lbl = isCardio ? `Z${s.zone || ex?.defaultZone || 2} · ${s.reps}分` : `${s.type === 'W' ? 'W' : s.type === 'D' ? 'D' : s.type === 'F' ? 'F' : '#' + (++logWorkNum)} ${s.weight !== 0 ? fmtWeight(s.weight, u) + u + '×' : ''}${s.reps}${s.unit || '下'}`;
                        return `<span class="px-1.5 py-0.5 rounded bg-[var(--background)]">${lbl}</span>`;
                      }).join('')}</div></div>`;
                    }).join('')}
                  </div>
                </div>`;
            }).join('')}
            ${periodLogs.length > logLim ? `<button id="sum-load-more" class="w-full py-2.5 rounded-xl border border-[var(--border)] bg-[var(--background)] text-xs font-bold text-[var(--muted-foreground)] hover:text-[var(--foreground)]">載入更多紀錄（還有 ${periodLogs.length - logLim} 筆）</button>` : ''}
          </div>
        `}
      </section>
      `}
    </div>
  `;
}

// =========================================================================
// TAB 5: STUDIO HUB (GYMS, CUSTOM EXERCISES, WEEKLY SPLIT, THEMES & SYNC)
// =========================================================================
function renderStudioTab() {
  const presetNames = new Set(GYM_PRESETS.map(p => p.name));
  const allMachineEntries = [];
  Object.entries(state.machineProfiles || {}).forEach(([exId, arr]) => {
    const ex = EX_MAP[exId]; if (!ex) return;
    (arr || []).forEach(v => {
      const isUntouchedSeed = Boolean(v.presetMachineId) && presetNames.has(v.gym) && !v.seat && !v.back && !v.pulley && !v.grip && !v.sticker && !v.photo;
      if (!isUntouchedSeed) allMachineEntries.push({ ex, v });
    });
  });
  const byGym = {};
  allMachineEntries.forEach(item => {
    const g = item.v.gym || '未分類場館';
    if (!byGym[g]) byGym[g] = [];
    byGym[g].push(item);
  });

  const sub = ['gyms', 'custom', 'sync'].includes(state.studioSubTab) ? state.studioSubTab : 'gyms';
  const notifState = (typeof Notification !== 'undefined') ? Notification.permission : 'unsupported';
  const studioGymCount = new Set([...GYM_PRESETS.map(p => p.name), ...Object.keys(byGym || {})]).size;

  return `
    <div class="space-y-5 fade-in">
      <section class="hero-panel rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 class="text-base sm:text-lg font-bold flex items-center gap-2">${ic('settings', 'w-5 h-5')}設定、場館器械與資料同步</h2>
          <p class="text-xs sm:text-sm opacity-80 mt-0.5">管理多分館器械椅高照片、自訂動作、視覺風格、FL7 跨裝置同步與備份還原</p>
        </div>
        <div class="grid grid-cols-3 p-1 rounded-xl bg-black/25 border border-white/15 gap-1 w-full sm:w-auto">
          <button type="button" data-studio-sub="gyms" class="h-10 px-3 rounded-lg text-xs font-bold flex items-center justify-center transition-all ${sub === 'gyms' ? 'bg-white/20 text-white border border-white/35 shadow-sm' : 'text-white/75 hover:text-white border border-transparent'}">場館 (${studioGymCount})</button>
          <button type="button" data-studio-sub="custom" class="h-10 px-3 rounded-lg text-xs font-bold flex items-center justify-center transition-all ${sub === 'custom' ? 'bg-white/20 text-white border border-white/35 shadow-sm' : 'text-white/75 hover:text-white border border-transparent'}">自訂 (${state.customExercises.length})</button>
          <button type="button" data-studio-sub="sync" class="h-10 px-3 rounded-lg text-xs font-bold flex items-center justify-center transition-all ${sub === 'sync' ? 'bg-white/20 text-white border border-white/35 shadow-sm' : 'text-white/75 hover:text-white border border-transparent'}">同步與設定</button>
        </div>
      </section>

      ${sub === 'gyms' ? `
        <!-- Built-in 24/7 Fitness Branch Equipment Directory -->
        ${GYM_PRESETS.map(preset => {
          const isAct = state.activeGym === preset.name;
          const cats = ['全部', '胸肌', '背肌', '肩部', '手臂', '腿部', '臀肌', '腹肌', '有氧器械', '多功能'];
          const brands = ['全部品牌', ...Array.from(new Set(preset.machines.map(m => m.brand)))];
          const curCat = state.studioGymCat || '全部';
          const curBrand = state.studioGymBrand || '全部品牌';
          const catToMuscle = { '胸肌': 'chest', '背肌': 'back', '肩部': 'shoulders', '手臂': 'arms', '腿部': 'legs', '臀肌': 'legs', '腹肌': 'core', '有氧器械': 'cardio' };
          const targetMuscleForCat = catToMuscle[curCat] || '';
          const visMachines = preset.machines.filter(m => {
            const catMatch = curCat === '全部' || curCat === 'all' || m.cat === curCat ||
              (m.cat === '多功能' && targetMuscleForCat && (m.exIds || []).some(id => EX_MAP[id]?.muscle === targetMuscleForCat));
            const brandMatch = curBrand === '全部品牌' || curBrand === 'all' || m.brand === curBrand;
            return catMatch && brandMatch;
          });
          return `
            <section class="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5" style="border-top: 3px solid #059669">
              <div class="flex flex-wrap items-start justify-between gap-3">
                <div class="space-y-0.5 min-w-0">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="px-2 py-0.5 rounded-md text-[11px] font-bold text-white" style="background:#059669">內建分店器械庫</span>
                    <h3 class="text-sm sm:text-base font-bold">${escapeHtml(preset.name)}</h3>
                    <span class="px-2 py-0.5 rounded-md text-xs font-mono bg-[var(--secondary)]">${preset.machines.length} 台器械</span>
                  </div>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(preset.notes)}</p>
                </div>
                <div class="flex items-center gap-1.5 flex-wrap shrink-0">
                  <button data-set-active-gym="${escapeHtml(preset.name)}" class="px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${isAct ? 'text-white border-[#059669]' : 'text-[#059669] border-[#059669]/50 hover:bg-[#059669]/10'}" style="${isAct ? 'background:#059669' : ''}">${isAct ? '✓ 目前使用中分店' : '設為目前訓練分店'}</button>
                </div>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)]/70">
                <div class="flex flex-wrap gap-1">
                  ${cats.map(c => {
                    const active = (curCat === 'all' && c === '全部') || curCat === c;
                    return `<button data-studio-gym-cat="${c}" class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${active ? 'text-white border-[#059669]' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}" style="${active ? 'background:#059669' : ''}">${c}</button>`;
                  }).join('')}
                </div>
                <select id="studio-gym-brand-sel" class="px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] text-xs font-semibold cursor-pointer">
                  ${brands.map(b => `<option value="${escapeHtml(b)}" ${((curBrand === 'all' && b === '全部品牌') || curBrand === b) ? 'selected' : ''}>${escapeHtml(b)}</option>`).join('')}
                </select>
              </div>

              <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[420px] overflow-y-auto pr-0.5">
                ${visMachines.map(m => {
                  const primaryExId = (m.exIds || [])[0] || '';
                  const primaryEx = primaryExId ? EX_MAP[primaryExId] : null;
                  return `
                    <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] flex flex-col justify-between gap-2 text-xs">
                      <div class="space-y-1">
                        <div class="flex items-center justify-between gap-1.5">
                          <span class="px-1.5 py-0.5 rounded text-[10px] font-bold font-mono" style="background:color-mix(in srgb, #0284c7 14%, transparent); color:#0284c7">${escapeHtml(m.brand)}</span>
                          <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[var(--secondary)] text-[var(--muted-foreground)]">${escapeHtml(m.cat)}</span>
                        </div>
                        <div class="font-bold text-[var(--foreground)] leading-snug">${escapeHtml(m.name)}</div>
                        ${primaryEx ? `<div class="text-[11px] text-[var(--muted-foreground)] truncate">對應動作：${escapeHtml(primaryEx.name)}${m.exIds.length > 1 ? ` 等 ${m.exIds.length} 項` : ''}</div>` : `<div class="text-[11px] text-[var(--muted-foreground)]">伸展／輔助器材</div>`}
                      </div>
                      ${primaryEx ? `
                        <div class="flex items-center justify-end gap-1.5 pt-1 border-t border-[var(--border)]/60">
                          <button data-preset-add-ex="${preset.name}||${m.id}||${primaryEx.id}" class="px-2.5 py-1 rounded-lg text-white font-semibold flex items-center gap-1 hover:opacity-90" style="background:var(--accent)">${ic('plus', 'w-3 h-3')}加入今日訓練</button>
                        </div>
                      ` : ''}
                    </div>`;
                }).join('')}
              </div>
            </section>`;
        }).join('')}

        <section class="surface-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div class="text-xs sm:text-sm font-bold flex items-center gap-2">${ic('building', 'w-4 h-4')}為任意動作新增自訂場館器械／椅高與照片</div>
          <div class="flex items-center gap-2 flex-wrap">
            <select id="studio-new-mp-ex" class="px-3 py-1.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs font-semibold max-w-xs">
              ${EXERCISES.filter(e => ['machine', 'cable', 'barbell', 'dumbbell'].includes(e.equipment)).map(e => `<option value="${e.id}">${escapeHtml(e.name)} (${EQUIP_MAP[e.equipment].name})</option>`).join('')}
            </select>
            <button id="studio-add-mp-btn" class="px-3.5 py-1.5 rounded-xl text-white text-xs font-semibold flex items-center gap-1" style="background:var(--accent)">${ic('plus', 'w-3.5 h-3.5')}新增器械調校</button>
          </div>
        </section>

        ${allMachineEntries.length === 0 ? `
          <div class="surface-card rounded-2xl p-10 text-center space-y-2 text-xs">
            <div class="text-sm font-bold">尚未建立任何個人器械椅高調校</div>
            <p class="text-[var(--muted-foreground)] max-w-md mx-auto leading-relaxed">切換上方「24/7 Fitness 灣仔分店」為目前訓練分店，或選擇任意動作點擊「新增器械調校」，即可記錄專屬椅高格數與實拍插銷照片。</p>
          </div>
        ` : `
          <div class="space-y-4">
            ${Object.entries(byGym).map(([gymName, list]) => `
              <section class="surface-card rounded-2xl p-5 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h3 class="text-sm sm:text-base font-bold flex items-center gap-2">${ic('building', 'w-4 h-4 text-[#4f46e5]')}${escapeHtml(gymName)} <span class="px-2 py-0.5 rounded-md text-xs font-mono bg-[var(--secondary)]">${list.length} 台器械</span></h3>
                  <button data-set-active-gym="${escapeHtml(gymName)}" class="px-3 py-1 rounded-lg text-xs font-semibold border ${state.activeGym === gymName ? 'text-white border-[#059669]' : 'btn-ghost'}" style="${state.activeGym === gymName ? 'background:#059669' : ''}">${state.activeGym === gymName ? '目前使用中場館' : '設為目前所在場館'}</button>
                </div>
                <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[460px] overflow-y-auto pr-0.5">
                  ${[...list].sort((a, b) => (Boolean(formatVariantSpecs(b.v) || b.v.photo) ? 1 : 0) - (Boolean(formatVariantSpecs(a.v) || a.v.photo) ? 1 : 0)).map(({ ex, v }) => {
                    const mc = MUSCLE_MAP[ex.muscle]?.color || '#4f46e5';
                    const useCompactIcon = list.length > 12 && !v.photo;
                    return `
                    <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex flex-col justify-between gap-2.5 text-xs">
                      <div class="flex items-start gap-2.5">
                        ${v.photo ? `<img src="${v.photo}" alt="調校照片" class="w-12 h-12 rounded-lg object-cover border border-[var(--border)] shrink-0" />`
                          : useCompactIcon ? `<div class="w-10 h-10 rounded-lg border border-[var(--border)] shrink-0 flex items-center justify-center" style="background:color-mix(in srgb, ${mc} 12%, var(--card)); color:${mc}">${ic('sliders', 'w-4 h-4')}</div>`
                          : `<div class="w-12 h-12 rounded-lg pose-stage border border-[var(--border)] shrink-0 overflow-hidden">${renderItemThumbHTML(ex.id, ex.pose, 0.72, ex.equipment, mc)}</div>`}
                        <div class="min-w-0 flex-1">
                          <div class="font-bold truncate">${escapeHtml(ex.name)}</div>
                          <div class="font-semibold truncate" style="color:var(--accent)">${escapeHtml(v.brand)} · <span class="font-mono">${v.unit}</span></div>
                          <div class="text-[var(--muted-foreground)] mt-0.5">${escapeHtml(formatVariantSpecs(v) || '尚未填寫格數')}</div>
                        </div>
                      </div>
                      ${v.note ? `<div class="text-[var(--muted-foreground)] bg-[var(--card)] p-2 rounded-lg border border-[var(--border)]">${escapeHtml(v.note)}</div>` : ''}
                      <div class="flex justify-end"><button data-studio-edit-mp="${ex.id}:${v.id}" class="btn-ghost px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1">${ic('sliders', 'w-3 h-3')}編輯調校／照片</button></div>
                    </div>`;
                  }).join('')}
                </div>
              </section>
            `).join('')}
          </div>
        `}
      ` : sub === 'custom' ? `
        <div class="grid lg:grid-cols-12 gap-5 items-start">
          <section class="lg:col-span-6 surface-card rounded-2xl p-5 space-y-3.5">
            <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('plus', 'w-4 h-4 text-[#4f46e5]')}建立自訂專屬動作</h3>
            <div class="grid grid-cols-2 gap-2.5 text-xs">
              <label class="space-y-1"><span class="text-[var(--muted-foreground)] font-medium">中文動作名稱 *</span><input id="ce-name" type="text" placeholder="例：Pendulum 鐘擺深蹲機" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
              <label class="space-y-1"><span class="text-[var(--muted-foreground)] font-medium">英文名稱（供搜尋／Hevy）</span><input id="ce-en" type="text" placeholder="例：Pendulum Squat Machine" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
            </div>
            <div class="grid grid-cols-3 gap-2.5 text-xs">
              <label class="space-y-1"><span class="text-[var(--muted-foreground)] font-medium">主部位</span><select id="ce-muscle" class="w-full px-2 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]">${MUSCLES.filter(m => m.id !== 'all').map(m => `<option value="${m.id}">${m.name}</option>`).join('')}</select></label>
              <label class="space-y-1"><span class="text-[var(--muted-foreground)] font-medium">器材分類</span><select id="ce-equip" class="w-full px-2 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]">${EQUIPMENT.filter(e => e.id !== 'all').map(e => `<option value="${e.id}">${e.name}</option>`).join('')}</select></label>
              <label class="space-y-1"><span class="text-[var(--muted-foreground)] font-medium">動作類型</span><select id="ce-type" class="w-full px-2 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]"><option value="compound">複合多關節</option><option value="isolation">孤立單關節</option><option value="power">爆發速率</option><option value="cardio">心肺體能</option></select></label>
            </div>
            <div class="grid grid-cols-4 gap-2 text-xs">
              <label class="space-y-1"><span class="text-[var(--muted-foreground)]">預設組數</span><input id="ce-sets" type="number" inputmode="numeric" min="1" max="10" value="3" class="w-full px-2 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
              <label class="space-y-1"><span class="text-[var(--muted-foreground)]">目標下限</span><input id="ce-minrep" type="number" inputmode="numeric" min="1" max="50" value="8" class="w-full px-2 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
              <label class="space-y-1"><span class="text-[var(--muted-foreground)]">目標上限</span><input id="ce-maxrep" type="number" inputmode="numeric" min="1" max="60" value="12" class="w-full px-2 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
              <label class="space-y-1"><span class="text-[var(--muted-foreground)]">初始重(kg)</span><input id="ce-weight" type="number" inputmode="decimal" min="0" max="500" value="30" class="w-full px-2 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
            </div>
            <div class="grid grid-cols-2 gap-2.5 text-xs">
              <label class="space-y-1"><span class="text-[var(--muted-foreground)] font-medium">主要肌群（逗號分隔）</span><input id="ce-primary" type="text" value="股四頭肌, 臀大肌" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
              <label class="space-y-1"><span class="text-[var(--muted-foreground)] font-medium">次要協同肌</span><input id="ce-secondary" type="text" value="核心肌群" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
            </div>
            <div class="space-y-1.5 text-xs">
              <span class="text-[var(--muted-foreground)] font-medium">關節負荷標籤（接入疲勞鎖定與傷痛排除）</span>
              <div class="flex flex-wrap gap-2">
                ${[
                  { id: 'spinalLoad', l: '脊椎承重' }, { id: 'anteriorDelt', l: '肩前負荷' },
                  { id: 'gripHeavy', l: '高握力' }, { id: 'legCompound', l: '膝主導複合' },
                  { id: 'tricepsIsolation', l: '三頭孤立' }, { id: 'bicepsIsolation', l: '二頭孤立' },
                  { id: 'plyometric', l: '爆發跳躍' }, { id: 'hiit', l: '高強度間歇' }
                ].map(t => `<label class="px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] flex items-center gap-1.5 cursor-pointer"><input type="checkbox" class="ce-tag accent-[#4f46e5]" value="${t.id}" /><span>${t.l}</span></label>`).join('')}
              </div>
            </div>
            <label class="block space-y-1 text-xs"><span class="text-[var(--muted-foreground)] font-medium">個人動作要領備註</span><input id="ce-cue" type="text" placeholder="例：保持下背貼緊背墊，慢放 3 秒到底端..." class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
            <button id="ce-create-btn" class="w-full py-2.5 rounded-xl text-white text-xs sm:text-sm font-semibold" style="background:#4f46e5">建立並加入動作庫</button>
          </section>

          <section class="lg:col-span-6 surface-card rounded-2xl p-5 space-y-3">
            <h3 class="text-sm sm:text-base font-bold">已建立的自訂動作（${state.customExercises.length}）</h3>
            ${state.customExercises.length === 0 ? `<div class="p-8 text-center text-xs text-[var(--muted-foreground)] bg-[var(--background)] rounded-xl border border-[var(--border)]">尚未建立自訂動作。你可以在左側快速新增健身房特殊器械（如鐘擺深蹲、坐姿划船機變體等）。</div>` : `
              <div class="space-y-2.5">
                ${state.customExercises.map(ce => {
                  const m = MUSCLE_MAP[ce.muscle] || MUSCLES[0], eq = EQUIP_MAP[ce.equipment] || EQUIPMENT[0];
                  return `<div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-2 text-xs">
                    <div class="min-w-0">
                      <div class="font-bold truncate">${escapeHtml(ce.name)} <span class="font-normal text-[var(--muted-foreground)]">${escapeHtml(ce.en)}</span></div>
                      <div class="flex items-center gap-1.5 mt-1"><span class="px-1.5 py-0.5 rounded font-semibold" style="background:color-mix(in srgb, ${m.color} 14%, transparent); color:${m.color}">${m.name}</span><span class="px-1.5 py-0.5 rounded bg-[var(--secondary)]">${eq.name}</span><span class="text-[var(--muted-foreground)]">${escapeHtml((ce.primaryMuscles || []).join('、'))}</span></div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                      <button data-ce-add="${ce.id}" class="px-2.5 py-1 rounded-lg text-white font-semibold" style="background:var(--accent)">加入日誌</button>
                      <button data-ce-edit="${ce.id}" class="btn-ghost px-2 py-1 rounded-lg font-semibold">編輯</button>
                      <button data-ce-del="${ce.id}" class="p-1.5 rounded-lg text-[var(--muted-foreground)] hover:text-[#e11d48]">${ic('trash', 'w-3.5 h-3.5')}</button>
                    </div>
                  </div>`;
                }).join('')}
              </div>
            `}
          </section>
        </div>
      ` : `
        <div class="space-y-5">
          <div class="grid lg:grid-cols-12 gap-5 items-start">
            <section class="lg:col-span-7 surface-card rounded-2xl p-5 space-y-4">
              <div>
                <h3 class="text-sm sm:text-base font-bold flex items-center gap-2">${ic('cloud', 'w-4 h-4')}跨裝置同步碼（手機與電腦免伺服器同步）</h3>
                <p class="text-xs text-[var(--muted-foreground)] mt-1 leading-relaxed">涵蓋所有訓練歷史、體重紀錄、動作口訣、週排程、場館器械照與自訂動作；貼上即可<strong>智慧合併</strong>，同時支援 iOS Safari 與主畫面獨立 App 之間互轉資料。</p>
              </div>
              <div class="flex flex-wrap gap-2">
                <button id="sync-copy-btn" class="px-4 py-2 rounded-xl text-white text-xs font-semibold flex items-center gap-1.5" style="background:var(--accent)">${ic('copy', 'w-3.5 h-3.5')}產生並複製同步碼</button>
                <button id="sync-dl-hevy-strong" class="px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-colors" style="background:color-mix(in srgb, #0284c7 11%, var(--card)); color:#0284c7; border-color:color-mix(in srgb, #0284c7 35%, transparent)">${ic('download', 'w-3.5 h-3.5')}匯出 Hevy (Strong CSV)</button>
                <button id="sync-dl-csv" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5">${ic('fileSpreadsheet', 'w-3.5 h-3.5')}匯出標準 CSV</button>
                <button id="sync-dl-json" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5">${ic('download', 'w-3.5 h-3.5')}下載 JSON 備份</button>
                <button id="sync-icloud-btn" class="px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-colors" style="background:color-mix(in srgb, #059669 11%, var(--card)); color:#059669; border-color:color-mix(in srgb, #059669 35%, transparent)">${ic('cloud', 'w-3.5 h-3.5')}存至 iCloud / 檔案</button>
                <label class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer flex items-center gap-1.5">${ic('upload', 'w-3.5 h-3.5')}還原 JSON 備份<input id="sync-import-json-input" type="file" accept="application/json" class="hidden" /></label>
                <button id="sync-open-hevy" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5">${ic('upload', 'w-3.5 h-3.5')}Hevy 雙向互通</button>
                <button data-open-health="1" class="px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-colors" style="background:color-mix(in srgb, #e11d48 11%, var(--card)); color:#e11d48; border-color:color-mix(in srgb, #e11d48 35%, transparent)">${ic('heartPulse', 'w-3.5 h-3.5')}同步 iOS 健康 / Garmin</button>
                <button id="sync-clear-data-btn" class="px-3 py-2 rounded-xl text-xs font-semibold border border-[#e11d48]/50 text-[#e11d48] hover:bg-[#e11d48]/10 flex items-center gap-1.5">${ic('x', 'w-3.5 h-3.5')}分級刪除數據</button>
              </div>
              <textarea id="sync-code-box" rows="4" placeholder="在此貼上另一台裝置產生的 FL7:... 同步碼" class="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-xs"></textarea>
              <div class="flex flex-wrap items-center justify-end gap-2">
                <button id="sync-merge-btn" class="px-4 py-2 rounded-xl text-white text-xs font-semibold" style="background:#059669">智慧合併導入（保留雙方最新紀錄）</button>
                <button id="sync-replace-btn" class="btn-ghost px-3 py-2 rounded-xl text-xs font-semibold hover:text-[#e11d48]">完整覆寫還原</button>
              </div>
              ${(() => {
                const gc = typeof loadGistConfig === 'function' ? loadGistConfig() : { token: '', gistId: '', lastSyncAt: 0 };
                const syncStr = gc.lastSyncAt ? new Date(gc.lastSyncAt).toLocaleString('zh-Hant', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : '尚未同步';
                return `
                  <details class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs space-y-2.5">
                    <summary class="font-bold cursor-pointer flex items-center justify-between gap-2">
                      <span class="flex items-center gap-1.5">${ic('cloud', 'w-3.5 h-3.5 text-[#ffb300]')}個人 GitHub Gist 私有雲端同步（選用・零伺服器）</span>
                      <span class="text-[11px] font-mono text-[var(--muted-foreground)]">${gc.gistId ? `已連線 · ${syncStr}` : '未設定'}</span>
                    </summary>
                    <p class="text-[11px] text-[var(--muted-foreground)] leading-relaxed pt-1">資料直接備份至你自己的 <strong>Private Gist</strong>，Token 僅存於本機不會匯出。首次上傳將自動建立私人 Gist。</p>
                    <div class="grid sm:grid-cols-2 gap-2">
                      <input id="gist-token-in" type="password" value="${escapeHtml(gc.token)}" placeholder="GitHub Token (勾選 gist 權限)" class="px-2.5 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-xs" />
                      <input id="gist-id-in" type="text" value="${escapeHtml(gc.gistId)}" placeholder="Gist ID（首次可留空自動建立）" class="px-2.5 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-xs" />
                    </div>
                    <div class="flex flex-wrap items-center justify-end gap-1.5">
                      <button id="gist-save-btn" class="btn-ghost px-3 py-1.5 rounded-lg font-semibold">儲存設定</button>
                      <button id="gist-pull-btn" class="px-3 py-1.5 rounded-lg font-semibold border border-[#0284c7]/45 text-[#0284c7]">從雲端拉取合併</button>
                      <button id="gist-upload-btn" class="px-3 py-1.5 rounded-lg font-bold text-[#141416]" style="background:var(--accent)">上傳至私人 Gist</button>
                    </div>
                  </details>`;
              })()}
            </section>

            <section class="lg:col-span-5 surface-card rounded-2xl p-5 space-y-4">
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-2">${ic('smartphone', 'w-4 h-4 text-[#059669]')}iOS 主畫面安裝與系統設定</h3>
              <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-3 text-xs">
                <div class="min-w-0">
                  <div class="font-bold flex items-center gap-1.5">${ic('refresh', 'w-3.5 h-3.5 text-[#059669]')}目前版本 v${APP_VERSION}</div>
                  <div class="text-[var(--muted-foreground)] mt-0.5 truncate">主畫面 App 啟動與回前景時將自動檢查更新</div>
                </div>
                <button id="studio-check-update-btn" class="btn-ghost px-3 py-1.5 rounded-lg font-semibold shrink-0">檢查更新</button>
              </div>
              <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-3 text-xs">
                <div class="min-w-0">
                  <div class="font-bold">每組體感難度標籤（選用）</div>
                  <div class="text-[var(--muted-foreground)] mt-0.5">開啟後可在每組標記「輕鬆／剛好／極限」，預設關閉不干擾畫面</div>
                </div>
                <button id="studio-toggle-effort" class="px-3 py-1.5 rounded-lg font-bold shrink-0 border transition-colors ${state.enableSetEffortTag ? 'text-white' : 'btn-ghost'}" style="${state.enableSetEffortTag ? 'background:var(--accent); border-color:var(--accent)' : ''}">${state.enableSetEffortTag ? '已開啟' : '已關閉'}</button>
              </div>
              ${(() => {
                const bh = getBackupHealthStatus();
                const lastStr = state.lastBackupAt ? new Date(state.lastBackupAt).toLocaleString('zh-Hant', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : '尚未備份';
                return `
                  <div class="p-3.5 rounded-xl bg-[var(--background)] border ${bh.needsBackup ? 'border-[#f59e0b]/60' : 'border-[var(--border)]'} flex items-center justify-between gap-3 text-xs">
                    <div class="min-w-0">
                      <div class="font-bold flex items-center gap-1.5" style="color:${bh.needsBackup ? '#d97706' : '#059669'}">${ic(bh.needsBackup ? 'shieldAlert' : 'check', 'w-3.5 h-3.5')}本機備份狀態：${bh.needsBackup ? '建議備份' : '正常'}</div>
                      <div class="text-[var(--muted-foreground)] mt-0.5 truncate">上次備份：${escapeHtml(lastStr)} · 累計 ${state.history.length} 筆紀錄</div>
                    </div>
                  </div>`;
              })()}
              <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-3 text-xs">
                <div>
                  <div class="font-bold flex items-center gap-1.5">${ic('bell', 'w-3.5 h-3.5 text-[#0284c7]')}組間休息結束通知</div>
                  <div class="text-[var(--muted-foreground)] mt-0.5">狀態：${notifState === 'granted' ? '已允許' : notifState === 'denied' ? '已被封鎖' : notifState === 'default' ? '尚未授權' : '目前環境不支援'}</div>
                </div>
                <button id="toggle-notif-btn" class="px-3 py-1.5 rounded-lg font-semibold shrink-0 ${state.notifyRestEnd ? 'text-white' : 'btn-ghost'}" style="${state.notifyRestEnd ? 'background:#0284c7' : ''}">${state.notifyRestEnd ? '已開啟' : '開啟通知'}</button>
              </div>

              <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs space-y-1">
                <div class="font-bold flex items-center gap-1.5">${ic('book', 'w-3.5 h-3.5 text-[var(--accent)]')}關於與動作圖庫授權</div>
                <div class="text-[var(--muted-foreground)] leading-relaxed">
                  實拍圖庫：free-exercise-db（Unlicense 公有領域）。<br/>
                  部分動作插畫：Exercise data by <a href="https://repdb.co" target="_blank" rel="noopener noreferrer" class="underline font-semibold" style="color:var(--accent)">RepDB (repdb.co)</a>；另含 workout-guide / Open-Exercise-Art（CC BY-SA 4.0）與 Wikimedia Commons（CC BY-SA）。
                </div>
              </div>
              <div class="p-3.5 rounded-xl border border-[#e11d48]/35 flex items-center justify-between gap-3 text-xs" style="background:color-mix(in srgb, #e11d48 5%, var(--background))">
                <div>
                  <div class="font-bold text-[#e11d48]">清空本機所有資料</div>
                  <div class="text-[var(--muted-foreground)] mt-0.5">重置訓練紀錄、體重、場館與自訂動作</div>
                </div>
                <button id="wipe-all-data-btn" class="px-3 py-1.5 rounded-lg border border-[#e11d48] text-[#e11d48] font-semibold shrink-0 hover:bg-[#e11d48] hover:text-white transition-colors">全部清空</button>
              </div>
            </section>
          </div>
        </div>
      `}
    </div>
  `;
}

// =========================================================================
// MASTER RENDER, 5-TAB NATIVE MOBILE BOTTOM BAR & EVENT BINDING
// =========================================================================
function renderMobileBottomNav() {
  const nav = document.getElementById('mobile-bottom-nav');
  if (!nav) return;
  const items = [
    { id: 'train', label: '訓練', icon: 'dumbbell' },
    { id: 'plan', label: '排程', icon: 'calendarCheck' },
    { id: 'stretch', label: '拉筋', icon: 'stretch' },
    { id: 'coach', label: '分析', icon: 'target' }
  ];
  nav.innerHTML = `
    <div class="grid grid-cols-4 gap-0.5 px-1 pt-1.5">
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
  if (state.tab !== 'train' || state.queue.length === 0) { bar.classList.add('hidden'); return; }
  bar.classList.remove('hidden');
  const totalSets = state.queue.reduce((s, q) => s + q.sets.length, 0);
  const doneSets = state.queue.reduce((s, q) => s + q.sets.filter(x => x.done).length, 0);
  bar.innerHTML = `
    <div class="flex items-center justify-between gap-2.5 px-3.5 py-2 rounded-2xl surface-card shadow-lg" style="border-color:color-mix(in srgb, var(--accent) 40%, var(--border))">
      <button id="open-mobile-drawer" class="flex-1 text-left min-w-0">
        <div class="text-xs font-bold flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full shrink-0" style="background:#10b981"></span>
          <span>${state.sessionDate !== formatDateISO(new Date()) ? `補錄 ${state.sessionDate}` : '今日日誌'}</span>
          <span class="font-mono text-[var(--muted-foreground)]">${state.queue.length} 動作 · ${doneSets}/${totalSets} 組</span>
        </div>
      </button>
      <button id="mobile-open-btn" class="px-3.5 py-1.5 rounded-xl text-white text-xs font-bold shrink-0" style="background:var(--accent)">開啟紀錄</button>
    </div>`;
  document.getElementById('open-mobile-drawer').onclick = openMobileQueueSheet;
  document.getElementById('mobile-open-btn').onclick = openMobileQueueSheet;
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
    const qIdx = Number(b.dataset.qSs);
    if (!state.queue[qIdx] || qIdx >= state.queue.length - 1) return;
    state.queue[qIdx].supersetNext = !state.queue[qIdx].supersetNext;
    saveWorkoutDraft();
    showToast(state.queue[qIdx].supersetNext ? '已與下一動作綁定為超級組（做完 B 組再休）' : '已解除超級組綁定', 'success');
    render();
  });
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
    const step = u === 'lbs' ? 5 : 2.5;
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
  const activeLabel = isAct ? (getGymPreset(state.activeGym)?.shortName || state.activeGym) : '分店：全部';
  wrap.innerHTML = `
    <div class="relative flex items-center justify-between gap-1.5 h-9 px-2.5 rounded-xl border transition-colors min-w-0 w-full overflow-hidden cursor-pointer ${isAct ? 'border-[#059669]/60 text-[#059669]' : 'btn-ghost'}" style="${isAct ? 'background:color-mix(in srgb, #059669 10%, var(--card))' : ''}" title="切換目前所在分店，全站自動依分店器械推薦與篩選">
      <span class="flex items-center gap-1.5 min-w-0">
        <span class="shrink-0 ${isAct ? 'text-[#059669]' : 'text-[var(--muted-foreground)]'}">${ic('building', 'w-3.5 h-3.5')}</span>
        <span class="font-bold text-xs truncate">${escapeHtml(activeLabel)}</span>
      </span>
      <span class="shrink-0 ${isAct ? 'text-[#059669]' : 'text-[var(--muted-foreground)]'}">${ic('chevDown', 'w-3.5 h-3.5')}</span>
      <select id="hdr-active-gym-select" data-gym-count="${gyms.length}" aria-label="切換訓練分店" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer">
        <option value="" ${!isAct ? 'selected' : ''} style="color:#0f172a; background:#ffffff">分店：全部</option>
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
    const sumSub = t.closest('[data-sum-subtab]');
    if (sumSub) { state.summarySubTab = sumSub.dataset.sumSubtab; render(); return; }
    const stretchSub = t.closest('[data-st-tab]');
    if (stretchSub) { state.stretchSubTab = stretchSub.dataset.stTab; state.stretchShowAll = false; render(); return; }

    // 5. Global Health & Warmup modals
    if (t.closest('[data-open-health]')) { openHealthImportModal(); return; }
    if (t.closest('[data-open-warmup]')) { openDynamicWarmupModal(); return; }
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

  if (state.tab === 'summary') { state.tab = 'coach'; state.coachSubTab = 'overview'; }
  applyTheme(state.theme);
  saveWorkoutDraft();

  const tabIcons = { train: 'dumbbell', plan: 'calendarCheck', stretch: 'stretch', coach: 'target', studio: 'settings' };
  const tabLabels = { train: '訓練', plan: '排程', stretch: '拉筋', coach: '分析', studio: '設定' };
  document.querySelectorAll('.nav-btn').forEach(btn => {
    const t = btn.dataset.tab, active = t === state.tab, col = TAB_COLORS[t] || 'var(--accent)';
    btn.className = `nav-btn px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${active ? 'text-white shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--secondary)]'}`;
    btn.style.background = active ? col : '';
    if (!btn.dataset.init) {
      btn.innerHTML = ic(tabIcons[t], 'w-3.5 h-3.5') + tabLabels[t];
      btn.dataset.init = '1';
    }
  });

  renderHeaderGymSelector();
  renderThemeDropdown();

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
  markBackupCompleted();
  const blob = new Blob([JSON.stringify({
    v: 8, theme: state.theme, themeMigratedV106: true,
    trainingGoal: state.trainingGoal || 'hypertrophy',
    customGoal: state.customGoal || { ...DEFAULT_CUSTOM_GOAL },
    hrProfile: state.hrProfile || { age: 30, restHR: 60 },
    volumeUnit: state.volumeUnit || 'kg',
    history: state.history, stretchLogs: state.stretchLogs, favorites: state.favorites,
    bodyweightLogs: state.bodyweightLogs, healthLogs: state.healthLogs || [],
    bodyMeasurements: state.bodyMeasurements || [],
    exerciseNotes: state.exerciseNotes, weeklySplit: state.weeklySplit,
    machineProfiles: state.machineProfiles, exerciseUnits: state.exerciseUnits, lastVariantByEx: state.lastVariantByEx || {},
    customExercises: state.customExercises, customTemplates: state.customTemplates || [], activeGym: state.activeGym,
    mesocycle: state.mesocycle, injuryShields: state.injuryShields, repRanges: state.repRanges,
    exRestPrefs: state.exRestPrefs || {}, restAlertMode: state.restAlertMode || 'both',
    unilateralModeByEx: state.unilateralModeByEx || {},
    enableSetEffortTag: Boolean(state.enableSetEffortTag),
    ownedProps: state.ownedProps || [], ownedPropsTouched: Boolean(state.ownedPropsTouched),
    lastBackupAt: state.lastBackupAt || 0, lastBackupCount: state.lastBackupCount || 0
  }, null, 2)], { type: 'application/json' });
  const u = URL.createObjectURL(blob); const a = document.createElement('a');
  a.href = u; a.download = `growlab_backup_${formatDateISO(new Date())}.json`; a.click(); URL.revokeObjectURL(u);
  showToast('已匯出完整 JSON 備份檔', 'success');
  render();
}

function handleJSONRestoreFile(f, inputEl = null) {
  if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const data = JSON.parse(rd.result); if (!Array.isArray(data.history)) throw new Error();
      state.history = data.history.filter(h => !h.isDemo);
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
      if (data.lastBackupAt) state.lastBackupAt = Number(data.lastBackupAt);
      repairLegacyHevyData();
      markBackupCompleted();
      savePersisted(); showToast(`成功還原 ${state.history.length} 筆紀錄`, 'success'); render();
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
    const goPlan = () => { state.tab = 'plan'; state._resetScroll = true; render(); };
    const editSp = document.getElementById('hero-edit-split'); if (editSp) editSp.onclick = goPlan;
    const fDel = document.getElementById('focus-go-plan-deload'); if (fDel) fDel.onclick = goPlan;
    const fInj = document.getElementById('focus-go-plan-inj'); if (fInj) fInj.onclick = goPlan;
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
      if (p) { state.weeklySplit = { presetId: p.id, days: [...p.days] }; savePersisted(); showToast(`已套用「${p.name}」週排程`, 'success'); render(); }
    });
    document.querySelectorAll('[data-split-day]').forEach(sel => sel.onchange = () => {
      const idx = Number(sel.dataset.splitDay);
      if (!state.weeklySplit || !Array.isArray(state.weeklySplit.days)) state.weeklySplit = getDefaultWeeklySplit();
      state.weeklySplit.days[idx] = sel.value;
      state.weeklySplit.presetId = 'custom';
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
      state.queue = (ct.ids || []).map((id, i) => {
        const ex = EX_MAP[id];
        if (!ex) return null;
        const entry = createQueueEntry(ex);
        if (Array.isArray(ct.supersets) && ct.supersets[i]) entry.supersetNext = true;
        return entry;
      }).filter(Boolean);
      state.sessionDate = formatDateISO(new Date()); state.workoutStartTs = Date.now();
      saveWorkoutDraft();
      state.tab = 'train'; state.trainFocusMode = 'queue';
      showToast(`已載入我的課表「${ct.name}」`, 'success'); render();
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
      const a = document.getElementById('hr-age-input')?.value;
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
        state.tab = 'plan';
        showToast(`已切至「${GOAL_MAP[axis]?.name || axis}」模式並前往排程挑選課表`, 'success');
        render();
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
      state.queue = log.items.filter(it => EX_MAP[it.id]).map(it => ({
        id: it.id, variantId: it.variantId || null, weightUnit: it.weightUnit || getPreferredUnit(it.id, it.variantId),
        unit: it.sets?.[0]?.unit || EX_MAP[it.id]?.unit || '下', supersetNext: Boolean(it.supersetNext),
        sets: (it.sets || []).map(s => ({ weight: s.weight, reps: s.reps, zone: s.zone, type: s.type || 'N', done: false }))
      }));
      state.sessionDate = formatDateISO(new Date()); state.workoutStartTs = Date.now();
      saveWorkoutDraft();
      state.tab = 'train'; state.trainFocusMode = 'queue'; showToast('已載入歷史課表至今日日誌', 'success'); render();
    });
    document.querySelectorAll('[data-share-log]').forEach(b => b.onclick = () => openShareWorkoutCardModal(b.dataset.shareLog));
    document.querySelectorAll('[data-edit-log]').forEach(b => b.onclick = () => openEditHistoryModal(b.dataset.editLog));
    document.querySelectorAll('[data-del-log]').forEach(b => b.onclick = () => { state.history = state.history.filter(h => h.id !== b.dataset.delLog); savePersisted(); showToast('已刪除該筆紀錄'); render(); });
  }

  if (state.tab === 'studio') {
    document.querySelectorAll('[data-studio-sub]').forEach(b => b.onclick = () => { state.studioSubTab = b.dataset.studioSub; render(); });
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
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(code).then(() => showToast('FL7 同步碼已複製至剪貼簿！', 'success')).catch(() => showToast('已產生同步碼，請手動全選複製', 'success'));
      else showToast('已產生同步碼，請手動全選複製', 'success');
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
      const prev = loadGistConfig();
      saveGistConfig({ token, gistId, lastSyncAt: prev.lastSyncAt });
      showToast('已儲存本機 Gist 連線設定', 'success');
      render();
    };
    const gistUpBtn = document.getElementById('gist-upload-btn');
    if (gistUpBtn) gistUpBtn.onclick = async () => {
      const token = document.getElementById('gist-token-in')?.value || '';
      const gistId = document.getElementById('gist-id-in')?.value || '';
      saveGistConfig({ token, gistId, lastSyncAt: loadGistConfig().lastSyncAt });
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
      saveGistConfig({ token, gistId, lastSyncAt: loadGistConfig().lastSyncAt });
      gistPullBtn.textContent = '拉取中…';
      try {
        const res = await pullFromGitHubGist('merge');
        if (res) { showToast(`雲端合併成功：新增 ${res.mergedLogs} 筆（總計 ${res.totalHistory} 筆）`, 'success'); render(); }
      } catch (err) { showToast('Gist 拉取失敗：' + err.message, 'error'); gistPullBtn.textContent = '從雲端拉取合併'; }
    };
    const syncClrBtn = document.getElementById('sync-clear-data-btn');
    if (syncClrBtn) syncClrBtn.onclick = openTieredDeleteDataModal;
    const doSyncImport = (mode) => {
      const txt = document.getElementById('sync-code-box')?.value || '';
      try {
        const res = importSyncCode(txt, mode);
        showToast(mode === 'merge' ? `智慧合併成功：新增 ${res.mergedLogs} 筆訓練（總計 ${res.totalHistory} 筆）` : `已完整還原 ${res.totalHistory} 筆紀錄`, 'success');
        render();
      } catch (err) { showToast('同步碼無效：' + err.message, 'error'); }
    };
    const mergeBtn = document.getElementById('sync-merge-btn'); if (mergeBtn) mergeBtn.onclick = () => doSyncImport('merge');
    const repBtn = document.getElementById('sync-replace-btn'); if (repBtn) repBtn.onclick = () => doSyncImport('replace');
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

// Initial boot (with automatic draft restoration & iPhone Shortcuts health receiver)
(() => {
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
    showToast(`已自動還原上次未完成課表（${draft.queue.length} 個動作）`, 'success');
  } else {
    render();
  }
  if (syncedHealth) {
    const parts = [];
    if (typeof syncedHealth.steps === 'number') parts.push(`${syncedHealth.steps.toLocaleString()}步`);
    if (typeof syncedHealth.restingHR === 'number') parts.push(`靜息心率 ${syncedHealth.restingHR}`);
    if (syncedHealth.bpSys && syncedHealth.bpDia) parts.push(`血壓 ${syncedHealth.bpSys}/${syncedHealth.bpDia}`);
    if (typeof syncedHealth.weightKg === 'number') parts.push(`體重 ${syncedHealth.weightKg}kg`);
    if (typeof syncedHealth.age === 'number') parts.push(`${syncedHealth.age}歲`);
    showToast(`已透過 iPhone 捷徑自動同步健康數據${parts.length ? '：' + parts.join(' · ') : ''}`, 'success');
  }
})();

