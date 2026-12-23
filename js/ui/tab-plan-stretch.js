// GrowLab v11.1 — UI Module: Plan Scheduler & Stretch Library
'use strict';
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
      <div class="grid grid-cols-3 gap-1.5 p-1 rounded-2xl surface-card border border-[var(--border)]">
        <button data-st-tab="library" class="py-2 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${state.stretchSubTab === 'library' ? 'text-white shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}" style="${state.stretchSubTab === 'library' ? 'background:#059669' : ''}">動作庫 (${STRETCHES.length})</button>
        <button data-st-tab="plans" class="py-2 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${state.stretchSubTab === 'plans' ? 'text-white shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}" style="${state.stretchSubTab === 'plans' ? 'background:#059669' : ''}">推介計劃 (${STRETCH_PLANS.length})</button>
        <button data-st-tab="posture" class="py-2 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${state.stretchSubTab === 'posture' ? 'text-white shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}" style="${state.stretchSubTab === 'posture' ? 'background:#0284c7' : ''}">體態痛點 (${typeof POSTURE_CONCERNS !== 'undefined' ? POSTURE_CONCERNS.length : 0})</button>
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

      ${state.stretchSubTab === 'posture' ? `
        <div class="space-y-3">
          <div class="p-3 rounded-xl border border-[#e11d48]/35 text-xs leading-relaxed flex items-start gap-2" style="background:color-mix(in srgb, #e11d48 7%, var(--card))">
            <span class="text-[#e11d48] shrink-0 mt-0.5">${ic('shieldAlert', 'w-4 h-4')}</span>
            <span class="text-[var(--muted-foreground)]"><strong class="text-[#e11d48]">安全紅旗提醒：</strong>以下為日常姿勢改善與運動控制指南，無法取代醫療診斷。若出現四肢麻木無力、夜間靜止劇痛、急性紅腫或外傷後卡鎖，請優先就醫檢查。</span>
          </div>
          <div class="grid md:grid-cols-2 gap-3.5">
            ${(typeof POSTURE_CONCERNS !== 'undefined' ? POSTURE_CONCERNS : []).map(pc => {
              const stItems = (pc.stretchIds || []).map(id => STRETCH_MAP[id]).filter(Boolean);
              const exItems = (pc.exerciseIds || []).map(id => EX_MAP[id]).filter(Boolean);
              return `
                <article class="surface-card rounded-2xl p-4 flex flex-col justify-between gap-3" style="border-top: 3.5px solid ${pc.color}">
                  <div class="space-y-2.5">
                    <div>
                      <h3 class="text-sm sm:text-base font-bold leading-snug" style="color:${pc.color}">${escapeHtml(pc.title)}</h3>
                      <p class="text-xs text-[var(--muted-foreground)] mt-0.5">${escapeHtml(pc.subtitle)}</p>
                    </div>
                    <div class="space-y-1.5 text-xs">
                      ${(pc.stages || []).map(sg => `
                        <div class="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                          <div class="font-bold text-[var(--foreground)]">${escapeHtml(sg.step)}</div>
                          <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5 leading-snug">${escapeHtml(sg.desc)}</div>
                        </div>
                      `).join('')}
                    </div>
                    <div class="space-y-1.5 text-[11px]">
                      <div class="font-bold text-[#059669]">放鬆伸展（點擊看圖解）：</div>
                      <div class="flex flex-wrap gap-1.5">
                        ${stItems.map(st => `<button type="button" data-st-detail="${st.id}" class="px-2 py-1 rounded-lg bg-[var(--background)] border border-[#059669]/40 hover:border-[#059669] text-[var(--foreground)] font-semibold">${escapeHtml(st.name)}</button>`).join('')}
                      </div>
                      <div class="font-bold pt-1" style="color:var(--accent)">啟動與強化動作（點擊看教學）：</div>
                      <div class="flex flex-wrap gap-1.5">
                        ${exItems.map(ex => `<button type="button" data-inspect="${ex.id}" class="px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:border-[var(--accent)] text-[var(--foreground)] font-semibold">${escapeHtml(ex.name)}</button>`).join('')}
                      </div>
                    </div>
                    <div class="p-2 rounded-lg text-[11px] text-[var(--muted-foreground)] bg-[var(--secondary)]/50 leading-snug">
                      <strong>實證觀點：</strong>${escapeHtml(pc.evidence)}
                    </div>
                    <div class="text-[11px] text-[#e11d48] leading-snug">⚠ ${escapeHtml(pc.redFlag)}</div>
                  </div>
                  <div class="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border)]">
                    <button type="button" data-posture-start-stretch="${pc.id}" class="py-2 px-2.5 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1" style="background:#059669">${ic('play', 'w-3.5 h-3.5')}開始放鬆跟練</button>
                    <button type="button" data-posture-add-ex="${pc.id}" class="py-2 px-2.5 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1" style="background:${pc.color}">${ic('plus', 'w-3.5 h-3.5')}加入強化動作</button>
                  </div>
                </article>`;
            }).join('')}
          </div>
        </div>
      ` : state.stretchSubTab === 'plans' ? `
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
        <div class="space-y-2.5">
          <!-- 1-Row Horizontal Prop Filter Pills -->
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 text-xs">
            ${[{ id: 'all', name: '全部方式', color: '#475569' }, { id: 'none', name: '純徒手', color: '#059669' }, ...STRETCH_PROPS].map(pr => {
              const on = pf === pr.id;
              return `<button data-st-prop="${pr.id}" class="shrink-0 whitespace-nowrap px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-all ${on ? 'text-white shadow-sm' : 'surface-card text-[var(--muted-foreground)]'}" style="${on ? `background:${pr.color}; border-color:${pr.color}` : ''}">${pr.name}</button>`;
            }).join('')}
          </div>

          <!-- Dual-Column Stretch Library (Left Vertical Part Sidebar + Right Visual Grid) -->
          <div class="stretch-dual-shell">
            <nav class="stretch-dual-sidebar" aria-label="拉筋部位分類">
              ${STRETCH_PARTS.map(p => {
                const act = state.stretchPart === p.id;
                const cnt = STRETCHES.filter(s => (p.id === 'all' || s.part === p.id) && (pf === 'all' || getStretchProp(s) === pf)).length;
                return `<button type="button" data-st-part="${p.id}" class="picker-side-btn ${act ? 'active' : ''}">
                  <span>${p.name}</span>
                  <span style="font-size:10px; opacity:0.75; font-family:monospace">${cnt}</span>
                </button>`;
              }).join('')}
            </nav>
            <div class="min-w-0 space-y-2.5">
              ${filteredStretches.length === 0 ? `
                <div class="surface-card rounded-2xl p-8 text-center text-xs text-[var(--muted-foreground)]">此部位與輔具條件下暫無動作</div>
              ` : `
                <div class="stretch-dual-grid">
                  ${filteredStretches.map(st => {
                    const pc = STRETCH_PART_MAP[st.part]?.color || '#059669';
                    return `
                      <article class="surface-card rounded-2xl p-2 flex flex-col justify-between gap-1.5 hover:shadow-md transition-shadow min-w-0 overflow-hidden" style="border-top: 2.5px solid ${pc}">
                        <button type="button" data-st-detail="${st.id}" class="w-full h-24 rounded-xl pose-stage border border-[var(--border)] overflow-hidden relative flex items-center justify-center">
                          ${renderItemThumbHTML(st.id, st.pose, st.motion === 'flow' ? 0.35 : 0.9, 'bodyweight', pc)}
                        </button>
                        <div class="px-0.5 space-y-0.5 min-w-0">
                          <button type="button" data-st-detail="${st.id}" class="text-xs font-bold text-left hover:underline block leading-snug line-clamp-2 w-full">${escapeHtml(st.name)}</button>
                          <div class="text-[10px] text-[var(--muted-foreground)] font-mono truncate">${formatStretchDose(st)} · ${st.level}</div>
                        </div>
                        <button type="button" data-st-detail="${st.id}" class="w-full py-1.5 rounded-lg text-white text-[11px] font-bold text-center" style="background:${pc}">圖解計時</button>
                      </article>`;
                  }).join('')}
                </div>
              `}
            </div>
          </div>
        </div>
      `}
    </div>
  `;
}

