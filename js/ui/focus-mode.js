// =========================================================================
// GROWLAB v11.0.1 — FULL-SCREEN GYM FOCUS WORKOUT MODE & TEMPO GUIDE POPUP
// Uses dedicated flex-column 100dvh layout (.fm-shell / .fm-header / .fm-body / .fm-footer)
// and hides #app-header & #mobile-bottom-nav cleanly via body.focus-mode-open
// so nothing ever overlaps or blocks exit / next-exercise controls on iOS Safari!
// =========================================================================
'use strict';

function openTempoGuideModal(exId) {
  const ex = EX_MAP[exId];
  const tp = typeof getExerciseTempo === 'function' ? getExerciseTempo(ex) : null;
  if (!tp) return;
  const parts = String(tp.code || '').split('-');
  const isFourDigit = parts.length === 4;
  const fmtDigit = (val, zeroText, xText) => {
    if (val === 'X' || val === 'x') return xText;
    if (val === '0') return zeroText;
    return `${val} 秒`;
  };
  const rows = isFourDigit ? [
    { num: parts[0], title: '第 1 碼 · 離心下放', color: '#0284c7', desc: `受控慢放／拉長肌肉 ${fmtDigit(parts[0], '不刻意放慢', '快速下放')}（決定肌肥大張力）` },
    { num: parts[1], title: '第 2 碼 · 底部停頓', color: '#d97706', desc: `${fmtDigit(parts[1], '不停頓直接銜接', '瞬間轉換')}（消除慣性與借力反彈）` },
    { num: parts[2], title: '第 3 碼 · 向心發力', color: '#e11d48', desc: `用力推起／拉起 ${fmtDigit(parts[2], '立即完成', '全力爆發加速')}` },
    { num: parts[3], title: '第 4 碼 · 頂峰停頓', color: '#059669', desc: `${fmtDigit(parts[3], '頂端不刻意停頓', '頂峰擠壓')}（強化目標肌群收縮感）` }
  ] : [];

  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-sm w-full p-5 shadow-2xl fade-in space-y-3.5">
      <div class="flex items-start justify-between gap-2">
        <div>
          <div class="text-xs font-bold uppercase tracking-wider" style="color:var(--accent)">TEMPO GUIDE · 動作節奏解讀</div>
          <h2 class="text-base font-bold mt-0.5">${escapeHtml(ex?.name || '動作節奏')}</h2>
        </div>
        <button id="tg-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-center">
        <div class="text-xs text-[var(--muted-foreground)]">建議節奏標記</div>
        <div class="font-mono text-2xl font-extrabold mt-0.5" style="color:var(--accent)">${escapeHtml(tp.code)}</div>
        <div class="text-xs text-[var(--muted-foreground)] mt-1">${escapeHtml(tp.desc)}</div>
      </div>
      ${isFourDigit ? `
        <div class="space-y-2 text-xs">
          ${rows.map(r => `
            <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center gap-2.5">
              <span class="w-8 h-8 rounded-lg font-mono text-sm font-extrabold text-white flex items-center justify-center shrink-0" style="background:${r.color}">${escapeHtml(r.num)}</span>
              <div class="min-w-0">
                <div class="font-bold text-[var(--foreground)]">${r.title}</div>
                <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5">${r.desc}</div>
              </div>
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs text-[var(--muted-foreground)] leading-relaxed">
          此動作屬於<strong>靜態等長訓練（Isometric）</strong>：不計次上下移動，而是進入標準姿勢後<strong>靜止維持張力</strong>至目標秒數，全程保持均勻呼吸切勿憋氣。
        </div>
      `}
      <button id="tg-ok" class="w-full py-2.5 rounded-xl font-bold text-xs" style="background:var(--accent); color:#141416">知道了</button>
    </div>
  `);
  const c1 = document.getElementById('tg-close'); if (c1) c1.onclick = closeModal;
  const c2 = document.getElementById('tg-ok'); if (c2) c2.onclick = closeModal;
}

function renderTempoPillHTML(ex) {
  const tp = typeof getExerciseTempo === 'function' ? getExerciseTempo(ex) : null;
  if (!tp) return '';
  return `<button type="button" data-tempo-info="${ex.id}" data-tooltip="${escapeHtml(tp.desc)}（點擊看詳解）" class="tempo-pill" aria-label="節奏 ${escapeHtml(tp.code)}，點擊查看說明"><span>節奏 ${escapeHtml(tp.code)}</span><span style="opacity:0.75;font-family:sans-serif">ⓘ</span></button>`;
}

function openFocusWorkoutMode(startIdx = null) {
  if (!state.queue || state.queue.length === 0) {
    showToast('請先加入至少 1 個動作再進入專注開練', 'error');
    return;
  }
  state.focusModeActive = true;
  if (typeof startIdx === 'number' && startIdx >= 0 && startIdx < state.queue.length) {
    state.focusExIdx = startIdx;
  } else {
    const firstOpen = state.queue.findIndex(q => (q.sets || []).some(s => !s.done));
    state.focusExIdx = firstOpen >= 0 ? firstOpen : 0;
  }
  if (state.sessionDate === formatDateISO(new Date()) && typeof startWorkoutClock === 'function') {
    startWorkoutClock(true);
  }
  document.body.classList.add('focus-mode-open');
  renderFocusWorkoutOverlay();
}

function closeFocusWorkoutMode() {
  state.focusModeActive = false;
  document.body.classList.remove('focus-mode-open');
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
    closeFocusWorkoutMode();
    return;
  }
  const qIdx = Math.max(0, Math.min(state.queue.length - 1, Number(state.focusExIdx) || 0));
  state.focusExIdx = qIdx;
  const item = state.queue[qIdx];
  const ex = EX_MAP[item.id];
  if (!ex) { closeFocusWorkoutMode(); return; }

  const m = MUSCLE_MAP[ex.muscle] || { id: ex.muscle, name: '訓練', color: '#ffb300' };
  const mCol = typeof getMuscleBadgeColor === 'function' ? getMuscleBadgeColor(m) : m.color;
  const mBadgeText = (mCol === '#ffb300' || mCol === '#e2ff00') ? '#141416' : '#ffffff';
  const isCardio = isCardioEx(ex);
  const isBW = isBodyweightLoadEx(ex);
  const u = item.weightUnit || 'kg';
  const weightStep = u === 'lbs' ? 2 : 1;
  const repStep = item.unit === '秒' ? 5 : 1;
  const curVar = getVariantObj(ex.id, item.variantId);
  const specsStr = formatVariantSpecs(curVar);
  const stats = getExerciseHistoryStats(ex.id, item.variantId);
  const prog = getProgressionRecommendation(ex.id, item.variantId);
  const cueNote = getExerciseNote(ex.id);
  const totalSetsAll = state.queue.reduce((s, q) => s + q.sets.length, 0);
  const doneSetsAll = state.queue.reduce((s, q) => s + q.sets.filter(x => x.done).length, 0);
  const overallPct = totalSetsAll > 0 ? Math.round((doneSetsAll / totalSetsAll) * 100) : 0;
  const curExAllDone = item.sets.length > 0 && item.sets.every(s => s.done);
  const prevWorkSets = isCardio ? [] : stats.lastSets.filter(ps => ps.type !== 'W');
  const prevWarmSets = isCardio ? [] : stats.lastSets.filter(ps => ps.type === 'W');
  let workNum = 0, pW = 0, pN = 0;

  root.classList.remove('hidden');
  root.innerHTML = `
    <div class="fm-shell">
      <!-- Fixed Top Header (Never covered by #app-header) -->
      <header class="fm-header space-y-2">
        <div class="flex items-center justify-between gap-2">
          <button id="fm-exit" type="button" class="btn-ghost px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1" style="border:1px solid var(--border)">${ic('x', 'w-4 h-4')}退出專注</button>
          <div class="text-center min-w-0">
            <div class="text-xs font-bold" style="color:var(--muted-foreground)">動作 ${qIdx + 1} / ${state.queue.length}</div>
            <div class="font-mono text-xs font-bold"><span data-q-role="live-stopwatch">${formatMMSS(state.workoutElapsedSec)}</span> · 完成 ${doneSetsAll}/${totalSetsAll} 組</div>
          </div>
          <button id="fm-finish" type="button" class="px-3.5 py-2 rounded-xl text-xs font-bold text-white" style="background:#059669">完訓</button>
        </div>
        <div class="w-full rounded-full overflow-hidden" style="height:6px; background:var(--secondary)">
          <div class="h-full rounded-full transition-all duration-300" style="width:${overallPct}%; background:${overallPct === 100 ? '#10b981' : 'var(--accent)'}"></div>
        </div>
        <!-- Quick Jump Pills -->
        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar" style="padding-bottom:2px">
          ${state.queue.map((q, i) => {
            const qEx = EX_MAP[q.id];
            const qDone = q.sets.length > 0 && q.sets.every(s => s.done);
            const active = i === qIdx;
            const style = active
              ? 'background:var(--accent); border-color:var(--accent); color:#141416'
              : qDone
                ? 'border-color:#10b981; color:#10b981; background:var(--background)'
                : 'border-color:var(--border); color:var(--muted-foreground); background:var(--background)';
            return `<button type="button" data-fm-jump="${i}" class="shrink-0 whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-bold border" style="${style}">${qDone ? '✓ ' : `${i + 1}. `}${escapeHtml(qEx?.name || q.id)}</button>`;
          }).join('')}
        </div>
      </header>

      <!-- Scrollable Middle Area -->
      <div class="fm-body space-y-3">
        <!-- Live Rest Countdown Progress Banner -->
        <div id="focus-rest-banner" class="${state.restRunning || state.restRemainSec > 0 ? '' : 'hidden'} p-3 rounded-2xl border space-y-2" style="border-color:var(--accent); background:color-mix(in srgb, var(--accent) 13%, var(--card))">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="text-xs font-bold" style="color:var(--muted-foreground)">休息倒數</span>
              <span id="focus-rest-clock" class="font-mono font-bold tabular-nums" style="font-size:24px; line-height:1; color:var(--accent)">${formatMMSS(state.restRemainSec)}</span>
            </div>
            <div class="flex items-center gap-1.5">
              <button id="fm-rest-plus" type="button" class="px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold border" style="background:var(--card); border-color:var(--border)">+15s</button>
              <button id="fm-rest-skip" type="button" class="px-2.5 py-1.5 rounded-xl text-xs font-bold border" style="background:var(--card); border-color:#f43f5e; color:#f43f5e">跳過</button>
            </div>
          </div>
          <div class="w-full rounded-full overflow-hidden" style="height:8px; background:var(--secondary)">
            <div id="focus-rest-fill" class="h-full rounded-full transition-all duration-300" style="width:0%; background:var(--accent)"></div>
          </div>
        </div>

        <!-- Hero Exercise Card -->
        <section class="surface-card rounded-2xl p-3.5 space-y-2.5" style="border-top: 3.5px solid ${mCol}">
          <div class="flex items-start gap-3">
            <button id="fm-inspect" type="button" class="rounded-xl pose-stage border overflow-hidden shrink-0" style="width:76px; height:60px; border-color:var(--border)" title="點擊查看示範動圖與 29 區解剖圖">${renderItemThumbHTML(ex.id, ex.pose, 0.72, ex.equipment, mCol, Boolean(ex.isCustom))}</button>
            <div class="min-w-0 flex-1">
              <div class="flex items-start justify-between gap-1.5">
                <div class="flex items-center gap-1.5 flex-wrap min-w-0">
                  <span class="px-2 py-0.5 rounded-md text-xs font-bold" style="background:${mCol}; color:${mBadgeText}">${m.name}</span>
                  ${curVar ? `<span class="px-2 py-0.5 rounded-md text-xs font-semibold truncate" style="max-width:130px; background:var(--secondary)">${escapeHtml(curVar.brand)}</span>` : ''}
                  ${renderTempoPillHTML(ex)}
                </div>
                <!-- Compact In-Focus Tools Menu (⋯) -->
                <div class="relative shrink-0">
                  <button id="fm-tools-btn" type="button" class="btn-ghost px-2 py-1 rounded-lg text-xs font-bold" aria-label="動作快捷工具" title="替換動作 / 器械調校 / 配片 / 休息秒數">⋯</button>
                  <div id="fm-tools-pop" class="hidden fm-menu-pop space-y-0.5">
                    <button id="fm-act-swap" type="button" class="fm-menu-item">${ic('swap', 'w-3.5 h-3.5')}<span>安全替換動作</span></button>
                    ${!isCardio ? `<button id="fm-act-machine" type="button" class="fm-menu-item">${ic('sliders', 'w-3.5 h-3.5')}<span>器械品牌與椅高</span></button>` : ''}
                    ${!isCardio && (ex.equipment === 'barbell' || ex.equipment === 'machine') ? `<button id="fm-act-plates" type="button" class="fm-menu-item">${ic('disc', 'w-3.5 h-3.5')}<span>槓片配片計算機</span></button>` : ''}
                    ${!isCardio ? `<button id="fm-act-rest" type="button" class="fm-menu-item">${ic('clock', 'w-3.5 h-3.5')}<span>組間休息：${getExRestSec(item.id)}s</span></button>` : ''}
                    ${!isCardio ? `<button id="fm-act-warmup" type="button" class="fm-menu-item">${ic('flame', 'w-3.5 h-3.5')}<span>自動插入熱身組 (W)</span></button>` : ''}
                  </div>
                </div>
              </div>
              <h1 class="text-base sm:text-lg font-bold mt-1 leading-snug">${escapeHtml(ex.name)}</h1>
              <div class="text-xs mt-0.5 flex items-center gap-2 flex-wrap" style="color:var(--muted-foreground)">
                ${u === 'pin' ? `<span class="px-1.5 py-0.5 rounded font-mono text-[11px]" style="background:var(--secondary)">插銷格數 · 不計1RM</span>`
                  : stats.bestSet ? `<span class="font-mono font-bold" style="color:var(--accent)">最佳 ${fmtWeight(stats.bestSet.effectiveLoadKg || stats.bestSet.weight, u)}${fmtUnitLabel(u)} × ${stats.bestSet.reps}</span>`
                  : '<span>首次紀錄</span>'}
                ${specsStr ? `<span class="truncate">· ${escapeHtml(specsStr)}</span>` : ''}
              </div>
            </div>
          </div>

          ${prog && prog.status !== 'baseline' && !isCardio ? `
            <div class="px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-xs" style="background:color-mix(in srgb, ${prog.color} 12%, var(--background)); border:1px solid color-mix(in srgb, ${prog.color} 35%, transparent)">
              <span class="font-bold flex items-center gap-1.5" style="color:${prog.color}">${ic('trendingUp', 'w-4 h-4')}${escapeHtml(prog.badge)}</span>
              <button id="fm-apply-prog" type="button" class="px-2.5 py-1 rounded-lg text-white font-bold shrink-0" style="background:${prog.color}">套用</button>
            </div>
          ` : ''}

          <div class="px-2.5 py-1.5 rounded-xl text-xs flex items-center gap-1.5 border" style="background:var(--background); border-color:var(--border)">
            <span style="color:var(--muted-foreground)" class="shrink-0">${ic('bookmark', 'w-3.5 h-3.5')}</span>
            <input id="fm-cue-in" type="text" value="${escapeHtml(cueNote)}" placeholder="${isCardio ? '備忘（例：坡度 10% 速度 5.0）...' : '點此記錄口訣、椅高或當下感受...'}" class="flex-1 min-w-0 bg-transparent text-xs focus:outline-none" style="color:var(--foreground)" />
          </div>
          ${(() => {
            const ssPartnerIdx = item.supersetNext && qIdx < state.queue.length - 1
              ? qIdx + 1
              : (qIdx > 0 && state.queue[qIdx - 1]?.supersetNext ? qIdx - 1 : -1);
            if (ssPartnerIdx < 0) return '';
            const pEx = EX_MAP[state.queue[ssPartnerIdx].id];
            return `
              <button id="fm-ss-jump" data-ss-idx="${ssPartnerIdx}" type="button" class="w-full px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-between gap-2" style="background:color-mix(in srgb, var(--accent) 12%, var(--background)); border-color:var(--accent); color:var(--accent)">
                <span class="flex items-center gap-1.5 truncate">${ic('link', 'w-3.5 h-3.5 shrink-0')}<span class="truncate">超級組夥伴：${escapeHtml(pEx?.name || '')}</span></span>
                <span class="shrink-0">立即輪跳 →</span>
              </button>`;
          })()}
        </section>

        <!-- Giant Thumb-Friendly Set Rows -->
        <section class="space-y-2.5">
          ${item.sets.map((s, sIdx) => {
            const isWarm = !isCardio && s.type === 'W';
            const isDrop = !isCardio && s.type === 'D';
            const isFail = !isCardio && s.type === 'F';
            if (!isCardio && !isWarm) workNum++;
            const badgeLabel = isCardio ? `第 ${sIdx + 1} 段` : (isWarm ? '熱身 W' : (isDrop ? '遞減 D' : isFail ? '力竭 F' : `第 ${workNum} 組`));
            const badgeStyle = isWarm
              ? 'background:rgba(255,179,0,0.18); color:#ffb300; border-color:rgba(255,179,0,0.45)'
              : isDrop
                ? 'background:rgba(219,39,119,0.16); color:#f472b6; border-color:rgba(219,39,119,0.40)'
                : isFail
                  ? 'background:rgba(244,63,94,0.18); color:#f43f5e; border-color:rgba(244,63,94,0.45)'
                  : 'background:var(--secondary); color:var(--foreground); border-color:var(--border)';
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
              <div class="surface-card rounded-2xl p-3 border space-y-2" style="${s.done ? 'border-color:#10b981; background:color-mix(in srgb, #10b981 11%, var(--card))' : 'border-color:var(--border)'}">
                <div class="flex items-center justify-between gap-2 text-xs">
                  <div class="flex items-center gap-2 flex-wrap">
                    ${isCardio
                      ? `<span class="fm-type-btn" style="${badgeStyle}">${badgeLabel}</span>`
                      : `<button type="button" data-fm-type="${sIdx}" class="fm-type-btn" style="${badgeStyle}" title="點擊切換組別類型（正式 / 熱身 W / 遞減 D / 力竭 F）">${badgeLabel} <span style="opacity:0.6;font-size:10px">▾</span></button>`
                    }
                    ${prevText ? `<span class="font-mono text-xs" style="color:var(--muted-foreground)">${prevText}</span>` : ''}
                    ${isCardio ? `<span data-fm-pace="${sIdx}" class="${paceStr ? '' : 'hidden '}px-1.5 py-0.5 rounded-md font-mono text-xs font-bold" style="color:#10b981; background:rgba(16,185,129,0.14)">${paceStr ? `配速 ${paceStr}` : ''}</span>` : ''}
                  </div>
                  <button type="button" data-fm-del="${sIdx}" class="p-1" style="color:var(--muted-foreground)" aria-label="刪除此組">${ic('x', 'w-3.5 h-3.5')}</button>
                </div>

                ${isCardio ? `
                  <div class="grid grid-cols-12 gap-2 items-end">
                    <div class="col-span-5 space-y-1">
                      <div class="text-xs font-bold text-center" style="color:var(--muted-foreground)">分鐘</div>
                      <div class="flex items-center gap-1">
                        <button type="button" data-fm-rstep="${sIdx}:-5" class="fm-step-btn">−</button>
                        <input data-fm-reps="${sIdx}" type="number" inputmode="numeric" min="1" max="600" value="${s.reps}" class="fm-num-in" />
                        <button type="button" data-fm-rstep="${sIdx}:5" class="fm-step-btn">＋</button>
                      </div>
                    </div>
                    <div class="col-span-3 space-y-1">
                      <div class="text-xs font-bold text-center" style="color:var(--muted-foreground)">距離 km</div>
                      <input data-fm-dist="${sIdx}" type="number" inputmode="decimal" min="0" max="200" step="0.1" placeholder="選填" value="${s.distanceKm || ''}" class="fm-num-in w-full" />
                    </div>
                    <div class="col-span-2 space-y-1">
                      <div class="text-xs font-bold text-center" style="color:var(--muted-foreground)">區間</div>
                      <select data-fm-zone="${sIdx}" class="fm-num-in w-full" style="font-size:13px">
                        ${CARDIO_ZONES.map(z => `<option value="${z.zone}" ${curZone === z.zone ? 'selected' : ''}>Z${z.zone}</option>`).join('')}
                      </select>
                    </div>
                    <div class="col-span-2 flex justify-end">
                      <button type="button" data-fm-done="${sIdx}" class="fm-check-btn ${s.done ? 'done' : ''}">${ic('check', 'w-5 h-5')}</button>
                    </div>
                  </div>
                ` : `
                  <div class="grid grid-cols-12 gap-2 items-end">
                    <div class="col-span-5 space-y-1">
                      <div class="text-xs font-bold text-center" style="color:var(--muted-foreground)">${isBW ? `附加 ±${u}` : `重量 (${u})`}</div>
                      <div class="flex items-center gap-1">
                        <button type="button" data-fm-wstep="${sIdx}:-${weightStep}" class="fm-step-btn">−</button>
                        <input data-fm-weight="${sIdx}" type="number" inputmode="decimal" ${isBW ? 'min="-120"' : 'min="0"'} max="999" step="0.5" value="${fmtWeight(s.weight, u)}" class="fm-num-in" />
                        <button type="button" data-fm-wstep="${sIdx}:${weightStep}" class="fm-step-btn">＋</button>
                      </div>
                    </div>
                    <div class="col-span-5 space-y-1">
                      <div class="text-xs font-bold text-center" style="color:var(--muted-foreground)">${item.unit === '秒' ? '秒數' : '次數'}</div>
                      <div class="flex items-center gap-1">
                        <button type="button" data-fm-rstep="${sIdx}:-${repStep}" class="fm-step-btn">−</button>
                        <input data-fm-reps="${sIdx}" type="number" inputmode="numeric" min="1" max="600" value="${s.reps}" class="fm-num-in" />
                        <button type="button" data-fm-rstep="${sIdx}:${repStep}" class="fm-step-btn">＋</button>
                      </div>
                    </div>
                    <div class="col-span-2 flex justify-end">
                      <button type="button" data-fm-done="${sIdx}" aria-label="完成此組" class="fm-check-btn ${s.done ? 'done' : ''}">${ic('check', 'w-5 h-5')}</button>
                    </div>
                  </div>
                  ${item.unit === '秒' ? `
                    <button type="button" data-fm-timer="${sIdx}" class="w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border" style="background:var(--background); border-color:var(--accent); color:var(--accent)">${ic('clock', 'w-3.5 h-3.5')}開啟此組 ${s.reps} 秒靜態倒數計時${/side_plank|copenhagen|單邊|單腳|單腿|側棒/i.test(ex.id + ex.name) ? '（支援左右切換）' : ''}</button>
                  ` : ''}
                `}
              </div>`;
          }).join('')}

          <div class="grid grid-cols-2 gap-2 pt-1">
            <button id="fm-dup-set" type="button" class="py-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5" style="background:var(--card); border-color:var(--border)">${ic('copy', 'w-3.5 h-3.5')}複製上一組</button>
            <button id="fm-add-set" type="button" class="py-3 rounded-xl border border-dashed text-xs font-bold flex items-center justify-center gap-1.5" style="background:var(--card); border-color:var(--border)">${ic('plus', 'w-3.5 h-3.5')}新增空白組</button>
          </div>
        </section>
      </div>

      <!-- Fixed Bottom Exercise Navigation (Never covered by #mobile-bottom-nav) -->
      <footer class="fm-footer">
        <div class="grid grid-cols-2 gap-2">
          <button id="fm-prev-ex" type="button" class="py-3 rounded-xl btn-ghost text-sm font-bold flex items-center justify-center gap-1 ${qIdx === 0 ? 'opacity-40 pointer-events-none' : ''}">${ic('chevLeft', 'w-4 h-4')}上一動作</button>
          <button id="fm-next-ex" type="button" class="py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-1 ${curExAllDone ? 'fm-next-ready' : ''}" style="background:var(--accent); color:#141416">${qIdx === state.queue.length - 1 ? (doneSetsAll >= totalSetsAll && totalSetsAll > 0 ? '✓ 全部完成 · 完訓' : `結束訓練（已勾 ${doneSetsAll}/${totalSetsAll}）`) : (curExAllDone ? '✓ 完成 · 下一動作 →' : '下一動作 →')}</button>
        </div>
      </footer>
    </div>
  `;

  updateFocusRestBar();

  // Bind Focus Mode events
  document.getElementById('fm-exit').onclick = closeFocusWorkoutMode;
  document.getElementById('fm-finish').onclick = () => finishWorkout();
  document.getElementById('fm-inspect').onclick = () => openExerciseDetailModal(ex.id);
  const fmCueIn = document.getElementById('fm-cue-in');
  if (fmCueIn) fmCueIn.onchange = () => {
    const val = fmCueIn.value.trim();
    if (val) state.exerciseNotes[ex.id] = val;
    else delete state.exerciseNotes[ex.id];
    savePersisted();
    showToast('已儲存動作備忘', 'success');
  };
  const fmSsJump = document.getElementById('fm-ss-jump');
  if (fmSsJump) fmSsJump.onclick = () => {
    state.focusExIdx = Number(fmSsJump.dataset.ssIdx);
    renderFocusWorkoutOverlay();
  };

  // In-Focus Quick Tools Popover (⋯)
  const toolsBtn = document.getElementById('fm-tools-btn');
  const toolsPop = document.getElementById('fm-tools-pop');
  if (toolsBtn && toolsPop) {
    toolsBtn.onclick = (ev) => { ev.stopPropagation(); toolsPop.classList.toggle('hidden'); };
    root.onclick = (ev) => {
      if (!toolsPop.classList.contains('hidden') && !ev.target.closest('#fm-tools-pop') && !ev.target.closest('#fm-tools-btn')) {
        toolsPop.classList.add('hidden');
      }
    };
  }
  const actSwap = document.getElementById('fm-act-swap');
  if (actSwap) actSwap.onclick = () => { if (toolsPop) toolsPop.classList.add('hidden'); openSwapExerciseModal(qIdx); };
  const actMach = document.getElementById('fm-act-machine');
  if (actMach) actMach.onclick = () => { if (toolsPop) toolsPop.classList.add('hidden'); openMachineSetupModal(qIdx, item.variantId || null, false); };
  const actPlates = document.getElementById('fm-act-plates');
  if (actPlates) actPlates.onclick = () => {
    if (toolsPop) toolsPop.classList.add('hidden');
    const firstW = item.sets.find(s => s.type !== 'W' && s.weight > 0)?.weight || item.sets[0]?.weight || 60;
    openPlateCalcModal(fmtWeight(firstW, u) || 60, u);
  };
  const actRest = document.getElementById('fm-act-rest');
  if (actRest) actRest.onclick = () => {
    const steps = [45, 60, 90, 120, 150, 180];
    const cur = getExRestSec(item.id);
    const next = steps[(steps.indexOf(cur) + 1) % steps.length] || 90;
    state.exRestSecMap[item.id] = next;
    savePersisted();
    showToast(`此動作組間休息已設為 ${next} 秒`, 'success');
    renderFocusWorkoutOverlay();
  };
  const actWarm = document.getElementById('fm-act-warmup');
  if (actWarm) actWarm.onclick = () => {
    if (toolsPop) toolsPop.classList.add('hidden');
    if (typeof generateWarmupSetsForQueue === 'function') {
      generateWarmupSetsForQueue(qIdx);
      renderFocusWorkoutOverlay();
    }
  };

  // Tap Set Badge to cycle N → W → D → F
  root.querySelectorAll('[data-fm-type]').forEach(b => b.onclick = () => {
    const sIdx = Number(b.dataset.fmType);
    const s = item.sets[sIdx]; if (!s) return;
    const order = ['N', 'W', 'D', 'F'];
    const labels = { N: '正式組', W: '熱身組 (W)', D: '遞減組 (D)', F: '力竭組 (F)' };
    s.type = order[(order.indexOf(s.type || 'N') + 1) % order.length];
    saveWorkoutDraft();
    showToast(`第 ${sIdx + 1} 組已切換為：${labels[s.type]}`);
    renderFocusWorkoutOverlay();
  });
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

  const syncPacePill = (sIdx) => {
    if (!isCardio) return;
    const s = item.sets[sIdx]; if (!s) return;
    const pill = root.querySelector(`[data-fm-pace="${sIdx}"]`);
    if (!pill) return;
    const p = typeof formatCardioPace === 'function' ? formatCardioPace(s.reps, s.distanceKm) : '';
    pill.textContent = p ? `配速 ${p}` : '';
    pill.classList.toggle('hidden', !p);
  };

  root.querySelectorAll('[data-fm-wstep]').forEach(b => b.onclick = () => {
    const [sIdx, delta] = b.dataset.fmWstep.split(':').map(Number);
    const s = item.sets[sIdx]; if (!s) return;
    const curDisp = u === 'lbs' ? s.weight * 2.20462 : s.weight;
    const nextDisp = isBW ? Math.max(-120, curDisp + delta) : Math.max(0, curDisp + delta);
    s.weight = Math.round((u === 'lbs' ? nextDisp / 2.20462 : nextDisp) * 100) / 100;
    const inp = root.querySelector(`[data-fm-weight="${sIdx}"]`);
    if (inp) inp.value = fmtWeight(s.weight, u);
    saveWorkoutDraft();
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
    const inp = root.querySelector(`[data-fm-reps="${sIdx}"]`);
    if (inp) inp.value = s.reps;
    if (item.unit === '秒') {
      const tBtn = root.querySelector(`[data-fm-timer="${sIdx}"]`);
      if (tBtn) tBtn.innerHTML = `${ic('clock', 'w-3.5 h-3.5')}開啟此組 ${s.reps} 秒靜態倒數計時${/side_plank|copenhagen|單邊|單腳|單腿|側棒/i.test(ex.id + ex.name) ? '（支援左右切換）' : ''}`;
    }
    syncPacePill(sIdx);
    saveWorkoutDraft();
  });

  root.querySelectorAll('[data-fm-reps]').forEach(inp => inp.onchange = () => {
    const sIdx = Number(inp.dataset.fmReps);
    const s = item.sets[sIdx]; if (!s) return;
    s.reps = Math.max(1, Math.min(600, parseInt(inp.value, 10) || 1));
    if (item.unit === '秒') {
      const tBtn = root.querySelector(`[data-fm-timer="${sIdx}"]`);
      if (tBtn) tBtn.innerHTML = `${ic('clock', 'w-3.5 h-3.5')}開啟此組 ${s.reps} 秒靜態倒數計時${/side_plank|copenhagen|單邊|單腳|單腿|側棒/i.test(ex.id + ex.name) ? '（支援左右切換）' : ''}`;
    }
    syncPacePill(sIdx);
    saveWorkoutDraft();
  });

  root.querySelectorAll('[data-fm-dist]').forEach(inp => inp.onchange = () => {
    const sIdx = Number(inp.dataset.fmDist);
    const s = item.sets[sIdx]; if (!s) return;
    const val = parseFloat(inp.value);
    s.distanceKm = (!isNaN(val) && val > 0) ? Math.round(val * 100) / 100 : 0;
    syncPacePill(sIdx);
    saveWorkoutDraft();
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
    const ssPartnerIdx = item.supersetNext && qIdx < state.queue.length - 1
      ? qIdx + 1
      : (qIdx > 0 && state.queue[qIdx - 1]?.supersetNext ? qIdx - 1 : -1);
    const partnerHasUndone = ssPartnerIdx >= 0 && (state.queue[ssPartnerIdx]?.sets || []).some(x => !x.done);
    if (s.done) {
      if (typeof startWorkoutClock === 'function') startWorkoutClock(true);
      if (partnerHasUndone) {
        const pName = EX_MAP[state.queue[ssPartnerIdx].id]?.name || '';
        showToast(`已完成此組！點上方「立即輪跳」接超級組「${pName}」`, 'success');
      } else if (!isCardio && state.autoRestOnCheck) {
        startRestTimer(s.type === 'W' ? 35 : getExRestSec(item.id));
      }
    } else if (state.restRunning && typeof stopRestTimer === 'function') {
      stopRestTimer();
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
    else { finishWorkout(); }
  };
}

// Global click delegation for Tempo info pills (works in Queue, Focus Mode & Exercise Detail!)
if (typeof document !== 'undefined') {
  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('[data-tempo-info]') : null;
    if (btn) {
      e.preventDefault();
      e.stopPropagation();
      openTempoGuideModal(btn.dataset.tempoInfo);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.focusModeActive) {
      const mRoot = document.getElementById('modal-root');
      if (!mRoot || mRoot.classList.contains('hidden')) closeFocusWorkoutMode();
    }
  });
}
