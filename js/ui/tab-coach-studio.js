// GrowLab v12.3 — UI Module: Coach Analytics (狀態 / 訓練日誌 / 成長紀錄) & Studio Settings
'use strict';
// =========================================================================
// TAB 3: SMART ANALYTICS (3 CLEAN VIEWS: 狀態 / 訓練日誌 / 成長紀錄)
// =========================================================================
function renderCoachTab() {
  const { nextPlan, insights, deficits, recovery, recov, lastTrainedDays, meso } = analyzeCoachFeedback();
  const prList = Object.values(computeAllPRs()).sort((a, b) => b.est1RM - a.est1RM).slice(0, 8);
  const setsPeriod = state.setsPeriod || '7d';
  const setsBounds = getDateRangeBounds(setsPeriod, state.setsCustomStart, state.setsCustomEnd);
  const setsLogs = state.history.filter(h => h.date >= setsBounds.startISO && h.date <= setsBounds.endISO);
  const { effectiveSets: winEffSets } = computeMuscleSets(setsLogs);
  const setsOpen = state.setsCardOpen !== false;

  const balPeriod = state.balancePeriod || '1m';
  const balBounds = getDateRangeBounds(balPeriod, state.balanceCustomStart, state.balanceCustomEnd);
  const balances = computeBalanceRatios(balBounds.startISO, balBounds.endISO);
  const balOpen = state.balanceCardOpen !== false;

  const PERIOD_PILLS = [
    { id: '7d', label: '7日' },
    { id: '1m', label: '1月' },
    { id: '3m', label: '3月' },
    { id: '1y', label: '1年' },
    { id: 'custom', label: '自訂' }
  ];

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
  const rawSub = state.coachSubTab || 'status';
  const coachSub = (rawSub === 'logs' || rawSub === 'overview')
    ? 'logs'
    : (rawSub === 'growth' || rawSub === 'progress' || rawSub === 'strength')
      ? 'growth'
      : 'status';

  return `
    <div class="space-y-4 fade-in">
      <!-- Streamlined 3-View Analytics Switcher -->
      <div class="p-1.5 rounded-2xl bg-[var(--background)] border border-[var(--border)] grid grid-cols-3 gap-1.5">
        ${[
          { id: 'status', label: '狀態' },
          { id: 'logs', label: '訓練日誌' },
          { id: 'growth', label: '成長紀錄' }
        ].map(t => `<button data-coach-subtab="${t.id}" class="py-2.5 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all text-center whitespace-nowrap ${coachSub === t.id ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] border border-transparent'}">${t.label}</button>`).join('')}
      </div>
      ${state.history.length === 0 ? `
        <section class="surface-card rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 border" style="border-color:color-mix(in srgb, var(--accent) 45%, var(--border)); background:color-mix(in srgb, var(--accent) 7%, var(--card))">
          <div class="min-w-0 space-y-0.5">
            <div class="text-sm font-bold flex items-center gap-1.5">${ic('sparkles', 'w-4 h-4 text-[#ffb300]')}尚無訓練紀錄 · 開始你的第一堂課</div>
            <p class="text-xs text-[var(--muted-foreground)]">完成 1 堂訓練後，這裡會自動解鎖 29 區疲勞熱圖、推拉平衡、1RM 成長曲線與 PR 紀錄。</p>
          </div>
          <button type="button" data-empty-start-train="1" class="px-4 py-2 rounded-xl text-xs font-bold text-[#141416] flex items-center gap-1.5 shrink-0 shadow-sm" style="background:var(--accent)">${ic('zap', 'w-3.5 h-3.5')}載入今日課表開練</button>
        </section>
      ` : ''}

      ${coachSub === 'status' ? `
      <!-- 1. 29-ZONE RECOVERY HEATMAP + MULTI-PERIOD FORMAL SETS DIAGNOSTICS -->
      <div class="grid lg:grid-cols-12 gap-5 items-start">
        <section class="lg:col-span-5 surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3" style="border-top: 3px solid #10b981">
          <div>
            <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('heartPulse', 'w-4 h-4 text-[#10b981]')}29 區肌群恢復熱力圖</h3>
            <p class="text-xs text-[var(--muted-foreground)] mt-0.5">綜合重訓、爆發與心肺負荷推算即時就緒度，點擊部位檢視</p>
          </div>

          <div id="recovery-heatmap-box" class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-2.5">
            ${renderAnatomicalBodyMap([], [], state.focusedRecoveryZone, false, recov.zoneColors)}
          </div>

          <div class="flex flex-wrap items-center gap-3 text-xs font-medium">
            <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full" style="background:#e11d48"></span>修復中 (&lt;45%)</span>
            <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full" style="background:#f59e0b"></span>恢復中 (45–84%)</span>
            <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full" style="background:#10b981"></span>滿血 (≥85%)</span>
          </div>

          <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs space-y-1.5">
            ${focusedZoneInfo ? `
              <div class="flex items-center justify-between gap-2 font-bold">
                <span>${escapeHtml(focusedZoneInfo.name)} — <span style="color:${focusedZoneInfo.color}">${focusedZoneInfo.label} (${focusedZoneInfo.pct}%)</span></span>
                <button type="button" data-open-zone-ex="${escapeHtml(state.focusedRecoveryZone)}" class="px-2 py-0.5 rounded-lg text-[11px] font-bold text-white shrink-0" style="background:var(--accent)">看動作 →</button>
              </div>
              <div class="font-mono text-[11px] text-[var(--muted-foreground)]">${focusedZoneInfo.hoursAgo !== null ? `${focusedZoneInfo.hoursAgo} 小時前 (${focusedZoneInfo.recentSets} 組)` : '近期未練 · 完全恢復'}</div>
            ` : `
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="font-bold text-[#059669]">今日滿血推薦：</span>
                ${recov.readyGroups.length ? recov.readyGroups.map(n => `<span class="px-2 py-0.5 rounded-md font-semibold" style="background:color-mix(in srgb, #10b981 14%, transparent); color:#059669">${n}</span>`).join('') : '<span class="text-[var(--muted-foreground)]">全身修復中，建議伸展</span>'}
              </div>
              ${recov.fatiguedGroups.length ? `<div class="text-[var(--muted-foreground)] pt-0.5">尚在深度恢復：${recov.fatiguedGroups.join('、')}</div>` : ''}
            `}
          </div>
        </section>

        <section class="lg:col-span-7 surface-card rounded-2xl overflow-hidden">
          <button type="button" data-toggle-sets-card="1" class="w-full p-4 sm:px-5 flex items-center justify-between gap-2 text-left hover:bg-[var(--secondary)]/30 transition-colors">
            <div class="min-w-0">
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-2">${ic('target', 'w-4 h-4 text-[#0284c7]')}${setsPeriod === '7d' ? '正式組數與恢復診斷（近 7 日）' : `期間正式組數統計（${escapeHtml(setsBounds.label)}）`}</h3>
              <p class="text-[11px] text-[var(--muted-foreground)] mt-0.5">${setsPeriod === '7d' ? '對照本週目標組數與即時肌群恢復度' : '已自動換算週均組數與達標率（恢復度屬即時指標，僅於 7 日顯示）'}</p>
            </div>
            <span class="text-xs font-bold text-[var(--muted-foreground)] flex items-center gap-0.5 shrink-0 whitespace-nowrap">${setsOpen ? '收起' : '展開'}<span class="transition-transform ${setsOpen ? 'rotate-180' : ''}">${ic('chevDown', 'w-3.5 h-3.5')}</span></span>
          </button>

          ${setsOpen ? `
            <div class="p-4 sm:p-5 border-t border-[var(--border)]/70 space-y-3.5">
              <div class="flex items-center justify-between gap-1.5 flex-nowrap overflow-x-auto">
                <div class="inline-flex shrink-0 p-0.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[11px] font-bold">
                  ${PERIOD_PILLS.map(pp => `<button type="button" data-sets-period="${pp.id}" class="px-1.5 py-1 rounded-md whitespace-nowrap ${setsPeriod === pp.id ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${setsPeriod === pp.id ? 'background:#0284c7' : ''}">${pp.label}</button>`).join('')}
                </div>
                <div class="inline-flex shrink-0 p-0.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[11px] font-bold">
                  <button type="button" data-toggle-direct-sets="0" title="含協同肌群貢獻 (×0.35)" class="px-1.5 py-1 rounded-md whitespace-nowrap ${!state.directSetsOnly ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${!state.directSetsOnly ? 'background:var(--accent)' : ''}">含協同</button>
                  <button type="button" data-toggle-direct-sets="1" title="僅計算主訓練肌群直接組數" class="px-1.5 py-1 rounded-md whitespace-nowrap ${state.directSetsOnly ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${state.directSetsOnly ? 'background:#059669' : ''}">僅直接</button>
                </div>
              </div>

              ${setsPeriod === 'custom' ? `
                <div class="flex flex-wrap items-center gap-2 text-xs">
                  <input type="date" id="sets-custom-start" value="${escapeHtml(state.setsCustomStart || setsBounds.startISO)}" class="px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono text-xs" />
                  <span class="text-[var(--muted-foreground)]">至</span>
                  <input type="date" id="sets-custom-end" value="${escapeHtml(state.setsCustomEnd || setsBounds.endISO)}" class="px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono text-xs" />
                </div>
              ` : ''}

              ${setsPeriod === '7d' && insights.length ? `
                <div class="space-y-2">
                  ${insights.slice(0, 3).map(ins => {
                    const col = ins.type === 'alert' ? '#e11d48' : ins.type === 'warning' ? '#d97706' : ins.type === 'success' ? '#059669' : '#0284c7';
                    const iconName = ins.type === 'alert' || ins.type === 'warning' ? 'alert' : ins.type === 'success' ? 'check' : 'info';
                    return `<div class="p-3 rounded-xl border border-[var(--border)] flex gap-2.5 items-start" style="border-left: 3px solid ${col}; background:color-mix(in srgb, ${col} 5%, var(--background))"><span class="mt-0.5 shrink-0" style="color:${col}">${ic(iconName, 'w-4 h-4')}</span><div><div class="text-xs font-bold">${escapeHtml(ins.title)}</div><p class="text-[11px] text-[var(--muted-foreground)] mt-0.5 leading-relaxed">${escapeHtml(ins.detail)}</p></div></div>`;
                  }).join('')}
                </div>
              ` : ''}

              <div class="grid sm:grid-cols-2 gap-2">
                ${['chest', 'back', 'shoulders', 'arms', 'legs', 'core'].map(id => {
                  const d = deficits.find(x => x.id === id);
                  if (!d) return '';
                  const rec = Number.isFinite(recovery[id]) ? recovery[id] : 100;
                  const days = lastTrainedDays[id];
                  const winTotal = Math.round((winEffSets[id] || 0) * 10) / 10;
                  const weeklyAvg = Math.round((winTotal / Math.max(0.2, setsBounds.weeks)) * 10) / 10;
                  const showVal = setsPeriod === '7d' ? d.done : weeklyAvg;
                  const setPct = d.target > 0 ? Math.round((showVal / d.target) * 100) : 0;
                  const barW = showVal > 0 ? Math.max(4, Math.min(100, setPct)) : 0;
                  const over = showVal > d.target;
                  const recColor = rec >= 85 ? '#059669' : rec < 45 ? '#e11d48' : '#d97706';
                  const dayTxt = days >= 99 ? '未練' : days === 0 ? '今日' : `${days}天前`;
                  return `<button type="button" data-muscle-breakdown="${id}:setsPeriod" class="w-full text-left p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors space-y-1.5">
                    <div class="flex items-center justify-between gap-2 text-xs">
                      <span class="font-bold flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${d.color}"></span>${d.name}</span>
                      <span class="text-[11px] text-[var(--muted-foreground)] flex items-center gap-1"><span>${setsPeriod === '7d' ? dayTxt : `累計 ${winTotal}組`}</span><span class="font-bold" style="color:var(--accent)">明細 ›</span></span>
                    </div>
                    <div class="space-y-0.5">
                      <div class="flex justify-between gap-2 text-[11px]">
                        <span class="text-[var(--muted-foreground)]">${setsPeriod === '7d' ? '正式組 / 目標' : '週均組數 / 目標'}</span>
                        <span class="font-mono font-bold">${showVal}/${d.target}${setsPeriod !== '7d' ? ` (${setPct}%)` : ''}${over ? ' 超' : ''}</span>
                      </div>
                      <div class="w-full h-1.5 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full" style="width:${barW}%; background:${d.color}"></div></div>
                    </div>
                    ${setsPeriod === '7d' ? `
                      <div class="space-y-0.5">
                        <div class="flex justify-between gap-2 text-[11px]"><span class="text-[var(--muted-foreground)]">恢復度</span><span class="font-mono font-bold" style="color:${recColor}">${rec}%</span></div>
                        <div class="w-full h-1.5 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full" style="width:${Math.max(0, Math.min(100, rec))}%; background:${recColor}"></div></div>
                      </div>
                    ` : ''}
                  </button>`;
                }).join('')}
              </div>
            </div>
          ` : ''}
        </section>
      </div>

      <!-- 2. COLLAPSIBLE MULTI-PERIOD PUSH / PULL & ANTAGONIST BALANCE RATIO -->
      <section class="surface-card rounded-2xl overflow-hidden">
        <button type="button" data-toggle-balance-card="1" class="w-full p-4 sm:px-5 flex items-center justify-between gap-2 text-left hover:bg-[var(--secondary)]/30 transition-colors">
          <div class="min-w-0">
            <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('scale', 'w-4 h-4 text-[#0284c7]')}推拉與拮抗肌群平衡（${escapeHtml(balBounds.label)}）</h3>
            <p class="text-xs text-[var(--muted-foreground)] mt-0.5">綠＝落在兩條實線理想區間、琥珀＝略偏、紅＝明顯偏離。</p>
          </div>
          <span class="text-xs font-bold text-[var(--muted-foreground)] flex items-center gap-0.5 shrink-0 whitespace-nowrap">${balOpen ? '收起' : '展開'}<span class="transition-transform ${balOpen ? 'rotate-180' : ''}">${ic('chevDown', 'w-3.5 h-3.5')}</span></span>
        </button>

        ${balOpen ? `
          <div class="p-4 sm:p-5 border-t border-[var(--border)]/70 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="inline-flex p-0.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[11px] font-bold">
                ${PERIOD_PILLS.map(pp => `<button type="button" data-bal-period="${pp.id}" class="px-2 py-1 rounded-md ${balPeriod === pp.id ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${balPeriod === pp.id ? 'background:#0284c7' : ''}">${pp.label}</button>`).join('')}
              </div>
              ${balPeriod === 'custom' ? `
                <div class="flex flex-wrap items-center gap-1.5 text-xs">
                  <input type="date" id="bal-custom-start" value="${escapeHtml(state.balanceCustomStart || balBounds.startISO)}" class="px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono text-xs" />
                  <span class="text-[var(--muted-foreground)]">至</span>
                  <input type="date" id="bal-custom-end" value="${escapeHtml(state.balanceCustomEnd || balBounds.endISO)}" class="px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono text-xs" />
                </div>
              ` : ''}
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
                  <div class="relative w-full h-3 rounded-full overflow-hidden bg-[var(--secondary)]">
                    ${b.status === 'empty' ? '' : `
                      <div class="absolute inset-y-0 left-0" style="width:${b.leftPct}%; background:var(--accent)"></div>
                      <div class="absolute inset-y-0" style="left:${b.leftPct}%; width:${100 - b.leftPct}%; background:#059669"></div>
                    `}
                    <div class="absolute inset-y-0 pointer-events-none" style="left:${b.bandLeft}%; width:${Math.max(b.bandWidth, 1.5)}%; background:color-mix(in srgb, var(--foreground) 12%, transparent); border-left:2px solid var(--foreground); border-right:2px solid var(--foreground)" title="理想區間"></div>
                  </div>
                  <p class="text-[11px] text-[var(--muted-foreground)] leading-snug">${escapeHtml(b.tip)}</p>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </section>

      <!-- 3. COLLAPSIBLE PHYSIOLOGICAL TOOLS (iOS Health / Garmin & Karvonen HR) -->
      <div class="grid lg:grid-cols-2 gap-4 items-start">
        ${(() => {
          const hSnap = getLatestHealthSnapshot();
          const isHighSteps = typeof hSnap?.steps === 'number' && hSnap.steps >= HIGH_STEPS_THRESHOLD;
          const bpCls = hSnap?.bpClass || null;
          return `
          <details ${bpCls?.high || isHighSteps ? 'open' : ''} class="surface-card rounded-2xl p-4" style="border-top: 3px solid #e11d48">
            <summary style="list-style:none" class="cursor-pointer flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="text-sm font-bold flex items-center gap-1.5">${ic('heartPulse', 'w-4 h-4 text-[#e11d48]')}iOS 健康 / Garmin 生理儀表</div>
                <div class="text-xs text-[var(--muted-foreground)] mt-0.5 truncate">
                  ${hSnap.hasData ? `步數 ${typeof hSnap.steps === 'number' ? hSnap.steps.toLocaleString() : '—'} · 靜息 ${hSnap.restingHR || '—'} bpm · 血壓 ${hSnap.bpSys && hSnap.bpDia ? `${hSnap.bpSys}/${hSnap.bpDia}` : '—'}` : '點擊展開同步穿戴裝置生理數據'}
                </div>
              </div>
              <span class="text-xs font-bold shrink-0 whitespace-nowrap" style="color:#e11d48">展開 ▾</span>
            </summary>
            <div class="pt-3 space-y-3">
              <div class="flex justify-end">
                <button data-open-health="1" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 shrink-0" style="background:color-mix(in srgb, #e11d48 11%, var(--card)); color:#e11d48; border-color:color-mix(in srgb, #e11d48 35%, transparent)">${ic('activity', 'w-3.5 h-3.5')}同步 iOS 健康 / Garmin</button>
              </div>
              ${hSnap.hasData ? `
                <div class="grid grid-cols-3 gap-2 text-xs">
                  <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-0.5">
                    <div class="text-[11px] text-[var(--muted-foreground)]">日步數</div>
                    <div class="font-mono font-bold text-sm">${typeof hSnap.steps === 'number' ? hSnap.steps.toLocaleString() : '—'}</div>
                  </div>
                  <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-0.5">
                    <div class="text-[11px] text-[var(--muted-foreground)]">靜息心率</div>
                    <div class="font-mono font-bold text-sm text-[#0284c7]">${hSnap.restingHR ? `${hSnap.restingHR} bpm` : '—'}</div>
                  </div>
                  <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-0.5">
                    <div class="text-[11px] text-[var(--muted-foreground)]">血壓</div>
                    <div class="font-mono font-bold text-sm" style="${bpCls ? `color:${bpCls.color}` : ''}">${hSnap.bpSys && hSnap.bpDia ? `${hSnap.bpSys}/${hSnap.bpDia}` : '—'}</div>
                  </div>
                </div>
                ${bpCls?.high ? `<div class="p-2.5 rounded-xl text-xs font-semibold text-[#be123c]" style="background:color-mix(in srgb, #e11d48 10%, var(--background))">${escapeHtml(bpCls.tip)}</div>` : ''}
              ` : `<div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-center text-xs text-[var(--muted-foreground)]">支援 Apple Health、Garmin Connect CSV、iOS 捷徑或手動快記。</div>`}
            </div>
          </details>`;
        })()}

        <details class="surface-card rounded-2xl p-4">
          <summary style="list-style:none" class="cursor-pointer flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="text-sm font-bold flex items-center gap-1.5">${ic('flame', 'w-4 h-4 text-[#e11d48]')}心率區間計算機（Karvonen）</div>
              <div class="text-xs text-[var(--muted-foreground)] mt-0.5 truncate">最大心率 <strong class="font-mono text-[var(--foreground)]">${hrData.maxHR} bpm</strong> · Zone 2: ${hrData.zones[1].minBpm}–${hrData.zones[1].maxBpm} bpm</div>
            </div>
            <span class="text-xs font-bold shrink-0 whitespace-nowrap text-[var(--muted-foreground)]">展開 ▾</span>
          </summary>
          <div class="pt-3 space-y-3">
            <div class="flex items-center justify-between gap-2 text-xs flex-wrap">
              <div class="flex items-center gap-1.5 flex-wrap">
                <button type="button" data-go-profile="1" class="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors">
                  <span class="text-[var(--muted-foreground)]">年齡</span>
                  <strong class="font-mono">${hrData.age} 歲</strong>
                  <span class="text-[11px] font-bold" style="color:var(--accent)">個人資料 ›</span>
                </button>
                <label class="flex items-center gap-1 px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)]">
                  <span class="text-[var(--muted-foreground)]">靜息</span>
                  <input id="hr-rest-input" type="number" inputmode="numeric" min="38" max="110" value="${hrData.restHR}" class="ios-num-input w-11 bg-transparent font-mono font-bold text-center" />
                </label>
                <button id="hr-save-btn" class="px-3 py-1.5 rounded-lg text-white font-semibold shrink-0" style="background:var(--accent)">計算</button>
              </div>
            </div>
            <div class="space-y-1.5">
              ${hrData.zones.map(z => `
                <div class="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs flex items-center justify-between gap-2" style="border-left: 3px solid ${z.color}">
                  <span class="font-bold truncate" style="color:${z.color}">${z.name}</span>
                  <span class="font-mono font-bold shrink-0">${z.minBpm}–${z.maxBpm} bpm</span>
                </div>
              `).join('')}
            </div>
          </div>
        </details>
      </div>
      ` : ''}

      ${coachSub === 'logs' ? renderSummaryTab() : ''}

      ${coachSub === 'growth' ? `
      <div class="space-y-4">
        <!-- Row 1: 1RM GROWTH CURVE + PR HALL OF FAME -->
        <div class="grid lg:grid-cols-12 gap-5 items-stretch">
          <section class="lg:col-span-7 surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5">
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

          <section class="lg:col-span-5 surface-card rounded-2xl p-4 sm:p-5 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('trophy', 'w-4 h-4 text-[#d97706]')}個人最佳紀錄 PR 榜</h3>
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

        <!-- Row 2: BODY METRICS & RELATIVE STRENGTH + 6-AXIS FITNESS RADAR -->
        <div class="grid lg:grid-cols-12 gap-5 items-start">
          <section class="lg:col-span-6 surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5">
            ${(() => {
              const bm = computeBodyMetricsTrend();
              return `
              <div class="space-y-2.5">
                <div>
                  <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('award', 'w-4 h-4 text-[#d97706]')}體態追蹤與相對肌力基準</h3>
                  <p class="text-xs text-[var(--muted-foreground)] mt-0.5">記錄體重／體脂／腰圍，自動連動自體重負荷與五大力量等級</p>
                </div>
                <div class="grid grid-cols-4 gap-1.5 items-end">
                  <label class="space-y-0.5 min-w-0">
                    <span class="block text-[10px] font-bold text-[var(--muted-foreground)] px-0.5">體重</span>
                    <div class="flex items-center h-9 px-2 rounded-lg bg-[var(--background)] border border-[var(--border)] gap-1">
                      <input id="coach-bw-input" type="number" inputmode="decimal" step="0.1" min="25" max="260" value="${latestBw ? fmtWeight(latestBw, state.volumeUnit) : ''}" placeholder="72.5" class="ios-num-input w-full min-w-0 bg-transparent font-mono text-xs font-bold text-right" />
                      <span class="text-[10px] font-mono text-[var(--muted-foreground)] shrink-0">${state.volumeUnit}</span>
                    </div>
                  </label>
                  <label class="space-y-0.5 min-w-0">
                    <span class="block text-[10px] font-bold text-[var(--muted-foreground)] px-0.5">體脂</span>
                    <div class="flex items-center h-9 px-2 rounded-lg bg-[var(--background)] border border-[var(--border)] gap-1">
                      <input id="coach-bf-input" type="number" inputmode="decimal" step="0.1" min="3" max="60" value="${bm.latestBf !== null ? bm.latestBf : ''}" placeholder="16.5" class="ios-num-input w-full min-w-0 bg-transparent font-mono text-xs font-bold text-right" />
                      <span class="text-[10px] font-mono text-[var(--muted-foreground)] shrink-0">%</span>
                    </div>
                  </label>
                  <label class="space-y-0.5 min-w-0">
                    <span class="block text-[10px] font-bold text-[var(--muted-foreground)] px-0.5">腰圍</span>
                    <div class="flex items-center h-9 px-2 rounded-lg bg-[var(--background)] border border-[var(--border)] gap-1">
                      <input id="coach-waist-input" type="number" inputmode="decimal" step="0.5" min="45" max="180" value="${bm.latestWaist !== null ? bm.latestWaist : ''}" placeholder="78" class="ios-num-input w-full min-w-0 bg-transparent font-mono text-xs font-bold text-right" />
                      <span class="text-[10px] font-mono text-[var(--muted-foreground)] shrink-0">cm</span>
                    </div>
                  </label>
                  <button id="coach-bw-save" class="h-9 px-2 rounded-lg text-white text-xs font-semibold" style="background:#d97706">記錄</button>
                </div>
                ${bm.hasData ? `
                  <div class="grid grid-cols-3 gap-1.5 text-xs">
                    <div class="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                      <div class="text-[11px] text-[var(--muted-foreground)]">7 日均線</div>
                      <div class="font-mono font-bold text-sm">${fmtWeight(bm.ma7Kg, state.volumeUnit)} ${state.volumeUnit}</div>
                    </div>
                    <div class="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                      <div class="text-[11px] text-[var(--muted-foreground)]">體脂 / 瘦重</div>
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
              <div class="p-5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-center space-y-1 text-xs">
                <div class="font-bold">尚未登錄體態數據</div>
                <p class="text-[var(--muted-foreground)] leading-relaxed">輸入目前體重並點「記錄」，即可計算相對體重倍率並啟用自體重負荷計算。</p>
              </div>
            ` : `
              <div class="space-y-2">
                ${relStrength.items.map(it => {
                  const col = !it.hasData ? '#64748b' : it.tierIdx >= 3 ? '#059669' : it.tierIdx >= 2 ? '#0284c7' : '#d97706';
                  return `
                    <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1 text-xs">
                      <div class="flex items-center justify-between gap-2">
                        <span class="font-bold">${it.label} ${it.hasData ? `<span class="font-normal text-[var(--muted-foreground)]">(${fmtWeight(it.est1RMKg, state.volumeUnit)}${state.volumeUnit})</span>` : ''}</span>
                        <div class="flex items-center gap-1.5 font-mono">
                          <span class="font-bold">${it.hasData ? `${it.ratio}× 體重` : '尚無'}</span>
                          <span class="px-1.5 py-0.5 rounded font-sans font-bold" style="background:color-mix(in srgb, ${col} 14%, transparent); color:${col}">${it.tierName}</span>
                        </div>
                      </div>
                      <div class="w-full h-1.5 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full" style="width:${it.pctToNext}%; background:${col}"></div></div>
                    </div>`;
                }).join('')}
              </div>
            `}
          </section>

          <section class="lg:col-span-6 surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5" style="border-top: 3px solid #f97316">
            <div>
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('activity', 'w-4 h-4 text-[#f97316]')}六軸全能體能雷達圖</h3>
              <p class="text-xs text-[var(--muted-foreground)] mt-0.5">近 28 天推拉平衡、極化心肺與活動恢復 · 點擊任一軸線一鍵補強</p>
            </div>
            <div class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-2">
              ${renderSixAxisRadarSVG(radar.axes)}
            </div>
            <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2 text-xs">
              <div class="flex items-center justify-between gap-2">
                <span class="font-bold flex items-center gap-1 text-[#0891b2]">${ic('heartPulse', 'w-3.5 h-3.5')}本週心肺（${escapeHtml(weeklyCardio.goalName)}目標 ${weeklyCardio.target}分）</span>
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
        </div>
      </div>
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
        ${rows.map((r, i) => `<button type="button" data-muscle-breakdown="${r.id}:period" class="flex items-center justify-between gap-2 text-xs px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors text-left"><span class="flex items-center gap-1.5 font-semibold min-w-0"><span class="w-2.5 h-2.5 rounded-sm shrink-0" style="background:${r.color}"></span><span class="truncate">${r.name}</span></span><span class="font-mono text-[var(--muted-foreground)] shrink-0">${r.val} 組 · ${pcts[i]}% ›</span></button>`).join('')}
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

      <section class="surface-card rounded-2xl p-3.5 sm:p-4 space-y-2.5">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <div class="inline-flex p-1 rounded-xl bg-[var(--background)] border border-[var(--border)]">
            <button data-sum-period="week" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${state.summaryPeriod === 'week' ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">當週</button>
            <button data-sum-period="month" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${state.summaryPeriod === 'month' ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">當月</button>
            <button data-sum-period="all" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${state.summaryPeriod === 'all' ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)] border border-transparent'}">全部</button>
          </div>
          <div class="flex items-center gap-1.5 text-xs shrink-0">
            <button id="sum-backfill-btn" class="px-2.5 py-1.5 rounded-xl text-white font-semibold flex items-center gap-1 shadow-sm whitespace-nowrap" style="background:var(--accent)">${ic('calendar', 'w-3.5 h-3.5')}30秒快錄</button>
            <button id="sum-open-wrapped" class="px-2.5 py-1.5 rounded-xl font-bold border flex items-center gap-1 transition-colors whitespace-nowrap" style="background:color-mix(in srgb, #059669 11%, var(--card)); color:#059669; border-color:color-mix(in srgb, #059669 35%, transparent)">${ic('sparkles', 'w-3.5 h-3.5')}回顧</button>
          </div>
        </div>
        <div class="flex items-center justify-between gap-2">
          ${state.summaryPeriod !== 'all' ? `<div class="flex items-center gap-1"><button id="sum-prev" class="btn-ghost p-1.5 rounded-lg">${ic('chevLeft', 'w-4 h-4')}</button><span class="text-xs sm:text-sm font-bold px-1.5 font-mono">${bounds.label}</span><button id="sum-next" class="btn-ghost p-1.5 rounded-lg ${state.summaryOffset >= 0 ? 'opacity-40 pointer-events-none' : ''}">${ic('chevRight', 'w-4 h-4')}</button></div>` : `<span class="text-sm font-bold px-1">${bounds.label}</span>`}
        </div>
      </section>

      <div class="grid grid-cols-2 lg:grid-cols-6 gap-2.5">
        ${[
          { label: '連續達標週數', val: streakInfo.streak, unit: `週（目標 ${streakInfo.targetDays}日）`, col: '#f59e0b' },
          { label: '正式有效組', val: effSets, unit: effSetsUnit, col: '#0284c7' },
          { label: '訓練次數', val: workoutCount, unit: '次', col: 'var(--accent)' },
          { label: '重訓總容量', val: fmtVolume(totalVol), unit: state.volumeUnit, col: '#4f46e5' },
          { label: '心肺有氧', val: periodCardioMins, unit: '分鐘', col: '#06b6d4' },
          { label: '拉筋恢復', val: stretchMins, unit: `分 · ${stretchAdherence}%`, col: '#059669' }
        ].map(k => `<div class="surface-card rounded-2xl p-3" style="border-top: 3px solid ${k.col}"><div class="text-xs text-[var(--muted-foreground)] font-medium">${k.label}</div><div class="text-lg sm:text-xl font-bold font-mono mt-1" style="color:${k.col}">${k.val} <span class="text-[11px] font-normal text-[var(--muted-foreground)]">${k.unit}</span></div></div>`).join('')}
      </div>

      <div class="grid lg:grid-cols-12 gap-4 items-start">
        <section class="lg:col-span-7 surface-card rounded-2xl p-4 sm:p-5 space-y-3">
          <h3 class="text-sm sm:text-base font-bold">${state.summaryPeriod === 'week' ? '當週每日正式組分布' : state.summaryPeriod === 'month' ? '當月訓練與拉筋月曆' : '近期容量趨勢'}</h3>
          ${state.summaryPeriod === 'week' ? renderWeeklyChart(periodLogs, bounds.start) : state.summaryPeriod === 'month' ? renderMonthlyCalendar(periodLogs, periodStretch, bounds.start, bounds.end) : renderAllTimeTrend(periodLogs)}
        </section>
        <section class="lg:col-span-5 surface-card rounded-2xl p-4 sm:p-5 space-y-3">
          <h3 class="text-sm sm:text-base font-bold">近 4 週容量與正式組趨勢</h3>
          ${renderFourWeekTrendHTML()}
        </section>
      </div>

      <!-- Direct Complete History Logs (No nested subtab click required) -->
      <section class="surface-card rounded-2xl p-4 sm:p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-sm sm:text-base font-bold">完整訓練紀錄（顯示 ${visLogs.length} / ${periodLogs.length} 筆）</h3>
        </div>
        ${periodLogs.length === 0 ? `
          <div class="py-8 text-center space-y-2">
            <div class="text-sm font-bold">此期間尚無訓練紀錄</div>
            <p class="text-xs text-[var(--muted-foreground)]">前往「訓練」挑選動作或套用課表，或點擊上方「30秒快錄」建立紀錄。</p>
          </div>
        ` : `
          <div class="space-y-2.5">
            ${visLogs.map(log => {
              const feelLbl = log.feel === 'easy' ? '輕鬆' : log.feel === 'hard' ? '高強度' : '';
              return `
                <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2">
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
                    <div class="flex items-center gap-1.5 text-xs flex-wrap">
                      <span class="font-mono text-[var(--muted-foreground)]">${log.totalVolume > 0 ? `${fmtVolume(log.totalVolume)}${state.volumeUnit} · ` : ''}${log.durationMin}分</span>
                      <button type="button" data-save-log-tpl="${log.id}" class="btn-ghost px-2 py-1 rounded-lg font-semibold text-[#d97706]">存模版</button>
                      <button data-replay-log="${log.id}" class="btn-ghost px-2 py-1 rounded-lg font-semibold">再練</button>
                      <button data-share-log="${log.id}" class="btn-ghost px-2 py-1 rounded-lg font-semibold">圖卡</button>
                      <button data-edit-log="${log.id}" class="btn-ghost px-2 py-1 rounded-lg font-semibold">編輯</button>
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
                      return `<div class="p-2 rounded-lg bg-[var(--card)] border border-[var(--border)]"><div class="font-bold flex items-center justify-between gap-1"><span>${escapeHtml(name)}</span>${it.variantLabel ? `<span class="text-xs font-normal truncate" style="color:var(--accent)">${escapeHtml(it.variantLabel)}</span>` : ''}</div><div class="flex flex-wrap gap-1 mt-1 font-mono text-[var(--muted-foreground)]">${(it.sets || []).map(s => {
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

      <!-- Persistent Collapsible Deep Charts (Never collapses when toggling direct sets) -->
      <section class="surface-card rounded-2xl overflow-hidden">
        <button type="button" data-toggle-sum-deep="1" class="w-full p-4 flex items-center justify-between gap-2 text-left hover:bg-[var(--secondary)]/30 transition-colors">
          <div class="min-w-0">
            <div class="text-sm font-bold">近半年打卡熱力圖 ＋ 各部位正式組數佔比</div>
            <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5 truncate">熱力圖為近 26 週；部位佔比對應上方區間：${escapeHtml(bounds.label)}</div>
          </div>
          <span class="text-xs font-bold text-[var(--muted-foreground)] flex items-center gap-0.5 shrink-0 whitespace-nowrap">${state.sumDeepOpen ? '收起' : '展開'}<span class="transition-transform ${state.sumDeepOpen ? 'rotate-180' : ''}">${ic('chevDown', 'w-3.5 h-3.5')}</span></span>
        </button>
        ${state.sumDeepOpen ? `
          <div class="p-4 border-t border-[var(--border)]/70 space-y-4">
            <div class="space-y-1.5">
              <div class="text-xs font-bold text-[var(--muted-foreground)]">近半年打卡熱力圖（固定近 26 週）</div>
              ${renderAnnualHeatmapHTML(state.history)}
            </div>
            <div class="space-y-3 pt-3 border-t border-[var(--border)]">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div class="text-xs font-bold">各部位正式組數佔比（${escapeHtml(bounds.label)}）</div>
                  <div class="text-[11px] text-[var(--muted-foreground)]">點擊下方任一部位可看來源明細</div>
                </div>
                <div class="inline-flex p-0.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[11px] font-bold shrink-0">
                  <button type="button" data-toggle-direct-sets="0" class="px-2 py-1 rounded-md ${!state.directSetsOnly ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${!state.directSetsOnly ? 'background:var(--accent)' : ''}">含協同</button>
                  <button type="button" data-toggle-direct-sets="1" class="px-2 py-1 rounded-md ${state.directSetsOnly ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${state.directSetsOnly ? 'background:#059669' : ''}">僅直接組</button>
                </div>
              </div>
              ${renderMuscleShareHTML(mEffSets, workoutCount)}
            </div>
          </div>
        ` : ''}
      </section>
    </div>
  `;
}

// =========================================================================
// TAB 5: STUDIO HUB (2-ROW 5-BUTTON SWITCHER: 場館 / 自訂動作 / 排程週期 + 同步 / 系統設定)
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

  const sub = ['profile', 'gyms', 'custom', 'schedule', 'sync', 'system'].includes(state.studioSubTab) ? state.studioSubTab : 'profile';
  const notifState = (typeof Notification !== 'undefined') ? Notification.permission : 'unsupported';
  const studioGymCount = new Set([...GYM_PRESETS.map(p => p.name), ...Object.keys(byGym || {})]).size;
  const meso = getMesocyclePhase();
  const split = state.weeklySplit || getDefaultWeeklySplit();
  const btnCls = (id) => `h-10 px-2 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center transition-all whitespace-nowrap border ${sub === id ? 'bg-[var(--card)] text-[var(--foreground)] border-[var(--accent)] shadow-sm' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}`;

  return `
    <div class="space-y-4 fade-in">
      <!-- Clean 2-Row 6-Button Settings Switcher (3 + 3) -->
      <section class="surface-card rounded-2xl p-2 space-y-1.5">
        <div class="grid grid-cols-3 gap-1.5">
          <button type="button" data-studio-sub="profile" class="${btnCls('profile')}">個人資料</button>
          <button type="button" data-studio-sub="gyms" class="${btnCls('gyms')}">場館 (${studioGymCount})</button>
          <button type="button" data-studio-sub="custom" class="${btnCls('custom')}">自訂動作 (${state.customExercises.length})</button>
        </div>
        <div class="grid grid-cols-3 gap-1.5">
          <button type="button" data-studio-sub="schedule" class="${btnCls('schedule')}">排程 / 週期</button>
          <button type="button" data-studio-sub="sync" class="${btnCls('sync')}">同步</button>
          <button type="button" data-studio-sub="system" class="${btnCls('system')}">系統設定</button>
        </div>
      </section>

      ${sub === 'profile' ? (() => {
        const up = state.userProfile || { age: state.hrProfile?.age || 30, gender: 'unspecified', heightCm: '', weightKg: '', bodyFat: '' };
        const bmLogs = (state.bodyMeasurements || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
        const met = typeof computeBodyProfileMetrics === 'function' ? computeBodyProfileMetrics(up, state.bodyweightLogs || [], bmLogs) : {};
        const effCaps = typeof getEffectiveJointCaps === 'function' ? getEffectiveJointCaps() : JOINT_CAPS;
        const fmtDelta = (v, unit) => v === null || v === undefined ? '' : `<span class="font-mono text-[11px] font-bold ${v > 0 ? 'text-[#d97706]' : v < 0 ? 'text-[#059669]' : 'text-[var(--muted-foreground)]'}">${v > 0 ? `+${v}` : v}${unit}</span>`;
        return `
        <div class="space-y-4">
          <!-- 1. Basic Profile & Quick Body Record Button -->
          <section class="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5" style="border-top: 3px solid var(--accent)">
            <div class="flex items-start justify-between gap-2 flex-wrap">
              <div>
                <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('activity', 'w-4 h-4')}個人基本資料與身體紀錄</h3>
                <p class="text-xs text-[var(--muted-foreground)] mt-0.5">年齡同步用於心率區間，身高／體重／體脂／圍度自動計算 BMI、FFMI 與代謝風險報表</p>
              </div>
              <button type="button" data-open-body-record="1" class="px-3 py-1.5 rounded-xl text-white text-xs font-bold shadow-sm hover:opacity-90 transition-opacity whitespace-nowrap flex items-center gap-1" style="background:#059669">${ic('plus', 'w-3.5 h-3.5')}紀錄身體數據</button>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
              <label class="space-y-1">
                <span class="font-bold text-[var(--muted-foreground)]">年齡 (歲)</span>
                <input id="prof-age" type="number" inputmode="numeric" min="14" max="85" value="${escapeHtml(met.age || 30)}" class="w-full px-2.5 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono font-bold" />
              </label>
              <label class="space-y-1">
                <span class="font-bold text-[var(--muted-foreground)]">性別</span>
                <select id="prof-gender" class="w-full px-2.5 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-semibold">
                  <option value="unspecified" ${(up.gender || 'unspecified') === 'unspecified' ? 'selected' : ''}>不指定</option>
                  <option value="male" ${up.gender === 'male' ? 'selected' : ''}>男性</option>
                  <option value="female" ${up.gender === 'female' ? 'selected' : ''}>女性</option>
                </select>
              </label>
              <label class="space-y-1">
                <span class="font-bold text-[var(--muted-foreground)]">身高 (cm)</span>
                <input id="prof-height" type="number" step="0.5" inputmode="decimal" value="${escapeHtml(met.heightCm || '')}" placeholder="175" class="w-full px-2.5 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono font-bold" />
              </label>
              <label class="space-y-1">
                <span class="font-bold text-[var(--muted-foreground)]">體重 (kg)</span>
                <input id="prof-weight" type="number" step="0.1" inputmode="decimal" value="${escapeHtml(met.weightKg || '')}" placeholder="72.5" class="w-full px-2.5 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono font-bold" />
              </label>
              <label class="space-y-1">
                <span class="font-bold text-[var(--muted-foreground)]">體脂 (%)</span>
                <input id="prof-bf" type="number" step="0.1" inputmode="decimal" value="${escapeHtml(met.bodyFat || '')}" placeholder="16.5" class="w-full px-2.5 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono font-bold" />
              </label>
            </div>
            <div class="flex items-center justify-end gap-2">
              <button type="button" id="prof-save-basic" class="px-4 py-2 rounded-xl text-white text-xs font-bold shadow-sm" style="background:var(--accent)">儲存基本資料</button>
            </div>
          </section>

          <!-- 2. Body Composition Analytics & Reports -->
          <section class="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5" style="border-top: 3px solid #0284c7">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('trendingUp', 'w-4 h-4 text-[#0284c7]')}身體組成報表與科學分析</h3>
                <p class="text-xs text-[var(--muted-foreground)] mt-0.5">綜合身高、體重、體脂與圍度評估肌肉量水平與健康風險</p>
              </div>
              <div class="flex items-center gap-2 text-xs">
                ${met.bwDelta !== null ? `<span>體重 ${fmtDelta(met.bwDelta, 'kg')}</span>` : ''}
                ${met.bfDelta !== null ? `<span>體脂 ${fmtDelta(met.bfDelta, '%')}</span>` : ''}
                ${met.waistDelta !== null ? `<span>腰圍 ${fmtDelta(met.waistDelta, 'cm')}</span>` : ''}
              </div>
            </div>
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1">
                <div class="text-[11px] font-bold text-[var(--muted-foreground)]">BMI 身體質量指數</div>
                <div class="text-xl font-extrabold font-mono" style="color:${met.bmiColor}">${met.bmi ?? '—'}</div>
                <div class="text-[11px] font-semibold leading-snug" style="color:${met.bmiColor}">${escapeHtml(met.bmiLabel)}</div>
              </div>
              <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1">
                <div class="text-[11px] font-bold text-[var(--muted-foreground)]">FFMI 無脂體重指數</div>
                <div class="text-xl font-extrabold font-mono" style="color:${met.ffmiColor}">${met.ffmi ?? '—'}</div>
                <div class="text-[11px] font-semibold leading-snug" style="color:${met.ffmiColor}">${escapeHtml(met.ffmiLabel)}</div>
              </div>
              <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1">
                <div class="text-[11px] font-bold text-[var(--muted-foreground)]">瘦體重 / 脂肪重</div>
                <div class="text-lg font-extrabold font-mono">${met.leanMassKg !== null ? `${met.leanMassKg} / ${met.fatMassKg}` : '—'} <span class="text-[11px] font-normal text-[var(--muted-foreground)]">kg</span></div>
                <div class="text-[11px] text-[var(--muted-foreground)]">${met.leanMassKg !== null ? `瘦體重佔比 ${Math.round(100 - met.bodyFat)}%` : '填入體重與體脂自動拆解'}</div>
              </div>
              <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1">
                <div class="text-[11px] font-bold text-[var(--muted-foreground)]">腰高比 WHtR${met.whr ? ` · 腰臀 ${met.whr}` : ''}</div>
                <div class="text-xl font-extrabold font-mono" style="color:${met.whtrColor}">${met.whtr ?? '—'}</div>
                <div class="text-[11px] font-semibold leading-snug" style="color:${met.whtrColor}">${escapeHtml(met.whtrLabel)}</div>
              </div>
            </div>

            <!-- Measurement History List -->
            <div class="space-y-2 pt-1 border-t border-[var(--border)]/60">
              <div class="flex items-center justify-between gap-2 text-xs">
                <span class="font-bold text-[var(--muted-foreground)]">歷史身體紀錄（共 ${bmLogs.length} 筆）</span>
                <button type="button" data-open-body-record="1" class="font-bold hover:underline" style="color:var(--accent)">＋ 新增一筆</button>
              </div>
              ${bmLogs.length === 0 ? `
                <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs text-[var(--muted-foreground)] text-center">尚無身體圍度／體脂紀錄，點擊上方「紀錄身體數據」即可開始追蹤變化。</div>
              ` : `
                <div class="space-y-1.5 max-h-48 overflow-y-auto">
                  ${bmLogs.slice(0, 15).map((r, i) => {
                    const parts = [];
                    if (r.heightCm) parts.push(`高 ${r.heightCm}cm`);
                    if (r.weightKg) parts.push(`重 ${r.weightKg}kg`);
                    if (r.bodyFat) parts.push(`脂 ${r.bodyFat}%`);
                    if (r.chest) parts.push(`胸 ${r.chest}`);
                    if (r.waist) parts.push(`腰 ${r.waist}`);
                    if (r.hip) parts.push(`臀 ${r.hip}`);
                    if (r.arm) parts.push(`臂 ${r.arm}`);
                    if (r.thigh) parts.push(`腿 ${r.thigh}`);
                    return `
                      <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-2 text-xs">
                        <div class="min-w-0 flex items-center gap-2 flex-wrap">
                          <span class="font-mono font-bold">${escapeHtml(r.date)}</span>
                          <span class="text-[var(--muted-foreground)]">${escapeHtml(parts.join(' · ') || '—')}</span>
                        </div>
                        <button type="button" data-del-bm="${escapeHtml(r.id || i)}" class="px-2 py-0.5 rounded text-[11px] font-semibold text-[#e11d48] hover:bg-[#e11d48]/10 shrink-0">刪除</button>
                      </div>`;
                  }).join('')}
                </div>
              `}
            </div>
          </section>

          <!-- 3. Personal Joint Single-Session Safe Caps -->
          <section class="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5" style="border-top: 3px solid #d97706">
            <div class="flex items-start justify-between gap-2 flex-wrap">
              <div>
                <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('shieldAlert', 'w-4 h-4 text-[#d97706]')}個人關節單次安全上限（即時套用至整套監控與預警）</h3>
                <p class="text-xs text-[var(--muted-foreground)] mt-0.5">預設數值依人體生物力學與肌腱單次耐受量訂定；可依個人訓練資歷或舊傷史微調</p>
              </div>
              <button type="button" id="prof-reset-joint-caps" class="btn-ghost px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap">↺ 一鍵回復科學預設</button>
            </div>
            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              ${Object.keys(DEFAULT_JOINT_CAPS).map(k => {
                const def = DEFAULT_JOINT_CAPS[k];
                const cur = effCaps[k]?.cap ?? def.cap;
                const isMod = cur !== def.cap;
                return `
                  <div class="p-3 rounded-xl bg-[var(--background)] border ${isMod ? 'border-[#d97706]' : 'border-[var(--border)]'} space-y-1.5" style="border-left: 3px solid ${def.color}">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-xs font-bold">${def.name}</span>
                      <div class="flex items-center gap-1">
                        <input type="number" data-joint-cap-in="${k}" min="${def.min}" max="${def.max}" value="${cur}" class="ios-num-input w-14 px-1.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-xs font-bold text-center" />
                        <span class="text-[11px] text-[var(--muted-foreground)]">組</span>
                      </div>
                    </div>
                    <p class="text-[11px] text-[var(--muted-foreground)] leading-snug">科學預設 <strong class="font-mono text-[var(--foreground)]">${def.cap} 組</strong>：${escapeHtml(def.sciNote)}</p>
                  </div>`;
              }).join('')}
            </div>
          </section>
        </div>
      `; })() : sub === 'schedule' ? (() => {
        const smartCfg = typeof getSmartScheduleConfig === 'function' ? getSmartScheduleConfig() : { includeStrength: true, strengthDays: 3, includeRun: true, runDays: 1, includeStretch: true, strengthStyle: 'auto' };
        const isSmart = split.presetId === 'smart_dynamic';
        return `
        <div class="space-y-4">
          <!-- Weekly Split Template -->
          <section class="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5" style="border-top: 3px solid var(--accent)">
            <div class="flex items-start justify-between gap-2 flex-wrap">
              <div>
                <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('calendarCheck', 'w-4 h-4')}一週訓練排程（同步至訓練頁 7 日行事曆）</h3>
                <p class="text-xs text-[var(--muted-foreground)] mt-0.5">預設為智能動態排程（可自訂元素與每日課表），亦可隨時切換回自由混合或經典分化</p>
              </div>
              ${isSmart ? `<button type="button" data-smart-schedule-rebuild="1" class="px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-90 transition-opacity whitespace-nowrap" style="background:var(--accent)">↻ 一鍵重建本週</button>` : ''}
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
              ${WEEKLY_SPLIT_PRESETS.map(p => `<button type="button" data-split-preset="${p.id}" class="px-3 py-2 rounded-xl text-xs font-bold border transition-all text-center ${split.presetId === p.id ? 'shadow-sm' : 'btn-ghost'}" style="${split.presetId === p.id ? 'background:color-mix(in srgb, var(--accent) 12%, var(--card)); border-color:var(--accent); color:var(--accent)' : ''}">${p.name}</button>`).join('')}
            </div>

            ${isSmart ? `
              <div class="p-3 sm:p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-3">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <div class="text-xs font-bold flex items-center gap-1.5">${ic('sparkles', 'w-3.5 h-3.5 text-[#0284c7]')}智能課表生成元素</div>
                  <span class="text-[11px] text-[var(--muted-foreground)]">勾選元素後自動錯開腿部與跑步日，下方每日仍可手動微調</span>
                </div>
                <div class="grid sm:grid-cols-3 gap-2 text-xs">
                  <!-- Strength toggle + days -->
                  <div class="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--border)] flex items-center justify-between gap-2">
                    <label class="flex items-center gap-2 font-bold cursor-pointer select-none">
                      <input type="checkbox" data-smart-cfg="includeStrength" ${smartCfg.includeStrength ? 'checked' : ''} class="w-4 h-4 rounded" />
                      <span>重訓</span>
                    </label>
                    <select data-smart-cfg-num="strengthDays" ${!smartCfg.includeStrength ? 'disabled' : ''} class="px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] text-xs font-mono font-bold ${!smartCfg.includeStrength ? 'opacity-40' : ''}">
                      ${[1, 2, 3, 4, 5, 6].map(n => `<option value="${n}" ${smartCfg.strengthDays === n ? 'selected' : ''}>${n} 日/週</option>`).join('')}
                    </select>
                  </div>
                  <!-- Running / Cardio toggle + days -->
                  <div class="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--border)] flex items-center justify-between gap-2">
                    <label class="flex items-center gap-2 font-bold cursor-pointer select-none">
                      <input type="checkbox" data-smart-cfg="includeRun" ${smartCfg.includeRun ? 'checked' : ''} class="w-4 h-4 rounded" />
                      <span>跑步有氧</span>
                    </label>
                    <select data-smart-cfg-num="runDays" ${!smartCfg.includeRun ? 'disabled' : ''} class="px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] text-xs font-mono font-bold ${!smartCfg.includeRun ? 'opacity-40' : ''}">
                      ${[1, 2, 3].map(n => `<option value="${n}" ${smartCfg.runDays === n ? 'selected' : ''}>${n} 日/週</option>`).join('')}
                    </select>
                  </div>
                  <!-- Active stretch recovery toggle -->
                  <div class="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--border)] flex items-center justify-between gap-2">
                    <label class="flex items-center gap-2 font-bold cursor-pointer select-none">
                      <input type="checkbox" data-smart-cfg="includeStretch" ${smartCfg.includeStretch ? 'checked' : ''} class="w-4 h-4 rounded" />
                      <span>拉筋恢復（休息日）</span>
                    </label>
                  </div>
                </div>
                ${smartCfg.includeStrength ? `
                  <div class="flex items-center justify-between gap-2 flex-wrap pt-1 border-t border-[var(--border)]/60 text-xs">
                    <span class="font-semibold text-[var(--muted-foreground)]">重訓分化偏好：</span>
                    <div class="inline-flex p-0.5 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[11px] font-bold">
                      ${[
                        { id: 'auto', lbl: '自動配對' },
                        { id: 'ppl', lbl: '推拉腿' },
                        { id: 'upper_lower', lbl: '上下肢' },
                        { id: 'full_body', lbl: '全身' }
                      ].map(st => `<button type="button" data-smart-cfg-style="${st.id}" class="px-2 py-1 rounded-md ${smartCfg.strengthStyle === st.id ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${smartCfg.strengthStyle === st.id ? 'background:#0284c7' : ''}">${st.lbl}</button>`).join('')}
                    </div>
                  </div>
                ` : ''}
                <div class="pt-2 border-t border-[var(--border)]/60 space-y-1.5 text-xs">
                  <div class="font-semibold text-[var(--muted-foreground)]">缺練順延與「剩餘天數不足」濃縮模式：</div>
                  <div class="grid sm:grid-cols-2 gap-2">
                    ${[
                      {
                        id: 'strength_first',
                        title: '重訓優先（略過跑步）',
                        desc: '本週剩餘天數塞不下時，優先保住未練主肌群重訓（必要時合併為上肢／下肢或全身），自動略過跑步日。'
                      },
                      {
                        id: 'keep_run',
                        title: '至少保留 1 天跑步',
                        desc: '剩餘 ≥ 2 天時至少保住 1 天跑步有氧，其餘天數將未練重訓濃縮為上肢／下肢或全身（僅剩 1 天時仍以全身重訓優先）。'
                      }
                    ].map(cm => {
                      const act = (smartCfg.compressPriority || 'strength_first') === cm.id;
                      return `
                        <button type="button" data-smart-cfg-compress="${cm.id}" class="text-left p-2.5 rounded-xl border transition-all space-y-1 ${act ? 'shadow-sm' : 'bg-[var(--card)] border-[var(--border)] hover:border-[var(--accent)]'}" style="${act ? 'background:color-mix(in srgb, var(--accent) 12%, var(--card)); border-color:var(--accent)' : ''}">
                          <div class="font-bold flex items-center justify-between gap-1">
                            <span style="${act ? 'color:var(--accent)' : ''}">${act ? '✓ ' : ''}${cm.title}</span>
                          </div>
                          <p class="text-[11px] text-[var(--muted-foreground)] leading-snug">${cm.desc}</p>
                        </button>`;
                    }).join('')}
                  </div>
                </div>
              </div>
            ` : ''}

            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              ${WEEKDAY_LABELS.map((wlbl, idx) => {
                const code = split.days?.[idx] || 'rest';
                const meta = SPLIT_DAY_MAP[code] || SPLIT_DAY_MAP.rest;
                const isLocked = Boolean(split.lockedDays?.[idx]);
                return `
                  <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5" style="border-top: 3px solid ${meta.color}">
                    <div class="flex items-center justify-between gap-1">
                      <span class="text-xs font-bold">${wlbl}${isLocked ? ' <span class="text-[10px] font-normal text-[var(--muted-foreground)]">·手動</span>' : ''}</span>
                      <span class="px-1.5 py-0.5 rounded text-[11px] font-bold text-white" style="background:${meta.color}">${meta.short}</span>
                    </div>
                    <select data-split-day="${idx}" class="w-full px-1.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-semibold">
                      ${SPLIT_DAY_OPTIONS.map(opt => `<option value="${opt.id}" ${code === opt.id ? 'selected' : ''}>${opt.label}</option>`).join('')}
                    </select>
                  </div>`;
              }).join('')}
            </div>
          </section>

          <!-- Mesocycle & Deload -->
          <section class="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5" style="border-top: 3px solid #0d9488">
            <div class="flex items-center justify-between gap-2">
              <div>
                <h3 class="text-sm sm:text-base font-bold">週期化與減量週排程</h3>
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
          </section>

          <!-- Default Injury Shields -->
          <section class="surface-card rounded-2xl p-4 sm:p-5 space-y-3" style="border-top: 3px solid #e11d48">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('shieldAlert', 'w-4 h-4 text-[#e11d48]')}傷痛保護護盾（亦可在訓練頁頂部一鍵開關）</h3>
              ${state.injuryShields.length ? `<button id="plan-clear-injuries" class="btn-ghost px-2.5 py-1 rounded-lg text-xs font-semibold">全部解除</button>` : ''}
            </div>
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
            </div>
          </section>
        </div>
      `; })() : sub === 'gyms' ? `
        <!-- Built-in 24/7 Fitness Gym Equipment Directory -->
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
                    <span class="px-2 py-0.5 rounded-md text-[11px] font-bold text-white" style="background:#059669">內建場館器械庫</span>
                    <h3 class="text-sm sm:text-base font-bold">${escapeHtml(preset.name)}</h3>
                    <span class="px-2 py-0.5 rounded-md text-xs font-mono bg-[var(--secondary)]">${preset.machines.length} 台器械</span>
                  </div>
                  <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(preset.notes)}</p>
                </div>
                <div class="flex items-center gap-1.5 flex-wrap shrink-0">
                  <button data-set-active-gym="${escapeHtml(preset.name)}" class="px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${isAct ? 'text-white border-[#059669]' : 'text-[#059669] border-[#059669]/50 hover:bg-[#059669]/10'}" style="${isAct ? 'background:#059669' : ''}">${isAct ? '✓ 目前使用中場館' : '設為目前訓練場館'}</button>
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

              <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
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
            <p class="text-[var(--muted-foreground)] max-w-md mx-auto leading-relaxed">切換上方「24/7 Fitness 灣仔分店」為目前訓練場館，或選擇任意動作點擊「新增器械調校」，即可記錄專屬椅高格數與實拍插銷照片。</p>
          </div>
        ` : `
          <div class="space-y-4">
            ${Object.entries(byGym).map(([gymName, list]) => `
              <section class="surface-card rounded-2xl p-5 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h3 class="text-sm sm:text-base font-bold flex items-center gap-2">${ic('building', 'w-4 h-4 text-[#4f46e5]')}${escapeHtml(gymName)} <span class="px-2 py-0.5 rounded-md text-xs font-mono bg-[var(--secondary)]">${list.length} 台器械</span></h3>
                  <button data-set-active-gym="${escapeHtml(gymName)}" class="px-3 py-1 rounded-lg text-xs font-semibold border ${state.activeGym === gymName ? 'text-white border-[#059669]' : 'btn-ghost'}" style="${state.activeGym === gymName ? 'background:#059669' : ''}">${state.activeGym === gymName ? '目前使用中場館' : '設為目前訓練場館'}</button>
                </div>
                <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  ${[...list].sort((a, b) => (Boolean(formatVariantSpecs(b.v) || b.v.photo) ? 1 : 0) - (Boolean(formatVariantSpecs(a.v) || a.v.photo) ? 1 : 0)).map(({ ex, v }) => {
                    const mc = MUSCLE_MAP[ex.muscle]?.color || '#4f46e5';
                    const pSrc = typeof getResolvedPhotoURL === 'function' ? getResolvedPhotoURL(v.photo) : '';
                    const useCompactIcon = list.length > 12 && !pSrc;
                    return `
                    <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex flex-col justify-between gap-2.5 text-xs">
                      <div class="flex items-start gap-2.5">
                        ${pSrc ? `<img src="${escapeHtml(pSrc)}" alt="調校照片" class="w-12 h-12 rounded-lg object-cover border border-[var(--border)] shrink-0" />`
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
      ` : sub === 'sync' ? `
        <section class="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
          <div>
            <h3 class="text-sm sm:text-base font-bold flex items-center gap-2">${ic('cloud', 'w-4 h-4')}跨裝置同步與資料匯出入</h3>
            <p class="text-xs text-[var(--muted-foreground)] mt-1 leading-relaxed">涵蓋所有訓練歷史、體重紀錄、動作口訣、週排程、場館器械照與自訂動作；貼上即可<strong>智慧合併</strong>，支援 iOS Safari 與主畫面獨立 App 互轉。</p>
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
            const snap = (typeof _preRestoreMeta !== 'undefined' && _preRestoreMeta && typeof _preRestoreMeta.at === 'number' && (Date.now() - _preRestoreMeta.at) < 7 * 86400000) ? _preRestoreMeta : null;
            if (!snap) return '';
            const snapTime = new Date(snap.at).toLocaleString('zh-Hant', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
            return `
              <div class="p-3 rounded-xl border border-[#f59e0b]/45 flex flex-wrap items-center justify-between gap-2 text-xs" style="background:color-mix(in srgb, #f59e0b 9%, var(--card))">
                <div class="min-w-0">
                  <div class="font-bold text-[#d97706]">已保留還原前快照（7 日內可一鍵倒回）</div>
                  <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5">覆蓋時間：${escapeHtml(snapTime)} · 共 <span class="font-mono font-bold">${snap.count}</span> 筆訓練紀錄</div>
                </div>
                <button id="sync-undo-restore-btn" class="px-3.5 py-2 rounded-xl text-xs font-bold text-[#141416] shrink-0" style="background:#f59e0b">復原到覆蓋前</button>
              </div>`;
          })()}
          ${(() => {
            const gc = typeof loadGistConfig === 'function' ? loadGistConfig() : { token: '', gistId: '', lastSyncAt: 0, tokenExpiresAt: '' };
            const exp = typeof getGistTokenExpiryStatus === 'function' ? getGistTokenExpiryStatus(gc) : { hasExpiry: false, expiringSoon: false, expired: false, label: '' };
            const syncStr = gc.lastSyncAt ? new Date(gc.lastSyncAt).toLocaleString('zh-Hant', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : '尚未同步';
            return `
              <details class="p-3.5 rounded-xl bg-[var(--background)] border ${exp.expiringSoon ? 'border-[#e11d48]/50' : 'border-[var(--border)]'} text-xs space-y-2.5" ${exp.expiringSoon ? 'open' : ''}>
                <summary class="font-bold cursor-pointer flex items-center justify-between gap-2">
                  <span class="flex items-center gap-1.5">${ic('cloud', 'w-3.5 h-3.5 text-[#ffb300]')}個人 GitHub Gist 私有雲端同步（選用・零伺服器）</span>
                  <span class="text-[11px] font-mono ${exp.expiringSoon ? 'text-[#e11d48] font-bold' : 'text-[var(--muted-foreground)]'}">${exp.expiringSoon ? '⚠ Token 即將過期' : gc.gistId ? `已連線 · ${syncStr}` : '未設定'}</span>
                </summary>
                <p class="text-[11px] text-[var(--muted-foreground)] leading-relaxed pt-1">資料直接備份至你自己的 <strong>Private Gist</strong>，Token 僅存於本機不會匯出。建議建立 Token 時<strong>只勾選 <code>gist</code> 單一權限</strong>並設定到期日。</p>
                ${exp.hasExpiry ? `<div class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border ${exp.expired ? 'border-[#e11d48]/50 text-[#e11d48]' : exp.expiringSoon ? 'border-[#f59e0b]/50 text-[#d97706]' : 'border-[#059669]/40 text-[#059669]'}" style="background:color-mix(in srgb, ${exp.expired ? '#e11d48' : exp.expiringSoon ? '#f59e0b' : '#059669'} 8%, var(--card))">${escapeHtml(exp.label)}（到期日：${escapeHtml(gc.tokenExpiresAt)}）</div>` : ''}
                <div class="grid sm:grid-cols-3 gap-2">
                  <input id="gist-token-in" type="password" aria-label="GitHub Gist Token" value="${escapeHtml(gc.token)}" placeholder="GitHub Token (僅勾 gist)" class="px-2.5 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-xs" />
                  <input id="gist-id-in" type="text" aria-label="Gist ID" value="${escapeHtml(gc.gistId)}" placeholder="Gist ID（留空自動建立）" class="px-2.5 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-xs" />
                  <input id="gist-exp-in" type="date" aria-label="Token 到期日（選填）" title="Token 到期日（選填，過期前 7 天提醒）" value="${escapeHtml(gc.tokenExpiresAt || '')}" class="px-2.5 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-xs" />
                </div>
                <div class="flex flex-wrap items-center justify-end gap-1.5">
                  <button id="gist-save-btn" class="btn-ghost px-3 py-1.5 rounded-lg font-semibold">儲存設定</button>
                  <button id="gist-pull-btn" class="px-3 py-1.5 rounded-lg font-semibold border border-[#0284c7]/45 text-[#0284c7]">從雲端拉取合併</button>
                  <button id="gist-upload-btn" class="px-3 py-1.5 rounded-lg font-bold text-[#141416]" style="background:var(--accent)">上傳至私人 Gist</button>
                </div>
              </details>`;
          })()}
        </section>
      ` : `
        <section class="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
          <h3 class="text-sm sm:text-base font-bold flex items-center gap-2">${ic('smartphone', 'w-4 h-4 text-[#059669]')}系統與外觀設定</h3>
          <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2 text-xs">
            <div class="font-bold flex items-center gap-1.5">${ic('palette', 'w-3.5 h-3.5')}介面視覺風格</div>
            <div class="grid grid-cols-3 gap-1.5">
              ${THEMES.map(th => {
                const act = th.id === state.theme;
                const shortLabel = th.id === 'growlab' ? '暗黑' : th.id === 'growlab-day' ? '日光' : '霧灰';
                return `<button type="button" data-studio-theme="${th.id}" title="${escapeHtml(th.name)}" class="py-2.5 px-1.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${act ? 'text-white shadow-sm' : 'bg-[var(--card)] border-[var(--border)] hover:border-[var(--accent)]'}" style="${act ? `background:${th.accent}; border-color:${th.accent}` : ''}">
                  <span class="w-3 h-3 rounded-full border border-white/40 shrink-0" style="background:linear-gradient(135deg, ${th.preview[0]} 45%, ${th.preview[2]} 55%)"></span>
                  <span>${shortLabel}</span>
                </button>`;
              }).join('')}
            </div>
          </div>
          <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-3 text-xs">
            <div class="min-w-0">
              <div class="font-bold">介面字體大小</div>
              <div class="text-[var(--muted-foreground)] mt-0.5">訓練時單手檢視課表與組數，可切換大字體更清晰</div>
            </div>
            <div class="inline-flex items-center p-0.5 rounded-lg bg-[var(--card)] border border-[var(--border)] shrink-0">
              <button type="button" data-font-scale="normal" class="px-2.5 py-1 rounded-md text-xs font-bold ${(state.fontScale || 'normal') !== 'large' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${(state.fontScale || 'normal') !== 'large' ? 'background:var(--accent)' : ''}">標準</button>
              <button type="button" data-font-scale="large" class="px-2.5 py-1 rounded-md text-xs font-bold ${state.fontScale === 'large' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${state.fontScale === 'large' ? 'background:var(--accent)' : ''}">大字體</button>
            </div>
          </div>
          <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-3 text-xs">
            <div class="min-w-0">
              <div class="font-bold flex items-center gap-1.5">${ic('download', 'w-3.5 h-3.5 text-[#0284c7]')}離線動作教學圖預載</div>
              <div id="sys-preload-status" class="text-[var(--muted-foreground)] mt-0.5">在 Wi-Fi 下一次把全部外部動作圖存入本機快取，地下室或無訊號場館也能完整看圖</div>
            </div>
            <button type="button" id="sys-preload-media-btn" class="px-3 py-1.5 rounded-lg font-bold text-white shrink-0" style="background:#0284c7">一鍵預載</button>
          </div>
          <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-3 text-xs">
            <div class="min-w-0">
              <div class="font-bold flex items-center gap-1.5">${ic('refresh', 'w-3.5 h-3.5 text-[#059669]')}目前版本 v${APP_VERSION}</div>
              <div class="text-[var(--muted-foreground)] mt-0.5 truncate">主畫面 App 啟動與回前景時將自動檢查更新</div>
            </div>
            <button id="studio-check-update-btn" class="btn-ghost px-3 py-1.5 rounded-lg font-semibold shrink-0">檢查更新</button>
          </div>
          <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-3 text-xs">
            <div class="min-w-0">
              <div class="font-bold">重量與容量統計單位</div>
              <div class="text-[var(--muted-foreground)] mt-0.5">控制全域體重、總訓練容量與預設顯示單位（單一器械仍可獨立切換）</div>
            </div>
            <div class="inline-flex items-center p-0.5 rounded-lg bg-[var(--card)] border border-[var(--border)] shrink-0">
              <button id="studio-unit-kg" type="button" class="px-2.5 py-1 rounded-md font-mono text-xs font-bold ${state.volumeUnit === 'kg' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${state.volumeUnit === 'kg' ? 'background:var(--accent)' : ''}">kg</button>
              <button id="studio-unit-lbs" type="button" class="px-2.5 py-1 rounded-md font-mono text-xs font-bold ${state.volumeUnit === 'lbs' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${state.volumeUnit === 'lbs' ? 'background:var(--accent)' : ''}">lbs</button>
            </div>
          </div>
          <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-3 text-xs">
            <div class="min-w-0">
              <div class="font-bold">訓練頁今日推薦模式</div>
              <div class="text-[var(--muted-foreground)] mt-0.5">預設依恢復度動態組出 18–22 組（優先啞鈴／徒手），亦可改回固定課表範本</div>
            </div>
            <div class="inline-flex items-center p-0.5 rounded-lg bg-[var(--card)] border border-[var(--border)] shrink-0">
              <button type="button" data-set-smart-mode="dynamic" class="px-2.5 py-1 rounded-md text-xs font-bold ${(state.smartRecMode || 'dynamic') !== 'template' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${(state.smartRecMode || 'dynamic') !== 'template' ? 'background:var(--accent)' : ''}">動態組課</button>
              <button type="button" data-set-smart-mode="template" class="px-2.5 py-1 rounded-md text-xs font-bold ${state.smartRecMode === 'template' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${state.smartRecMode === 'template' ? 'background:var(--accent)' : ''}">課表範本</button>
            </div>
          </div>
          <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-3 text-xs">
            <div class="min-w-0">
              <div class="font-bold">訓練與倒數時保持螢幕常亮（Wake Lock）</div>
              <div class="text-[var(--muted-foreground)] mt-0.5">開練或休息倒數時自動防止螢幕熄滅，回前景時精準補算剩餘秒數與三音提示</div>
            </div>
            <button type="button" id="sys-wakelock-toggle" class="px-3 py-1.5 rounded-lg font-bold shrink-0 ${state.wakeLockEnabled !== false ? 'text-white' : 'btn-ghost'}" style="${state.wakeLockEnabled !== false ? 'background:#059669' : ''}">${state.wakeLockEnabled !== false ? '已開啟' : '已關閉'}</button>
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
      `}
    </div>
  `;
}

