// FitLogic Pro v10.0 — UI: Modals, Queue Helpers, Progress Charts & Guided Players
'use strict';
function startLivePoseAnim(containerId, poseKey, equip, color, animOpts) {
  if (state.poseAnimFrame) cancelAnimationFrame(state.poseAnimFrame);
  const motion = animOpts && animOpts.motion;
  const mirror = Boolean(animOpts && animOpts.mirror);
  const altContainerId = (animOpts && animOpts.altContainerId) || null;
  let viewMode = (animOpts && animOpts.viewMode) || (altContainerId && getPoseViewMeta(poseKey).hasAlt ? 'dual' : 'primary');
  const flowPose = poseKey === 'st_cat_cow' || poseKey === 'st_wall_angel' || poseKey === 'st_world_greatest';
  const style = motion === 'flow' || (motion !== 'hold' && flowPose) ? 'stretch_flow'
    : (motion === 'hold' || String(poseKey || '').startsWith('st_')) ? 'stretch'
    : /^plyo_|jump_squat|medball|kb_snatch|power_clean|hang_high_pull|push_press|burpee/i.test(poseKey) ? 'plyo'
    : /^cardio_|^spin_bike|^shuttle_run|^sled_/i.test(poseKey) ? 'cardio'
    : 'strength';
  const base = style === 'stretch_flow' ? 3600 : style === 'stretch' ? 4800 : style === 'plyo' ? 2200 : style === 'cardio' ? 1400 : 2800;
  const period = Math.round(base / 0.7);
  let lastTs = performance.now(), phaseAcc = 0, cycle = 0;
  let paused = false, manualT = null, forceDraw = true;

  function drawFrame(tVal, renderOpts) {
    const el = document.getElementById(containerId);
    if (!el) return false;
    const altEl = altContainerId ? document.getElementById(altContainerId) : null;
    if (viewMode === 'dual' && altEl && getPoseViewMeta(poseKey).hasAlt) {
      el.innerHTML = renderPoseSVG(poseKey, tVal, equip, color, renderOpts);
      altEl.innerHTML = renderPoseSVG(poseKey, tVal, equip, color, { ...renderOpts, useAltView: true });
    } else if (viewMode === 'alt' && getPoseViewMeta(poseKey).hasAlt) {
      el.innerHTML = renderPoseSVG(poseKey, tVal, equip, color, { ...renderOpts, useAltView: true });
    } else {
      el.innerHTML = renderPoseSVG(poseKey, tVal, equip, color, renderOpts);
    }
    return true;
  }

  function tick(now) {
    const el = document.getElementById(containerId);
    if (!el) { state.poseAnimFrame = null; return; }
    const dt = Math.min(80, now - lastTs);
    lastTs = now;
    if (!paused && manualT === null) {
      phaseAcc += dt;
      if (phaseAcc >= period) { phaseAcc %= period; cycle++; }
    }
    if (manualT !== null) {
      if (forceDraw) {
        const stretchPose = String(poseKey || '').startsWith('st_');
        const staticLabel = manualT <= 0.1 ? '起始預備姿勢' : (manualT >= 0.9 ? (stretchPose ? '終點停留' : '頂峰收縮姿勢') : '');
        drawFrame(manualT, { phaseLabel: staticLabel, mirror });
        forceDraw = false;
      }
    } else if (!paused || forceDraw) {
      const u = phaseAcc / period;
      const tempo = evalAnimTempo(u, style, cycle);
      drawFrame(tempo.t, {
        phaseLabel: tempo.label, fast: tempo.fast, breathPulse: tempo.breathPulse, uCycle: u, mirror
      });
      forceDraw = false;
    }
    state.poseAnimFrame = requestAnimationFrame(tick);
  }
  state.poseAnimFrame = requestAnimationFrame(tick);
  return {
    setPhase(val) { if (val === 'play') { manualT = null; paused = false; lastTs = performance.now(); } else { manualT = val; paused = true; } forceDraw = true; },
    setPaused(p) { paused = Boolean(p); if (!paused) lastTs = performance.now(); forceDraw = true; },
    setViewMode(m) { viewMode = m || 'primary'; forceDraw = true; }
  };
}


// =========================================================================
// FITLOGIC PRO 7.0 UI PART 1 (ZERO DEMO · ZERO RIR · ZERO EMOJI · 3 THEMES)
//  - Rich Athletic Hero Command Strip (Activity Ring + Today's Split + 7-Day Dots)
//  - Pixel-Aligned 5-Col (+ Delete) Pro Set Logger (iOS No-Zoom + Decimal Keypad)
//  - Inline Exercise Memory Cue Notes & Bodyweight ±Load Support
//  - Modals (Detail w/ Dual-View & Cue Note, Machine Photo Setup, Swap, Plates, Hevy, Stretch)
// =========================================================================

function getAnchorExercise() {
  if (state.queue.length > 0) return EX_MAP[state.queue[state.queue.length - 1].id];
  if (state.selectedAnchorId && EX_MAP[state.selectedAnchorId]) return EX_MAP[state.selectedAnchorId];
  return null;
}

// Plan A: Default to the last machine actually used for this exercise (within active gym if set); otherwise generic (null).
function resolveDefaultVariantId(exId) {
  const activeGym = state.activeGym || '';
  const hasExplicit = Object.prototype.hasOwnProperty.call(state.lastVariantByEx || {}, exId);
  if (hasExplicit) {
    const saved = state.lastVariantByEx[exId];
    if (!saved) return null; // User explicitly used generic last time
    const vObj = getVariantObj(exId, saved);
    if (!vObj) return null;
    if (activeGym && vObj.gym && vObj.gym !== activeGym) return null;
    return vObj.id;
  }
  // Fallback to most recent history log for this exercise (respecting Plan A cross-gym guard)
  for (let i = 0; i < (state.history || []).length; i++) {
    const log = state.history[i];
    if (activeGym && log.gym && log.gym !== activeGym) continue;
    const found = (log.items || []).find(it => it.id === exId);
    if (found) {
      if (!found.variantId) return null;
      const vObj = getVariantObj(exId, found.variantId);
      if (!vObj) return null;
      if (activeGym && vObj.gym && vObj.gym !== activeGym) return null;
      return vObj.id;
    }
  }
  return null;
}

function createQueueEntry(ex, explicitVariantId = undefined) {
  const variantId = explicitVariantId !== undefined
    ? explicitVariantId
    : resolveDefaultVariantId(ex.id);
  const weightUnit = getPreferredUnit(ex.id, variantId);
  const stats = getExerciseHistoryStats(ex.id, variantId);
  const isCardio = isCardioEx(ex);
  const repUnit = isCardio ? '分' : (stats.lastSets[0]?.unit || ex.unit || '下');
  const meso = getMesocyclePhase();
  const activeGoal = getActiveGoalMeta();

  let sets;
  if (stats.lastSets && stats.lastSets.length > 0) {
    sets = stats.lastSets.map(s => ({
      weight: Number(s.weight) || 0,
      reps: Number(s.reps) || ex.defaultReps,
      zone: isCardio ? (Number(s.zone) || ex.defaultZone || 2) : undefined,
      type: s.type || 'N',
      done: false
    }));
    if (!isCardio && meso.isDeload && sets.length > 2) {
      const warms = sets.filter(s => s.type === 'W').slice(0, 1);
      const works = sets.filter(s => s.type !== 'W');
      sets = [...warms, ...works.slice(0, Math.max(2, Math.round(works.length * 0.6)))];
    }
  } else if (isCardio) {
    const count = Math.max(1, ex.defaultSets || 1);
    const baseMin = ex.defaultReps || 20;
    const adjMin = Math.max(5, Math.round(baseMin * Math.max(0.75, Math.min(1.35, activeGoal.cardioBias || 1))));
    sets = Array.from({ length: count }, () => ({
      weight: 0,
      reps: adjMin,
      zone: ex.defaultZone || 2,
      type: 'N',
      done: false
    }));
  } else {
    const goalSets = Math.max(2, Math.min(6, Math.round((ex.defaultSets || 3) * (activeGoal.setsMult || 1))));
    const count = meso.isDeload ? Math.max(2, Math.round(goalSets * 0.65)) : goalSets;
    const [gMin, gMax] = getTargetRepRange(ex.id);
    const initReps = ex.unit === '秒' ? ex.defaultReps : Math.round((gMin + gMax) / 2);
    sets = Array.from({ length: count }, (_, i) => {
      const isW = ex.defaultWeight > 0 && count >= 4 && i === 0;
      return {
        weight: isW ? Math.max(2, Math.round(ex.defaultWeight * 0.8)) : ex.defaultWeight,
        reps: initReps,
        type: isW ? 'W' : 'N',
        done: false
      };
    });
  }

  return { id: ex.id, variantId: variantId || null, weightUnit, unit: repUnit, supersetNext: false, sets };
}

function toggleInjuryShield(shieldId) {
  const idx = state.injuryShields.indexOf(shieldId);
  if (idx >= 0) {
    state.injuryShields.splice(idx, 1);
    showToast(`已關閉「${INJURY_MAP[shieldId]?.name}」保護`);
  } else {
    state.injuryShields.push(shieldId);
    showToast(`已啟用「${INJURY_MAP[shieldId]?.name}」：相關高負荷動作將自動鎖定`, 'success');
  }
  savePersisted();
  render();
}

function applyProgressionSuggestion(qIdx) {
  const item = state.queue[qIdx]; if (!item) return;
  const prog = getProgressionRecommendation(item.id, item.variantId);
  if (!prog) return;
  let updated = 0;
  item.sets.forEach(s => {
    if (s.type === 'W' || s.done) return;
    if (prog.suggestedWeightKg !== null) s.weight = prog.suggestedWeightKg;
    if (prog.suggestedReps) s.reps = prog.suggestedReps;
    updated++;
  });
  showToast(`已套用漸進建議至 ${updated} 個未完成正式組`, 'success');
  render();
}

function applyActiveGym(gymName) {
  state.activeGym = gymName || '';
  let seeded = 0;
  if (state.activeGym && getGymPreset(state.activeGym)) {
    seeded = seedGymPresetProfiles(state.activeGym, true);
    state.gymOnlyFilter = true;
  } else if (!state.activeGym) {
    state.gymOnlyFilter = false;
  }
  let switched = 0;
  if (state.activeGym) {
    state.queue.forEach((item) => {
      const curObj = getVariantObj(item.id, item.variantId);
      const isCrossGym = Boolean(curObj && curObj.gym && curObj.gym !== state.activeGym);
      if (isCrossGym) {
        const nextVarId = resolveDefaultVariantId(item.id);
        item.variantId = nextVarId;
        item.weightUnit = getPreferredUnit(item.id, nextVarId);
        const anyDone = item.sets.some(s => s.done);
        const stats = getExerciseHistoryStats(item.id, nextVarId);
        if (!anyDone && stats.lastSets.length > 0) {
          item.sets = stats.lastSets.map(s => ({ weight: Number(s.weight) || 0, reps: Number(s.reps) || EX_MAP[item.id].defaultReps, type: s.type || 'N', done: false }));
        }
        switched++;
      }
    });
  }
  savePersisted();
  const extra = [seeded ? `載入 ${seeded} 台分店器械` : '', switched ? `重置 ${switched} 項跨分店器械為通用` : ''].filter(Boolean).join('、');
  showToast(state.activeGym ? `已切換所在場館：${state.activeGym}${extra ? `（${extra}）` : ''}` : '已切換為自動場館模式（顯示全部動作）', 'success');
  render();
}

function addToQueue(exId, force = false, explicitVariantId = undefined) {
  const ex = EX_MAP[exId]; if (!ex) return;
  if (state.queue.some(q => q.id === exId)) { showToast(`「${ex.name}」已在目前課表中`); return; }
  if (!force) {
    const conflict = checkWholeSessionConflict(state.queue, ex, getAnchorExercise());
    if (conflict) { openForbiddenWarningModal(ex, conflict); return; }
  }
  const budget = !force && typeof getCandidateJointBudget === 'function' ? getCandidateJointBudget(state.queue, ex) : null;
  const entry = createQueueEntry(ex, explicitVariantId);
  let trimmedInfo = null;
  if (budget && Array.isArray(entry.sets)) {
    const workSets = entry.sets.filter(s => s.type !== 'W');
    if (workSets.length > budget.safeSets) {
      const warmSets = entry.sets.filter(s => s.type === 'W');
      entry.sets = [...warmSets, ...workSets.slice(0, budget.safeSets)];
      trimmedInfo = budget;
    }
  }
  state.queue.push(entry);
  state.selectedAnchorId = ex.id;
  // v12.0: Planning at home stays in 00:00 standby; clock starts only when user taps "開始訓練" or completes first set!
  const stats = getExerciseHistoryStats(ex.id, entry.variantId);
  if (trimmedInfo) {
    showToast(`已加入「${ex.name}」— 為避免${trimmedInfo.joint.name}超載（${trimmedInfo.currentSets}/${trimmedInfo.cap}組），已自動縮減為 ${trimmedInfo.safeSets} 組`, 'success');
  } else {
    showToast(stats.lastDate ? `已加入「${ex.name}」並帶入上次（${stats.lastDate}）數據` : `已加入「${ex.name}」`, 'success');
  }
  render();
}

function removeFromQueue(idx) {
  const rem = state.queue.splice(idx, 1)[0];
  state.openSetTypePicker = null;
  if (idx > 0 && state.queue[idx - 1]) state.queue[idx - 1].supersetNext = false;
  if (rem) showToast(`已移除「${EX_MAP[rem.id]?.name}」`);
  render();
}
function moveQueueItem(idx, dir) {
  const t = idx + dir; if (t < 0 || t >= state.queue.length) return;
  const tmp = state.queue[idx]; state.queue[idx] = state.queue[t]; state.queue[t] = tmp;
  state.openSetTypePicker = null;
  state.queue.forEach(q => { q.supersetNext = false; });
  render();
}
function toggleSupersetWithNext(qIdx) {
  if (qIdx < 0 || qIdx >= state.queue.length) return;
  if (qIdx >= state.queue.length - 1) {
    openSupersetPickerModal(qIdx);
    return;
  }
  state.queue[qIdx].supersetNext = !state.queue[qIdx].supersetNext;
  const aName = EX_MAP[state.queue[qIdx].id]?.name || 'A1';
  const bName = EX_MAP[state.queue[qIdx + 1]?.id]?.name || 'A2';
  showToast(
    state.queue[qIdx].supersetNext
      ? `超級組已建立：做完「${aName}」1組（不休）→ 立刻做「${bName}」1組 → 再一起休息`
      : '已解除超級組連結',
    'success'
  );
  render();
}

function openSupersetPickerModal(qIdx) {
  const baseItem = state.queue[qIdx];
  const baseEx = baseItem ? EX_MAP[baseItem.id] : null;
  if (!baseEx) return;
  const sug = getWholeSessionSuggestions(state.queue, baseEx.id, 'all');
  const picks = [...sug.antagonist.slice(0, 6), ...sug.surrounding.slice(0, 3)].slice(0, 8);
  openModal(`
    <div class="surface-card rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-4 sm:p-5 space-y-3.5 shadow-2xl">
      <div class="flex items-start justify-between gap-2">
        <div>
          <span class="px-2 py-0.5 rounded-md text-[11px] font-bold text-white" style="background:#7c3aed">超級組配對精靈 (A1 + A2)</span>
          <h3 class="text-base font-bold mt-1">為「${escapeHtml(baseEx.name)}」挑選配對動作 A2</h3>
          <p class="text-xs text-[var(--muted-foreground)] mt-0.5">超級組玩法：做完 A1 第 1 組（不休息）→ 立刻做 A2 第 1 組 → 兩者完成再一起休息 60–90 秒。</p>
        </div>
        <button id="modal-close-btn" class="p-1.5 rounded-lg hover:bg-[var(--secondary)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="space-y-1.5">
        ${picks.length ? picks.map(p => `
          <button data-ss-pick="${p.ex.id}" class="w-full text-left p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--accent)] flex items-center justify-between gap-2 transition-all">
            <div class="min-w-0">
              <div class="text-xs font-bold truncate">${escapeHtml(p.ex.name)}</div>
              <div class="text-[11px] text-[var(--muted-foreground)] truncate">${escapeHtml(p.reason)}</div>
            </div>
            <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold text-white shrink-0" style="background:#7c3aed">配對 A2</span>
          </button>`).join('') : '<p class="text-xs text-[var(--muted-foreground)]">請先從動作庫加入第二個動作，即可一鍵串聯為超級組。</p>'}
      </div>
    </div>
  `);
  document.getElementById('modal-close-btn').onclick = closeModal;
  document.querySelectorAll('[data-ss-pick]').forEach(btn => btn.onclick = () => {
    const pid = btn.dataset.ssPick;
    closeModal();
    const ex2 = EX_MAP[pid];
    if (!ex2) return;
    const entry2 = createQueueEntry(ex2);
    state.queue.splice(qIdx + 1, 0, entry2);
    state.queue[qIdx].supersetNext = true;
    showToast(`超級組已建立：${baseEx.name} (A1) ＋ ${ex2.name} (A2)！做完 A1 不休直跳 A2`, 'success');
    render();
  });
}

function openJointLoadBreakdownModal(jointId) {
  const prof = computeSessionProfile(state.queue);
  const j = prof.jointMap[jointId];
  if (!j) return;
  const statusTxt = j.overloaded ? '紅燈硬鎖（≥130%）' : j.softOverloaded ? '黃燈控組區（100–129%）' : j.pct >= 75 ? '接近上限（75–99%）' : '安全區間（<75%）';
  const statusCol = j.overloaded ? '#e11d48' : (j.softOverloaded || j.pct >= 75) ? '#d97706' : '#059669';
  const modalRoot = document.getElementById('modal-root');
  const useOverlay = Boolean(modalRoot && !modalRoot.classList.contains('hidden') && typeof openOverlayModal === 'function');
  const html = `
    <div class="surface-card rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto p-4 sm:p-5 space-y-3.5 shadow-2xl">
      <div class="flex items-start justify-between gap-2">
        <div>
          <span class="px-2 py-0.5 rounded-md text-[11px] font-bold text-white" style="background:${statusCol}">${statusTxt}</span>
          <h3 class="text-base font-bold mt-1">${escapeHtml(j.name)} 負荷明細</h3>
          <p class="text-xs text-[var(--muted-foreground)] mt-0.5">本次課表預估負荷 <strong class="font-mono">${j.sets} 組</strong>（建議上限 ${j.cap} 組 · 極限紅線 ${j.hardCap} 組）</p>
        </div>
        <button id="joint-bd-close-btn" type="button" aria-label="關閉負荷明細" class="p-1.5 rounded-lg hover:bg-[var(--secondary)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-[11px] text-[var(--muted-foreground)] space-y-1">
        <div><strong>計算依據：</strong>依目前課表內所有正式組數預估（非歷史紀錄），可於「設定 → 個人資料」自訂各關節上限。</div>
        <div><strong>器材關節權重：</strong>固定器械 ×0.7 · 滑輪／彈力帶 ×0.85 · 自由重量 ×1.0</div>
        <div><strong>三級防護規則：</strong><span style="color:#059669">安全 &lt;${j.cap}組</span> · <span style="color:#d97706">黃燈自動縮組 ${j.cap}–${j.hardCap - 1}組</span> · <span style="color:#e11d48">紅燈鎖定 ≥${j.hardCap}組</span></div>
      </div>
      <div class="space-y-1.5">
        ${(j.contributors && j.contributors.length) ? j.contributors.map(c => `
          <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-2 text-xs">
            <div class="min-w-0">
              <div class="font-bold truncate">${escapeHtml(c.name)}</div>
              <div class="text-[11px] text-[var(--muted-foreground)]">${c.sets} 正式組 × 器材 ${c.eqW}${c.mult < 1 ? ` × 協同 ${c.mult}` : ''}</div>
            </div>
            <span class="font-mono font-bold shrink-0" style="color:${statusCol}">+${c.load} 組</span>
          </div>`).join('') : '<p class="text-xs text-[var(--muted-foreground)]">目前課表沒有動作對此關節造成負荷。</p>'}
      </div>
    </div>
  `;
  if (useOverlay) {
    openOverlayModal(html);
    const btn = document.getElementById('joint-bd-close-btn');
    if (btn) btn.onclick = closeOverlayModal;
  } else {
    openModal(html);
    const btn = document.getElementById('joint-bd-close-btn');
    if (btn) btn.onclick = closeModal;
  }
}
function applyAutoOptimizeOrder() {
  state.queue = optimizeQueueOrder(state.queue).map(q => ({ ...q, supersetNext: false }));
  state.openSetTypePicker = null;
  saveWorkoutDraft();
  showToast('已依生物力學順序自動重排（大複合 → 機械／單邊 → 孤立 → 核心）', 'success');
  render();
}
function swapQueueItem(qIdx, newExId) {
  const newEx = EX_MAP[newExId];
  if (!newEx || !state.queue[qIdx]) return;
  const oldName = EX_MAP[state.queue[qIdx].id]?.name || '';
  state.queue[qIdx] = createQueueEntry(newEx);
  showToast(`已將「${oldName}」安全替換為「${newEx.name}」`, 'success');
  render();
}
function addSetRow(qIdx) {
  const item = state.queue[qIdx]; if (!item) return;
  const ex = EX_MAP[item.id];
  const last = item.sets[item.sets.length - 1] || { weight: ex?.defaultWeight || 0, reps: ex?.defaultReps || 10, zone: ex?.defaultZone || 2, type: 'N' };
  item.sets.push({ weight: last.weight, reps: last.reps, zone: isCardioEx(ex) ? (last.zone || ex.defaultZone || 2) : undefined, type: 'N', done: false });
  render();
}
const SET_TYPE_OPTIONS = [
  { id: 'N', badge: '1', name: '正式組', short: '計入有效組與升重', color: '#2563eb' },
  { id: 'W', badge: 'W', name: '熱身組', short: '不計有效組與升重', color: '#d97706' },
  { id: 'D', badge: 'D', name: '遞減組', short: '降重續做 · 計有效', color: '#db2777' },
  { id: 'F', badge: 'F', name: '力竭組', short: '做到力竭 · 計有效', color: '#e11d48' }
];
function removeSetRow(qIdx, sIdx) {
  const item = state.queue[qIdx];
  if (!item || item.sets.length <= 1) { showToast('每個動作至少需保留 1 組', 'error'); return; }
  item.sets.splice(sIdx, 1);
  state.openSetTypePicker = null;
  render();
}
function toggleSetTypePicker(qIdx, sIdx) {
  const key = `${qIdx}:${sIdx}`;
  state.openSetTypePicker = state.openSetTypePicker === key ? null : key;
  render();
}
function setSetType(qIdx, sIdx, nextType) {
  const s = state.queue[qIdx]?.sets?.[sIdx]; if (!s) return;
  const valid = ['N', 'W', 'D', 'F'].includes(nextType) ? nextType : 'N';
  s.type = valid;
  state.openSetTypePicker = null;
  saveWorkoutDraft();
  const meta = SET_TYPE_OPTIONS.find(o => o.id === valid);
  if (meta) showToast(`已設為${meta.name}（${meta.short}）`, 'default');
  render();
}
function cycleSetType(qIdx, sIdx) {
  const s = state.queue[qIdx]?.sets?.[sIdx]; if (!s) return;
  const order = ['N', 'W', 'D', 'F'];
  const next = order[(order.indexOf(s.type || 'N') + 1) % order.length];
  setSetType(qIdx, sIdx, next);
}
function toggleSetDone(qIdx, sIdx) {
  const item = state.queue[qIdx];
  const s = item?.sets?.[sIdx]; if (!s) return;
  const ex = EX_MAP[item.id];
  s.done = !s.done;
  if (s.done) {
    if (typeof startWorkoutClock === 'function') startWorkoutClock(true);
    else if (!state.workoutStartTs && state.sessionDate === formatDateISO(new Date())) state.workoutStartTs = Date.now();
    // 1) Live PR Breakthrough Detection
    let hitLivePR = false;
    if (ex && !isCardioEx(ex) && item.unit !== '秒' && item.weightUnit !== 'pin' && isEffectiveSet(s)) {
      const loadKg = getEffectiveSetLoadKg(ex, s, item.weightUnit);
      if (loadKg > 0 && (Number(s.reps) || 0) > 0) {
        const e1rm = calcEpley1RM(loadKg, s.reps);
        const histStats = getExerciseHistoryStats(ex.id, item.variantId);
        const prevSessionMax = item.sets.reduce((mx, st, idx) => {
          if (idx === sIdx || !st.done || !isEffectiveSet(st)) return mx;
          const l2 = getEffectiveSetLoadKg(ex, st);
          return l2 > 0 ? Math.max(mx, calcEpley1RM(l2, st.reps)) : mx;
        }, 0);
        if (histStats.best1RM > 0 && e1rm > Math.max(histStats.best1RM, prevSessionMax)) {
          hitLivePR = true;
          const u = item.weightUnit || 'kg';
          playCountdownBeep(true);
          showToast(`新個人紀錄 PR！${ex.name} ${fmtWeight(loadKg, u)}${u} × ${s.reps}（估算 1RM ${fmtWeight(e1rm, u)}${u}）`, 'success');
        }
      }
    }
    if (!hitLivePR) playBeep(523, 100);
    // 2) Smart Superset Flow: defer rest timer on Superset A1, prompt & scroll directly to A2
    const nextItem = item.supersetNext ? state.queue[qIdx + 1] : null;
    if (nextItem) {
      const nextName = EX_MAP[nextItem.id]?.name || '下一動作';
      const setLabel = s.type === 'W' ? '熱身組' : `第 ${item.sets.slice(0, sIdx + 1).filter(x => x.type !== 'W').length} 組`;
      if (!hitLivePR) showToast(`超級組 A1 ${setLabel}完成！免休息 → 請直接做 A2「${nextName}」`, 'success');
      nextItem.collapsed = false;
      setTimeout(() => {
        const el = document.querySelector(`[data-q-card="${qIdx + 1}"]`);
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    } else if (state.autoRestOnCheck && state.sessionDate === formatDateISO(new Date())) {
      startRestTimer(s.type === 'W' ? 35 : getExRestSec(item.id));
    }
    // Auto-collapse once all working sets of this exercise are completed (including the last exercise)
    const workSets = item.sets.filter(st => st.type !== 'W');
    const allDone = workSets.length > 0 ? workSets.every(st => st.done) : item.sets.every(st => st.done);
    if (allDone) {
      item.collapsed = true;
    }
  } else if (state.restRunning && typeof stopRestTimer === 'function') {
    stopRestTimer();
  }
  render();
}
function toggleExerciseRepUnit(qIdx) {
  const item = state.queue[qIdx]; if (!item) return;
  item.unit = item.unit === '秒' ? '下' : '秒'; render();
}
function toggleExerciseWeightUnit(qIdx, newUnit) {
  const item = state.queue[qIdx]; if (!item) return;
  item.weightUnit = newUnit;
  state.exerciseUnits[item.id] = newUnit;
  const v = getVariantObj(item.id, item.variantId);
  if (v) v.unit = newUnit;
  savePersisted(); render();
}
function switchQueueVariant(qIdx, newVariantId) {
  const item = state.queue[qIdx]; if (!item) return;
  const ex = EX_MAP[item.id]; if (!ex) return;
  const vId = newVariantId || null;
  item.variantId = vId;
  state.lastVariantByEx[item.id] = vId || '';
  const vObj = getVariantObj(item.id, vId);
  item.weightUnit = getPreferredUnit(item.id, vId);

  const anyDone = item.sets.some(s => s.done);
  const stats = getExerciseHistoryStats(item.id, vId);
  if (!anyDone && stats.lastSets.length > 0) {
    item.sets = stats.lastSets.map(s => ({ weight: Number(s.weight) || 0, reps: Number(s.reps) || ex.defaultReps, type: s.type || 'N', done: false }));
  }
  savePersisted();
  showToast(vObj ? `已切換至「${vObj.brand} (${vObj.unit})」並同步該器械紀錄` : '已切換為標準通用紀錄', 'success');
  render();
}
function updateSetWeightCascade(qIdx, sIdx, rawDisplayVal, silent = false) {
  const item = state.queue[qIdx]; if (!item || !item.sets[sIdx]) return;
  const ex = EX_MAP[item.id];
  const allowNeg = isBodyweightLoadEx(ex);
  const newKg = inputToKg(rawDisplayVal, item.weightUnit, allowNeg);
  item.sets[sIdx].weight = newKg;
  let cascaded = 0;
  if (item.sets[sIdx].type !== 'W' && item.sets[sIdx].type !== 'D') {
    for (let i = sIdx + 1; i < item.sets.length; i++) {
      if (!item.sets[i].done && item.sets[i].type !== 'W' && item.sets[i].type !== 'D') { item.sets[i].weight = newKg; cascaded++; }
    }
  }
  if (cascaded > 0 && !silent) showToast(`已同步套用 ${fmtWeight(newKg, item.weightUnit)} ${item.weightUnit} 至後續 ${cascaded} 個未完成組`);
  saveWorkoutDraft();
  syncQueueNumberInputs(qIdx);
}
function syncQueueNumberInputs(qIdx) {
  const item = state.queue[qIdx]; if (!item) return;
  const u = item.weightUnit || 'kg';
  item.sets.forEach((st, sIdx) => {
    document.querySelectorAll(`[data-set-weight="${qIdx}:${sIdx}"]`).forEach(inp => {
      if (document.activeElement === inp) return;
      inp.value = fmtWeight(st.weight, u);
    });
    document.querySelectorAll(`[data-set-reps="${qIdx}:${sIdx}"]`).forEach(inp => {
      if (document.activeElement === inp) return;
      inp.value = st.reps;
    });
  });
  const liveVolEl = document.getElementById('hero-live-vol');
  if (liveVolEl) {
    const liveVolKg = state.queue.reduce((sum, q) => {
      const ex2 = EX_MAP[q.id];
      if (isCardioEx(ex2) || q.weightUnit === 'pin') return sum;
      return sum + q.sets.reduce((s2, st) => (st.done && st.type !== 'W' && st.unit !== '秒' && st.unit !== '分')
        ? s2 + (Number(st.reps) || 0) * getEffectiveSetLoadKg(ex2, st, q.weightUnit)
        : s2, 0);
    }, 0);
    liveVolEl.textContent = fmtVolume(liveVolKg);
  }
}
function toggleFavorite(exId) {
  const idx = state.favorites.indexOf(exId);
  if (idx >= 0) { state.favorites.splice(idx, 1); showToast('已取消收藏'); }
  else { state.favorites.push(exId); showToast('已加入常用收藏', 'success'); }
  savePersisted(); render();
}

function confirmQueueOverwriteIfNeeded(onConfirm) {
  const doneCnt = (state.queue || []).reduce((s, q) => s + (q.sets || []).filter(x => x.done).length, 0);
  if (doneCnt === 0) { onConfirm(); return; }
  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full p-5 shadow-2xl fade-in space-y-4">
      <div class="flex items-start justify-between gap-2">
        <div>
          <div class="text-xs font-bold uppercase tracking-wider text-[#d97706]">QUEUE OVERWRITE GUARD</div>
          <h3 class="text-base font-bold mt-0.5">覆蓋目前進行中的課表？</h3>
        </div>
        <button id="qov-close" type="button" aria-label="關閉" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">目前課表已有 <strong class="font-mono text-[var(--foreground)]">${doneCnt}</strong> 組標記為已完成。載入新課表將會清空現有進度，確定要覆蓋嗎？</p>
      <div class="flex justify-end gap-2">
        <button id="qov-cancel" type="button" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold">取消保留現有</button>
        <button id="qov-confirm" type="button" class="px-4 py-2 rounded-xl text-white text-xs font-semibold" style="background:#e11d48">確定覆蓋載入</button>
      </div>
    </div>
  `);
  document.getElementById('qov-close').onclick = closeModal;
  document.getElementById('qov-cancel').onclick = closeModal;
  document.getElementById('qov-confirm').onclick = () => { closeModal(); onConfirm(); };
}

function loadTemplate(tplId, skipOverwriteGuard = false) {
  const tpl = WORKOUT_TEMPLATES.find(t => t.id === tplId); if (!tpl) return;
  if (!skipOverwriteGuard) { confirmQueueOverwriteIfNeeded(() => loadTemplate(tplId, true)); return; }
  if (tpl.goal && GOAL_MAP[tpl.goal]) setTrainingGoal(tpl.goal);
  const gymName = state.activeGym || '';
  if (gymName && getGymPreset(gymName)) seedGymPresetProfiles(gymName, true);
  const adapted = adaptTemplateForGym(tpl, gymName);
  const filtered = adapted.ids.map(id => EX_MAP[id]).filter(ex => ex && !checkInjuryConflict(ex));
  const skipped = adapted.ids.length - filtered.length;
  state.queue = filtered.map(ex => createQueueEntry(ex));
  state.workoutStartTs = null;
  state.workoutPaused = false;
  state.workoutElapsedSec = 0;
  if (typeof syncLiveTickTimer === 'function') syncLiveTickTimer();
  saveWorkoutDraft();
  const gymMsg = adapted.adaptedCount > 0 ? `，已依「${adapted.gymShort}」器械替換 ${adapted.adaptedCount} 項` : (gymName ? `（已套用 ${adapted.gymShort} 器械）` : '');
  showToast(`已載入「${tpl.name}」（${filtered.length} 項動作${gymMsg}${skipped ? `，略過 ${skipped} 項傷痛鎖定` : ''}）`, 'success');
  render();
}

function loadTodaySplitWorkout(skipOverwriteGuard = false) {
  const today = getTodaySplitInfo();
  if (today.dayCode === 'rest' || today.dayCode === 'stretch') {
    state.tab = 'stretch';
    showToast(today.dayCode === 'stretch' ? '今日排定為拉筋／主動恢復日，為你開啟恢復中心' : '今日排定為休息恢復日，為你開啟放鬆拉筋中心', 'success');
    render();
    return;
  }
  if (!skipOverwriteGuard) { confirmQueueOverwriteIfNeeded(() => loadTodaySplitWorkout(true)); return; }
  const gymName = state.activeGym || '';
  if (gymName && getGymPreset(gymName)) seedGymPresetProfiles(gymName, true);
  const prevMatch = state.history.find(h => {
    if (!h || !Array.isArray(h.items) || h.items.length < 2) return false;
    const hSplit = typeof inferSplitCodeFromLogs === 'function' ? inferSplitCodeFromLogs([h]) : null;
    return hSplit && hSplit === today.dayCode;
  });
  if (prevMatch && prevMatch.items?.length) {
    const used = new Set();
    const resolvedItems = [];
    let replaced = 0;
    prevMatch.items.forEach(it => {
      const ex = EX_MAP[it.id];
      if (!ex || checkInjuryConflict(ex)) return;
      if (!gymName || isExerciseAvailableAtGym(ex, gymName)) {
        if (!used.has(ex.id)) { used.add(ex.id); resolvedItems.push({ ex, variantId: gymName ? undefined : (it.variantId || undefined) }); }
      } else {
        const subId = findGymSubstitute(ex.id, gymName, used);
        if (subId && EX_MAP[subId] && !used.has(subId)) {
          used.add(subId); resolvedItems.push({ ex: EX_MAP[subId], variantId: undefined }); replaced++;
        }
      }
    });
    if (resolvedItems.length >= 2) {
      state.queue = resolvedItems.map(r => createQueueEntry(r.ex, r.variantId));
      state.sessionDate = formatDateISO(new Date());
      state.workoutStartTs = null;
      state.workoutPaused = false;
      state.workoutElapsedSec = 0;
      if (typeof syncLiveTickTimer === 'function') syncLiveTickTimer();
      saveWorkoutDraft();
      const preset = getGymPreset(gymName);
      showToast(`已載入上次同分化課表（${prevMatch.date} · ${resolvedItems.length} 項${replaced ? `，依${preset?.shortName || gymName}替換 ${replaced} 項` : ''}）`, 'success');
      render();
      return;
    }
  }
  if (today.meta.tplId) {
    loadTemplate(today.meta.tplId, true);
  }
}

function startBackfillMode(dateISO) {
  state.sessionDate = dateISO || daysAgoISO(1);
  state.sessionDurationOverride = '45';
  state.sessionStretchedBackfill = false;
  state.workoutStartTs = null;
  state.tab = 'train';
  showToast(`已切換補錄模式（日期：${state.sessionDate}）`, 'success');
  render();
}

function buildPostWorkoutRoutine(items, mode = 'full', activeProps = null) {
  const props = activeProps || getEffectiveOwnedProps();
  const raw = generatePostWorkoutStretches(items);
  const picked = mode === 'quick' ? raw.slice(0, Math.min(5, Math.max(4, raw.length))) : raw;
  return picked.map(r => {
    const st = resolveStretchForProps(r.stretch.id, props);
    const perSide = mode === 'quick'
      ? (st.sides ? 20 : Math.min(25, st.duration))
      : st.duration;
    const sec = st.sides ? perSide * 2 : perSide;
    return { ...r, baseId: r.stretch.id, stretch: { ...st, duration: perSide }, sec };
  });
}

function finishWorkout(postMode = null) {
  if (state.queue.length === 0) { showToast('請先加入至少 1 個動作', 'error'); return; }
  const todayISO = formatDateISO(new Date());
  const targetDate = state.sessionDate || todayISO;
  const isBackfill = targetDate !== todayISO;
  const doneSetsTotal = state.queue.reduce((s, q) => s + (q.sets || []).filter(x => x.done === true).length, 0);
  const totalSetsAll = state.queue.reduce((s, q) => s + (q.sets || []).length, 0);

  if (!isBackfill && doneSetsTotal === 0) {
    showToast('請至少勾選 1 組已完成組數再完訓（未勾選的組不會寫入紀錄）', 'error');
    return;
  }

  if (isBackfill && doneSetsTotal === 0 && postMode !== 'backfill_all') {
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full p-5 shadow-2xl fade-in space-y-4">
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="text-xs font-bold uppercase tracking-wider text-[#0284c7]">BACKFILL CONFIRMATION</div>
            <h2 class="text-base font-bold mt-0.5">補錄 ${escapeHtml(targetDate)} 訓練紀錄</h2>
          </div>
          <button id="bf-cancel-x" type="button" aria-label="關閉" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">目前尚未勾選個別組數（0/${totalSetsAll} 組）。是否將這 ${state.queue.length} 個動作的全部 ${totalSetsAll} 組標記為已完成並補錄至 ${escapeHtml(targetDate)}？</p>
        <div class="flex justify-end gap-2">
          <button id="bf-cancel" type="button" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold">返回手動勾選</button>
          <button id="bf-confirm" type="button" class="px-4 py-2 rounded-xl text-white text-xs font-semibold" style="background:#0284c7">全部標記完成並補錄</button>
        </div>
      </div>
    `);
    document.getElementById('bf-cancel-x').onclick = closeModal;
    document.getElementById('bf-cancel').onclick = closeModal;
    document.getElementById('bf-confirm').onclick = () => { closeModal(); finishWorkout('backfill_all'); };
    return;
  }

  // Live workout without pre-selected stretch mode -> show 3-option chooser with exact pre-calculated minutes!
  if (!isBackfill && !postMode) {
    const previewItems = state.queue
      .map(q => ({ id: q.id, sets: (q.sets || []).filter(s => s.done === true) }))
      .filter(it => it.sets.length > 0);
    const quickR = buildPostWorkoutRoutine(previewItems, 'quick');
    const fullR = buildPostWorkoutRoutine(previewItems, 'full');
    const quickMins = Math.max(1, Math.round(quickR.reduce((s, r) => s + r.sec, 0) / 60));
    const fullMins = Math.max(quickMins + 1, Math.round(fullR.reduce((s, r) => s + r.sec, 0) / 60));
    const skippedSets = Math.max(0, totalSetsAll - doneSetsTotal);

    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full p-5 shadow-2xl fade-in space-y-4">
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="text-xs font-bold uppercase tracking-wider" style="color:var(--accent)">FINISH WORKOUT · 完訓選擇</div>
            <h2 class="text-base sm:text-lg font-bold mt-0.5">準備完成今日訓練？</h2>
            <p class="text-xs text-[var(--muted-foreground)] mt-0.5">已完成 <strong>${doneSetsTotal}/${totalSetsAll}</strong> 組（共 ${previewItems.length} 個動作）${skippedSets > 0 ? ` · 未勾選的 ${skippedSets} 組將自動略過不存檔` : ''}</p>
          </div>
          <button id="fw-cancel-x" type="button" aria-label="關閉" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>

        <div class="space-y-2.5">
          <button id="fw-opt-quick" type="button" class="w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-all" style="background:color-mix(in srgb, #10b981 12%, var(--background)); border-color:#10b981">
            <div class="min-w-0">
              <div class="text-sm font-bold flex items-center gap-1.5" style="color:#10b981">${ic('stretch', 'w-4 h-4')}完成並快速伸展（約 ${quickMins} 分鐘）</div>
              <div class="text-xs text-[var(--muted-foreground)] mt-0.5">精華主練肌群 ${quickR.length} 動作 · 單側 20 秒 · 趕時間首選</div>
            </div>
            <span class="px-2.5 py-1 rounded-lg text-xs font-mono font-bold text-white shrink-0" style="background:#059669">${quickMins}m</span>
          </button>

          <button id="fw-opt-full" type="button" class="w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-all" style="background:color-mix(in srgb, var(--accent) 10%, var(--background)); border-color:var(--accent)">
            <div class="min-w-0">
              <div class="text-sm font-bold flex items-center gap-1.5" style="color:var(--accent)">${ic('sparkles', 'w-4 h-4')}完成並完整放鬆（約 ${fullMins} 分鐘）</div>
              <div class="text-xs text-[var(--muted-foreground)] mt-0.5">主練＋協同肌群 ${fullR.length} 動作 · 單側 25–30 秒 · 深度恢復</div>
            </div>
            <span class="px-2.5 py-1 rounded-lg text-xs font-mono font-bold shrink-0" style="background:var(--accent); color:#141416">${fullMins}m</span>
          </button>

          <button id="fw-opt-none" type="button" class="w-full p-3 rounded-xl btn-ghost text-left flex items-center justify-between gap-3">
            <div class="min-w-0">
              <div class="text-sm font-bold flex items-center gap-1.5">${ic('check', 'w-4 h-4')}直接完訓（不拉筋）</div>
              <div class="text-xs text-[var(--muted-foreground)] mt-0.5">立即寫入紀錄並查看今日數據與戰報</div>
            </div>
            <span class="text-xs font-semibold text-[var(--muted-foreground)] shrink-0">跳過 →</span>
          </button>
        </div>

        <div class="pt-1 text-center">
          <button id="fw-back" type="button" class="text-xs font-semibold text-[var(--muted-foreground)] hover:underline">返回繼續訓練</button>
        </div>
      </div>
    `);
    document.getElementById('fw-cancel-x').onclick = closeModal;
    document.getElementById('fw-back').onclick = closeModal;
    document.getElementById('fw-opt-quick').onclick = () => { closeModal(); if (state.focusModeActive && typeof closeFocusWorkoutMode === 'function') closeFocusWorkoutMode(); finishWorkout('quick'); };
    document.getElementById('fw-opt-full').onclick = () => { closeModal(); if (state.focusModeActive && typeof closeFocusWorkoutMode === 'function') closeFocusWorkoutMode(); finishWorkout('full'); };
    document.getElementById('fw-opt-none').onclick = () => { closeModal(); if (state.focusModeActive && typeof closeFocusWorkoutMode === 'function') closeFocusWorkoutMode(); finishWorkout('none'); };
    return;
  }

  const beforePRs = computeAllPRs();
  const allowAllBackfill = isBackfill && postMode === 'backfill_all';

  const items = state.queue.map(q => {
    const vObj = getVariantObj(q.id, q.variantId);
    const ex = EX_MAP[q.id];
    const isCardio = isCardioEx(ex);
    const allowNeg = isBodyweightLoadEx(ex);
    const completedSets = allowAllBackfill ? (q.sets || []) : (q.sets || []).filter(s => s.done === true);
    if (!completedSets.length) return null;
    if (!isCardio) state.lastVariantByEx[q.id] = q.variantId || '';
    return {
      id: q.id,
      variantId: q.variantId || null,
      variantLabel: vObj ? `${vObj.brand} · ${vObj.gym}` : '',
      weightUnit: q.weightUnit || 'kg',
      supersetNext: Boolean(q.supersetNext),
      sets: completedSets.map(s => ({
        weight: isCardio ? 0 : (allowNeg ? (Number(s.weight) || 0) : Math.max(0, Number(s.weight) || 0)),
        reps: Math.max(1, Number(s.reps) || 1),
        unit: isCardio ? '分' : q.unit,
        zone: isCardio ? (Number(s.zone) || ex?.defaultZone || 2) : undefined,
        distanceKm: isCardio && Number(s.distanceKm) > 0 ? Math.round(Number(s.distanceKm) * 100) / 100 : undefined,
        type: s.type || 'N',
        effort: s.effort || undefined,
        done: true
      }))
    };
  }).filter(Boolean);

  if (items.length === 0) {
    showToast('沒有已完成組數可存檔', 'error');
    return;
  }

  const newPRs = [];
  items.forEach(it => {
    const ex = EX_MAP[it.id];
    if (isCardioEx(ex) || it.weightUnit === 'pin') return;
    const key = it.variantId ? `${it.id}__${it.variantId}` : it.id;
    const prevBest = beforePRs[key]?.est1RM || 0;
    let bestHere = 0, bestSet = null;
    it.sets.forEach(s => {
      if (s.type === 'W') return;
      const loadKg = getEffectiveSetLoadKg(ex, s, it.weightUnit);
      if (loadKg > 0 && s.unit !== '秒' && s.unit !== '分') {
        const e1 = calcEpley1RM(loadKg, s.reps);
        if (e1 > bestHere) { bestHere = e1; bestSet = { ...s, loadKg }; }
      }
    });
    if (bestHere > prevBest && bestSet) {
      newPRs.push({ name: (ex?.name || it.id) + (it.variantLabel ? ` (${it.variantLabel})` : ''), weight: bestSet.loadKg, reps: bestSet.reps, est1RM: bestHere, unit: it.weightUnit });
    }
  });

  const cardioSumMin = items.reduce((sum, it) => isCardioEx(EX_MAP[it.id]) ? sum + it.sets.reduce((s2, x) => s2 + (Number(x.reps) || 0), 0) : sum, 0);
  const strengthSetsCnt = items.reduce((sum, it) => !isCardioEx(EX_MAP[it.id]) ? sum + countEffectiveSets(it.sets) : sum, 0);
  const estDur = Math.max(1, Math.round(cardioSumMin + strengthSetsCnt * 2.5));
  const liveElapsedSec = state.workoutStartTs && !state.workoutPaused
    ? Math.max(state.workoutElapsedSec || 0, Math.floor((Date.now() - state.workoutStartTs) / 1000))
    : (state.workoutElapsedSec || 0);
  const durMin = isBackfill
    ? Math.max(1, parseInt(state.sessionDurationOverride || String(estDur), 10) || estDur)
    : (liveElapsedSec > 0 ? Math.max(1, Math.round(liveElapsedSec / 60)) : estDur);

  const completedAt = isBackfill ? parseLocalISO(targetDate).getTime() : Date.now();
  const logSummary = summarizeLogItems(items);
  const titleMuscles = (logSummary.muscles || []).slice(0, 2).map(mid => MUSCLE_MAP[mid]?.name || mid).join('＋');
  const log = {
    id: 'w_' + Date.now(),
    source: isBackfill ? 'backfill' : 'live',
    title: titleMuscles ? `${titleMuscles} 訓練` : 'GrowLab 訓練',
    gym: state.activeGym || '',
    date: targetDate,
    completedAt,
    durationMin: durMin,
    feel: state.sessionFeel || 'moderate',
    note: state.sessionNote.trim(),
    stretched: isBackfill ? Boolean(state.sessionStretchedBackfill) : false,
    stretchMins: isBackfill && state.sessionStretchedBackfill ? 10 : 0,
    items,
    ...logSummary
  };

  state.history.unshift(log);
  if (isBackfill && state.sessionStretchedBackfill) {
    state.stretchLogs.unshift({ id: 'sl_' + Date.now(), date: targetDate, title: '補錄：練後伸展', minutes: 10 });
  }
  state.queue = [];
  state.openSetTypePicker = null;
  clearWorkoutDraft();
  state.sessionNote = '';
  state.sessionDate = todayISO;
  state.workoutStartTs = null;
  state.workoutPaused = false;
  state.workoutElapsedSec = 0;
  stopRestTimer();
  if (typeof syncLiveTickTimer === 'function') syncLiveTickTimer();
  state.trainFocusMode = 'catalog';
  savePersisted();

  if (isBackfill) {
    closeModal(); state.tab = 'coach';
    showToast(`已成功補錄 ${targetDate} 的訓練紀錄`, 'success'); render();
  } else if (postMode === 'none') {
    closeModal(); state.tab = 'coach';
    showToast(newPRs.length ? `完訓存檔！恭喜刷新 ${newPRs.length} 項 PR` : '訓練已存檔，前往分析查看數據', 'success');
    render();
  } else {
    openPostWorkoutStretchModal(log, newPRs, postMode || 'full'); render();
  }
}

// =========================================================================
// MODALS: MACHINE SETUP (W/ PHOTO), SWAP, PLATES, DETAIL (W/ CUE NOTE), HEVY
// =========================================================================
function openMachineSetupModal(qIdxOrExId, editVariantId = null, fromStudio = false) {
  const isQueue = typeof qIdxOrExId === 'number';
  const item = isQueue ? state.queue[qIdxOrExId] : null;
  const exId = isQueue ? item?.id : qIdxOrExId;
  const ex = EX_MAP[exId]; if (!ex) return;
  const existing = editVariantId ? getVariantObj(ex.id, editVariantId) : null;
  const allSaved = getVariantsForExercise(ex.id);
  let tempPhoto = existing?.photo || '';
  const initialPhotoSrc = typeof getResolvedPhotoURL === 'function' ? getResolvedPhotoURL(tempPhoto) : tempPhoto;

  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl fade-in">
      <div class="sticky top-0 z-10 bg-[var(--card)]/95 backdrop-blur border-b border-[var(--border)] px-5 py-4 flex items-center justify-between gap-2">
        <div>
          <div class="text-xs font-bold uppercase tracking-wider" style="color:var(--accent)">MACHINE &amp; SEAT SETUP</div>
          <h2 class="text-base font-bold mt-0.5">${escapeHtml(ex.name)} — 場館器械與椅高調校</h2>
        </div>
        <button id="ms-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="p-5 space-y-4">
        <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs text-[var(--muted-foreground)] leading-relaxed">
          不同場館機械槓桿阻力、滑輪比與單位各異。建立獨立檔案後，切換場館即自動對應單位、插銷照片與該機台專屬 PR 曲線。
        </div>
        <div class="space-y-3 text-xs">
          <div class="grid grid-cols-2 gap-2.5">
            <label class="space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">場館／分店名稱 *</span><input id="ms-gym" type="text" value="${escapeHtml(existing?.gym || state.activeGym || '')}" placeholder="例：公司附近分店" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
            <label class="space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">器械品牌／型號 *</span><input id="ms-brand" type="text" value="${escapeHtml(existing?.brand || '')}" placeholder="例：Technogym 針式" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <label class="space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">此機台標示單位</span>
              <select id="ms-unit" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono font-bold">
                <option value="kg" ${(existing?.unit || item?.weightUnit || 'kg') === 'kg' ? 'selected' : ''}>kg（公斤）</option>
                <option value="lbs" ${(existing?.unit || item?.weightUnit) === 'lbs' ? 'selected' : ''}>lbs（磅）</option>
              </select>
            </label>
            <label class="space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">機台編號貼紙（選填）</span><input id="ms-sticker" type="text" value="${escapeHtml(existing?.sticker || '')}" placeholder="例：A-12 / HS-04" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <label class="space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">座椅高度（椅高）</span><input id="ms-seat" type="text" value="${escapeHtml(existing?.seat || '')}" placeholder="例：第 4 格" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
            <label class="space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">靠背／胸墊／腿墊</span><input id="ms-back" type="text" value="${escapeHtml(existing?.back || '')}" placeholder="例：第 2 格" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <label class="space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">滑輪高度／踏板腳位</span><input id="ms-pulley" type="text" value="${escapeHtml(existing?.pulley || '')}" placeholder="例：第 5 孔／偏下" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
            <label class="space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">握把／配件</span><input id="ms-grip" type="text" value="${escapeHtml(existing?.grip || '')}" placeholder="例：對握內把 / MAG 把" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
          </div>

          <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-3">
            <div class="flex items-center gap-2.5 min-w-0">
              <div id="ms-photo-preview" class="w-12 h-12 rounded-lg bg-[var(--card)] border border-[var(--border)] flex items-center justify-center overflow-hidden shrink-0">
                ${initialPhotoSrc ? `<img src="${escapeHtml(initialPhotoSrc)}" alt="調校照片" class="w-full h-full object-cover" />` : `<span class="text-[var(--muted-foreground)]">${ic('camera', 'w-5 h-5')}</span>`}
              </div>
              <div class="min-w-0">
                <div class="font-bold">椅高／插銷孔位實拍縮圖</div>
                <div class="text-[var(--muted-foreground)]">自動壓縮並獨立存於 IndexedDB，不佔訓練紀錄空間</div>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <label class="btn-ghost px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer flex items-center gap-1">${ic('camera', 'w-3.5 h-3.5')}上傳<input id="ms-photo-input" type="file" accept="image/*" class="hidden" /></label>
              ${initialPhotoSrc ? `<button id="ms-photo-clear" class="p-1.5 rounded-lg text-[var(--muted-foreground)] hover:text-[#e11d48]">${ic('trash', 'w-3.5 h-3.5')}</button>` : ''}
            </div>
          </div>

          <label class="block space-y-1"><span class="font-semibold text-[var(--muted-foreground)]">備註（如空架重量、阻力手感）</span><input id="ms-note" type="text" value="${escapeHtml(existing?.note || '')}" placeholder="例：空架起跳 15 lbs、雙側獨立軌道" class="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]" /></label>
        </div>

        <div class="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
          ${existing ? `<button id="ms-delete" class="px-3 py-2 rounded-xl border border-[#e11d48]/40 text-[#e11d48] text-xs font-semibold">刪除此檔案</button>` : '<div></div>'}
          <div class="flex items-center gap-2">
            <button id="ms-cancel" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold">取消</button>
            <button id="ms-save" class="px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold" style="background:var(--accent)">${existing ? '更新檔案' : '儲存並套用'}</button>
          </div>
        </div>

        ${allSaved.length > 0 ? `
          <div class="pt-3 border-t border-[var(--border)] space-y-2">
            <div class="text-xs font-bold text-[var(--muted-foreground)]">已儲存於「${escapeHtml(ex.name)}」的器械（${allSaved.length}）</div>
            <div class="space-y-1.5">${allSaved.map(v => {
              const pSrc = typeof getResolvedPhotoURL === 'function' ? getResolvedPhotoURL(v.photo) : '';
              return `
              <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-2 text-xs">
                <div class="flex items-center gap-2 min-w-0">
                  ${pSrc ? `<img src="${escapeHtml(pSrc)}" alt="縮圖" class="w-8 h-8 rounded object-cover shrink-0 border border-[var(--border)]" />` : ''}
                  <div class="min-w-0"><div class="font-bold truncate">${escapeHtml(v.brand)} · ${escapeHtml(v.gym)} <span class="font-mono" style="color:var(--accent)">(${v.unit})</span></div><div class="text-[var(--muted-foreground)] truncate">${escapeHtml(formatVariantSpecs(v) || '未填寫格數')}</div></div>
                </div>
                <button data-edit-v="${v.id}" class="btn-ghost px-2.5 py-1 rounded-lg font-semibold shrink-0">編輯</button>
              </div>`;
            }).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `);

  document.getElementById('ms-close').onclick = closeModal;
  document.getElementById('ms-cancel').onclick = closeModal;
  document.getElementById('ms-photo-input').onchange = async (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    try {
      const compressed = await compressImageToDataURL(f, 260);
      const safe = typeof sanitizePhotoDataURL === 'function' ? sanitizePhotoDataURL(compressed) : compressed;
      if (!safe) { showToast('照片格式不支援', 'error'); return; }
      tempPhoto = typeof putPhotoToIDB === 'function' ? await putPhotoToIDB(safe) : safe;
      const pv = document.getElementById('ms-photo-preview');
      if (pv) pv.innerHTML = `<img src="${escapeHtml(safe)}" alt="調校照片" class="w-full h-full object-cover" />`;
      showToast('已壓縮並儲存椅高照片至獨立相片庫', 'success');
    } catch { showToast('照片讀取失敗', 'error'); }
  };
  const pClr = document.getElementById('ms-photo-clear');
  if (pClr) pClr.onclick = () => { tempPhoto = ''; const pv = document.getElementById('ms-photo-preview'); if (pv) pv.innerHTML = ic('camera', 'w-5 h-5'); };

  document.querySelectorAll('[data-edit-v]').forEach(b => b.onclick = () => openMachineSetupModal(qIdxOrExId, b.dataset.editV, fromStudio));
  const delBtn = document.getElementById('ms-delete');
  if (delBtn && existing) {
    delBtn.onclick = () => {
      state.machineProfiles[ex.id] = (state.machineProfiles[ex.id] || []).filter(v => v.id !== existing.id);
      if (item && item.variantId === existing.id) item.variantId = null;
      savePersisted(); closeModal(); showToast('已刪除器械設定檔'); render();
    };
  }
  document.getElementById('ms-save').onclick = () => {
    const gym = document.getElementById('ms-gym').value.trim() || '常用場館';
    const brand = document.getElementById('ms-brand').value.trim();
    if (!brand) { showToast('請輸入器械品牌或型號', 'error'); return; }
    const obj = {
      id: existing ? existing.id : 'mp_' + Date.now(),
      gym, brand,
      unit: document.getElementById('ms-unit').value,
      sticker: document.getElementById('ms-sticker').value.trim(),
      seat: document.getElementById('ms-seat').value.trim(),
      back: document.getElementById('ms-back').value.trim(),
      pulley: document.getElementById('ms-pulley').value.trim(),
      grip: document.getElementById('ms-grip').value.trim(),
      note: document.getElementById('ms-note').value.trim(),
      photo: tempPhoto,
      ...(existing?.presetMachineId ? { presetMachineId: existing.presetMachineId } : {}),
      ...(existing?.isPreset ? { isPreset: true } : {})
    };
    if (!state.machineProfiles[ex.id]) state.machineProfiles[ex.id] = [];
    if (existing) { const idx = state.machineProfiles[ex.id].findIndex(v => v.id === existing.id); if (idx >= 0) state.machineProfiles[ex.id][idx] = obj; }
    else state.machineProfiles[ex.id].push(obj);
    state.lastVariantByEx[ex.id] = obj.id;
    if (item) { item.variantId = obj.id; item.weightUnit = obj.unit; }
    savePersisted(); closeModal();
    showToast(`已儲存「${obj.brand} · ${obj.gym}」調校檔案`, 'success'); render();
  };
}

function openSwapExerciseModal(qIdx) {
  const item = state.queue[qIdx]; if (!item) return;
  const ex = EX_MAP[item.id]; if (!ex) return;
  const alts = getSwapAlternatives(state.queue, qIdx);
  const gymPreset = getGymPreset(state.activeGym);
  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-lg w-full max-h-[88vh] overflow-y-auto shadow-2xl fade-in">
      <div class="sticky top-0 z-10 bg-[var(--card)]/95 backdrop-blur border-b border-[var(--border)] px-5 py-4 flex items-center justify-between gap-2">
        <div><div class="text-xs font-bold uppercase tracking-wider" style="color:var(--accent)">SAFE EXERCISE SWAP${state.activeGym ? ` · ${escapeHtml(gymPreset?.shortName || state.activeGym)}` : ''}</div><h2 class="text-base font-bold mt-0.5">安全替換「${escapeHtml(ex.name)}」</h2></div>
        <button id="sw-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="p-5 space-y-3">
        <p class="text-xs text-[var(--muted-foreground)]">${state.activeGym ? `已依「<strong>${escapeHtml(state.activeGym)}</strong>」器械清單、課表衝突與傷痛保護，優先推薦該分店可用的同部位替代動作：` : '已自動過濾目前課表衝突與已開啟之傷痛保護，優先推薦免等原器材之同部位替代動作：'}</p>
        ${alts.length === 0 ? `<div class="p-4 text-center text-xs text-[var(--muted-foreground)]">目前無其他無衝突之同部位動作可替換。</div>` : `
          <div class="space-y-2">
            ${alts.map(({ ex: alt, diffEquip, gymMachineLabel }) => {
              const eq = EQUIP_MAP[alt.equipment], mc = MUSCLE_MAP[alt.muscle].color;
              return `
                <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center gap-3">
                  <div class="w-16 h-12 rounded-lg bg-[var(--card)] border border-[var(--border)] shrink-0 overflow-hidden">${renderItemThumbHTML(alt.id, alt.pose, 0.72, alt.equipment, mc)}</div>
                  <div class="min-w-0 flex-1">
                    <div class="text-xs sm:text-sm font-bold truncate">${escapeHtml(alt.name)}</div>
                    ${gymMachineLabel ? `<div class="text-[11px] font-semibold truncate mt-0.5" style="color:var(--accent)">${ic('building', 'w-3 h-3')} ${escapeHtml(gymMachineLabel)}</div>` : ''}
                    <div class="flex items-center gap-1.5 flex-wrap mt-0.5 text-xs">
                      <span class="px-1.5 py-0.5 rounded font-semibold" style="background:color-mix(in srgb, ${eq.color} 14%, transparent); color:${eq.color}">${eq.name}</span>
                      <span class="text-[var(--muted-foreground)] truncate">${escapeHtml((alt.primaryMuscles || [])[0] || '')}</span>
                      ${diffEquip ? `<span class="text-[#059669] font-semibold">免等原器材</span>` : ''}
                    </div>
                  </div>
                  <button data-do-swap="${alt.id}" class="px-3 py-1.5 rounded-lg text-white text-xs font-semibold shrink-0" style="background:var(--accent)">替換</button>
                </div>`;
            }).join('')}
          </div>
        `}
      </div>
    </div>
  `);
  document.getElementById('sw-close').onclick = closeModal;
  document.querySelectorAll('[data-do-swap]').forEach(b => b.onclick = () => { closeModal(); swapQueueItem(qIdx, b.dataset.doSwap); });
}

window.startLivePoseAnim = startLivePoseAnim;
window.renderDualPoseStageHTML = renderDualPoseStageHTML;
function renderDualPoseStageHTML(prefix, poseKey, heightCls = 'h-36 sm:h-48', extraRightHtml = '') {
  const vm = getPoseViewMeta(poseKey);
  if (!vm.hasAlt) {
    return `
      <div class="flex items-center justify-between gap-2 text-xs text-[var(--muted-foreground)] mb-1.5">
        <span class="font-semibold shrink-0">${escapeHtml(vm.primaryLabel)}</span>
        ${extraRightHtml}
      </div>
      <div id="${prefix}-box" class="w-full ${heightCls} max-w-sm mx-auto"></div>`;
  }
  const short1 = vm.primaryLabel.replace(/視角$/, '').slice(0, 6);
  const short2 = vm.altLabel.replace(/視角$/, '').slice(0, 6);
  return `
    <div class="flex flex-wrap items-center justify-between gap-1.5 text-xs mb-2">
      <div class="inline-flex p-0.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[11px] font-semibold">
        <button data-vmode-${prefix}="dual" class="px-2 py-0.5 rounded-md text-white transition-all" style="background:var(--accent)">雙視角</button>
        <button data-vmode-${prefix}="primary" class="px-2 py-0.5 rounded-md text-[var(--muted-foreground)] transition-all">${escapeHtml(short1)}</button>
        <button data-vmode-${prefix}="alt" class="px-2 py-0.5 rounded-md text-[var(--muted-foreground)] transition-all">${escapeHtml(short2)}</button>
      </div>
      ${extraRightHtml}
    </div>
    <div id="${prefix}-grid" class="grid grid-cols-2 gap-2">
      <div id="${prefix}-pane-1" class="rounded-xl bg-[var(--card)]/70 border border-[var(--border)]/70 p-1.5 flex flex-col">
        <div id="${prefix}-lbl-1" class="text-[10px] font-bold text-center text-[var(--muted-foreground)] mb-1 truncate">${escapeHtml(vm.primaryLabel)}</div>
        <div id="${prefix}-box" class="w-full aspect-[11/7]"></div>
      </div>
      <div id="${prefix}-pane-2" class="rounded-xl bg-[var(--card)]/70 border border-[var(--border)]/70 p-1.5 flex flex-col">
        <div id="${prefix}-lbl-2" class="text-[10px] font-bold text-center text-[var(--muted-foreground)] mb-1 truncate">${escapeHtml(vm.altLabel)}</div>
        <div id="${prefix}-alt-box" class="w-full aspect-[11/7]"></div>
      </div>
    </div>`;
}

function bindPoseViewSwitcher(prefix, poseKey, animCtrl) {
  const vm = getPoseViewMeta(poseKey);
  if (!vm.hasAlt || !animCtrl) return;
  const btns = document.querySelectorAll(`[data-vmode-${prefix}]`);
  btns.forEach(btn => {
    btn.onclick = () => {
      const mode = btn.getAttribute(`data-vmode-${prefix}`);
      btns.forEach(b => {
        b.style.background = '';
        b.className = 'px-2 py-0.5 rounded-md text-[var(--muted-foreground)] transition-all';
      });
      btn.className = 'px-2 py-0.5 rounded-md text-white transition-all';
      btn.style.background = 'var(--accent)';
      const grid = document.getElementById(`${prefix}-grid`);
      const pane2 = document.getElementById(`${prefix}-pane-2`);
      const lbl1 = document.getElementById(`${prefix}-lbl-1`);
      if (mode === 'dual') {
        if (grid) grid.className = 'grid grid-cols-2 gap-2';
        if (pane2) pane2.classList.remove('hidden');
        if (lbl1) lbl1.textContent = vm.primaryLabel;
      } else {
        if (grid) grid.className = 'grid grid-cols-1 max-w-sm mx-auto';
        if (pane2) pane2.classList.add('hidden');
        if (lbl1) lbl1.textContent = mode === 'alt' ? vm.altLabel : vm.primaryLabel;
      }
      animCtrl.setViewMode(mode);
    };
  });
}

function getExerciseSessionSeries(exId, variantId = null, limit = 12) {
  const ex = EX_MAP[exId];
  if (!ex || isCardioEx(ex)) return [];
  const pts = [];
  const logs = (state.history || []).slice().sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
  for (const log of logs) {
    const matches = (log.items || []).filter(it => it.id === exId && (!variantId || (it.variantId || '') === variantId));
    if (!matches.length) continue;
    let best1RM = 0, topW = 0, vol = 0;
    for (const it of matches) {
      for (const s of (it.sets || [])) {
        if (!isEffectiveSet(s)) continue;
        const w = getEffectiveSetLoadKg(ex, s, it.weightUnit, log.date);
        const r = Number(s.reps) || 0;
        if (w > 0 && r > 0) {
          topW = Math.max(topW, Number(s.weight) || w);
          best1RM = Math.max(best1RM, calcEpley1RM(w, r));
          vol += w * r;
        }
      }
    }
    if (best1RM > 0) pts.push({ date: String(log.date || '').slice(5), fullDate: log.date, e1rm: best1RM, topW, vol });
  }
  return pts.slice(-limit);
}

function renderExerciseProgressSVG(exId, variantId = null, unit = 'kg') {
  const pts = getExerciseSessionSeries(exId, variantId, 12);
  if (pts.length < 2) {
    return `<div class="text-xs text-[var(--muted-foreground)] py-3 text-center">累計完成 2 次以上此動作紀錄後，將自動繪製估計 1RM 與最高重量進步曲線。</div>`;
  }
  const W = 380, H = 136, pL = 38, pR = 14, pT = 18, pB = 24;
  const vals = pts.map(p => p.e1rm);
  const minV = Math.min(...vals), maxV = Math.max(...vals);
  const span = Math.max(2, maxV - minV);
  const lo = Math.max(0, minV - span * 0.18), hi = maxV + span * 0.18;
  const xAt = i => pL + (pts.length === 1 ? 0 : (i / (pts.length - 1)) * (W - pL - pR));
  const yAt = v => pT + (1 - (v - lo) / (hi - lo)) * (H - pT - pB);
  const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.e1rm).toFixed(1)}`).join(' ');
  const areaD = `${pathD} L${xAt(pts.length - 1).toFixed(1)},${(H - pB).toFixed(1)} L${xAt(0).toFixed(1)},${(H - pB).toFixed(1)} Z`;
  const bestIdx = pts.reduce((bi, p, i) => p.e1rm > pts[bi].e1rm ? i : bi, 0);
  const delta = pts[pts.length - 1].e1rm - pts[0].e1rm;
  const deltaTxt = `${delta >= 0 ? '+' : ''}${fmtWeight(delta, unit)}${unit}`;
  const deltaCol = delta >= 0 ? '#059669' : '#e11d48';
  return `
    <div class="flex items-center justify-between text-[11px] mb-1">
      <span class="text-[var(--muted-foreground)]">近 ${pts.length} 次估計 1RM 走勢</span>
      <span class="font-mono font-bold" style="color:${deltaCol}">${deltaTxt}（最新 ${fmtWeight(pts[pts.length - 1].e1rm, unit)}${unit}）</span>
    </div>
    <svg viewBox="0 0 ${W} ${H}" class="w-full h-32 block">
      <defs>
        <linearGradient id="exProgFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2563eb" stop-opacity="0.28" />
          <stop offset="100%" stop-color="#2563eb" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      <line x1="${pL}" y1="${pT}" x2="${W - pR}" y2="${pT}" stroke="currentColor" stroke-opacity="0.1" stroke-dasharray="3 3" />
      <line x1="${pL}" y1="${H - pB}" x2="${W - pR}" y2="${H - pB}" stroke="currentColor" stroke-opacity="0.16" />
      <text x="${pL - 5}" y="${pT + 4}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${fmtWeight(hi, unit)}</text>
      <text x="${pL - 5}" y="${H - pB}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${fmtWeight(lo, unit)}</text>
      <path d="${areaD}" fill="url(#exProgFill)" />
      <path d="${pathD}" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      ${pts.map((p, i) => {
        const cx = xAt(i), cy = yAt(p.e1rm);
        const isPR = i === bestIdx;
        const showLbl = i === 0 || i === pts.length - 1 || isPR;
        return `
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${isPR ? 4.2 : 2.8}" fill="${isPR ? '#d97706' : '#2563eb'}" stroke="var(--card)" stroke-width="1.5" />
          ${showLbl ? `<text x="${cx.toFixed(1)}" y="${H - 6}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65">${escapeHtml(p.date)}</text>` : ''}
          ${isPR ? `<text x="${cx.toFixed(1)}" y="${Math.max(11, cy - 7).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="700" fill="#d97706">PR ${fmtWeight(p.e1rm, unit)}</text>` : ''}
        `;
      }).join('')}
    </svg>`;
}

function openExerciseDetailModal(exId, asOverlay = false) {
  const ex = EX_MAP[exId]; if (!ex) return;
  const m = MUSCLE_MAP[ex.muscle] || MUSCLE_MAP.core, eq = EQUIP_MAP[ex.equipment] || EQUIP_MAP.bodyweight;
  const primaryList = Array.isArray(ex.primaryMuscles) && ex.primaryMuscles.length ? ex.primaryMuscles : [m.name];
  const secondaryList = Array.isArray(ex.secondaryMuscles) ? ex.secondaryMuscles : [];
  const guideObj = ex.guide || { setup: '維持核心穩定與關節自然對位。', concentric: '穩定發力至頂峰收縮停留 1 秒。', eccentric: '控制 2–3 秒慢放回起始位置。' };
  const mistakesList = Array.isArray(ex.mistakes) && ex.mistakes.length ? ex.mistakes : ['避免重量過重導致身體代償借力。', '維持穩定呼吸節奏切勿憋氣過久。'];
  const queueIds = state.queue.map(q => q.id), inQueue = queueIds.includes(ex.id);
  const isFav = state.favorites.includes(ex.id);
  const conflict = checkWholeSessionConflict(state.queue, ex, getAnchorExercise());
  const caution = !conflict ? checkSessionCaution(state.queue, ex) : null;
  const vId = resolveDefaultVariantId(ex.id);
  const stats = getExerciseHistoryStats(ex.id, vId);
  const prog = getProgressionRecommendation(ex.id, vId);
  const prefUnit = getPreferredUnit(ex.id, vId);
  const savedVars = getVariantsForExercise(ex.id);
  const cueNote = getExerciseNote(ex.id);
  const primaryZones = mapMuscleNamesToZones(primaryList);
  const secondaryZones = mapMuscleNamesToZones(secondaryList).filter(z => !primaryZones.includes(z));
  const viewMeta = getPoseViewMeta(ex.pose);
  const showDevPose = /[?&]dev=1\b/.test(location.search || '');
  const isCustomNoMedia = Boolean(ex.isCustom || !getMediaEntry(ex.id));
  let focusedZone = null;

  (asOverlay ? openOverlayModal : openModal)(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-4xl w-full max-h-[93vh] flex flex-col overflow-hidden shadow-2xl fade-in">
      <!-- Sticky Compact Header -->
      <div class="shrink-0 bg-[var(--card)] border-b border-[var(--border)] px-4 sm:px-5 py-3 flex items-start justify-between gap-2.5">
        <div class="min-w-0">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="px-2 py-0.5 rounded-md text-xs font-bold text-white" style="background:${m.color}">${m.name}</span>
            <span class="px-2 py-0.5 rounded-md text-xs font-semibold" style="background:color-mix(in srgb, ${eq.color} 14%, transparent); color:${eq.color}">${eq.name}</span>
            <span class="px-2 py-0.5 rounded-md text-xs border border-[var(--border)] text-[var(--muted-foreground)]">${ex.type === 'compound' ? '複合' : ex.type === 'power' ? '爆發' : ex.type === 'cardio' ? '心肺' : '孤立'} · ${escapeHtml(ex.difficulty || '自訂')}</span>
            ${ex.isCustom ? `<span class="px-2 py-0.5 rounded-md text-xs font-bold text-[#4f46e5]" style="background:color-mix(in srgb, #4f46e5 14%, transparent)">自訂</span>` : ''}
            ${stats.bestSet ? `<span class="px-2 py-0.5 rounded-md text-xs font-bold font-mono flex items-center gap-1" style="background:color-mix(in srgb, #d97706 14%, transparent); color:#d97706">${ic('trophy', 'w-3 h-3')}PR ${fmtWeight(stats.bestSet.effectiveLoadKg || stats.bestSet.weight, prefUnit)}${prefUnit}×${stats.bestSet.reps}</span>` : ''}
          </div>
          <h2 class="text-base sm:text-xl font-bold mt-1 tracking-tight leading-snug">${escapeHtml(ex.name)} <span class="text-xs sm:text-sm font-normal text-[var(--muted-foreground)]">${escapeHtml(ex.en)}</span></h2>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          ${!ex.isCustom ? `<button id="modal-compare-btn" title="與同肌群其他動作並排比較" class="px-2.5 py-2 rounded-xl border border-[var(--border)] hover:border-[var(--accent)] text-xs font-bold flex items-center gap-1 whitespace-nowrap">${ic('scale', 'w-3.5 h-3.5')}<span>比較同類</span></button>` : ''}
          <button id="modal-fav-btn" class="p-2 rounded-xl border border-[var(--border)] hover:bg-[var(--secondary)] ${isFav ? 'text-[#d97706]' : 'text-[var(--muted-foreground)]'}">${ic('star', 'w-4 h-4', isFav ? 'currentColor' : 'none')}</button>
          <button id="modal-close-btn" class="p-2 rounded-xl hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
      </div>

      <!-- Trainee-First Scroll Body -->
      <div class="flex-1 overflow-y-auto p-3.5 sm:p-5 space-y-4">
        ${conflict ? `
          <div class="p-3 rounded-xl border border-[#e11d48]/50 text-xs sm:text-sm flex items-start gap-2.5" style="background:color-mix(in srgb, #e11d48 8%, var(--card))">
            <span class="text-[#e11d48] mt-0.5 shrink-0">${ic('ban', 'w-4 h-4')}</span>
            <div><div class="font-bold text-[#e11d48]">${escapeHtml(conflict.title)}</div><p class="mt-0.5">${escapeHtml(conflict.reason)}</p></div>
          </div>
        ` : caution ? `
          <div class="p-3 rounded-xl border border-[#d97706]/50 text-xs flex items-center gap-2" style="background:color-mix(in srgb, #d97706 8%, var(--card))">
            <span class="text-[#d97706] shrink-0">${ic('alert', 'w-4 h-4')}</span><span class="font-semibold text-[#b45309]">${escapeHtml(caution)}</span>
          </div>
        ` : ''}

        ${isCustomNoMedia ? `
          <!-- Custom / Hevy-Imported Exercise Notice (No Media, No Generic Guide/Mistakes; Keep Anatomy & Pairings!) -->
          <section class="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4 flex items-start gap-3">
            <div class="w-10 h-10 rounded-xl shrink-0 flex items-center justify-center" style="background:color-mix(in srgb, ${m.color} 14%, var(--card)); color:${m.color}">${ic('dumbbell', 'w-5 h-5')}</div>
            <div class="min-w-0 space-y-1">
              <div class="text-xs sm:text-sm font-bold">自訂／匯入動作（沒有示範圖例）</div>
              <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">由於這是自訂或從外部匯入的動作，沒有內建示範圖例、動作提示與常見錯誤；下方仍完整標示目標肌群解剖圖與建議配搭動作。</p>
            </div>
          </section>
        ` : `
          <!-- 1. Hero Motion Stage (Immediately Visible First!) -->
          <section class="rounded-2xl border border-[var(--border)] pose-stage p-3 sm:p-4">
            ${(() => {
              const tpHtml = typeof renderTempoPillHTML === 'function' ? renderTempoPillHTML(ex) : '';
              const rightMeta = `<div class="flex items-center gap-1.5 flex-wrap justify-end">${tpHtml}<span class="font-mono text-[11px] text-[var(--muted-foreground)] truncate flex items-center gap-1">${ic('wind', 'w-3 h-3 text-[#059669]')}${escapeHtml(ex.breathing || '離心吸氣 · 用力呼氣')}</span></div>`;
              return renderMediaOrPoseStageHTML('live-pose', ex.id, ex.pose, getMediaEntry(ex.id) ? 'h-52 sm:h-64' : (viewMeta.hasAlt ? 'h-36 sm:h-48' : 'h-44 sm:h-52'), rightMeta);
            })()}
            ${showDevPose ? `
              <div class="mt-2 text-[10px]">
                <button id="toggle-pose-debug" class="text-[var(--muted-foreground)] hover:text-[var(--foreground)] font-mono">[DEV] 顯示 Pose 參數</button>
                <div id="pose-debug-panel" class="hidden mt-1 p-2 rounded bg-[var(--background)] border border-[var(--border)] font-mono text-[9px] leading-tight max-h-32 overflow-y-auto"></div>
              </div>
            ` : ''}
            <div class="grid grid-cols-3 gap-1.5 mt-2.5 pt-2.5 border-t border-[var(--border)]">
              <button data-phase="play" class="pose-phase-btn py-1.5 px-1 rounded-lg text-xs font-semibold text-white flex items-center justify-center gap-1 truncate" style="background:var(--accent)">${ic('pause', 'w-3 h-3')}暫停</button>
              <button data-phase="0" class="pose-phase-btn py-1.5 px-1 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] text-center truncate">1. 起始</button>
              <button data-phase="1" class="pose-phase-btn py-1.5 px-1 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] text-center truncate">2. 頂峰</button>
            </div>
          </section>

          <!-- 2. Core Execution Cues (Directly Under Animation for Instant Reference!) -->
          <section class="space-y-2">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-xs sm:text-sm font-bold flex items-center gap-1.5">${ic('target', 'w-4 h-4 text-[var(--accent)]')}動作要點（3 步驟）</h3>
              <span class="text-[11px] text-[var(--muted-foreground)]">點上方 1.起始 / 2.頂峰 可對照</span>
            </div>
            <div class="grid md:grid-cols-3 gap-2.5">
              ${[
                { idx: 0, title: '1. 起始位置', color: '#0284c7', text: guideObj.setup || '' },
                { idx: 1, title: '2. 用力發力（向心）', color: '#e11d48', text: guideObj.concentric || '' },
                { idx: 2, title: '3. 放鬆還原（離心）', color: '#059669', text: guideObj.eccentric || '' }
              ].map(g => `
                <div id="guide-card-${g.idx}" class="p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] space-y-1 transition-all" style="border-top: 3px solid ${g.color}">
                  <div class="text-xs font-bold" style="color:${g.color}">${g.title}</div>
                  <p class="text-xs sm:text-sm leading-relaxed">${escapeHtml(g.text)}</p>
                </div>`).join('')}
            </div>
          </section>

          <!-- 3. Common Mistakes & Fixes (Right After Cues!) -->
          <section class="p-3.5 sm:p-4 rounded-xl border border-[#e11d48]/35 space-y-2" style="background:color-mix(in srgb, #e11d48 5%, var(--background))">
            <div class="text-xs sm:text-sm font-bold text-[#e11d48] flex items-center gap-1.5">${ic('alert', 'w-4 h-4')}常見錯誤與修正（必讀 ${mistakesList.length} 點）</div>
            <ol class="space-y-1.5 text-xs sm:text-sm leading-relaxed">
              ${mistakesList.map((mk, idx) => `<li class="flex gap-2"><span class="w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5" style="background:#e11d48">${idx + 1}</span><span>${escapeHtml(mk)}</span></li>`).join('')}
            </ol>
          </section>
        `}

        <!-- 4. Target Muscle Anatomy Map -->
        <section class="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-3.5 sm:p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-bold">目標肌群解剖標示（點選點亮）</span>
            <span id="zone-focus-label" class="font-medium text-[var(--muted-foreground)]">自動標示前後分布</span>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${primaryList.map(pm => {
              const z = mapMuscleNamesToZones([pm])[0] || '';
              return `<button data-hl-zone="${z}" data-hl-name="${escapeHtml(pm)}" class="px-2.5 py-1 rounded-lg text-xs font-bold transition-transform hover:scale-105 cursor-pointer" style="background:color-mix(in srgb, #f43f5e 16%, transparent); color:#e11d48">${escapeHtml(pm)}</button>`;
            }).join('')}
            ${secondaryList.map(sm => {
              const z = mapMuscleNamesToZones([sm])[0] || '';
              return `<button data-hl-zone="${z}" data-hl-name="${escapeHtml(sm)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold transition-transform hover:scale-105 cursor-pointer" style="background:color-mix(in srgb, #f59e0b 16%, transparent); color:#b45309">${escapeHtml(sm)}</button>`;
            }).join('')}
          </div>
          <div id="detail-body-map" class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-2 max-w-md mx-auto">${renderAnatomicalBodyMap(primaryZones, secondaryZones, focusedZone, true)}</div>
          <div id="zone-reverse-bar" class="hidden p-2.5 rounded-xl bg-[var(--card)] border border-[var(--accent)]/40 flex items-center justify-between gap-2 text-xs"></div>
          <div class="flex items-center justify-center gap-4 text-xs text-[var(--muted-foreground)]">
            <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full" style="background:#f43f5e"></span>主要發力</span>
            <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full" style="background:#f59e0b"></span>次要協同</span>
            <span class="text-[11px]">（點擊部位可反查動作）</span>
          </div>
        </section>

        ${!isCardioEx(ex) ? `
          <!-- 4.5 Per-Exercise Personal Progression Curve (v10.0) -->
          <section class="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-3.5 sm:p-4 space-y-2">
            <div class="flex items-center justify-between gap-2 text-xs">
              <span class="font-bold flex items-center gap-1.5">${ic('trendingUp', 'w-4 h-4 text-[#2563eb]')}個人進步曲線（此動作）</span>
              <span class="text-[11px] text-[var(--muted-foreground)]">依歷史有效組自動計算</span>
            </div>
            <div class="rounded-xl bg-[var(--card)] border border-[var(--border)] p-2.5">${renderExerciseProgressSVG(ex.id, null, prefUnit)}</div>
          </section>
        ` : ''}

        <!-- 5. Personal Cue Note, Progression & Saved Machine Setups -->
        <section class="p-3.5 sm:p-4 rounded-2xl border border-[var(--border)] bg-[var(--background)] space-y-3">
          <div class="text-xs font-bold text-[var(--muted-foreground)] uppercase tracking-wider">我的紀錄、備忘口訣與場館器械</div>
          ${ex.energySystem ? `
            <div class="px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 text-[#0891b2]" style="background:color-mix(in srgb, #06b6d4 10%, var(--card)); border:1px solid color-mix(in srgb, #06b6d4 28%, transparent)">
              ${ic('activity', 'w-3.5 h-3.5 shrink-0')}<span>能量系統：${escapeHtml(ex.energySystem)}</span>
            </div>
          ` : ''}
          ${prog ? `
            <div class="p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs" style="border-color:color-mix(in srgb, ${prog.color} 40%, var(--border)); background:color-mix(in srgb, ${prog.color} 7%, var(--card))">
              <div class="flex items-center gap-2"><span style="color:${prog.color}">${ic('trendingUp', 'w-4 h-4')}</span><div><span class="font-bold" style="color:${prog.color}">${escapeHtml(prog.badge)}</span><span class="text-[var(--muted-foreground)] ml-1.5">${escapeHtml(prog.detail)}</span></div></div>
              <span class="font-mono text-[var(--muted-foreground)]">目標 ${prog.repRange[0]}–${prog.repRange[1]}${ex.unit}</span>
            </div>
          ` : ''}
          <div class="space-y-1.5">
            <div class="flex items-center justify-between gap-2 text-xs">
              <span class="font-bold flex items-center gap-1.5" style="color:var(--accent)">${ic('bookmark', 'w-3.5 h-3.5')}個人備忘口訣（常駐顯示於日誌）</span>
              <button id="modal-save-cue" class="px-2.5 py-1 rounded-lg text-white text-xs font-semibold" style="background:var(--accent)">儲存口訣</button>
            </div>
            <input id="modal-cue-input" type="text" value="${escapeHtml(cueNote)}" placeholder="例：手肘內收 45°、底端停頓 1 秒、肩胛下沉鎖定..." class="w-full px-3 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs" />
          </div>
          ${savedVars.length > 0 ? `
            <div class="space-y-1.5 pt-1 border-t border-[var(--border)]/60">
              <div class="text-xs font-bold flex items-center gap-1.5">${ic('sliders', 'w-3.5 h-3.5')}已儲存場館機型與調校（${savedVars.length}）</div>
              <div class="grid sm:grid-cols-2 gap-2">${savedVars.map(v => {
                const pSrc = typeof getResolvedPhotoURL === 'function' ? getResolvedPhotoURL(v.photo) : '';
                return `
                <div class="p-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs flex items-center gap-2">
                  ${pSrc ? `<img src="${escapeHtml(pSrc)}" alt="調校" class="w-9 h-9 rounded object-cover shrink-0 border border-[var(--border)]" />` : ''}
                  <div class="min-w-0">
                    <div class="font-bold truncate">${escapeHtml(v.brand)} · ${escapeHtml(v.gym)} <span class="font-mono" style="color:var(--accent)">(${v.unit})</span></div>
                    <div class="text-[var(--muted-foreground)] mt-0.5 truncate">${escapeHtml(formatVariantSpecs(v) || '未填寫格數')}</div>
                  </div>
                </div>`;
              }).join('')}
              </div>
            </div>
          ` : ''}
        </section>

        <!-- 6. Concept Pairings -->
        <section class="grid sm:grid-cols-3 gap-2.5 text-xs">
          ${[
            { title: '拮抗肌超級組', color: '#0284c7', ids: ex.concepts?.antagonist || [] },
            { title: '周圍穩定護關節', color: '#059669', ids: ex.concepts?.surrounding || [] },
            { title: '同肌群多角度', color: '#4f46e5', ids: ex.concepts?.multiAngle || [] }
          ].map(col => `
            <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2">
              <div class="font-bold" style="color:${col.color}">${col.title}</div>
              <div class="flex flex-wrap gap-1.5">${col.ids.map(id => EX_MAP[id]).filter(Boolean).map(cx => `<button data-quick-pair="${cx.id}" class="px-2 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-medium transition-colors">+ ${escapeHtml(cx.name)}</button>`).join('') || '<span class="text-[var(--muted-foreground)]">無</span>'}</div>
            </div>`).join('')}
        </section>
      </div>

      <!-- Sticky Bottom Action Bar (Always 1-Tap Accessible!) -->
      <div class="shrink-0 bg-[var(--card)] border-t border-[var(--border)] px-4 sm:px-5 py-3 flex items-center justify-between gap-2">
        <button id="modal-set-anchor" class="btn-ghost px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold">設為參考基準</button>
        <div class="flex items-center gap-2">
          ${inQueue ? `<span class="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[#059669] flex items-center gap-1" style="background:color-mix(in srgb, #059669 12%, transparent)">${ic('check', 'w-4 h-4')}已在課表中</span>`
            : conflict ? `<button id="modal-force-add" class="px-4 py-2 rounded-xl border border-[#e11d48] text-[#e11d48] text-xs sm:text-sm font-semibold">忽略限制強制加入</button>`
            : `<button id="modal-add-btn" class="px-5 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-sm" style="background:var(--accent)">${ic('plus', 'w-4 h-4')}加入今日訓練</button>`}
        </div>
      </div>
    </div>
  `);

  const anim = isCustomNoMedia ? { setPhase() {}, setPaused() {}, setViewMode() {} } : startMediaOrPoseAnim('live-pose-box', ex.id, ex.pose, ex.equipment, m.color, {
    altContainerId: viewMeta.hasAlt ? 'live-pose-alt-box' : null,
    viewMode: viewMeta.hasAlt ? 'dual' : 'primary'
  });
  if (!isCustomNoMedia && !getMediaEntry(ex.id)) bindPoseViewSwitcher('live-pose', ex.pose, anim);

  const mapBox = document.getElementById('detail-body-map');
  const lbl = document.getElementById('zone-focus-label');
  const revBar = document.getElementById('zone-reverse-bar');
  const focusOn = (zId, label) => {
    focusedZone = focusedZone === zId ? null : zId;
    if (mapBox) mapBox.innerHTML = renderAnatomicalBodyMap(primaryZones, secondaryZones, focusedZone, true);
    if (lbl) lbl.textContent = focusedZone ? `已點亮：${label || ZONE_META[focusedZone]?.name}` : '自動標示前後分布';
    if (revBar) {
      if (focusedZone && typeof getExercisesByAnatomyZone === 'function') {
        const res = getExercisesByAnatomyZone(focusedZone);
        const zName = ZONE_META[focusedZone]?.name || label || focusedZone;
        revBar.classList.remove('hidden');
        revBar.innerHTML = `
          <span class="min-w-0 truncate"><strong>${escapeHtml(zName)}</strong> · 主動 ${res.primary.length} · 協同 ${res.secondary.length}</span>
          <button type="button" id="zone-rev-open" class="px-2.5 py-1 rounded-lg text-white font-bold shrink-0 whitespace-nowrap" style="background:var(--accent)">查看所有動作 →</button>`;
        const openBtn = document.getElementById('zone-rev-open');
        if (openBtn) openBtn.onclick = () => openZoneExercisesModal(focusedZone, true);
      } else {
        revBar.classList.add('hidden');
      }
    }
    if (mapBox) mapBox.querySelectorAll('[data-zone]').forEach(el => el.onclick = () => focusOn(el.getAttribute('data-zone'), ZONE_META[el.getAttribute('data-zone')]?.name));
  };
  document.querySelectorAll('[data-hl-zone]').forEach(b => b.onclick = () => { if (b.dataset.hlZone) focusOn(b.dataset.hlZone, b.dataset.hlName); });
  if (mapBox) mapBox.querySelectorAll('[data-zone]').forEach(el => el.onclick = () => focusOn(el.getAttribute('data-zone'), ZONE_META[el.getAttribute('data-zone')]?.name));

  const cmpBtn = document.getElementById('modal-compare-btn');
  if (cmpBtn) cmpBtn.onclick = () => openCompareExercisesModal(ex.id, null, asOverlay);

  document.getElementById('modal-save-cue').onclick = () => {
    setExerciseNote(ex.id, document.getElementById('modal-cue-input').value);
    showToast('已儲存個人動作備忘口訣', 'success');
    render();
  };
  const dbgBtn = document.getElementById('toggle-pose-debug');
  const dbgPanel = document.getElementById('pose-debug-panel');
  if (dbgBtn && dbgPanel) {
    dbgBtn.onclick = () => {
      const show = dbgPanel.classList.toggle('hidden') === false;
      if (show) {
        const tpl = POSE_TEMPLATES[ex.pose] || {};
        const info = {
          pose: ex.pose,
          mode: tpl.mode || 'side',
          equip: tpl.equip,
          barPos: tpl.barPos,
          hasAlt: viewMeta.hasAlt,
          a: tpl.a,
          b: tpl.b,
          frames: tpl.frames ? tpl.frames.length : 0
        };
        dbgPanel.textContent = JSON.stringify(info, null, 1).slice(0, 800);
      }
    };
  }
  document.getElementById('modal-close-btn').onclick = closeModal;
  document.getElementById('modal-fav-btn').onclick = () => { toggleFavorite(ex.id); openExerciseDetailModal(ex.id); };
  const highlightGuide = (idx) => {
    [0, 1, 2].forEach(i => {
      const card = document.getElementById('guide-card-' + i);
      if (!card) return;
      card.style.boxShadow = i === idx ? '0 0 0 2px var(--accent)' : '';
      card.style.borderColor = i === idx ? 'var(--accent)' : '';
    });
  };
  let isPlaying = true;
  const playBtnEl = document.querySelector('.pose-phase-btn[data-phase="play"]');
  const setPlayBtnUI = (playing) => {
    if (!playBtnEl) return;
    playBtnEl.innerHTML = playing ? `${ic('pause', 'w-3 h-3')}暫停` : `${ic('play', 'w-3 h-3')}動態`;
    if (playing) {
      playBtnEl.className = 'pose-phase-btn py-1.5 px-1 rounded-lg text-xs font-semibold text-white flex items-center justify-center gap-1 text-center truncate';
      playBtnEl.style.background = 'var(--accent)';
    } else {
      playBtnEl.style.background = '';
      playBtnEl.className = 'pose-phase-btn py-1.5 px-1 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] flex items-center justify-center gap-1 text-center truncate';
    }
  };
  document.querySelectorAll('.pose-phase-btn').forEach(btn => {
    btn.onclick = () => {
      const ph = btn.dataset.phase;
      document.querySelectorAll('.pose-phase-btn').forEach(b => { b.style.background = ''; b.className = 'pose-phase-btn py-1.5 px-1 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] flex items-center justify-center gap-1 text-center truncate'; });
      if (ph === 'play') {
        if (isPlaying) {
          isPlaying = false;
          anim.setPaused(true);
          setPlayBtnUI(false);
        } else {
          isPlaying = true;
          anim.setPhase('play');
          highlightGuide(-1);
          setPlayBtnUI(true);
        }
      } else {
        isPlaying = false;
        setPlayBtnUI(false);
        btn.className = 'pose-phase-btn py-1.5 px-1 rounded-lg text-xs font-semibold text-white flex items-center justify-center gap-1 text-center truncate';
        btn.style.background = 'var(--accent)';
        anim.setPhase(Number(ph));
        highlightGuide(Number(ph));
      }
    };
  });
  document.getElementById('modal-set-anchor').onclick = () => { state.selectedAnchorId = ex.id; closeModal(); showToast(`已以「${ex.name}」為基準`); render(); };
  const addBtn = document.getElementById('modal-add-btn'); if (addBtn) addBtn.onclick = () => { closeModal(); addToQueue(ex.id); };
  const forceBtn = document.getElementById('modal-force-add'); if (forceBtn) forceBtn.onclick = () => { closeModal(); addToQueue(ex.id, true); };
  document.querySelectorAll('[data-quick-pair]').forEach(b => b.onclick = () => {
    const pairId = b.dataset.quickPair;
    closeModal();
    if (!state.queue.some(q => q.id === ex.id)) addToQueue(ex.id, true);
    addToQueue(pairId);
  });
}

function openDynamicWarmupModal(initialMode = 'full') {
  let wuMode = initialMode === 'quick' ? 'quick' : 'full';
  let wu = generateDynamicWarmup(wuMode);
  const WARMUP_MEDIA_MAP = {
    st_cat_cow: 'st_cat_cow', st_world_greatest: 'st_world_greatest',
    st_hip_flexor: 'st_hip_flexor_lunge', glute_bridge: 'bw_glute_bridge',
    st_soleus_calf: 'st_soleus_bent_calf', air_squat: 'bw_air_squat',
    st_open_book: 'st_open_book', st_wall_angel: 'st_wall_angel',
    band_pull_apart: 'band_pull_apart', st_wrist: 'st_wrist_flexor',
    bw_knee_pushup: 'bw_knee_pushup', st_thread_needle: 'st_thread_needle',
    st_child: 'st_child_pose', st_door_chest: 'st_door_chest',
    bw_tibialis_raise: 'bw_tibialis_raise', bw_scapular_pushup: 'bw_scapular_pushup',
    bw_prone_ytw: 'bw_prone_ytw', plyo_pogo_jump: 'plyo_pogo_jump',
    mach_a_skip: 'mach_a_skip', st_wall_calf_gastroc: 'st_wall_calf_gastroc',
    st_wall_bicep: 'st_wall_bicep', bird_dog: 'bw_bird_dog',
    cardio_jumping_jacks: 'cardio_jumping_jacks'
  };
  const WARMUP_PROP_MAP = {
    st_wall_angel: { block: null, band: 'st_band_dislocates', ball: null, gun: 'st_gun_trap' },
    st_soleus_calf: { block: null, band: 'st_band_ankle_dorsi', ball: null, gun: 'st_gun_calf' },
    st_hip_flexor: { block: 'st_block_supported_bridge', band: 'st_band_hip_distraction', ball: null, gun: 'st_gun_quad' },
    glute_bridge: { block: 'st_block_squeeze_bridge', band: null, ball: null, gun: 'st_gun_glute' },
    st_child: { block: null, band: 'st_band_lat_stretch', ball: null, gun: null },
    st_door_chest: { block: 'st_block_thoracic_fish', band: null, ball: 'st_ball_pec_minor', gun: 'st_gun_chest' },
    st_wall_bicep: { block: null, band: null, ball: 'st_ball_forearm', gun: 'st_gun_forearm' }
  };
  let origSteps = wu.steps.map(s => ({ ...s }));
  let activeProps = getEffectiveOwnedProps();
  const applyPropsToWarmup = () => {
    const pSet = new Set(activeProps);
    wu.steps = origSteps.map(orig => {
      const m = WARMUP_PROP_MAP[orig.pose];
      if (!m) return { ...orig, basePose: orig.pose };
      const chosenId = (pSet.has('gun') && m.gun) || (pSet.has('band') && m.band) || (pSet.has('block') && m.block) || (pSet.has('ball') && m.ball);
      if (chosenId && STRETCH_MAP[chosenId]) {
        const st = STRETCH_MAP[chosenId];
        return { name: st.name, sec: st.prop === 'gun' ? 30 : orig.sec, pose: st.id, eq: 'bodyweight', cue: st.cues[0], basePose: orig.pose, prop: st.prop };
      }
      return { ...orig, basePose: orig.pose };
    });
    if (pSet.has('gun') && !wu.steps.some(s => s.prop === 'gun')) {
      const isLower = /腿|臀|下肢|深蹲|硬舉|跑/.test(wu.focus || '');
      const gunId = isLower ? 'st_gun_quad' : 'st_gun_chest';
      const st = STRETCH_MAP[gunId];
      if (st) wu.steps.unshift({ name: st.name, sec: 30, pose: st.id, eq: 'bodyweight', cue: st.cues[0], basePose: st.id, prop: 'gun' });
    }
  };
  applyPropsToWarmup();

  let stepIdx = 0;
  let remSec = wu.steps[0]?.sec || 45;
  let running = true;
  requestWakeLock();

  function renderStep() {
    const cur = wu.steps[stepIdx];
    const totalSteps = wu.steps.length;
    const wuVm = getPoseViewMeta(cur.pose);
    const wuMediaId = WARMUP_MEDIA_MAP[cur.pose] || cur.pose;
    const propMap = WARMUP_PROP_MAP[cur.basePose] || {};
    const swapBtns = [];
    if (cur.prop) swapBtns.push({ target: 'base', prop: 'none', label: '改徒手', color: '#475569' });
    ['gun', 'band', 'block', 'ball'].forEach(p => {
      const tid = propMap[p];
      if (tid && STRETCH_MAP[tid] && cur.pose !== tid) {
        const pm = STRETCH_PROP_MAP[p];
        swapBtns.push({ target: tid, prop: p, label: `換${pm.short}${p === 'gun' ? '20秒喚醒' : '加強'}`, color: pm.color });
      }
    });
    const canRamp = wu.firstQIdx >= 0 && wu.firstEx && wu.firstWorkKg > 0;
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto p-5 shadow-2xl fade-in space-y-3">
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="px-2 py-1 rounded-md text-xs font-bold text-white bg-[#0d9488]">RAMP ${wu.totalMin} 分鐘暖身</span>
              <div class="inline-flex rounded-lg border border-[var(--border)] overflow-hidden text-xs font-bold">
                <button data-wu-mode="quick" class="px-2.5 py-1.5 ${wuMode === 'quick' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${wuMode === 'quick' ? 'background:var(--accent)' : ''}">3分快熱</button>
                <button data-wu-mode="full" class="px-2.5 py-1.5 ${wuMode === 'full' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${wuMode === 'full' ? 'background:var(--accent)' : ''}">6分完整</button>
              </div>
            </div>
            <h2 class="text-base font-bold mt-1">${escapeHtml(wu.focus)}</h2>
            <p class="text-[11px] text-[var(--muted-foreground)]">升溫 → 動態活動度與穩定肌喚醒 → 銜接第一主項漸進熱身組</p>
          </div>
          <button id="wu-close" class="p-2 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>

        <div class="flex items-center gap-1.5 flex-wrap text-xs">
          <span class="text-[var(--muted-foreground)] font-semibold">手邊有：</span>
          ${STRETCH_PROPS.filter(p => p.id !== 'roller' && p.id !== 'scraper').map(p => {
            const on = activeProps.includes(p.id);
            return `<button data-wu-prop="${p.id}" class="px-2.5 py-1.5 rounded-full border font-semibold transition-all ${on ? 'text-white' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)]'}" style="${on ? `background:${p.color}; border-color:${p.color}` : ''}">${p.name}</button>`;
          }).join('')}
        </div>

        <div class="flex gap-1">
          ${wu.steps.map((st, i) => `<button data-wu-step="${i}" class="flex-1 h-1.5 rounded-full transition-all" style="background:${i < stepIdx ? '#10b981' : i === stepIdx ? 'var(--accent)' : 'var(--border)'}" title="${escapeHtml(st.name)}"></button>`).join('')}
        </div>

        <div class="rounded-xl pose-stage border border-[var(--border)] p-2.5 sm:p-3">
          ${renderMediaOrPoseStageHTML('wu-pose', wuMediaId, cur.pose, getMediaEntry(wuMediaId) ? 'h-48 sm:h-56' : (wuVm.hasAlt ? 'h-32 sm:h-40' : 'h-44'))}
        </div>

        <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="text-sm font-bold">${stepIdx + 1}/${totalSteps}. ${escapeHtml(cur.name)}</span>
            <span id="wu-timer" class="px-2.5 py-0.5 rounded-lg font-mono text-sm font-bold text-white shrink-0" style="background:var(--accent)">${remSec}s</span>
          </div>
          <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(cur.cue)}</p>
          ${swapBtns.length ? `
            <div class="flex items-center gap-1.5 flex-wrap pt-1">
              ${swapBtns.map(sb => `<button data-wu-swap="${sb.target}" data-wu-swap-prop="${sb.prop}" class="px-2 py-0.5 rounded-lg text-[11px] font-semibold border transition-colors" style="border-color:${sb.color}; color:${sb.color}">${sb.label}</button>`).join('')}
            </div>
          ` : ''}
        </div>

        <div class="grid grid-cols-3 gap-2">
          <button id="wu-prev" class="py-2 rounded-xl border border-[var(--border)] text-xs font-semibold ${stepIdx === 0 ? 'opacity-40' : 'hover:border-[var(--accent)]'}" ${stepIdx === 0 ? 'disabled' : ''}>上一步</button>
          <button id="wu-toggle" class="py-2 rounded-xl border border-[var(--border)] bg-[var(--secondary)] text-xs font-bold">${running ? '暫停計時' : '繼續計時'}</button>
          ${stepIdx < totalSteps - 1
            ? `<button id="wu-next" class="py-2 rounded-xl text-white text-xs font-bold" style="background:var(--accent)">下一步</button>`
            : `<button id="wu-finish" class="py-2 rounded-xl text-white text-xs font-bold bg-[#059669]">完成暖身</button>`}
        </div>
        ${canRamp ? `
          <button id="wu-ramp-start" class="w-full py-2.5 rounded-xl text-xs font-bold border text-[var(--accent)] hover:bg-[var(--secondary)] transition-all" style="border-color:var(--accent)">
            完成暖身 ＋ 自動為「${escapeHtml(wu.firstEx.name)}」插入漸進熱身組並開練 ▶
          </button>
        ` : ''}
      </div>
    `);
    document.querySelectorAll('[data-wu-mode]').forEach(b => b.onclick = () => {
      wuMode = b.dataset.wuMode;
      wu = generateDynamicWarmup(wuMode);
      origSteps = wu.steps.map(s => ({ ...s }));
      applyPropsToWarmup();
      stepIdx = 0;
      remSec = wu.steps[0]?.sec || 45;
      renderStep();
    });
    document.querySelectorAll('[data-wu-prop]').forEach(b => b.onclick = () => {
      activeProps = toggleOwnedProp(b.dataset.wuProp);
      applyPropsToWarmup();
      renderStep();
    });
    document.querySelectorAll('[data-wu-swap]').forEach(b => b.onclick = () => {
      const target = b.dataset.wuSwap;
      const p = b.dataset.wuSwapProp;
      if (target === 'base') {
        wu.steps[stepIdx] = { ...origSteps[stepIdx], basePose: origSteps[stepIdx].pose };
      } else if (STRETCH_MAP[target]) {
        const st = STRETCH_MAP[target];
        wu.steps[stepIdx] = { name: st.name, sec: p === 'gun' ? 30 : origSteps[stepIdx].sec, pose: st.id, eq: 'bodyweight', cue: st.cues[0], basePose: origSteps[stepIdx].pose, prop: st.prop };
        rememberOwnedProp(p);
        activeProps = getEffectiveOwnedProps();
        showToast(`已切換為${STRETCH_PROP_MAP[p]?.name || ''}加強版（下次自動記憶）`, 'success');
      }
      renderStep();
    });
    const wuAnim = startMediaOrPoseAnim('wu-pose-box', wuMediaId, cur.pose, cur.eq, '#0d9488', {
      altContainerId: wuVm.hasAlt ? 'wu-pose-alt-box' : null,
      viewMode: wuVm.hasAlt ? 'dual' : 'primary'
    });
    if (!getMediaEntry(wuMediaId)) bindPoseViewSwitcher('wu-pose', cur.pose, wuAnim);
    if (state.timerInterval) clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      const el = document.getElementById('wu-timer');
      if (!el) { clearInterval(state.timerInterval); state.timerInterval = null; return; }
      if (!running) return;
      remSec--;
      if (remSec > 0 && remSec <= 3) playCountdownBeep(false);
      if (remSec <= 0) {
        playCountdownBeep(true);
        if (stepIdx < totalSteps - 1) { stepIdx++; remSec = wu.steps[stepIdx].sec; renderStep(); }
        else { clearInterval(state.timerInterval); state.timerInterval = null; completeDynamicWarmup(wu.focus); startWorkoutClock(true); closeModal(); showToast(`已完成 ${wu.totalMin} 分鐘 RAMP 暖身！訓練計時已自動啟動`, 'success'); render(); }
      } else {
        el.textContent = remSec + 's';
      }
    }, 1000);

    document.getElementById('wu-close').onclick = closeModal;
    document.querySelectorAll('[data-wu-step]').forEach(b => b.onclick = () => { stepIdx = Number(b.dataset.wuStep); remSec = wu.steps[stepIdx].sec; renderStep(); });
    const prevBtn = document.getElementById('wu-prev');
    if (prevBtn) prevBtn.onclick = () => { if (stepIdx > 0) { stepIdx--; remSec = wu.steps[stepIdx].sec; renderStep(); } };
    document.getElementById('wu-toggle').onclick = () => { running = !running; document.getElementById('wu-toggle').textContent = running ? '暫停計時' : '繼續計時'; };
    const nextBtn = document.getElementById('wu-next');
    if (nextBtn) nextBtn.onclick = () => { stepIdx++; remSec = wu.steps[stepIdx].sec; renderStep(); };
    const finBtn = document.getElementById('wu-finish');
    if (finBtn) finBtn.onclick = () => { playCountdownBeep(true); completeDynamicWarmup(wu.focus); startWorkoutClock(true); closeModal(); showToast(`已完成 ${wu.totalMin} 分鐘 RAMP 暖身！訓練計時已開始`, 'success'); render(); };
    const rampBtn = document.getElementById('wu-ramp-start');
    if (rampBtn && canRamp) rampBtn.onclick = () => {
      playCountdownBeep(true);
      completeDynamicWarmup(wu.focus);
      const q0 = state.queue[wu.firstQIdx];
      if (q0 && !q0.sets.some(s => s.type === 'W')) {
        const wSets = buildWarmupSets(wu.firstWorkKg, q0.weightUnit || 'kg');
        q0.sets = [...wSets, ...q0.sets];
      }
      startWorkoutClock(true);
      closeModal();
      showToast(`暖身完成！已為「${wu.firstEx.name}」插入漸進熱身組並開始計時`, 'success');
      render();
    };
  }
  renderStep();
}

function openQuickBackfillModal(dateISO) {
  const targetDate = dateISO || formatDateISO(new Date());
  const selected = new Set();
  let dur = 40;
  let feel = 'moderate';
  let note = '';
  const muscleChoices = [
    { id: 'chest', label: '胸部', color: '#e11d48' },
    { id: 'back', label: '背部', color: '#2563eb' },
    { id: 'shoulders', label: '肩部', color: '#d97706' },
    { id: 'arms', label: '手臂', color: '#7c3aed' },
    { id: 'legs', label: '腿與臀', color: '#059669' },
    { id: 'core', label: '核心', color: '#0d9488' },
    { id: 'cardio', label: '心肺有氧', color: '#06b6d4' },
    { id: 'power', label: '爆發力', color: '#f97316' }
  ];
  function renderQuickModal() {
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full p-5 shadow-2xl fade-in space-y-4">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="px-2 py-0.5 rounded-md text-xs font-bold text-white" style="background:var(--accent)">30 秒混合快速補錄</span>
            <h2 class="text-base font-bold mt-1">補記 ${escapeHtml(targetDate)} 訓練</h2>
            <p class="text-xs text-[var(--muted-foreground)]">不用分類推拉日！直接多選當天練到的部位即可自動更新恢復度與推薦</p>
          </div>
          <button id="qbf-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="space-y-1.5">
          <div class="text-xs font-bold">1. 當天練了哪些部位（可複選）</div>
          <div class="grid grid-cols-4 gap-1.5">
            ${muscleChoices.map(m => {
              const on = selected.has(m.id);
              return `<button data-qbf-m="${m.id}" class="py-2 px-1 rounded-xl text-xs font-bold border transition-all text-center ${on ? 'text-white shadow-sm' : 'bg-[var(--background)] border-[var(--border)]'}" style="${on ? `background:${m.color}; border-color:${m.color}` : ''}">${m.label}</button>`;
            }).join('')}
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3 text-xs">
          <div class="space-y-1.5">
            <div class="font-bold">2. 約練多久</div>
            <div class="grid grid-cols-4 gap-1">
              ${[20, 30, 45, 60].map(d => `<button data-qbf-dur="${d}" class="py-1.5 rounded-lg border font-mono font-bold ${dur === d ? 'text-white' : 'bg-[var(--background)] border-[var(--border)]'}" style="${dur === d ? 'background:var(--accent); border-color:var(--accent)' : ''}">${d}分</button>`).join('')}
            </div>
          </div>
          <div class="space-y-1.5">
            <div class="font-bold">3. 整體體感</div>
            <div class="grid grid-cols-3 gap-1">
              ${[{ id: 'easy', l: '輕鬆', c: '#059669' }, { id: 'moderate', l: '剛好', c: '#2563eb' }, { id: 'hard', l: '高強度', c: '#e11d48' }].map(f => `<button data-qbf-feel="${f.id}" class="py-1.5 rounded-lg border font-bold ${feel === f.id ? 'text-white' : 'bg-[var(--background)] border-[var(--border)]'}" style="${feel === f.id ? `background:${f.c}; border-color:${f.c}` : ''}">${f.l}</button>`).join('')}
            </div>
          </div>
        </div>
        <input id="qbf-note" type="text" value="${escapeHtml(note)}" placeholder="備忘（選填，例：胸背超級組＋跑步 20 分）" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs" />
        <div class="space-y-2 pt-1">
          <button id="qbf-save" class="w-full py-2.5 rounded-xl text-white text-sm font-bold ${selected.size === 0 ? 'opacity-45' : ''}" style="background:#059669">立即入帳（已選 ${selected.size} 部位）</button>
          <button id="qbf-advanced" class="w-full py-2 rounded-xl border border-[var(--border)] text-xs font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)]">改用進階逐組補錄（填寫詳細動作與重量）</button>
        </div>
      </div>
    `);
    document.getElementById('qbf-close').onclick = closeModal;
    document.querySelectorAll('[data-qbf-m]').forEach(b => b.onclick = () => {
      const m = b.dataset.qbfM;
      if (selected.has(m)) selected.delete(m); else selected.add(m);
      note = document.getElementById('qbf-note')?.value || note;
      renderQuickModal();
    });
    document.querySelectorAll('[data-qbf-dur]').forEach(b => b.onclick = () => { dur = Number(b.dataset.qbfDur); note = document.getElementById('qbf-note')?.value || note; renderQuickModal(); });
    document.querySelectorAll('[data-qbf-feel]').forEach(b => b.onclick = () => { feel = b.dataset.qbfFeel; note = document.getElementById('qbf-note')?.value || note; renderQuickModal(); });
    document.getElementById('qbf-save').onclick = () => {
      if (selected.size === 0) { showToast('請先點選至少 1 個訓練部位', 'error'); return; }
      note = document.getElementById('qbf-note')?.value || '';
      quickLogMixedWorkout({ dateISO: targetDate, muscles: [...selected], durationMin: dur, feel, note });
      closeModal();
      showToast(`已快速補錄 ${targetDate} 混合訓練，恢復熱力圖與推薦已同步更新`, 'success');
      render();
    };
    document.getElementById('qbf-advanced').onclick = () => { closeModal(); startBackfillMode(targetDate); };
  }
  renderQuickModal();
}

function openEditHistoryModal(logId) {
  const idx = (state.history || []).findIndex(h => h.id === logId);
  if (idx < 0) return;
  const orig = state.history[idx];
  const draft = JSON.parse(JSON.stringify(orig));
  if (!Array.isArray(draft.items)) draft.items = [];

  function draw() {
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl fade-in">
        <div class="shrink-0 px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between gap-2">
          <div>
            <h2 class="text-base font-bold flex items-center gap-1.5">${ic('edit', 'w-4 h-4 text-[var(--accent)]')}編輯歷史訓練紀錄</h2>
            <p class="text-xs text-[var(--muted-foreground)] mt-0.5">修正組數、重量、下數、日期或備註，儲存後自動重算容量與 PR</p>
          </div>
          <button id="eh-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>

        <div class="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-xs">
          <div class="grid sm:grid-cols-3 gap-2.5">
            <label class="space-y-1">
              <span class="font-semibold text-[var(--muted-foreground)]">訓練日期</span>
              <input id="eh-date" type="date" value="${escapeHtml(draft.date || '')}" class="w-full px-2.5 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" />
            </label>
            <label class="space-y-1">
              <span class="font-semibold text-[var(--muted-foreground)]">時長（分鐘）</span>
              <input id="eh-dur" type="number" min="1" max="300" value="${Number(draft.durationMin) || 45}" class="w-full px-2.5 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" />
            </label>
            <label class="space-y-1">
              <span class="font-semibold text-[var(--muted-foreground)]">場館／分店</span>
              <input id="eh-gym" type="text" value="${escapeHtml(draft.gym || '')}" placeholder="例：24/7 灣仔分店" class="w-full px-2.5 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)]" />
            </label>
          </div>
          <label class="block space-y-1">
            <span class="font-semibold text-[var(--muted-foreground)]">訓練備註</span>
            <input id="eh-note" type="text" value="${escapeHtml(draft.note || '')}" placeholder="選填備註..." class="w-full px-2.5 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)]" />
          </label>

          <div class="space-y-3">
            ${draft.items.map((it, iIdx) => {
              const ex = EX_MAP[it.id];
              const isCardio = isCardioEx(ex);
              const u = it.weightUnit || 'kg';
              return `
                <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-bold text-sm truncate">${iIdx + 1}. ${escapeHtml(ex?.name || it.customName || it.id)} ${isCardio ? '<span class="text-[10px] px-1.5 py-0.5 rounded bg-[#06b6d4]/15 text-[#0891b2]">有氧</span>' : ''}</span>
                    <div class="flex items-center gap-1.5 shrink-0">
                      <button data-eh-add-set="${iIdx}" class="btn-ghost px-2 py-1 rounded-lg text-[11px] font-semibold">+ 加組</button>
                      <button data-eh-del-ex="${iIdx}" class="px-2 py-1 rounded-lg border border-[#e11d48]/40 text-[#e11d48] text-[11px] font-semibold">移除</button>
                    </div>
                  </div>
                  <div class="space-y-1.5">
                    ${(it.sets || []).map((s, sIdx) => isCardio ? `
                      <div class="grid grid-cols-12 gap-1.5 items-center">
                        <div class="col-span-5">
                          <select data-eh-zone="${iIdx}:${sIdx}" class="w-full h-8 px-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-mono font-semibold">
                            ${[1, 2, 3, 4, 5].map(z => `<option value="${z}" ${(Number(s.zone) || ex?.defaultZone || 2) === z ? 'selected' : ''}>Zone ${z}</option>`).join('')}
                          </select>
                        </div>
                        <div class="col-span-5">
                          <div class="relative">
                            <input data-eh-r="${iIdx}:${sIdx}" type="number" step="1" min="1" value="${Number(s.reps) || 20}" placeholder="分鐘" class="w-full h-8 px-2 pr-7 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-center" />
                            <span class="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-[var(--muted-foreground)]">分</span>
                          </div>
                        </div>
                        <div class="col-span-2 flex justify-end">
                          <button data-eh-del-set="${iIdx}:${sIdx}" class="p-1.5 rounded-lg text-[var(--muted-foreground)] hover:text-[#e11d48]">${ic('trash', 'w-3.5 h-3.5')}</button>
                        </div>
                      </div>
                    ` : `
                      <div class="grid grid-cols-12 gap-1.5 items-center">
                        <div class="col-span-2">
                          <select data-eh-type="${iIdx}:${sIdx}" class="w-full h-8 px-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-mono font-bold">
                            ${['N', 'W', 'D', 'F'].map(t => `<option value="${t}" ${(s.type || 'N') === t ? 'selected' : ''}>${t === 'N' ? '正式' : t}</option>`).join('')}
                          </select>
                        </div>
                        <div class="col-span-4">
                          <input data-eh-w="${iIdx}:${sIdx}" type="number" step="0.5" min="0" value="${Number(s.weight) || 0}" placeholder="${u}" class="w-full h-8 px-2 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-center" />
                        </div>
                        <div class="col-span-4">
                          <input data-eh-r="${iIdx}:${sIdx}" type="number" step="1" min="0" value="${Number(s.reps) || 0}" placeholder="下數" class="w-full h-8 px-2 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-center" />
                        </div>
                        <div class="col-span-2 flex justify-end">
                          <button data-eh-del-set="${iIdx}:${sIdx}" class="p-1.5 rounded-lg text-[var(--muted-foreground)] hover:text-[#e11d48]">${ic('trash', 'w-3.5 h-3.5')}</button>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>`;
            }).join('')}
          </div>

          <div class="p-3 rounded-xl border border-dashed border-[var(--border)] bg-[var(--background)]/60 space-y-2">
            <div class="text-[11px] font-bold text-[var(--muted-foreground)]">+ 補加漏記動作</div>
            <div class="flex items-center gap-2">
              <select id="eh-add-ex-sel" class="flex-1 h-9 px-2.5 rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs">
                <option value="">選擇要補加的動作...</option>
                ${EXERCISES.map(e => `<option value="${e.id}">${escapeHtml(e.name)} (${MUSCLE_MAP[e.muscle]?.name || e.muscle})</option>`).join('')}
              </select>
              <button id="eh-add-ex-btn" class="px-3 h-9 rounded-xl text-white text-xs font-bold shrink-0" style="background:var(--accent)">+ 加入</button>
            </div>
          </div>
        </div>

        <div class="shrink-0 px-5 py-3 border-t border-[var(--border)] flex items-center justify-end gap-2">
          <button id="eh-cancel" class="btn-ghost px-4 py-2 rounded-xl text-xs font-semibold">取消</button>
          <button id="eh-save" class="px-5 py-2 rounded-xl text-white text-xs font-bold" style="background:var(--accent)">儲存修改</button>
        </div>
      </div>
    `);

    const syncFields = () => {
      draft.date = document.getElementById('eh-date')?.value || draft.date;
      draft.durationMin = Math.max(1, Number(document.getElementById('eh-dur')?.value) || 45);
      draft.gym = (document.getElementById('eh-gym')?.value || '').trim();
      draft.note = (document.getElementById('eh-note')?.value || '').trim();
      document.querySelectorAll('[data-eh-type]').forEach(el => {
        const [i, s] = el.dataset.ehType.split(':').map(Number);
        if (draft.items[i]?.sets?.[s]) draft.items[i].sets[s].type = el.value;
      });
      document.querySelectorAll('[data-eh-zone]').forEach(el => {
        const [i, s] = el.dataset.ehZone.split(':').map(Number);
        if (draft.items[i]?.sets?.[s]) draft.items[i].sets[s].zone = Number(el.value) || 2;
      });
      document.querySelectorAll('[data-eh-w]').forEach(el => {
        const [i, s] = el.dataset.ehW.split(':').map(Number);
        if (draft.items[i]?.sets?.[s]) {
          const ex = EX_MAP[draft.items[i].id];
          const allowNeg = isBodyweightLoadEx(ex);
          const v = Number(el.value) || 0;
          draft.items[i].sets[s].weight = allowNeg ? v : Math.max(0, v);
        }
      });
      document.querySelectorAll('[data-eh-r]').forEach(el => {
        const [i, s] = el.dataset.ehR.split(':').map(Number);
        if (draft.items[i]?.sets?.[s]) draft.items[i].sets[s].reps = Math.max(0, Number(el.value) || 0);
      });
    };

    document.getElementById('eh-close').onclick = closeModal;
    document.getElementById('eh-cancel').onclick = closeModal;
    document.getElementById('eh-add-ex-btn').onclick = () => {
      syncFields();
      const exId = document.getElementById('eh-add-ex-sel')?.value;
      if (!exId || !EX_MAP[exId]) { showToast('請先選擇要補加的動作', 'error'); return; }
      const ex = EX_MAP[exId];
      const isC = isCardioEx(ex);
      draft.items.push({
        id: ex.id, variantId: null, variantLabel: '', weightUnit: state.volumeUnit || 'kg',
        sets: isC
          ? [{ weight: 0, reps: 20, unit: '分', zone: ex.defaultZone || 2, type: 'N', done: true }]
          : [{ weight: 0, reps: 10, unit: ex.unit || '下', type: 'N', done: true }, { weight: 0, reps: 10, unit: ex.unit || '下', type: 'N', done: true }, { weight: 0, reps: 10, unit: ex.unit || '下', type: 'N', done: true }]
      });
      draw();
    };
    document.querySelectorAll('[data-eh-add-set]').forEach(b => b.onclick = () => {
      syncFields();
      const i = Number(b.dataset.ehAddSet);
      const ex = EX_MAP[draft.items[i]?.id];
      const isC = isCardioEx(ex);
      const sets = draft.items[i].sets || (draft.items[i].sets = []);
      const last = sets[sets.length - 1] || (isC ? { weight: 0, reps: 20, unit: '分', zone: ex?.defaultZone || 2, type: 'N' } : { weight: 0, reps: 10, type: 'N', unit: '下' });
      sets.push({ ...last, done: true });
      draw();
    });
    document.querySelectorAll('[data-eh-del-set]').forEach(b => b.onclick = () => {
      syncFields();
      const [i, s] = b.dataset.ehDelSet.split(':').map(Number);
      draft.items[i].sets.splice(s, 1);
      draw();
    });
    document.querySelectorAll('[data-eh-del-ex]').forEach(b => b.onclick = () => {
      syncFields();
      draft.items.splice(Number(b.dataset.ehDelEx), 1);
      draw();
    });
    document.getElementById('eh-save').onclick = () => {
      syncFields();
      draft.items = draft.items.filter(it => (it.sets || []).length > 0);
      if (draft.items.length === 0) {
        showToast('至少需保留 1 個動作與 1 組紀錄（如需移除請使用刪除紀錄按鈕）', 'error');
        return;
      }
      if (draft.date && draft.date !== orig.date) {
        draft.completedAt = parseLocalISO(draft.date).getTime();
      }
      let totalSets = 0, effectiveSets = 0, totalVolume = 0, cardioMins = 0;
      const mSet = new Set();
      draft.items.forEach(it => {
        const ex = EX_MAP[it.id];
        if (ex?.muscle) mSet.add(ex.muscle);
        const isC = isCardioEx(ex);
        (it.sets || []).forEach(s => {
          totalSets++;
          if (isC) { cardioMins += Number(s.reps) || 0; }
          else {
            if (isEffectiveSet(s)) effectiveSets++;
            if (it.weightUnit !== 'pin' && s.type !== 'W') {
              const load = getEffectiveSetLoadKg(ex || { equipment: 'dumbbell' }, s, it.weightUnit, draft.date);
              if (load > 0 && (Number(s.reps) || 0) > 0 && s.unit !== '秒' && s.unit !== '分') totalVolume += load * (Number(s.reps) || 0);
            }
          }
        });
      });
      draft.totalSets = totalSets;
      draft.effectiveSets = effectiveSets;
      draft.totalVolume = Math.round(totalVolume);
      draft.cardioMins = Math.round(cardioMins);
      if (mSet.size > 0) draft.muscles = [...mSet];
      state.history[idx] = draft;
      state.history.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
      savePersisted();
      closeModal();
      showToast('已更新歷史訓練紀錄並重算統計', 'success');
      render();
    };
  }
  draw();
}

function openSaveCustomTemplateModal() {
  if (!state.queue || state.queue.length === 0) { showToast('請先加入動作再存為常用課表', 'error'); return; }
  const defName = `我的課表（${state.queue.slice(0, 2).map(q => EX_MAP[q.id]?.name || '').filter(Boolean).join('＋')}）`;
  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-sm w-full p-5 shadow-2xl fade-in space-y-4">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-base font-bold">存為我的常用課表</h2>
        <button id="sct-close" class="p-1 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <p class="text-xs text-[var(--muted-foreground)]">將目前隊列中的 ${state.queue.length} 個動作存成個人常用模板，下次於「排程 → 課表庫」可一鍵載入。</p>
      <input id="sct-name" type="text" value="${escapeHtml(defName)}" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] text-sm font-semibold" />
      <div class="flex justify-end gap-2">
        <button id="sct-cancel" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold">取消</button>
        <button id="sct-save" class="px-4 py-2 rounded-xl text-white text-xs font-bold" style="background:var(--accent)">儲存課表</button>
      </div>
    </div>
  `);
  document.getElementById('sct-close').onclick = closeModal;
  document.getElementById('sct-cancel').onclick = closeModal;
  document.getElementById('sct-save').onclick = () => {
    const nm = document.getElementById('sct-name')?.value?.trim();
    if (!nm) { showToast('請輸入課表名稱', 'error'); return; }
    const res = saveQueueAsCustomTemplate(nm);
    if (res?.error === 'LIMIT') {
      showToast(`常用課表已達上限（${res.max} 個），請先刪除舊模版`, 'error');
      return;
    }
    closeModal();
    showToast(`已儲存常用課表「${nm}」（${(state.customTemplates || []).length}/${typeof MAX_CUSTOM_TEMPLATES !== 'undefined' ? MAX_CUSTOM_TEMPLATES : 20}）`, 'success');
    render();
  };
}

function openHealthImportModal(initialTab = 'file') {
  let tab = initialTab;
  let parsed = null;
  function renderHealthModal(rawTxt = '', errMsg = '') {
    const baseUrl = (typeof window !== 'undefined' && window.location && window.location.protocol.startsWith('http'))
      ? (window.location.origin + window.location.pathname)
      : 'https://你的網址/growlab/';
    const shortcutSample = `${baseUrl}?health=steps:14200,rhr:56,bp:118/76,bw:72.4,age:${state.hrProfile?.age || 30}`;
    const snap = getLatestHealthSnapshot();
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl fade-in">
        <div class="sticky top-0 z-10 bg-[var(--card)]/95 backdrop-blur border-b border-[var(--border)] px-5 py-4 flex items-center justify-between gap-2">
          <div>
            <div class="text-xs font-bold uppercase tracking-wider text-[#0d9488]">APPLE HEALTH · GARMIN · SHORTCUTS</div>
            <h2 class="text-base sm:text-lg font-bold mt-0.5">同步 iOS 健康 / Garmin 生理數據</h2>
          </div>
          <button id="hl-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="p-5 space-y-4">
          <div class="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs">
            ${[
              { id: 'file', label: '檔案匯入' },
              { id: 'shortcut', label: 'iPhone 捷徑' },
              { id: 'manual', label: '手動快記' }
            ].map(t => `<button data-hl-tab="${t.id}" class="py-1.5 rounded-lg font-bold transition-all ${tab === t.id ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm border border-[var(--border)]' : 'text-[var(--muted-foreground)]'}">${t.label}</button>`).join('')}
          </div>

          ${tab === 'file' ? `
            <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs space-y-1 text-[var(--muted-foreground)]">
              <div class="font-bold text-[var(--foreground)]">支援格式（100% 本機離線解析，不上傳雲端）</div>
              <p>· <strong>Apple 健康</strong>：匯出之 <code>export.xml</code> 或 Health Auto Export 的 CSV／JSON（自動讀年齡、步數、靜息心率、血壓、體重體脂）</p>
              <p>· <strong>Garmin Connect</strong>：網頁版匯出之每日健康／活動 CSV（步數、靜息心率、平均心率）</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <label class="px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold cursor-pointer flex items-center gap-1.5 hover:opacity-90" style="background:#0d9488">${ic('upload', 'w-4 h-4')}選擇 XML / CSV / JSON 檔案<input id="hl-file-in" type="file" accept=".xml,.csv,.json,.txt" class="hidden" /></label>
            </div>
            <textarea id="hl-text-in" rows="4" placeholder="或直接貼上 Apple 健康 XML / Garmin CSV 片段..." class="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-xs">${escapeHtml(rawTxt)}</textarea>
            <div class="flex justify-end"><button id="hl-parse-btn" class="px-4 py-1.5 rounded-xl bg-[var(--secondary)] text-xs font-semibold">解析預覽</button></div>
            ${errMsg ? `<div class="p-3 rounded-xl border border-[#e11d48]/50 text-xs text-[#e11d48] font-semibold">${escapeHtml(errMsg)}</div>` : ''}
            ${parsed ? `
              <div class="p-3.5 rounded-xl border border-[#059669]/45 space-y-2.5" style="background:color-mix(in srgb, #059669 7%, var(--card))">
                <div class="text-xs sm:text-sm font-bold text-[#059669]">解析成功：${parsed.entries.length} 天紀錄（${parsed.dateRange}）${parsed.detectedAge ? ` · 年齡 ${parsed.detectedAge} 歲` : ''}</div>
                <div class="space-y-1 max-h-36 overflow-y-auto text-xs font-mono">
                  ${parsed.entries.slice(0, 8).map(e => `<div class="p-2 rounded-lg bg-[var(--card)] border border-[var(--border)] flex flex-wrap gap-2 justify-between"><span><strong>${e.date}</strong></span><span>${e.steps ? `${e.steps}步` : ''} ${e.restingHR ? `RHR ${e.restingHR}` : ''} ${e.bpSys ? `BP ${e.bpSys}/${e.bpDia}` : ''} ${e.weightKg ? `${e.weightKg}kg` : ''}</span></div>`).join('')}
                </div>
                <button id="hl-confirm-btn" class="w-full py-2.5 rounded-xl text-white text-sm font-semibold" style="background:#059669">確認導入並同步心率／恢復／體態</button>
              </div>
            ` : ''}
          ` : tab === 'shortcut' ? `
            <div class="space-y-3 text-xs">
              <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2">
                <div class="font-bold text-sm text-[#0d9488]">iPhone「捷徑」3 步實現每日一鍵同步 Apple 健康</div>
                <ol class="list-decimal pl-4 space-y-1 text-[var(--muted-foreground)] leading-relaxed">
                  <li>打開 iPhone 內建「捷徑」App → 新增捷徑。</li>
                  <li>依序加入「尋找健康樣本」：今日<strong>步數</strong>、最新<strong>靜息心率</strong>、<strong>血壓</strong>、<strong>體重</strong>。</li>
                  <li>加入「打開 URL」，把下方範例網址的數值換成剛剛抓到的健康變數，按一下捷徑就自動寫入 GrowLab！</li>
                </ol>
              </div>
              <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5">
                <div class="font-semibold text-[var(--muted-foreground)]">捷徑同步網址格式（支援 steps / rhr / bp / bw / bf / age）</div>
                <div class="p-2 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-[11px] break-all select-all">${escapeHtml(shortcutSample)}</div>
                <button id="hl-copy-shortcut" class="w-full py-2 rounded-xl text-white font-semibold" style="background:#0d9488">複製捷徑範本網址</button>
              </div>
            </div>
          ` : `
            <div class="space-y-3 text-xs">
              <p class="text-[var(--muted-foreground)]">輸入今日生理數據，將自動連動 Karvonen 心率區間、血壓訓練安全提醒與高步數日（≥${HIGH_STEPS_THRESHOLD.toLocaleString()} 步）下肢恢復微調。</p>
              <div class="grid grid-cols-2 gap-2.5">
                <label class="space-y-1"><span class="font-bold">今日步數</span><input id="hl-m-steps" type="number" inputmode="numeric" value="${snap.latestSteps?.steps || ''}" placeholder="例：14200" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
                <label class="space-y-1"><span class="font-bold">靜息心率 (bpm)</span><input id="hl-m-rhr" type="number" inputmode="numeric" value="${state.hrProfile?.restHR || ''}" placeholder="例：56" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
                <label class="space-y-1"><span class="font-bold">收縮壓 (高壓)</span><input id="hl-m-sys" type="number" inputmode="numeric" value="${snap.latestBp?.bpSys || ''}" placeholder="例：118" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
                <label class="space-y-1"><span class="font-bold">舒張壓 (低壓)</span><input id="hl-m-dia" type="number" inputmode="numeric" value="${snap.latestBp?.bpDia || ''}" placeholder="例：76" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
                <label class="space-y-1"><span class="font-bold">年齡（同步心率）</span><input id="hl-m-age" type="number" inputmode="numeric" value="${state.hrProfile?.age || 30}" placeholder="例：32" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
                <label class="space-y-1"><span class="font-bold">體重 (${state.volumeUnit}，選填)</span><input id="hl-m-bw" type="number" inputmode="decimal" step="0.1" value="${getLatestBodyweightKg() ? fmtWeight(getLatestBodyweightKg(), state.volumeUnit) : ''}" placeholder="同步體態曲線" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
              </div>
              <button id="hl-manual-save" class="w-full py-2.5 rounded-xl text-white text-sm font-bold" style="background:#059669">儲存並同步至全系統</button>
            </div>
          `}
        </div>
      </div>
    `);
    document.getElementById('hl-close').onclick = closeModal;
    document.querySelectorAll('[data-hl-tab]').forEach(b => b.onclick = () => { tab = b.dataset.hlTab; renderHealthModal(rawTxt); });
    const fIn = document.getElementById('hl-file-in');
    if (fIn) fIn.onchange = (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => { const t = String(rd.result || ''); try { parsed = parseHealthImportText(t); renderHealthModal(t); } catch (err) { parsed = null; renderHealthModal(t, err.message); } };
      rd.readAsText(f);
    };
    const pBtn = document.getElementById('hl-parse-btn');
    if (pBtn) pBtn.onclick = () => { const t = document.getElementById('hl-text-in')?.value || ''; try { parsed = parseHealthImportText(t); renderHealthModal(t); } catch (err) { parsed = null; renderHealthModal(t, err.message); } };
    const cBtn = document.getElementById('hl-confirm-btn');
    if (cBtn && parsed) cBtn.onclick = () => {
      parsed.entries.forEach(e => upsertHealthLog(e, true));
      savePersisted(); closeModal();
      showToast(`已成功同步 ${parsed.entries.length} 天健康數據，心率與恢復已更新`, 'success');
      render();
    };
    const cpBtn = document.getElementById('hl-copy-shortcut');
    if (cpBtn) cpBtn.onclick = () => {
      navigator.clipboard?.writeText(shortcutSample).then(() => showToast('已複製 iPhone 捷徑範本網址', 'success')).catch(() => showToast('請手動全選上方網址複製'));
    };
    const mSave = document.getElementById('hl-manual-save');
    if (mSave) mSave.onclick = () => {
      const steps = document.getElementById('hl-m-steps')?.value;
      const rhr = document.getElementById('hl-m-rhr')?.value;
      const sys = document.getElementById('hl-m-sys')?.value;
      const dia = document.getElementById('hl-m-dia')?.value;
      const age = document.getElementById('hl-m-age')?.value;
      const bwRaw = parseFloat(document.getElementById('hl-m-bw')?.value);
      const weightKg = (!isNaN(bwRaw) && bwRaw > 0) ? (state.volumeUnit === 'lbs' ? bwRaw / 2.20462262 : bwRaw) : undefined;
      upsertHealthLog({ date: formatDateISO(new Date()), source: 'manual', steps, restingHR: rhr, bpSys: sys, bpDia: dia, age, weightKg });
      closeModal();
      showToast('已更新今日生理與體重數據，並連動全系統', 'success');
      render();
    };
  }
  renderHealthModal();
}

function openForbiddenWarningModal(candidateEx, block) {
  const scopeLabel = block.scope === 'injury' ? '傷痛保護排除' : block.scope === 'overload' ? '過度疲勞保護鎖定' : block.scope === 'session' ? '整套訓練順序衝突' : '動作緊接禁止';
  openModal(`
    <div class="bg-[var(--card)] border border-[#e11d48]/50 rounded-2xl max-w-md w-full p-5 shadow-2xl fade-in space-y-4">
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-[#e11d48]" style="background:color-mix(in srgb, #e11d48 14%, transparent)">${ic(block.scope === 'injury' ? 'shieldAlert' : 'ban', 'w-5 h-5')}</div>
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-[#e11d48]">${scopeLabel}</span>
          <h2 class="text-base font-bold mt-0.5">${escapeHtml(block.title)}</h2>
          <p class="text-xs text-[var(--muted-foreground)] mt-0.5">欲加入：${escapeHtml(candidateEx.name)}</p>
        </div>
      </div>
      <p class="text-xs sm:text-sm leading-relaxed bg-[var(--background)] p-3.5 rounded-xl border border-[var(--border)]">${escapeHtml(block.reason)}</p>
      <div class="flex items-center justify-end gap-2 pt-1">
        <button id="fw-cancel" class="px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold" style="background:var(--accent)">返回挑選安全動作</button>
        <button id="fw-force" class="px-3 py-2 rounded-xl border border-[var(--border)] text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)]">仍強制加入</button>
      </div>
    </div>
  `);
  document.getElementById('fw-cancel').onclick = closeModal;
  document.getElementById('fw-force').onclick = () => { closeModal(); addToQueue(candidateEx.id, true); };
}

function openHevyImportModal() {
  let parsedPreview = null;
  function renderHevyModal(csvText = '', errMsg = '') {
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl fade-in">
        <div class="sticky top-0 z-10 bg-[var(--card)]/95 backdrop-blur border-b border-[var(--border)] px-5 py-4 flex items-center justify-between gap-2">
          <div><div class="text-xs font-bold uppercase tracking-wider text-[#0284c7]">HEVY DATA SYNC (IMPORT / EXPORT)</div><h2 class="text-base sm:text-lg font-bold mt-0.5">Hevy 雙向互通（導入 CSV ／ 匯出 Strong CSV）</h2></div>
          <button id="hv-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="p-5 space-y-4">
          <div class="p-3.5 rounded-xl border border-[#0284c7]/40 space-y-2 text-xs" style="background:color-mix(in srgb, #0284c7 7%, var(--card))">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="font-bold text-[#0284c7] flex items-center gap-1.5">${ic('download', 'w-4 h-4')}匯出至 Hevy（Strong CSV 標準英文格式 · kg）</div>
                <p class="text-[var(--muted-foreground)] mt-0.5">下載後於 Hevy App 前往 Profile → Settings → Export &amp; Import Data → Import Data → <strong>Import Strong CSV</strong> 選取即可（重量已自動轉為 kg；Hevy 同時僅支援保留一次 CSV 匯入）。</p>
              </div>
              <button id="hv-export-strong" class="px-3.5 py-2 rounded-xl text-white font-semibold shrink-0 flex items-center gap-1.5 hover:opacity-90" style="background:#0284c7">${ic('download', 'w-3.5 h-3.5')}匯出 Strong CSV (${state.history.length} 筆)</button>
            </div>
          </div>
          <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs space-y-1">
            <div class="font-bold">從 Hevy 導入至 GrowLab 步驟</div>
            <p class="text-[var(--muted-foreground)]">於 Hevy App 前往 Profile → Settings → Export &amp; Import Data → Export Data 下載 <code>workouts.csv</code>，上傳或貼上內容即可自動對應動作與重量單位。</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <label class="px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold cursor-pointer flex items-center gap-1.5 hover:opacity-90" style="background:var(--accent)">${ic('upload', 'w-4 h-4')}上傳 Hevy CSV 檔案<input id="hv-file-input" type="file" accept=".csv,text/csv,text/plain" class="hidden" /></label>
          </div>
          <textarea id="hv-textarea" rows="5" placeholder="或直接貼上 Hevy CSV 內容..." class="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-xs">${escapeHtml(csvText)}</textarea>
          <div class="flex justify-end"><button id="hv-parse-btn" class="px-4 py-1.5 rounded-xl bg-[var(--secondary)] text-xs font-semibold">解析並預覽內容</button></div>
          ${errMsg ? `<div class="p-3 rounded-xl border border-[#e11d48]/50 text-xs text-[#e11d48] font-semibold" style="background:color-mix(in srgb, #e11d48 8%, var(--card))">${escapeHtml(errMsg)}</div>` : ''}
          ${parsedPreview ? `
            <div class="p-4 rounded-xl border border-[#059669]/45 space-y-3" style="background:color-mix(in srgb, #059669 7%, var(--card))">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="text-sm font-bold text-[#059669]">解析成功：共 ${parsedPreview.logs.length} 次訓練${parsedPreview.dateRange ? `（${parsedPreview.dateRange}）` : ''}</div>
                <div class="text-xs text-[var(--muted-foreground)]">精準配對 ${parsedPreview.matchedEx} 項${parsedPreview.customEx ? ` · 自動建立自訂動作 ${parsedPreview.customEx} 項` : ''}</div>
              </div>
              ${parsedPreview.dateWarnings ? `<div class="p-2 rounded-lg text-xs text-[#b45309] bg-[#fef3c7]/50 border border-[#f59e0b]/40">有 ${parsedPreview.dateWarnings} 筆紀錄缺少有效日期，已暫以今日日期標記。</div>` : ''}
              ${parsedPreview.unmatchedList && parsedPreview.unmatchedList.length ? `<div class="text-xs text-[var(--muted-foreground)]">將自動保留為自訂動作：${parsedPreview.unmatchedList.map(n => escapeHtml(n)).join('、')}</div>` : ''}
              <div class="space-y-2 max-h-48 overflow-y-auto">${parsedPreview.logs.map(l => `<div class="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--border)] flex items-center justify-between gap-2 text-xs"><div class="min-w-0"><span class="font-mono font-bold mr-1.5">${l.date}</span><span class="font-bold">${escapeHtml(l.title)}</span><div class="text-[var(--muted-foreground)] truncate mt-0.5">${l.items.map(it => EX_MAP[it.id]?.name || it.customName).join('、')}</div></div><span class="font-mono font-semibold shrink-0">${l.effectiveSets} 正式組</span></div>`).join('')}</div>
              <button id="hv-confirm-import" class="w-full py-2.5 rounded-xl text-white text-sm font-semibold" style="background:#059669">確認導入 ${parsedPreview.logs.length} 筆 Hevy 訓練紀錄</button>
            </div>
          ` : ''}
          ${state.history.some(h => h.source === 'hevy') ? `
            <div class="pt-2 border-t border-[var(--border)] flex items-center justify-between gap-2 text-xs">
              <span class="text-[var(--muted-foreground)]">目前已有 ${state.history.filter(h => h.source === 'hevy').length} 筆 Hevy 匯入紀錄</span>
              <button id="hv-wipe-hevy" class="px-3 py-1.5 rounded-lg border border-[#e11d48]/50 text-[#e11d48] font-semibold hover:bg-[#e11d48]/10">刪除所有 Hevy 匯入紀錄</button>
            </div>
          ` : ''}
        </div>
      </div>
    `);
    document.getElementById('hv-close').onclick = closeModal;
    const expStrongBtn = document.getElementById('hv-export-strong');
    if (expStrongBtn) expStrongBtn.onclick = exportHevyStrongCSV;
    document.getElementById('hv-file-input').onchange = (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => { const txt = String(rd.result || ''); try { parsedPreview = parseHevyCSV(txt); renderHevyModal(txt); } catch (err) { parsedPreview = null; renderHevyModal(txt, err.message); } };
      rd.readAsText(f);
    };
    document.getElementById('hv-parse-btn').onclick = () => { const txt = document.getElementById('hv-textarea').value; try { parsedPreview = parseHevyCSV(txt); renderHevyModal(txt); } catch (err) { parsedPreview = null; renderHevyModal(txt, err.message); } };
    const wipeHevyBtn = document.getElementById('hv-wipe-hevy');
    if (wipeHevyBtn) wipeHevyBtn.onclick = () => {
      const n = deleteHevyImportedLogs();
      showToast(`已刪除 ${n} 筆 Hevy 匯入紀錄`, 'success');
      renderHevyModal(csvText);
      render();
    };
    const confirmBtn = document.getElementById('hv-confirm-import');
    if (confirmBtn && parsedPreview) {
      confirmBtn.onclick = () => {
        registerUnmatchedHevyExercises(parsedPreview.logs);
        const makeHevyKey = (h) => `${h.date}|${h.totalSets}|${h.totalVolume}|${h.cardioMins || 0}|${(h.items || []).map(x => x.id).sort().join(',')}`;
        const existingKeys = new Set(state.history.map(makeHevyKey));
        let added = 0, skipped = 0;
        parsedPreview.logs.forEach(l => {
          const k = makeHevyKey(l);
          if (existingKeys.has(k)) { skipped++; return; }
          state.history.push(l); existingKeys.add(k); added++;
        });
        savePersisted(); closeModal(); state.tab = 'coach';
        showToast(`已成功導入 ${added} 筆 Hevy 紀錄${skipped ? `（略過 ${skipped} 筆重複）` : ''}`, 'success'); render();
      };
    }
  }
  renderHevyModal();
}

function openPostWorkoutStretchModal(log, newPRs = [], initialMode = 'full') {
  let stretchMode = initialMode === 'quick' ? 'quick' : 'full';
  let activeProps = getEffectiveOwnedProps();
  let routine = buildPostWorkoutRoutine(log.items, stretchMode, activeProps);
  const rebuildByProps = () => {
    routine = buildPostWorkoutRoutine(log.items, stretchMode, activeProps);
  };
  const checked = new Set();
  function renderInner() {
    const totalSec = routine.reduce((s, r) => s + r.sec, 0);
    const totalMins = Math.max(1, Math.round(totalSec / 60));
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl fade-in">
        <div class="sticky top-0 z-10 bg-[var(--card)]/95 backdrop-blur border-b border-[var(--border)] px-5 py-4 flex items-center justify-between gap-3">
          <div class="min-w-0">
            <div class="text-xs font-bold uppercase tracking-wider text-[#059669]">WORKOUT LOGGED · ${stretchMode === 'quick' ? 'QUICK STRETCH' : 'FULL RECOVERY'}</div>
            <h2 class="text-base sm:text-lg font-bold mt-0.5">${stretchMode === 'quick' ? '練後快速伸展' : '專屬練後完整放鬆'}（${routine.length} 動作 · 約 ${totalMins} 分鐘）</h2>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <div class="inline-flex p-0.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[11px] font-bold">
              <button id="pw-mode-quick" type="button" class="px-2 py-1 rounded-md ${stretchMode === 'quick' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${stretchMode === 'quick' ? 'background:#059669' : ''}">快速</button>
              <button id="pw-mode-full" type="button" class="px-2 py-1 rounded-md ${stretchMode === 'full' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${stretchMode === 'full' ? 'background:var(--accent)' : ''}">完整</button>
            </div>
            <button id="pw-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
          </div>
        </div>
        <div class="p-5 space-y-4">
          ${newPRs.length ? `
            <div class="p-3.5 rounded-xl border border-[#d97706]/45 space-y-1.5" style="background:color-mix(in srgb, #d97706 10%, var(--card))">
              <div class="text-xs sm:text-sm font-bold text-[#b45309] flex items-center gap-1.5">${ic('trophy', 'w-4 h-4')}刷新 ${newPRs.length} 項個人最佳紀錄 (PR)</div>
              <div class="flex flex-wrap gap-1.5">${newPRs.map(p => `<span class="px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[var(--card)] border border-[#d97706]/35">${escapeHtml(p.name)}：${fmtWeight(p.weight, p.unit)}${p.unit} × ${p.reps}</span>`).join('')}</div>
            </div>
          ` : ''}
          <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center gap-1.5 flex-wrap text-xs">
            <span class="font-semibold text-[var(--muted-foreground)]">手邊輔具（點一下即時切換）：</span>
            ${STRETCH_PROPS.map(p => {
              const on = activeProps.includes(p.id);
              return `<button data-pw-prop="${p.id}" class="px-2.5 py-1 rounded-full border text-[11px] font-bold transition-all ${on ? 'text-white shadow-sm' : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted-foreground)]'}" style="${on ? `background:${p.color}; border-color:${p.color}` : ''}">${p.name}</button>`;
            }).join('')}
          </div>
          <div class="p-3.5 rounded-xl border border-[#059669]/40 flex flex-wrap items-center justify-between gap-3" style="background:color-mix(in srgb, #059669 8%, var(--card))">
            <div><div class="text-sm font-bold">啟動練後引導拉筋計時器</div><div class="text-xs text-[var(--muted-foreground)]">左右分段計時（附 5 秒換邊預備）、右側姿勢鏡像、停留跟呼吸微動</div></div>
            <div class="flex items-center gap-2">
              <button id="pw-share-card" class="btn-ghost px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1">${ic('download', 'w-3.5 h-3.5')}戰績圖卡</button>
              <button id="pw-start-timer" class="px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5" style="background:#059669">${ic('play', 'w-3.5 h-3.5')}開始跟練</button>
            </div>
          </div>
          <div class="space-y-2.5">
            ${routine.map((r, i) => {
              const isDone = checked.has(r.stretch.id);
              const swaps = getPropSwapOptions(r.stretch.id);
              const propBadge = r.stretch.prop && STRETCH_PROP_MAP[r.stretch.prop];
              return `
                <div class="p-3 rounded-xl border ${isDone ? 'border-[#059669]/60' : 'border-[var(--border)]'} bg-[var(--background)] flex gap-2.5 items-start">
                  <div class="w-16 h-14 rounded-lg pose-stage border border-[var(--border)] shrink-0 overflow-hidden">${renderItemThumbHTML(r.stretch.id, r.stretch.pose, 0.82, 'bodyweight', '#059669')}</div>
                  <div class="flex-1 min-w-0 space-y-1">
                    <div class="flex items-start justify-between gap-2">
                      <div class="font-bold text-xs sm:text-sm leading-snug">${i + 1}. ${escapeHtml(r.stretch.name)}</div>
                      <button data-toggle-st="${r.stretch.id}" class="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${isDone ? 'border-[#059669] text-white' : 'border-[var(--border)]'}" style="${isDone ? 'background:#059669' : ''}">${isDone ? ic('check', 'w-4 h-4') : ''}</button>
                    </div>
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[var(--secondary)] font-semibold">${formatStretchDose(r.stretch)}</span>
                      ${propBadge ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold text-white" style="background:${propBadge.color}">${propBadge.short}</span>` : ''}
                      <span class="text-[11px] font-semibold text-[#059669]">${escapeHtml(r.reason)}</span>
                    </div>
                    <p class="text-xs text-[var(--muted-foreground)] leading-snug">${escapeHtml(r.stretch.cues[0])}</p>
                    ${swaps.length ? `
                      <div class="flex items-center gap-1.5 flex-wrap pt-0.5">
                        ${swaps.map(sw => `<button data-pw-swap="${i}:${sw.targetId}:${sw.prop}" class="px-2 py-1 rounded-lg text-[11px] font-semibold border transition-colors" style="border-color:${sw.color}; color:${sw.color}">${sw.label}</button>`).join('')}
                      </div>
                    ` : ''}
                  </div>
                </div>`;
            }).join('')}
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border)]">
            <button id="pw-skip-to-coach" class="btn-ghost px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold">略過拉筋，查看數據</button>
            <button id="pw-mark-done" class="px-4 py-2.5 rounded-xl text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5" style="background:#059669">${ic('check', 'w-4 h-4')}完成拉筋並查看數據</button>
          </div>
        </div>
      </div>
    `);
    document.getElementById('pw-close').onclick = closeModal;
    const mqBtn = document.getElementById('pw-mode-quick');
    if (mqBtn) mqBtn.onclick = () => { if (stretchMode !== 'quick') { stretchMode = 'quick'; rebuildByProps(); renderInner(); } };
    const mfBtn = document.getElementById('pw-mode-full');
    if (mfBtn) mfBtn.onclick = () => { if (stretchMode !== 'full') { stretchMode = 'full'; rebuildByProps(); renderInner(); } };
    document.getElementById('pw-share-card').onclick = () => openShareWorkoutCardModal(log.id);
    document.getElementById('pw-skip-to-coach').onclick = () => { closeModal(true); state.tab = 'coach'; state._resetScroll = true; render(); };
    document.getElementById('pw-mark-done').onclick = () => {
      log.stretched = true; log.stretchMins = totalMins;
      state.stretchLogs.unshift({ id: 'sl_' + Date.now(), date: log.date, title: `練後專屬拉筋（${log.muscles.map(m => MUSCLE_MAP[m]?.name || m).join('＋')}）`, minutes: totalMins });
      savePersisted(); closeModal(true); state.tab = 'coach'; state._resetScroll = true; showToast('已完成練後拉筋', 'success'); render();
    };
    document.getElementById('pw-start-timer').onclick = () => openGuidedStretchPlayer({
      title: '練後專屬拉筋', minutes: totalMins, steps: routine.map(r => ({ id: r.stretch.id, sec: r.sec })),
      onComplete: (actualMins) => {
        const mins = Math.max(1, Number(actualMins) || 1);
        log.stretched = true; log.stretchMins = mins;
        state.stretchLogs.unshift({ id: 'sl_' + Date.now(), date: log.date, title: '練後專屬拉筋', minutes: mins });
        savePersisted(); state.tab = 'coach'; state._resetScroll = true;
        showToast(`練後拉筋完成（實計 ${mins} 分鐘）`, 'success'); render();
      }
    });
    document.querySelectorAll('[data-pw-prop]').forEach(b => b.onclick = () => {
      activeProps = toggleOwnedProp(b.dataset.pwProp);
      rebuildByProps();
      renderInner();
    });
    document.querySelectorAll('[data-pw-swap]').forEach(b => b.onclick = () => {
      const [idxStr, targetId, prop] = b.dataset.pwSwap.split(':');
      const idx = Number(idxStr);
      const st = STRETCH_MAP[targetId];
      if (!st || !routine[idx]) return;
      routine[idx] = { ...routine[idx], stretch: st, sec: st.sides ? st.duration * 2 : st.duration };
      if (prop && prop !== 'none') {
        rememberOwnedProp(prop);
        activeProps = getEffectiveOwnedProps();
        showToast(`已換成「${st.name}」（下次自動記住${STRETCH_PROP_MAP[prop]?.name || ''}）`, 'success');
      }
      renderInner();
    });
    document.querySelectorAll('[data-toggle-st]').forEach(b => b.onclick = () => { const s = b.dataset.toggleSt; checked.has(s) ? checked.delete(s) : checked.add(s); renderInner(); });
  }
  renderInner();
}

function formatStretchDose(st) {
  if (!st) return '';
  if (st.motion === 'flow') return st.sides ? `每側 ${st.duration}s 流動` : `${st.duration}s 流動`;
  return st.sides ? `每側 ${st.duration}s` : `${st.duration}s`;
}

function expandStretchPhases(steps) {
  const phases = [];
  let move = 0;
  let lastId = null;
  (steps || []).forEach(step => {
    const st = STRETCH_MAP[step.id];
    if (!st) return;
    const total = Math.max(10, Math.round(Number(step.sec) || (st.sides ? st.duration * 2 : st.duration)));
    if (st.id !== lastId) { move++; lastId = st.id; }
    const flow = st.motion === 'flow';
    if (st.sides) {
      const left = Math.max(10, Math.floor(total / 2));
      const right = Math.max(10, total - left);
      phases.push({ id: st.id, sec: left, side: 'L', mirror: false, flow, move });
      phases.push({ id: st.id, sec: right, side: 'R', mirror: true, flow, move });
    } else {
      phases.push({ id: st.id, sec: total, side: null, mirror: false, flow, move });
    }
  });
  return phases;
}

function openGuidedStretchPlayer(plan) {
  const phases = expandStretchPhases(plan.steps);
  if (!phases.length) return;
  const totalMoves = phases[phases.length - 1].move;
  const actualPlanMins = Math.max(1, Math.round(phases.reduce((s, p) => s + p.sec, 0) / 60));
  let phaseIdx = 0, remaining = phases[0].sec, running = true, elapsedInStep = 0;
  let totalActualStretchSec = 0;
  let switchPrepSec = 0; // 5-sec side-switch preparation countdown before Right side
  let animCtrl = null;
  requestWakeLock();

  function getTotalRemainingSec() {
    let sum = Math.max(0, remaining) + Math.max(0, switchPrepSec);
    for (let i = phaseIdx + 1; i < phases.length; i++) sum += phases[i].sec;
    return sum;
  }

  function paintLive() {
    const ph = phases[phaseIdx];
    const inPrep = switchPrepSec > 0;
    const pct = inPrep
      ? Math.max(0, Math.min(100, Math.round(((5 - switchPrepSec) / 5) * 100)))
      : Math.max(0, Math.min(100, Math.round(((ph.sec - remaining) / Math.max(1, ph.sec)) * 100)));
    const c = document.getElementById('gp-clock');
    const bar = document.getElementById('gp-bar');
    const br = document.getElementById('gp-breath');
    const tot = document.getElementById('gp-total-rem');
    if (c) c.textContent = inPrep ? `換邊 ${switchPrepSec}s` : formatMMSS(Math.max(0, remaining));
    if (bar) bar.style.width = pct + '%';
    if (tot) tot.textContent = `剩餘 ${formatMMSS(getTotalRemainingSec())}`;
    if (br) {
      if (inPrep) {
        br.innerHTML = ic('swap', 'w-3.5 h-3.5') + '準備切換至右側（姿勢已鏡像）…';
      } else {
        const b2 = ((elapsedInStep % 10) + 10) % 10;
        br.innerHTML = ic('wind', 'w-3.5 h-3.5') + (b2 < 4 ? `慢吸氣 (${4 - b2}s)` : `深呼氣放鬆 (${10 - b2}s)`);
      }
    }
  }

  function renderPlayer() {
    const ph = phases[phaseIdx];
    const st = STRETCH_MAP[ph.id];
    if (!st) { advancePhase(); return; }
    const pColor = STRETCH_PART_MAP[st.part]?.color || '#059669';
    const sideColor = ph.side === 'R' ? '#d97706' : '#0284c7';
    const sideLine = ph.side === 'L' ? `第一側（左） ${ph.sec}s · 完成後將提示換邊`
      : ph.side === 'R' ? `第二側（右） ${ph.sec}s · 姿勢已左右鏡像`
      : (ph.flow ? `流動 ${ph.sec}s · 跟着呼吸慢速來回` : `停留 ${ph.sec}s · 雙側同步`);
    const nextPh = phases[phaseIdx + 1];
    const nextLabel = switchPrepSec > 0 ? '立即開始' : (!nextPh ? '完成' : (nextPh.id === ph.id && nextPh.side === 'R' ? '換邊' : '下一個'));
    const gpVm = getPoseViewMeta(st.pose);

    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl ${gpVm.hasAlt ? 'max-w-xl' : 'max-w-lg'} w-full overflow-hidden shadow-2xl fade-in max-h-[94vh] overflow-y-auto">
        <div class="px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(plan.title)}</div>
            <div class="flex items-center gap-2 text-sm font-bold font-mono">
              <span>動作 ${ph.move} / ${totalMoves}</span>
              <span id="gp-total-rem" class="text-xs font-normal text-[var(--muted-foreground)]">剩餘 ${formatMMSS(getTotalRemainingSec())}</span>
            </div>
          </div>
          <button id="gp-close" title="結束拉筋計時" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="flex gap-1 px-4 pt-3">${phases.map((_, i) => `<div class="h-1.5 flex-1 rounded-full" style="background:${i < phaseIdx ? '#059669' : i === phaseIdx ? pColor : 'var(--border)'}"></div>`).join('')}</div>
        <div class="p-4 sm:p-5 space-y-3.5">
          <div class="text-center">
            <span class="px-2.5 py-0.5 rounded-md text-xs font-bold text-white" style="background:${pColor}">${STRETCH_PART_MAP[st.part]?.name || ''}</span>
            <h2 class="text-lg font-bold mt-1.5">${escapeHtml(st.name)}</h2>
            <div id="gp-side" class="text-xs font-bold mt-1" style="color:${sideColor}">${sideLine}</div>
          </div>
          <div class="rounded-xl pose-stage border border-[var(--border)] p-2.5 sm:p-3">${renderMediaOrPoseStageHTML('gp-pose', st.id, st.pose, getMediaEntry(st.id) ? 'h-48 sm:h-56' : (gpVm.hasAlt ? 'h-32 sm:h-40' : 'h-44'))}</div>
          <div class="text-center space-y-2">
            <div class="flex items-center justify-center gap-2">
              <div id="gp-clock" class="text-4xl font-bold font-mono tabular-nums" style="color:${switchPrepSec > 0 ? '#d97706' : pColor}">${switchPrepSec > 0 ? `換邊 ${switchPrepSec}s` : formatMMSS(remaining)}</div>
              ${switchPrepSec === 0 ? `<button id="gp-plus15" title="延長本段 15 秒" class="px-2 py-1 rounded-lg border border-[var(--border)] bg-[var(--background)] text-xs font-mono font-bold hover:border-[var(--accent)]">+15s</button>` : ''}
            </div>
            <div class="w-full h-2 rounded-full bg-[var(--secondary)] overflow-hidden"><div id="gp-bar" class="h-full rounded-full transition-all duration-300" style="width:0%; background:${switchPrepSec > 0 ? '#d97706' : pColor}"></div></div>
            <div id="gp-breath" class="text-xs font-semibold text-[#059669] flex items-center justify-center gap-1.5">${ic('wind', 'w-3.5 h-3.5')}慢吸氣 (4s)</div>
          </div>
          <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs space-y-1">
            ${st.cues.map(c => `<p>· ${escapeHtml(c)}</p>`).join('')}
            <p class="pt-1 font-semibold text-[#059669]">· ${escapeHtml(st.breathing)}</p>
            ${st.caution ? `<p class="pt-1 font-semibold text-[#e11d48]">· 安全禁忌：${escapeHtml(st.caution)}</p>` : ''}
            ${ph.side === 'R' ? `<p class="text-[11px] font-semibold text-[#d97706]">· 目前為對側練習，左右方向與上述示範相反即可。</p>` : ''}
          </div>
          <div class="flex items-center justify-between gap-2">
            <button id="gp-prev" class="btn-ghost px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 ${phaseIdx === 0 ? 'opacity-40 pointer-events-none' : ''}">${ic('chevLeft', 'w-3.5 h-3.5')}上一個</button>
            <button id="gp-toggle" class="px-5 py-2.5 rounded-xl text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5" style="background:${pColor}">${running ? ic('pause', 'w-3.5 h-3.5') + '暫停' : ic('play', 'w-3.5 h-3.5') + '繼續'}</button>
            <button id="gp-next" class="btn-ghost px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1">${nextLabel}${ic('chevRight', 'w-3.5 h-3.5')}</button>
          </div>
        </div>
      </div>
    `);
    // Prevent accidental backdrop tap from aborting an active stretch session
    const mRoot = document.getElementById('modal-root');
    if (mRoot) mRoot.onclick = null;
    requestWakeLock();
    animCtrl = startMediaOrPoseAnim('gp-pose-box', st.id, st.pose, 'bodyweight', pColor, {
      mirror: ph.mirror,
      motion: ph.flow ? 'flow' : 'hold',
      altContainerId: gpVm.hasAlt ? 'gp-pose-alt-box' : null,
      viewMode: gpVm.hasAlt ? 'dual' : 'primary'
    });
    bindPoseViewSwitcher('gp-pose', st.pose, animCtrl);
    if (!running && animCtrl?.setPaused) animCtrl.setPaused(true);
    paintLive();
    document.getElementById('gp-close').onclick = closeModal;
    const plus15 = document.getElementById('gp-plus15');
    if (plus15) plus15.onclick = () => {
      remaining += 15;
      ph.sec += 15;
      paintLive();
      showToast('已延長本段伸展 +15 秒');
    };
    document.getElementById('gp-prev').onclick = () => {
      if (phaseIdx <= 0) return;
      phaseIdx--;
      switchPrepSec = 0;
      remaining = phases[phaseIdx].sec;
      elapsedInStep = 0;
      renderPlayer();
    };
    document.getElementById('gp-next').onclick = () => {
      if (switchPrepSec > 0) { switchPrepSec = 0; renderPlayer(); return; }
      advancePhase();
    };
    document.getElementById('gp-toggle').onclick = () => {
      running = !running;
      if (animCtrl?.setPaused) animCtrl.setPaused(!running);
      const b = document.getElementById('gp-toggle');
      if (b) b.innerHTML = running ? ic('pause', 'w-3.5 h-3.5') + '暫停' : ic('play', 'w-3.5 h-3.5') + '繼續';
    };
    if (state.timerInterval) clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      if (!running) return;
      if (switchPrepSec > 0) {
        switchPrepSec--;
        if (switchPrepSec > 0 && switchPrepSec <= 3) playCountdownBeep(false);
        if (switchPrepSec === 0) { playCountdownBeep(true); renderPlayer(); return; }
        paintLive();
        return;
      }
      remaining--;
      elapsedInStep++;
      totalActualStretchSec++;
      if (remaining > 0 && remaining <= 3) playCountdownBeep(false);
      if (remaining <= 0) { playCountdownBeep(true); advancePhase(); return; }
      paintLive();
    }, 1000);
  }

  function advancePhase() {
    if (phaseIdx < phases.length - 1) {
      const prev = phases[phaseIdx];
      phaseIdx++;
      const next = phases[phaseIdx];
      remaining = next.sec;
      elapsedInStep = 0;
      if (prev.id === next.id && next.side === 'R') {
        switchPrepSec = 5;
        playBeep(587, 160);
      } else {
        switchPrepSec = 0;
      }
      renderPlayer();
    } else {
      playBeep(880, 200); setTimeout(() => playBeep(1174, 280), 200); closeModal();
      if (totalActualStretchSec < 15) {
        showToast('拉筋已略過（實際停留不足 15 秒），未計入恢復時長', 'info');
        render();
        return;
      }
      const actualMins = Math.max(1, Math.round(totalActualStretchSec / 60));
      if (plan.onComplete) plan.onComplete(actualMins);
      else {
        state.stretchLogs.unshift({ id: 'sl_' + Date.now(), date: formatDateISO(new Date()), title: plan.title, minutes: actualMins });
        savePersisted();
        showToast(`已完成「${plan.title}」（實計 ${actualMins} 分鐘）`, 'success');
        render();
      }
    }
  }
  renderPlayer();
}

function openCustomGoalModal() {
  const cg = { ...DEFAULT_CUSTOM_GOAL, ...(state.customGoal || {}) };
  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full overflow-hidden shadow-2xl fade-in max-h-[92vh] overflow-y-auto">
      <div class="px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between gap-2">
        <div>
          <div class="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">CUSTOM PERSONAL GOAL</div>
          <h2 class="text-base font-bold mt-0.5">自訂個人訓練目標</h2>
        </div>
        <button id="cg-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="p-5 space-y-3.5 text-xs">
        <label class="block space-y-1">
          <span class="font-semibold">目標名稱</span>
          <input id="cg-name" type="text" maxlength="16" value="${escapeHtml(cg.name)}" placeholder="例：備賽雕線 / 膝傷恢復期" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] text-sm font-semibold" />
        </label>
        <div class="grid grid-cols-2 gap-2.5">
          <label class="block space-y-1">
            <span class="font-semibold">目標最低下數</span>
            <input id="cg-rmin" type="number" inputmode="numeric" min="1" max="40" value="${cg.repMin}" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-sm font-bold" />
          </label>
          <label class="block space-y-1">
            <span class="font-semibold">目標最高下數（達標升重）</span>
            <input id="cg-rmax" type="number" inputmode="numeric" min="2" max="60" value="${cg.repMax}" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-sm font-bold" />
          </label>
        </div>
        <label class="block space-y-1">
          <span class="font-semibold">預設組間休息（秒）</span>
          <input id="cg-rest" type="number" inputmode="numeric" min="15" max="300" step="5" value="${cg.restSec}" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-sm font-bold" />
        </label>
        <div class="grid grid-cols-3 gap-2">
          <label class="block space-y-1">
            <span class="font-semibold">單動作組數</span>
            <select id="cg-sets" class="w-full px-2 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-semibold">
              <option value="0.65" ${cg.setsMult <= 0.7 ? 'selected' : ''}>65% 精簡</option>
              <option value="0.8" ${cg.setsMult > 0.7 && cg.setsMult <= 0.9 ? 'selected' : ''}>80% 輕量</option>
              <option value="1" ${cg.setsMult > 0.9 && cg.setsMult <= 1.05 ? 'selected' : ''}>100% 標準</option>
              <option value="1.2" ${cg.setsMult > 1.05 && cg.setsMult <= 1.3 ? 'selected' : ''}>120% 高量</option>
              <option value="1.35" ${cg.setsMult > 1.3 ? 'selected' : ''}>135% 極致</option>
            </select>
          </label>
          <label class="block space-y-1">
            <span class="font-semibold">每週肌群目標</span>
            <select id="cg-weekly" class="w-full px-2 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-semibold">
              <option value="0.7" ${cg.weeklyScale <= 0.75 ? 'selected' : ''}>70% 維持</option>
              <option value="0.85" ${cg.weeklyScale > 0.75 && cg.weeklyScale <= 0.92 ? 'selected' : ''}>85% 適中</option>
              <option value="1" ${cg.weeklyScale > 0.92 && cg.weeklyScale <= 1.08 ? 'selected' : ''}>100% 標準</option>
              <option value="1.2" ${cg.weeklyScale > 1.08 ? 'selected' : ''}>120% 強化</option>
            </select>
          </label>
          <label class="block space-y-1">
            <span class="font-semibold">有氧週目標</span>
            <select id="cg-cardio" class="w-full px-2 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-semibold">
              <option value="0.6" ${cg.cardioBias <= 0.75 ? 'selected' : ''}>60% 低</option>
              <option value="1" ${cg.cardioBias > 0.75 && cg.cardioBias <= 1.15 ? 'selected' : ''}>100% 均衡</option>
              <option value="1.4" ${cg.cardioBias > 1.15 ? 'selected' : ''}>140% 加強</option>
            </select>
          </label>
        </div>
        <p class="text-[11px] text-[var(--muted-foreground)] leading-relaxed">儲存後將自動同步調整：新動作預設組數與次數、雙重漸進升重上限、組間休息計時器、教練週容量目標與有氧建議。</p>
        <div class="flex justify-end gap-2 pt-2 border-t border-[var(--border)]">
          <button id="cg-cancel" class="btn-ghost px-3.5 py-2 rounded-xl font-semibold">取消</button>
          <button id="cg-save" class="px-4 py-2 rounded-xl text-white font-semibold" style="background:var(--accent)">套用自訂目標</button>
        </div>
      </div>
    </div>
  `);
  document.getElementById('cg-close').onclick = closeModal;
  document.getElementById('cg-cancel').onclick = closeModal;
  document.getElementById('cg-save').onclick = () => {
    const rMin = Math.max(1, Math.min(40, Math.round(Number(document.getElementById('cg-rmin').value) || 8)));
    const rMax = Math.max(rMin, Math.min(60, Math.round(Number(document.getElementById('cg-rmax').value) || 12)));
    const restSec = Math.max(15, Math.min(300, Math.round(Number(document.getElementById('cg-rest').value) || 90)));
    state.customGoal = {
      name: (document.getElementById('cg-name').value || '自訂目標').trim() || '自訂目標',
      repMin: rMin,
      repMax: rMax,
      restSec,
      setsMult: Number(document.getElementById('cg-sets').value) || 1.0,
      weeklyScale: Number(document.getElementById('cg-weekly').value) || 1.0,
      cardioBias: Number(document.getElementById('cg-cardio').value) || 1.0
    };
    setTrainingGoal('custom');
    closeModal();
    const gm = getActiveGoalMeta('custom');
    showToast(`已套用自訂目標「${gm.name}」（${gm.desc}）`, 'success');
    render();
  };
}

function openStretchDetailModal(stId) {
  const st = STRETCH_MAP[stId]; if (!st) return;
  const totalSec = st.sides ? st.duration * 2 : st.duration, pColor = STRETCH_PART_MAP[st.part]?.color || '#059669';
  const doseNote = st.sides
    ? `計時先左側 ${st.duration} 秒，再右側 ${st.duration} 秒，右側姿勢會左右鏡像。`
    : `單次停留 ${st.duration} 秒，不用換邊。`;
  const sdVm = getPoseViewMeta(st.pose);
  const partToMuscles = {
    neck: ['上斜方肌', '頸部'], chest: ['胸大肌', '三角肌前束'], back: ['背闊肌', '豎脊肌', '菱形肌'],
    shoulders: ['三角肌', '棘下肌'], arms: ['肱二頭肌', '肱三頭肌', '前臂'], hip_glute: ['臀大肌', '髂腰肌'],
    quad_ham: ['股四頭肌', '腿後腱肌群'], calf_foot: ['腓腸肌', '比目魚肌'], full: ['背闊肌', '臀大肌', '股四頭肌']
  };
  const stretchZones = mapMuscleNamesToZones([
    ...(Array.isArray(st.targetMuscles) ? st.targetMuscles : []),
    ...(partToMuscles[st.part] || [])
  ]);
  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl ${sdVm.hasAlt ? 'max-w-xl' : 'max-w-lg'} w-full overflow-hidden shadow-2xl fade-in max-h-[92vh] overflow-y-auto">
      <div class="px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between gap-2">
        <div><span class="px-2.5 py-0.5 rounded-md text-xs font-bold text-white" style="background:${pColor}">${STRETCH_PART_MAP[st.part]?.name}</span><h2 class="text-base font-bold mt-1">${escapeHtml(st.name)}</h2></div>
        <button id="sd-close" class="p-2 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="p-4 sm:p-5 space-y-4">
        <div class="rounded-xl pose-stage border border-[var(--border)] p-2.5 sm:p-3">
          ${renderMediaOrPoseStageHTML('sd-pose', st.id, st.pose, getMediaEntry(st.id) ? 'h-48 sm:h-56' : (sdVm.hasAlt ? 'h-36 sm:h-44' : 'h-44'))}
        </div>
        ${stretchZones.length && typeof renderAnatomicalBodyMap === 'function' ? `
          <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5">
            <div class="text-xs font-bold flex items-center gap-1.5" style="color:${pColor}">${ic('target', 'w-3.5 h-3.5')}29 區伸展目標解剖標示</div>
            ${renderAnatomicalBodyMap(stretchZones, [], null, true)}
          </div>
        ` : ''}
        <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5 text-xs sm:text-sm">${st.cues.map((c, i) => `<p><strong style="color:${pColor}">${i + 1}.</strong> ${escapeHtml(c)}</p>`).join('')}<p class="pt-1 text-xs font-semibold text-[#059669] flex items-center gap-1">${ic('wind', 'w-3.5 h-3.5')}${escapeHtml(st.breathing)}</p>${st.caution ? `<p class="pt-1 text-xs font-semibold text-[#e11d48] flex items-start gap-1">${ic('alert', 'w-3.5 h-3.5 shrink-0')}<span>安全禁忌：${escapeHtml(st.caution)}</span></p>` : ''}<p class="text-xs text-[var(--muted-foreground)]">${doseNote}${st.motion === 'flow' ? '這是流動動作，姿勢會來回，不要死撐。' : ''}</p></div>
        <div class="flex justify-end"><button id="sd-timer" class="px-4 py-2.5 rounded-xl text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5" style="background:${pColor}">${ic('play', 'w-3.5 h-3.5')}立即計時伸展</button></div>
      </div>
    </div>
  `);
  const sdAnim = startMediaOrPoseAnim('sd-pose-box', st.id, st.pose, 'bodyweight', pColor, {
    motion: st.motion === 'flow' ? 'flow' : 'hold',
    altContainerId: sdVm.hasAlt ? 'sd-pose-alt-box' : null,
    viewMode: sdVm.hasAlt ? 'dual' : 'primary'
  });
  if (!getMediaEntry(st.id)) bindPoseViewSwitcher('sd-pose', st.pose, sdAnim);
  document.getElementById('sd-close').onclick = closeModal;
  document.getElementById('sd-timer').onclick = () => openGuidedStretchPlayer({ title: `單項伸展：${st.name}`, minutes: Math.max(1, Math.round(totalSec / 60)), steps: [{ id: st.id, sec: totalSec }] });
}

function openPlanPreviewModal(planId) {
  const plan = STRETCH_PLANS.find(p => p.id === planId); if (!plan) return;
  let activeProps = getEffectiveOwnedProps();
  let steps = plan.steps.map(step => {
    const st = resolveStretchForProps(step.id, activeProps);
    return { id: st ? st.id : step.id, sec: step.sec, baseId: step.id };
  });
  const rebuild = () => {
    steps = plan.steps.map(step => {
      const st = resolveStretchForProps(step.id, activeProps);
      return { id: st ? st.id : step.id, sec: step.sec, baseId: step.id };
    });
  };
  const draw = () => {
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl fade-in">
        <div class="sticky top-0 z-10 bg-[var(--card)]/95 backdrop-blur border-b border-[var(--border)] px-5 py-3.5 flex items-center justify-between gap-2">
          <div><div class="flex items-center gap-2 text-xs"><span class="px-2.5 py-0.5 rounded-md font-bold text-white" style="background:#059669">${plan.minutes} 分鐘</span><span class="px-2.5 py-0.5 rounded-md bg-[var(--secondary)]">${escapeHtml(plan.focus)}</span></div><h2 class="text-base sm:text-lg font-bold mt-1">${escapeHtml(plan.title)}</h2></div>
          <button id="pp-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="p-5 space-y-4">
          <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">${escapeHtml(plan.desc)}</p>
          <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center gap-1.5 flex-wrap text-xs">
            <span class="font-semibold text-[var(--muted-foreground)]">手邊輔具：</span>
            ${STRETCH_PROPS.map(p => {
              const on = activeProps.includes(p.id);
              return `<button data-pp-prop="${p.id}" class="px-2.5 py-0.5 rounded-full border text-[11px] font-bold transition-all ${on ? 'text-white shadow-sm' : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted-foreground)]'}" style="${on ? `background:${p.color}; border-color:${p.color}` : ''}">${p.name}</button>`;
            }).join('')}
          </div>
          <div class="space-y-2">${steps.map((step, i) => {
            const st = STRETCH_MAP[step.id], pc = STRETCH_PART_MAP[st.part]?.color || '#059669';
            const left = Math.floor(step.sec / 2);
            const dose = st.sides ? `左 ${left}s＋右 ${step.sec - left}s` : `${step.sec}s`;
            const kind = st.sides ? '左右分段（右側鏡像）' : (st.motion === 'flow' ? '流動來回' : '雙側同步');
            const swaps = getPropSwapOptions(st.id);
            const propBadge = st.prop && STRETCH_PROP_MAP[st.prop];
            return `
              <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5">
                <div class="flex items-center gap-3">
                  <div class="w-16 h-11 rounded-lg bg-[var(--card)] border border-[var(--border)] shrink-0 overflow-hidden">${renderItemThumbHTML(st.id, st.pose, st.motion === 'flow' ? 0.35 : 0.9, 'bodyweight', pc)}</div>
                  <div class="flex-1 min-w-0">
                    <div class="text-xs sm:text-sm font-bold truncate flex items-center gap-1.5"><span class="truncate">${i + 1}. ${escapeHtml(st.name)}</span>${propBadge ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold text-white shrink-0" style="background:${propBadge.color}">${propBadge.short}</span>` : ''}</div>
                    <div class="text-xs text-[var(--muted-foreground)]">${STRETCH_PART_MAP[st.part]?.name} · ${kind}</div>
                  </div>
                  <span class="text-xs font-mono font-semibold shrink-0" style="color:${pc}">${dose}</span>
                </div>
                ${swaps.length ? `
                  <div class="flex items-center gap-1.5 flex-wrap pl-[76px]">
                    ${swaps.map(sw => `<button data-pp-swap="${i}:${sw.targetId}:${sw.prop}" class="px-2 py-0.5 rounded-lg text-[10px] font-semibold border transition-colors" style="border-color:${sw.color}; color:${sw.color}">${sw.label}</button>`).join('')}
                  </div>
                ` : ''}
              </div>`;
          }).join('')}</div>
          <button id="pp-start" class="w-full py-2.5 rounded-xl text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5" style="background:#059669">${ic('play', 'w-4 h-4')}開始跟練拉筋（${plan.minutes} 分鐘）</button>
        </div>
      </div>
    `);
    document.getElementById('pp-close').onclick = closeModal;
    document.getElementById('pp-start').onclick = () => openGuidedStretchPlayer({ ...plan, steps: steps.map(s => ({ id: s.id, sec: s.sec })) });
    document.querySelectorAll('[data-pp-prop]').forEach(b => b.onclick = () => {
      activeProps = toggleOwnedProp(b.dataset.ppProp);
      rebuild();
      draw();
    });
    document.querySelectorAll('[data-pp-swap]').forEach(b => b.onclick = () => {
      const [idxStr, targetId, prop] = b.dataset.ppSwap.split(':');
      const idx = Number(idxStr);
      if (steps[idx] && STRETCH_MAP[targetId]) {
        steps[idx] = { ...steps[idx], id: targetId };
        if (prop && prop !== 'none') {
          rememberOwnedProp(prop);
          activeProps = getEffectiveOwnedProps();
          showToast(`已切換為「${STRETCH_MAP[targetId].name}」`, 'success');
        }
        draw();
      }
    });
  };
  draw();
}

// =========================================================================
// HIIT / TABATA / EMOM / NORWEGIAN 4x4 INTERVAL CONDITIONING TIMER MODAL
// =========================================================================
const INTERVAL_PRESETS = {
  tabata: { id: 'tabata', name: 'Tabata 經典', work: 20, rest: 10, rounds: 8, zone: 5, color: '#e11d48', desc: '20 秒極限全力 / 10 秒休 × 8 輪（共 4 分鐘）' },
  hiit_40_20: { id: 'hiit_40_20', name: 'HIIT 燃脂 40/20', work: 40, rest: 20, rounds: 10, zone: 4, color: '#f97316', desc: '40 秒高強度輸出 / 20 秒緩和 × 10 輪（共 10 分鐘）' },
  emom_10: { id: 'emom_10', name: 'EMOM 10 分鐘', work: 50, rest: 10, rounds: 10, zone: 4, color: '#0284c7', desc: '每分鐘做完目標下數，剩餘時間休息 × 10 輪' },
  norwegian: { id: 'norwegian', name: '挪威 4×4 VO2max', work: 240, rest: 180, rounds: 4, zone: 5, color: '#7c3aed', desc: '4 分鐘 Zone 4–5 高強度 / 3 分鐘輕鬆 × 4 輪（28 分）' }
};

function openIntervalTimerModal(presetKey = 'tabata') {
  const init = INTERVAL_PRESETS[presetKey] || INTERVAL_PRESETS.tabata;
  let cfg = { work: init.work, rest: init.rest, rounds: init.rounds, zone: init.zone, name: init.name };
  let phase = 'ready'; // ready | work | rest | done
  let curRound = 1, remain = 5, running = false, totalElapsedSec = 0;

  const paint = () => {
    const phaseMeta = phase === 'work' ? { label: '全力輸出 (WORK)', col: '#e11d48', bg: 'rgba(225,29,72,0.12)' }
      : phase === 'rest' ? { label: '恢復換氣 (REST)', col: '#059669', bg: 'rgba(5,150,105,0.12)' }
      : phase === 'done' ? { label: '間歇完成！', col: '#0284c7', bg: 'rgba(2,132,199,0.12)' }
      : { label: '預備起跑 (READY)', col: '#d97706', bg: 'rgba(217,119,6,0.12)' };
    const totalSecPlan = cfg.work * cfg.rounds + cfg.rest * Math.max(0, cfg.rounds - 1);
    const totalMins = Math.max(1, Math.round(totalSecPlan / 60));
    const canLog = phase !== 'ready' || totalElapsedSec > 0;
    const logMins = totalElapsedSec > 0 ? Math.max(1, Math.round(totalElapsedSec / 60)) : totalMins;

    openModal(`
      <div class="w-full max-w-md rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-2xl overflow-hidden fade-in max-h-[92vh] overflow-y-auto">
        <div class="px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between">
          <h3 class="text-sm sm:text-base font-bold flex items-center gap-2">${ic('flame', 'w-4 h-4 text-[#f97316]')}間歇體能計時器（HIIT / Tabata / EMOM）</h3>
          <button id="iv-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="p-4 sm:p-5 space-y-4">
          <div class="grid grid-cols-2 gap-1.5">
            ${Object.values(INTERVAL_PRESETS).map(p => `
              <button data-iv-preset="${p.id}" class="p-2 rounded-xl border text-left transition-all ${cfg.name === p.name ? 'text-white shadow-sm' : 'bg-[var(--background)] border-[var(--border)]'}" style="${cfg.name === p.name ? `background:${p.color}; border-color:${p.color}` : ''}">
                <div class="text-xs font-bold">${p.name}</div>
                <div class="text-xs opacity-80 font-mono">${p.work}s / ${p.rest}s × ${p.rounds}</div>
              </button>`).join('')}
          </div>

          <div class="rounded-2xl p-5 text-center space-y-2 border" style="background:${phaseMeta.bg}; border-color:${phaseMeta.col}">
            <div class="text-xs font-bold tracking-wide" style="color:${phaseMeta.col}">${phaseMeta.label}</div>
            <div class="text-5xl font-bold font-mono tabular-nums" style="color:${phaseMeta.col}">${formatMMSS(remain)}</div>
            <div class="text-xs font-mono text-[var(--muted-foreground)]">第 <strong>${Math.min(curRound, cfg.rounds)} / ${cfg.rounds}</strong> 輪 · 預估總長 ${totalMins} 分鐘 · 目標 Zone ${cfg.zone}</div>
          </div>

          <div class="grid grid-cols-3 gap-2 text-xs">
            <label class="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1">
              <span class="text-[var(--muted-foreground)] block">衝刺(秒)</span>
              <input id="iv-work" type="number" inputmode="numeric" min="5" max="600" value="${cfg.work}" class="w-full bg-transparent font-mono font-bold text-sm" />
            </label>
            <label class="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1">
              <span class="text-[var(--muted-foreground)] block">休息(秒)</span>
              <input id="iv-rest" type="number" inputmode="numeric" min="0" max="300" value="${cfg.rest}" class="w-full bg-transparent font-mono font-bold text-sm" />
            </label>
            <label class="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1">
              <span class="text-[var(--muted-foreground)] block">總輪數</span>
              <input id="iv-rounds" type="number" inputmode="numeric" min="1" max="30" value="${cfg.rounds}" class="w-full bg-transparent font-mono font-bold text-sm" />
            </label>
          </div>

          <div class="flex items-center gap-2">
            <button id="iv-toggle" class="flex-1 py-2.5 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-1.5" style="background:${running ? '#d97706' : 'var(--accent)'}">${running ? ic('pause', 'w-4 h-4') : ic('play', 'w-4 h-4')}${running ? '暫停' : phase === 'done' ? '重新開始' : '開始計時'}</button>
            <button id="iv-reset" class="btn-ghost px-3.5 py-2.5 rounded-xl text-xs font-semibold">重置</button>
          </div>

          <button id="iv-log-done" ${!canLog ? 'disabled' : ''} class="w-full py-2 rounded-xl border border-[#06b6d4] text-[#0891b2] text-xs font-bold flex items-center justify-center gap-1.5 ${!canLog ? 'opacity-50' : ''}" style="background:color-mix(in srgb, #06b6d4 10%, var(--card))">${ic('check', 'w-3.5 h-3.5')}${canLog ? `將實計 ${logMins} 分鐘間歇 (Z${cfg.zone}) 記進今日日誌` : '請先按「開始計時」再記錄本次間歇'}</button>
        </div>
      </div>
    `);

    document.getElementById('iv-close').onclick = closeModal;
    document.querySelectorAll('[data-iv-preset]').forEach(b => b.onclick = () => {
      stopModalTimers();
      const p = INTERVAL_PRESETS[b.dataset.ivPreset];
      cfg = { work: p.work, rest: p.rest, rounds: p.rounds, zone: p.zone, name: p.name };
      phase = 'ready'; curRound = 1; remain = 5; running = false; totalElapsedSec = 0;
      paint();
    });
    const syncInputs = () => {
      const wVal = parseInt(document.getElementById('iv-work').value, 10);
      const rVal = parseInt(document.getElementById('iv-rest').value, 10);
      const rdVal = parseInt(document.getElementById('iv-rounds').value, 10);
      cfg.work = Math.max(5, Math.min(600, Number.isFinite(wVal) ? wVal : 20));
      cfg.rest = Math.max(0, Math.min(300, Number.isFinite(rVal) ? rVal : 10));
      cfg.rounds = Math.max(1, Math.min(30, Number.isFinite(rdVal) ? rdVal : 8));
      cfg.name = '自訂間歇';
    };
    ['iv-work', 'iv-rest', 'iv-rounds'].forEach(id => {
      document.getElementById(id).onchange = () => { if (!running) { syncInputs(); phase = 'ready'; curRound = 1; remain = 5; totalElapsedSec = 0; paint(); } };
    });
    document.getElementById('iv-reset').onclick = () => {
      stopModalTimers(); phase = 'ready'; curRound = 1; remain = 5; running = false; totalElapsedSec = 0; paint();
    };
    document.getElementById('iv-toggle').onclick = () => {
      if (phase === 'done') { phase = 'ready'; curRound = 1; remain = 5; totalElapsedSec = 0; }
      running = !running;
      if (running) {
        syncInputs();
        playBeep(660, 120);
        paint();
        state.timerInterval = setInterval(() => {
          remain--;
          if (phase === 'work' || phase === 'rest') totalElapsedSec++;
          if (remain > 0 && remain <= 3) playBeep(523, 90);
          if (remain <= 0) {
            if (phase === 'ready') {
              phase = 'work'; remain = cfg.work; playBeep(880, 260);
            } else if (phase === 'work') {
              if (curRound >= cfg.rounds) {
                phase = 'done'; running = false; stopModalTimers(); playBeep(1046, 360);
              } else if (cfg.rest > 0) {
                phase = 'rest'; remain = cfg.rest; playBeep(440, 220);
              } else {
                curRound++; remain = cfg.work; playBeep(880, 240);
              }
            } else if (phase === 'rest') {
              curRound++; phase = 'work'; remain = cfg.work; playBeep(880, 260);
            }
          }
          paint();
        }, 1000);
      } else {
        stopModalTimers();
        paint();
      }
    };
    document.getElementById('iv-log-done').onclick = () => {
      if (phase === 'ready' && totalElapsedSec === 0) {
        showToast('請先開始計時再記錄本次間歇', 'error');
        return;
      }
      stopModalTimers();
      const totMin = totalElapsedSec > 0 ? Math.max(1, Math.round(totalElapsedSec / 60)) : totalMins;
      const exId = cfg.name.includes('挪威') ? 'cardio_treadmill_run' : 'cardio_burpee';
      const ex = EX_MAP[exId] || EX_MAP['cardio_burpee'];
      const entry = {
        id: ex.id, variantId: null, weightUnit: 'kg', unit: '分', supersetNext: false,
        sets: [{ weight: 0, reps: totMin, zone: cfg.zone, type: 'N', done: true }]
      };
      const existIdx = state.queue.findIndex(q => q.id === ex.id);
      if (existIdx >= 0) state.queue[existIdx].sets.push({ weight: 0, reps: totMin, zone: cfg.zone, type: 'N', done: true });
      else state.queue.push(entry);
      if (typeof startWorkoutClock === 'function') startWorkoutClock(true);
      closeModal();
      state.tab = 'train';
      showToast(`已記錄 ${totMin} 分鐘「${cfg.name} (Z${cfg.zone})」至今日日誌`, 'success');
      render();
    };
  };
  paint();
}

// =========================================================================
// v10.1 MODALS & HELPERS: WARMUP RAMP, PLATE CALC, QUICK HISTORY, SET TIMER,
// SHARE PNG CARD, EDIT CUSTOM TEMPLATE & EDIT CUSTOM EXERCISE
// =========================================================================
function generateWarmupSetsForQueue(qIdx) {
  const item = state.queue[qIdx];
  if (!item) return;
  const ex = EX_MAP[item.id];
  if (!ex || isCardioEx(ex)) return;
  const u = item.weightUnit || 'kg';
  const step = u === 'lbs' ? 5 : 2.5;
  const roundW = (v) => Math.max(0, Math.round(v / step) * step);
  const workSets = item.sets.filter(s => s.type !== 'W');
  const targetW = Math.max(0, ...workSets.map(s => Number(s.weight) || 0));
  if (targetW <= 0) {
    showToast('請先輸入正式組目標重量，再自動產生熱身組', 'error');
    return;
  }
  const hasWarmup = item.sets.some(s => s.type === 'W');
  if (hasWarmup) {
    showToast('此動作已包含熱身組 (W)', 'default');
    return;
  }
  const isBarbell = ex.equipment === 'barbell';
  const barW = u === 'lbs' ? 45 : 20;
  const rawSteps = [];
  if (isBarbell && targetW > barW * 1.35) rawSteps.push({ weight: barW, reps: 10 });
  const rampPcts = targetW >= (u === 'lbs' ? 185 : 80)
    ? [{ p: 0.5, r: 6 }, { p: 0.72, r: 3 }, { p: 0.88, r: 1 }]
    : [{ p: 0.5, r: 8 }, { p: 0.75, r: 4 }];
  rampPcts.forEach(({ p, r }) => {
    const w = roundW(targetW * p);
    if (w > 0 && w < targetW && !rawSteps.some(x => x.weight === w)) {
      rawSteps.push({ weight: w, reps: r });
    }
  });
  if (!rawSteps.length) rawSteps.push({ weight: roundW(targetW * 0.6), reps: 8 });
  const warmups = rawSteps.map(s => ({ weight: s.weight, reps: s.reps, type: 'W', done: false }));
  item.sets = [...warmups, ...item.sets];
  saveWorkoutDraft();
  showToast(`已依目標 ${targetW}${u} 自動插入 ${warmups.length} 組熱身組 (W)`, 'success');
  render();
}

function openPlateCalcModal(initialWeight = 60, unit = 'kg') {
  let targetW = Math.max(0, Number(initialWeight) || (unit === 'lbs' ? 135 : 60));
  let curUnit = unit === 'lbs' ? 'lbs' : 'kg';
  let barW = curUnit === 'lbs' ? 45 : 20;

  const paint = () => {
    const res = calcPlateBreakdown(targetW, barW, curUnit);
    const barPresets = curUnit === 'lbs'
      ? [{ w: 45, l: '45 lbs 奧槓' }, { w: 35, l: '35 lbs 女槓' }, { w: 20, l: '20 lbs 史密斯' }, { w: 0, l: '0 (插片機)' }]
      : [{ w: 20, l: '20 kg 奧槓' }, { w: 15, l: '15 kg 女槓' }, { w: 10, l: '10 kg 史密斯' }, { w: 0, l: '0 (插片機)' }];
    const countMap = {};
    res.plates.forEach(p => { countMap[p.w] = (countMap[p.w] || 0) + 1; });
    const summaryText = Object.entries(countMap).sort((a, b) => Number(b[0]) - Number(a[0])).map(([w, c]) => `${w}${curUnit} × ${c}`).join(' ＋ ');

    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full overflow-hidden shadow-2xl fade-in">
        <div class="px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between">
          <div>
            <h2 class="text-base font-bold flex items-center gap-1.5">${ic('dumbbell', 'w-4 h-4 text-[var(--accent)]')}槓片配重計算機</h2>
            <p class="text-[11px] text-[var(--muted-foreground)]">輸入總重量，自動算出單邊要掛幾片</p>
          </div>
          <button id="pc-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="p-5 space-y-4 text-xs">
          <div class="flex items-center gap-2">
            <div class="flex-1">
              <label class="text-[11px] font-semibold text-[var(--muted-foreground)]">目標總重量</label>
              <div class="flex items-center gap-1.5 mt-1">
                <button id="pc-minus" class="btn-ghost w-9 h-10 rounded-xl font-bold text-base">−</button>
                <input id="pc-weight" type="number" step="${curUnit === 'lbs' ? 5 : 2.5}" min="0" value="${targetW}" class="flex-1 h-10 px-3 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono text-lg font-bold text-center" />
                <button id="pc-plus" class="btn-ghost w-9 h-10 rounded-xl font-bold text-base">+</button>
              </div>
            </div>
            <div class="pt-5">
              <button id="pc-unit" class="btn-ghost h-10 px-3 rounded-xl font-mono font-bold">${curUnit}</button>
            </div>
          </div>

          <div class="space-y-1">
            <div class="text-[11px] font-semibold text-[var(--muted-foreground)]">空槓重量</div>
            <div class="grid grid-cols-2 gap-1.5">
              ${barPresets.map(bp => `<button data-pc-bar="${bp.w}" class="py-1.5 px-2 rounded-xl border text-xs font-semibold transition-all ${barW === bp.w ? 'text-white' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)]'}" style="${barW === bp.w ? 'background:var(--accent); border-color:var(--accent)' : ''}">${bp.l}</button>`).join('')}
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-[var(--background)] border border-[var(--border)] space-y-3">
            <div class="flex items-center justify-between text-[11px] text-[var(--muted-foreground)]">
              <span>單邊配重圖示（每側 <strong class="font-mono text-[var(--foreground)]">${res.loadedPerSide}${curUnit}</strong>）</span>
              <span class="font-mono font-bold text-[var(--foreground)]">實際 ${res.achieved}${curUnit}</span>
            </div>
            <div class="flex items-center justify-center py-2 overflow-x-auto">
              <div class="h-3 w-12 rounded-l-full bg-slate-400"></div>
              <div class="h-6 w-2.5 rounded-sm bg-slate-500"></div>
              <div class="flex items-center gap-0.5 px-0.5">
                ${res.plates.length ? res.plates.map(p => `<div style="background:${p.color}; height:${p.h}px" class="min-w-[20px] px-1 rounded text-[9px] font-mono font-bold text-white flex items-center justify-center shadow-sm">${p.w}</div>`).join('') : '<span class="px-3 text-[11px] text-[var(--muted-foreground)]">僅空槓，無需加片</span>'}
              </div>
              <div class="h-2.5 w-8 rounded-r-full bg-slate-400"></div>
            </div>
            <div class="text-center font-mono text-xs font-bold text-[var(--foreground)]">
              ${summaryText ? `單邊：${summaryText}` : '空槓即可'}
            </div>
            ${Math.abs(res.remainderTotal) > 0.01 ? `<div class="text-center text-[11px] text-[#d97706]">尚差 ${res.remainderTotal}${curUnit}（最小片為 ${curUnit === 'lbs' ? '2.5 lbs' : '1.25 kg'}）</div>` : ''}
          </div>
        </div>
      </div>
    `);
    document.getElementById('pc-close').onclick = closeModal;
    const inp = document.getElementById('pc-weight');
    inp.onchange = () => { targetW = Math.max(0, Number(inp.value) || 0); paint(); };
    document.getElementById('pc-minus').onclick = () => { targetW = Math.max(0, targetW - (curUnit === 'lbs' ? 10 : 5)); paint(); };
    document.getElementById('pc-plus').onclick = () => { targetW = targetW + (curUnit === 'lbs' ? 10 : 5); paint(); };
    document.getElementById('pc-unit').onclick = () => {
      curUnit = curUnit === 'kg' ? 'lbs' : 'kg';
      barW = curUnit === 'lbs' ? 45 : 20;
      paint();
    };
    document.querySelectorAll('[data-pc-bar]').forEach(b => b.onclick = () => { barW = Number(b.dataset.pcBar) || 0; paint(); });
  };
  paint();
}

function openExQuickHistoryModal(exId, variantId = null) {
  const ex = EX_MAP[exId];
  if (!ex) return;
  const rows = [];
  (state.history || []).forEach(log => {
    const matches = (log.items || []).filter(it => it.id === exId && (!variantId || (it.variantId || '') === variantId));
    if (!matches.length) return;
    matches.forEach(it => {
      let best1RM = 0;
      (it.sets || []).forEach(s => {
        if (!isEffectiveSet(s)) return;
        const w = getEffectiveSetLoadKg(ex, s, it.weightUnit, log.date);
        if (w > 0 && Number(s.reps) > 0) best1RM = Math.max(best1RM, calcEpley1RM(w, Number(s.reps)));
      });
      rows.push({ date: log.date, gym: log.gym || '', note: log.note || '', variantLabel: it.variantLabel || '', unit: it.weightUnit || 'kg', sets: it.sets || [], best1RM });
    });
  });
  const recent = rows.slice(0, 6);
  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-lg w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl fade-in">
      <div class="shrink-0 px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between gap-2">
        <div class="min-w-0">
          <h2 class="text-base font-bold truncate">${escapeHtml(ex.name)} · 近期歷史</h2>
          <p class="text-[11px] text-[var(--muted-foreground)]">最近 ${recent.length} 次訓練組數與估算 1RM 速查</p>
        </div>
        <button id="qh-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="flex-1 overflow-y-auto p-4 space-y-2.5 text-xs">
        ${recent.length ? recent.map(r => `
          <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <div class="font-mono font-bold text-[var(--foreground)]">${escapeHtml(r.date)} ${r.gym ? `<span class="font-sans font-normal text-[11px] text-[var(--muted-foreground)]">· ${escapeHtml(r.gym)}</span>` : ''}</div>
              ${r.best1RM > 0 ? `<span class="px-2 py-0.5 rounded-md font-mono font-bold text-[11px]" style="background:color-mix(in srgb, var(--accent) 12%, var(--card)); color:var(--accent)">1RM ${fmtWeight(r.best1RM, r.unit)}${r.unit}</span>` : ''}
            </div>
            ${r.variantLabel ? `<div class="text-[11px] text-[var(--muted-foreground)]">器械：${escapeHtml(r.variantLabel)}</div>` : ''}
            <div class="flex flex-wrap gap-1.5">
              ${r.sets.map((s, idx) => {
                const tag = s.type === 'W' ? 'W' : s.type === 'D' ? 'D' : s.type === 'F' ? 'F' : `#${idx + 1}`;
                const txt = s.unit === '分' ? `${s.reps}分 Z${s.zone || 2}` : `${s.weight || 0}${r.unit}×${s.reps}${s.unit || ''}`;
                return `<span class="px-2 py-0.5 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-[11px] ${s.type === 'W' ? 'opacity-65' : ''}">${tag} ${txt}</span>`;
              }).join('')}
            </div>
            ${r.note ? `<div class="text-[11px] text-[var(--muted-foreground)]">筆記：${escapeHtml(r.note)}</div>` : ''}
          </div>
        `).join('') : `<div class="py-8 text-center text-[var(--muted-foreground)]">此動作尚無歷史訓練紀錄</div>`}
      </div>
      <div class="shrink-0 px-5 py-3 border-t border-[var(--border)] flex justify-end">
        <button id="qh-ok" class="btn-ghost px-4 py-1.5 rounded-xl text-xs font-semibold">關閉</button>
      </div>
    </div>
  `);
  document.getElementById('qh-close').onclick = closeModal;
  document.getElementById('qh-ok').onclick = closeModal;
}

function openSetTimerModal(qIdx, sIdx) {
  const item = state.queue[qIdx];
  const s = item?.sets?.[sIdx];
  if (!item || !s) return;
  const ex = EX_MAP[item.id];
  const isUnilateralDefault = Boolean(ex && (ex.unilateral || /side_plank|copenhagen|單邊|單腳|單腿|側棒|單手|單臂/i.test((ex.id || '') + (ex.name || ''))));
  let mode = isUnilateralDefault ? 'down' : 'up'; // 'up' stopwatch | 'down' countdown
  let bilateralSwitch = isUnilateralDefault; // Left -> 5s prep -> Right
  let phase = 'left'; // 'left' | 'prep' | 'right' | 'done'
  let targetSec = Math.max(10, Number(s.reps) || 45);
  const PREP_SEC = 5;
  let elapsed = 0;
  let running = false;
  let startedAt = 0;

  const paint = () => {
    const phaseTarget = (mode === 'down' && bilateralSwitch)
      ? (phase === 'prep' ? PREP_SEC : targetSec)
      : targetSec;
    const shown = mode === 'up' ? elapsed : Math.max(0, phaseTarget - elapsed);
    const phaseBanner = (mode === 'down' && bilateralSwitch)
      ? (phase === 'left' ? { text: '第 1 側 · 左邊計時', col: '#ffb300' }
        : phase === 'prep' ? { text: '換邊準備（請轉向右側）', col: '#f43f5e' }
        : phase === 'right' ? { text: '第 2 側 · 右邊計時', col: '#10b981' }
        : { text: '✓ 左右兩側皆已完成', col: '#10b981' })
      : null;

    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl fade-in">
        <div class="px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between">
          <div class="min-w-0">
            <h2 class="text-sm font-bold truncate">${escapeHtml(ex?.name || '計時動作')} · 第 ${sIdx + 1} 組</h2>
            <p class="text-[11px] text-[var(--muted-foreground)]">完成後一鍵寫入該組秒數並打勾</p>
          </div>
          <button id="st-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="p-5 space-y-3.5 text-center">
          <div class="inline-flex rounded-xl p-1 bg-[var(--secondary)] text-xs font-semibold">
            <button id="st-m-up" class="px-3 py-1 rounded-lg ${mode === 'up' ? 'bg-[var(--card)] shadow-sm text-[var(--foreground)]' : 'text-[var(--muted-foreground)]'}">正數碼錶</button>
            <button id="st-m-down" class="px-3 py-1 rounded-lg ${mode === 'down' ? 'bg-[var(--card)] shadow-sm text-[var(--foreground)]' : 'text-[var(--muted-foreground)]'}">倒數計時 (${targetSec}s)</button>
          </div>
          ${mode === 'down' ? `
            <div>
              <button id="st-toggle-sides" type="button" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors" style="${bilateralSwitch ? 'background:color-mix(in srgb, var(--accent) 16%, var(--background)); border-color:var(--accent); color:var(--accent)' : 'background:var(--background); border-color:var(--border); color:var(--muted-foreground)'}">
                ${bilateralSwitch ? '✓ 已啟用：左邊 → 5秒換邊 → 右邊' : '開啟單邊左右切換（左 → 5s → 右）'}
              </button>
            </div>
          ` : ''}
          ${phaseBanner ? `<div id="st-phase-pill" class="inline-block px-3 py-1 rounded-full text-xs font-bold" style="background:color-mix(in srgb, ${phaseBanner.col} 18%, var(--background)); color:${phaseBanner.col}">${phaseBanner.text}</div>` : ''}
          <div id="st-readout" class="font-mono text-5xl font-extrabold tabular-nums tracking-tight" style="color:${phaseBanner ? phaseBanner.col : 'var(--accent)'}">${formatMMSS(shown)}</div>
          <div class="flex items-center justify-center gap-2">
            <button id="st-toggle" class="px-5 py-2.5 rounded-xl text-white text-sm font-bold shadow-sm" style="background:var(--accent)">${running ? '暫停' : (elapsed > 0 || phase !== 'left' ? '繼續' : '開始計時')}</button>
            <button id="st-reset" class="btn-ghost px-3.5 py-2.5 rounded-xl text-xs font-semibold">歸零</button>
          </div>
          <button id="st-apply" class="w-full py-2.5 rounded-xl text-white text-xs font-bold" style="background:#059669">寫入 ${Math.max(1, mode === 'up' ? (elapsed || targetSec) : (phase === 'done' ? targetSec : (elapsed > 0 ? Math.min(targetSec, elapsed) : targetSec)))} 秒並完成此組</button>
        </div>
      </div>
    `);
    const getAppliedSec = () => {
      if (mode === 'up') return Math.max(1, elapsed > 0 ? elapsed : targetSec);
      if (phase === 'done') return targetSec;
      if (bilateralSwitch && phase === 'right') return Math.max(1, Math.min(targetSec, elapsed || targetSec));
      return Math.max(1, elapsed > 0 ? Math.min(targetSec, elapsed) : targetSec);
    };
    const stopTick = () => { if (state.timerInterval) { clearInterval(state.timerInterval); state.timerInterval = null; } };
    const startTick = () => {
      stopTick();
      startedAt = Date.now() - elapsed * 1000;
      state.timerInterval = setInterval(() => {
        elapsed = Math.floor((Date.now() - startedAt) / 1000);
        const curTarget = (mode === 'down' && bilateralSwitch) ? (phase === 'prep' ? PREP_SEC : targetSec) : targetSec;
        const cur = mode === 'up' ? elapsed : Math.max(0, curTarget - elapsed);
        const el = document.getElementById('st-readout');
        if (el) el.textContent = formatMMSS(cur);
        const ap = document.getElementById('st-apply');
        if (ap) ap.textContent = `寫入 ${getAppliedSec()} 秒並完成此組`;
        if (mode === 'down' && cur <= 0) {
          if (bilateralSwitch && phase === 'left') {
            phase = 'prep';
            elapsed = 0;
            startedAt = Date.now();
            triggerRestAlert(true);
            showToast('左側完成！5 秒後自動開始右側', 'info');
            paint();
            startTick();
          } else if (bilateralSwitch && phase === 'prep') {
            phase = 'right';
            elapsed = 0;
            startedAt = Date.now();
            triggerRestAlert(true);
            showToast('開始右側靜態計時！', 'success');
            paint();
            startTick();
          } else {
            stopTick();
            running = false;
            phase = 'done';
            triggerRestAlert(true);
            showToast(bilateralSwitch ? '左右雙側靜態目標皆已完成！' : '目標秒數達成！', 'success');
            paint();
          }
        }
      }, 250);
    };
    document.getElementById('st-close').onclick = () => { stopTick(); closeModal(); };
    document.getElementById('st-m-up').onclick = () => { stopTick(); running = false; mode = 'up'; elapsed = 0; phase = 'left'; paint(); };
    document.getElementById('st-m-down').onclick = () => { stopTick(); running = false; mode = 'down'; elapsed = 0; phase = 'left'; paint(); };
    const sideBtn = document.getElementById('st-toggle-sides');
    if (sideBtn) sideBtn.onclick = () => { stopTick(); running = false; bilateralSwitch = !bilateralSwitch; elapsed = 0; phase = 'left'; paint(); };
    document.getElementById('st-reset').onclick = () => { stopTick(); running = false; elapsed = 0; phase = 'left'; paint(); };
    document.getElementById('st-toggle').onclick = () => {
      if (running) { stopTick(); running = false; paint(); }
      else {
        if (phase === 'done') { phase = 'left'; elapsed = 0; }
        running = true; paint(); startTick();
      }
    };
    document.getElementById('st-apply').onclick = () => {
      stopTick();
      const val = getAppliedSec();
      s.reps = val;
      if (!s.done) toggleSetDone(qIdx, sIdx);
      else { saveWorkoutDraft(); render(); }
      closeModal();
      if (state.focusModeActive && typeof renderFocusWorkoutOverlay === 'function') renderFocusWorkoutOverlay();
      showToast(`已填入 ${val} 秒並標記完成`, 'success');
    };
  };
  paint();
}

function openShareWorkoutCardModal(logId) {
  const log = (state.history || []).find(h => h.id === logId) || state.history?.[0];
  if (!log) { showToast('尚無可分享的訓練紀錄', 'error'); return; }
  let darkCard = true;

  const drawCanvas = (canvas) => {
    if (!canvas) return;
    const W = 1080, H = 1350;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    const bg1 = darkCard ? '#141416' : '#f8fafc';
    const bg2 = darkCard ? '#1b1c20' : '#e2e8f0';
    const cardBg = darkCard ? 'rgba(255,255,255,0.045)' : '#ffffff';
    const borderCol = darkCard ? 'rgba(255,179,0,0.22)' : 'rgba(15,23,42,0.10)';
    const fg = darkCard ? '#ede4e8' : '#0f172a';
    const muted = darkCard ? '#9a98a0' : '#475569';
    const accent = darkCard ? '#ffb300' : '#d97706';
    const volt = darkCard ? '#e2ff00' : '#059669';

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, bg1); grad.addColorStop(1, bg2);
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

    // Subtle telemetry grid in dark mode
    if (darkCard) {
      ctx.strokeStyle = 'rgba(237,228,232,0.035)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 48) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
      for (let gy = 0; gy < H; gy += 48) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
    }

    // Subtle amber/volt glow
    const glow = ctx.createRadialGradient(W * 0.84, H * 0.12, 20, W * 0.84, H * 0.12, 440);
    glow.addColorStop(0, darkCard ? 'rgba(255,179,0,0.22)' : 'rgba(217,119,6,0.12)');
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);

    const roundRect = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    };

    // GrowLab concentric G emblem
    const cx = 112, cy = 112;
    ctx.fillStyle = '#141416';
    roundRect(72, 72, 80, 80, 22); ctx.fill();
    ctx.strokeStyle = 'rgba(255,179,0,0.45)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy, 26, 0.25, Math.PI * 1.82); ctx.strokeStyle = '#ffb300'; ctx.lineWidth = 6.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 17, 0.15, Math.PI * 1.72); ctx.strokeStyle = '#e2ff00'; ctx.lineWidth = 5.5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 21, cy); ctx.strokeStyle = '#f8ff9c'; ctx.lineWidth = 5.5; ctx.stroke();

    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = fg;
    ctx.font = 'bold 42px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('GrowLab', 174, 108);
    ctx.fillStyle = muted;
    ctx.font = '600 24px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(`${log.date || ''}${log.gym ? ' · ' + log.gym : ''}`, 174, 144);

    // Title
    ctx.fillStyle = fg;
    ctx.font = 'bold 58px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(log.title || '訓練完成戰績', 72, 245);

    // 3 KPI Cards
    const kpis = [
      { l: '總容量', v: log.totalVolume > 0 ? `${fmtVolume(log.totalVolume)} ${state.volumeUnit || 'kg'}` : `${log.cardioMins || 0} 分`, c: accent },
      { l: '有效組數', v: `${log.effectiveSets ?? log.totalSets ?? 0} 組`, c: volt },
      { l: '訓練時長', v: `${log.durationMin || 0} 分鐘`, c: fg }
    ];
    kpis.forEach((k, idx) => {
      const x = 72 + idx * 320, y = 290, w = 296, h = 156;
      ctx.fillStyle = cardBg; roundRect(x, y, w, h, 26); ctx.fill();
      ctx.strokeStyle = borderCol; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = muted; ctx.font = '600 24px -apple-system, sans-serif';
      ctx.fillText(k.l, x + 28, y + 54);
      ctx.fillStyle = k.c; ctx.font = 'bold 42px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText(k.v, x + 28, y + 118);
    });

    // Muscles pills
    let pillX = 72, pillY = 490;
    const mIds = (log.muscles && log.muscles.length) ? log.muscles : [];
    mIds.slice(0, 6).forEach(mid => {
      const m = MUSCLE_MAP[mid];
      const lbl = m ? m.name : mid;
      const col = m?.color || accent;
      ctx.font = 'bold 24px -apple-system, sans-serif';
      const tw = ctx.measureText(lbl).width + 44;
      ctx.fillStyle = col; roundRect(pillX, pillY, tw, 48, 24); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.fillText(lbl, pillX + 22, pillY + 33);
      pillX += tw + 16;
    });

    // Exercises breakdown card
    const listY = 575, listH = 630;
    ctx.fillStyle = cardBg; roundRect(72, listY, W - 144, listH, 28); ctx.fill();
    ctx.strokeStyle = borderCol; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = muted; ctx.font = 'bold 24px -apple-system, sans-serif';
    ctx.fillText(`本次動作明細（共 ${(log.items || []).length} 項）`, 108, listY + 54);

    (log.items || []).slice(0, 7).forEach((it, idx) => {
      const ex = EX_MAP[it.id];
      const rowY = listY + 112 + idx * 72;
      const eff = (it.sets || []).filter(isEffectiveSet);
      const topW = eff.reduce((m, s) => Math.max(m, Number(s.weight) || 0), 0);
      const u = it.weightUnit || 'kg';
      const rightTxt = isCardioEx(ex)
        ? `${(it.sets || []).reduce((a, b) => a + (Number(b.reps) || 0), 0)} 分`
        : `${eff.length || (it.sets || []).length} 組${topW > 0 ? ` · 最高 ${topW}${u}` : ''}`;
      ctx.fillStyle = fg; ctx.font = 'bold 30px -apple-system, sans-serif';
      const nameStr = (ex?.name || it.customName || it.id).slice(0, 18);
      ctx.fillText(`${idx + 1}. ${nameStr}`, 108, rowY);
      ctx.fillStyle = idx === 0 ? volt : accent; ctx.font = 'bold 26px ui-monospace, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(rightTxt, W - 108, rowY);
      ctx.textAlign = 'left';
    });

    // Footer
    ctx.fillStyle = muted; ctx.font = '600 24px -apple-system, sans-serif';
    ctx.fillText(`GrowLab v${APP_VERSION} · TRAINING · ANALYSIS · RECOVERY`, 72, H - 64);
  };

  const paint = () => {
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl fade-in">
        <div class="shrink-0 px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between">
          <div>
            <h2 class="text-base font-bold">完訓戰績分享圖卡</h2>
            <p class="text-[11px] text-[var(--muted-foreground)]">1080×1350 高清 PNG · 適合 IG Story / WhatsApp</p>
          </div>
          <button id="sc-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="flex-1 overflow-y-auto p-4 space-y-3">
          <div class="flex items-center justify-center gap-2 text-xs">
            <button id="sc-dark" class="px-3 py-1.5 rounded-xl font-semibold border ${darkCard ? 'text-white' : 'bg-[var(--background)] border-[var(--border)]'}" style="${darkCard ? 'background:#0f172a; border-color:#0f172a' : ''}">深色戰績卡</button>
            <button id="sc-light" class="px-3 py-1.5 rounded-xl font-semibold border ${!darkCard ? 'text-white' : 'bg-[var(--background)] border-[var(--border)]'}" style="${!darkCard ? 'background:var(--accent); border-color:var(--accent)' : ''}">淺色極簡卡</button>
          </div>
          <canvas id="sc-canvas" class="w-full rounded-xl border border-[var(--border)] shadow-sm"></canvas>
        </div>
        <div class="shrink-0 px-5 py-3 border-t border-[var(--border)] flex items-center justify-end gap-2">
          <button id="sc-download" class="flex-1 py-2.5 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1.5" style="background:var(--accent)">${ic('download', 'w-4 h-4')}儲存 PNG 圖卡</button>
        </div>
      </div>
    `);
    const cv = document.getElementById('sc-canvas');
    drawCanvas(cv);
    document.getElementById('sc-close').onclick = closeModal;
    document.getElementById('sc-dark').onclick = () => { darkCard = true; paint(); };
    document.getElementById('sc-light').onclick = () => { darkCard = false; paint(); };
    document.getElementById('sc-download').onclick = async () => {
      try {
        const dataUrl = cv.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = `GrowLab_${log.date || 'workout'}.png`;
        a.click();
        showToast('已下載戰績圖卡 PNG', 'success');
      } catch (e) {
        showToast('匯出圖片失敗', 'error');
      }
    };
  };
  paint();
}

function openEditCustomTemplateModal(tplId) {
  const idx = (state.customTemplates || []).findIndex(t => t.id === tplId);
  if (idx < 0) return;
  const draft = JSON.parse(JSON.stringify(state.customTemplates[idx]));
  if (!Array.isArray(draft.ids)) draft.ids = [];
  if (!Array.isArray(draft.supersets)) draft.supersets = draft.ids.map(() => false);

  const paint = () => {
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl fade-in">
        <div class="shrink-0 px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between">
          <h2 class="text-base font-bold">編輯我的常用課表</h2>
          <button id="ect-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
          <label class="block space-y-1">
            <span class="font-semibold text-[var(--muted-foreground)]">課表名稱</span>
            <input id="ect-name" type="text" value="${escapeHtml(draft.name || '')}" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] text-sm font-bold" />
          </label>
          <div class="space-y-1.5">
            <div class="font-semibold text-[var(--muted-foreground)]">動作清單（${draft.ids.length} 項）</div>
            ${draft.ids.map((id, i) => `
              <div class="flex items-center justify-between gap-2 p-2 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                <span class="font-semibold truncate">${i + 1}. ${escapeHtml(EX_MAP[id]?.name || id)}</span>
                <div class="flex items-center gap-1 shrink-0">
                  ${i > 0 ? `<button data-ect-up="${i}" class="btn-ghost px-1.5 py-0.5 rounded">↑</button>` : ''}
                  ${i < draft.ids.length - 1 ? `<button data-ect-dn="${i}" class="btn-ghost px-1.5 py-0.5 rounded">↓</button>` : ''}
                  <button data-ect-del="${i}" class="px-1.5 py-0.5 rounded text-[#e11d48] hover:bg-[#e11d48]/10">✕</button>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="flex items-center gap-2 pt-1">
            <select id="ect-add-sel" class="flex-1 h-9 px-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
              <option value="">＋ 加入動作到此課表...</option>
              ${EXERCISES.map(e => `<option value="${e.id}">${escapeHtml(e.name)}</option>`).join('')}
            </select>
            <button id="ect-add-btn" class="px-3 h-9 rounded-xl text-white font-bold" style="background:var(--accent)">加入</button>
          </div>
        </div>
        <div class="shrink-0 px-5 py-3 border-t border-[var(--border)] flex justify-end gap-2">
          <button id="ect-cancel" class="btn-ghost px-4 py-2 rounded-xl text-xs font-semibold">取消</button>
          <button id="ect-save" class="px-5 py-2 rounded-xl text-white text-xs font-bold" style="background:var(--accent)">儲存課表</button>
        </div>
      </div>
    `);
    const syncName = () => { const v = document.getElementById('ect-name')?.value?.trim(); if (v) draft.name = v; };
    document.getElementById('ect-close').onclick = closeModal;
    document.getElementById('ect-cancel').onclick = closeModal;
    document.getElementById('ect-add-btn').onclick = () => {
      syncName();
      const id = document.getElementById('ect-add-sel')?.value;
      if (id && !draft.ids.includes(id)) { draft.ids.push(id); draft.supersets.push(false); paint(); }
    };
    document.querySelectorAll('[data-ect-up]').forEach(b => b.onclick = () => {
      syncName(); const i = Number(b.dataset.ectUp);
      if (i > 0) { [draft.ids[i - 1], draft.ids[i]] = [draft.ids[i], draft.ids[i - 1]]; paint(); }
    });
    document.querySelectorAll('[data-ect-dn]').forEach(b => b.onclick = () => {
      syncName(); const i = Number(b.dataset.ectDn);
      if (i < draft.ids.length - 1) { [draft.ids[i + 1], draft.ids[i]] = [draft.ids[i], draft.ids[i + 1]]; paint(); }
    });
    document.querySelectorAll('[data-ect-del]').forEach(b => b.onclick = () => {
      syncName(); const i = Number(b.dataset.ectDel);
      draft.ids.splice(i, 1); draft.supersets.splice(i, 1); paint();
    });
    document.getElementById('ect-save').onclick = () => {
      syncName();
      if (!draft.name || !draft.ids.length) { showToast('請輸入課表名稱並保留至少 1 個動作', 'error'); return; }
      state.customTemplates[idx] = draft;
      savePersisted();
      closeModal();
      showToast(`已更新課表「${draft.name}」`, 'success');
      render();
    };
  };
  paint();
}

function openEditCustomExerciseModal(exId) {
  const idx = (state.customExercises || []).findIndex(e => e.id === exId);
  if (idx < 0) return;
  const orig = state.customExercises[idx];
  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full overflow-hidden shadow-2xl fade-in">
      <div class="px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between">
        <h2 class="text-base font-bold">編輯自訂動作</h2>
        <button id="ece-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="p-5 space-y-3 text-xs">
        <label class="block space-y-1">
          <span class="font-semibold text-[var(--muted-foreground)]">動作名稱</span>
          <input id="ece-name" type="text" value="${escapeHtml(orig.name || '')}" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] text-sm font-bold" />
        </label>
        <div class="grid grid-cols-2 gap-2.5">
          <label class="space-y-1">
            <span class="font-semibold text-[var(--muted-foreground)]">主要肌群</span>
            <select id="ece-muscle" class="w-full h-9 px-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
              ${MUSCLES.map(m => `<option value="${m.id}" ${orig.muscle === m.id ? 'selected' : ''}>${m.name}</option>`).join('')}
            </select>
          </label>
          <label class="space-y-1">
            <span class="font-semibold text-[var(--muted-foreground)]">器材</span>
            <select id="ece-equip" class="w-full h-9 px-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
              ${EQUIPMENT.filter(e => e.id !== 'all').map(e => `<option value="${e.id}" ${orig.equipment === e.id ? 'selected' : ''}>${e.name}</option>`).join('')}
            </select>
          </label>
        </div>
        <label class="block space-y-1">
          <span class="font-semibold text-[var(--muted-foreground)]">計量單位</span>
          <select id="ece-unit" class="w-full h-9 px-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
            <option value="下" ${(orig.unit || '下') === '下' ? 'selected' : ''}>下數 (reps)</option>
            <option value="秒" ${orig.unit === '秒' ? 'selected' : ''}>秒數 (sec)</option>
          </select>
        </label>
      </div>
      <div class="px-5 py-3 border-t border-[var(--border)] flex justify-end gap-2">
        <button id="ece-cancel" class="btn-ghost px-4 py-2 rounded-xl text-xs font-semibold">取消</button>
        <button id="ece-save" class="px-5 py-2 rounded-xl text-white text-xs font-bold" style="background:var(--accent)">儲存動作</button>
      </div>
    </div>
  `);
  document.getElementById('ece-close').onclick = closeModal;
  document.getElementById('ece-cancel').onclick = closeModal;
  document.getElementById('ece-save').onclick = () => {
    const name = (document.getElementById('ece-name')?.value || '').trim();
    if (!name) { showToast('請輸入動作名稱', 'error'); return; }
    state.customExercises[idx] = {
      ...orig,
      name,
      muscle: document.getElementById('ece-muscle')?.value || orig.muscle,
      equipment: document.getElementById('ece-equip')?.value || orig.equipment,
      unit: document.getElementById('ece-unit')?.value || '下'
    };
    syncExerciseRegistry();
    savePersisted();
    closeModal();
    showToast(`已更新自訂動作「${name}」`, 'success');
    render();
  };
}

// =========================================================================
// v10.2 MODALS & HELPERS: REPS CASCADE, BODY MEASUREMENTS & WRAPPED REPORT
// =========================================================================
function updateSetRepsCascade(qIdx, sIdx, rawVal, cascade = true) {
  const item = state.queue[qIdx];
  if (!item || !item.sets?.[sIdx]) return;
  const v = Math.max(1, Math.min(600, Math.round(Number(rawVal) || 1)));
  const srcType = item.sets[sIdx].type || 'N';
  item.sets[sIdx].reps = v;
  if (cascade && srcType !== 'W') {
    for (let k = sIdx + 1; k < item.sets.length; k++) {
      if (!item.sets[k].done && (item.sets[k].type || 'N') === srcType) {
        item.sets[k].reps = v;
      }
    }
  }
  saveWorkoutDraft();
  if (typeof syncQueueNumberInputs === 'function') syncQueueNumberInputs(qIdx);
}

function openBodyMeasurementsModal() {
  const METRICS = [
    { id: 'bodyFat', label: '體脂率', unit: '%', color: '#e11d48', step: '0.1', ph: '16.5' },
    { id: 'waist',   label: '腰圍',   unit: 'cm', color: '#d97706', step: '0.5', ph: '78.0' },
    { id: 'chest',   label: '胸圍',   unit: 'cm', color: '#2563eb', step: '0.5', ph: '100.0' },
    { id: 'arm',     label: '臂圍',   unit: 'cm', color: '#7c3aed', step: '0.5', ph: '36.5' },
    { id: 'thigh',   label: '大腿圍', unit: 'cm', color: '#059669', step: '0.5', ph: '56.0' }
  ];
  let activeKey = 'waist';

  const renderTrendSVG = (key) => {
    const m = METRICS.find(x => x.id === key) || METRICS[0];
    const pts = (state.bodyMeasurements || [])
      .filter(r => typeof r[key] === 'number' && r[key] > 0)
      .slice()
      .sort((a, b) => String(a.date).localeCompare(String(b.date)))
      .slice(-12);
    if (pts.length < 2) {
      const one = pts[0];
      return `<div class="p-4 text-center text-xs text-[var(--muted-foreground)]">${one ? `最新 ${m.label}：<strong class="font-mono text-[var(--foreground)]">${one[key]} ${m.unit}</strong>（再記錄 1 次即可顯示趨勢折線）` : `尚無${m.label}紀錄，在上方輸入第一筆吧！`}</div>`;
    }
    const W = 320, H = 115, padL = 34, padR = 14, padT = 14, padB = 22;
    const vals = pts.map(p => p[key]);
    const minV = Math.min(...vals), maxV = Math.max(...vals);
    const span = Math.max(0.5, maxV - minV);
    const xAt = (i) => padL + (i / (pts.length - 1)) * (W - padL - padR);
    const yAt = (v) => padT + (1 - (v - minV) / span) * (H - padT - padB);
    const poly = pts.map((p, i) => `${xAt(i).toFixed(1)},${yAt(p[key]).toFixed(1)}`).join(' ');
    const delta = Math.round((pts[pts.length - 1][key] - pts[0][key]) * 10) / 10;
    const deltaTxt = `${delta > 0 ? '+' : ''}${delta} ${m.unit}`;
    return `
      <div class="space-y-1">
        <div class="flex items-center justify-between text-[11px] px-1">
          <span class="font-bold" style="color:${m.color}">${m.label}趨勢（近 ${pts.length} 筆）</span>
          <span class="font-mono text-[var(--muted-foreground)]">最新 <strong class="text-[var(--foreground)]">${pts[pts.length - 1][key]}${m.unit}</strong> (${deltaTxt})</span>
        </div>
        <svg viewBox="0 0 ${W} ${H}" class="w-full h-28">
          <line x1="${padL}" y1="${padT}" x2="${W - padR}" y2="${padT}" stroke="var(--border)" stroke-dasharray="3,3" />
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--border)" />
          <text x="${padL - 4}" y="${padT + 4}" text-anchor="end" font-size="9" fill="var(--muted-foreground)">${maxV}</text>
          <text x="${padL - 4}" y="${H - padB + 3}" text-anchor="end" font-size="9" fill="var(--muted-foreground)">${minV}</text>
          <polyline fill="none" stroke="${m.color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${poly}" />
          ${pts.map((p, i) => `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(p[key]).toFixed(1)}" r="3.2" fill="${m.color}" /><title>${p.date}: ${p[key]}${m.unit}</title>`).join('')}
          <text x="${padL}" y="${H - 5}" font-size="9" fill="var(--muted-foreground)">${pts[0].date.slice(5)}</text>
          <text x="${W - padR}" y="${H - 5}" text-anchor="end" font-size="9" fill="var(--muted-foreground)">${pts[pts.length - 1].date.slice(5)}</text>
        </svg>
      </div>`;
  };

  const paint = () => {
    const logs = (state.bodyMeasurements || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const latest = logs[0] || {};
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl fade-in">
        <div class="shrink-0 px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between">
          <div>
            <h2 class="text-base font-bold flex items-center gap-1.5">${ic('activity', 'w-4 h-4 text-[var(--accent)]')}身體圍度與體脂追蹤</h2>
            <p class="text-[11px] text-[var(--muted-foreground)]">記錄腰圍／胸圍／臂圍／大腿圍／體脂 %，看清增肌減脂真實變化</p>
          </div>
          <button id="bm-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-xs">
          <div class="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="font-bold">新增量測紀錄（留空欄位略過）</span>
              <input id="bm-date" type="date" value="${formatDateISO(new Date())}" class="h-8 px-2 rounded-lg bg-[var(--card)] border border-[var(--border)] font-mono text-xs" />
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
              ${METRICS.map(m => `
                <label class="space-y-0.5">
                  <span class="text-[11px] text-[var(--muted-foreground)] font-semibold">${m.label} (${m.unit})</span>
                  <input id="bm-in-${m.id}" type="number" step="${m.step}" min="0" placeholder="${latest[m.id] || m.ph}" class="w-full h-9 px-2.5 rounded-xl bg-[var(--card)] border border-[var(--border)] font-mono" />
                </label>
              `).join('')}
            </div>
            <button id="bm-add" class="w-full py-2 rounded-xl text-white font-bold" style="background:var(--accent)">儲存本次圍度紀錄</button>
          </div>

          <div class="space-y-2">
            <div class="flex flex-wrap gap-1.5">
              ${METRICS.map(m => `<button data-bm-tab="${m.id}" class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${activeKey === m.id ? 'text-white' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)]'}" style="${activeKey === m.id ? `background:${m.color}; border-color:${m.color}` : ''}">${m.label}</button>`).join('')}
            </div>
            <div class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-2.5">
              ${renderTrendSVG(activeKey)}
            </div>
          </div>

          ${logs.length ? `
            <div class="space-y-1.5">
              <div class="font-bold text-[var(--muted-foreground)]">近期紀錄（${logs.length} 筆）</div>
              ${logs.slice(0, 8).map((r, idx) => `
                <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-2">
                  <div class="min-w-0">
                    <div class="font-mono font-bold">${escapeHtml(r.date)}</div>
                    <div class="text-[11px] text-[var(--muted-foreground)] flex flex-wrap gap-x-2.5 gap-y-0.5 mt-0.5">
                      ${METRICS.filter(m => r[m.id] > 0).map(m => `<span>${m.label} <strong class="font-mono text-[var(--foreground)]">${r[m.id]}${m.unit}</strong></span>`).join('')}
                    </div>
                  </div>
                  <button data-bm-del="${r.id || idx}" class="p-1.5 rounded-lg text-[var(--muted-foreground)] hover:text-[#e11d48] shrink-0">${ic('trash', 'w-3.5 h-3.5')}</button>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    `);
    document.getElementById('bm-close').onclick = closeModal;
    document.querySelectorAll('[data-bm-tab]').forEach(b => b.onclick = () => { activeKey = b.dataset.bmTab; paint(); });
    document.getElementById('bm-add').onclick = () => {
      const rec = { id: 'bm_' + Date.now(), date: document.getElementById('bm-date')?.value || formatDateISO(new Date()) };
      let hasAny = false;
      METRICS.forEach(m => {
        const v = Number(document.getElementById('bm-in-' + m.id)?.value);
        if (v > 0) { rec[m.id] = Math.round(v * 10) / 10; hasAny = true; }
      });
      if (!hasAny) { showToast('請至少輸入一項圍度或體脂數值', 'error'); return; }
      if (!Array.isArray(state.bodyMeasurements)) state.bodyMeasurements = [];
      state.bodyMeasurements.unshift(rec);
      savePersisted();
      showToast('已儲存身體圍度紀錄', 'success');
      paint();
    };
    document.querySelectorAll('[data-bm-del]').forEach(b => b.onclick = () => {
      const key = b.dataset.bmDel;
      state.bodyMeasurements = (state.bodyMeasurements || []).filter((r, i) => String(r.id || i) !== key);
      savePersisted();
      paint();
    });
  };
  paint();
}

function openWrappedReportModal(initPeriod = 'month') {
  let period = initPeriod === 'year' ? 'year' : 'month';

  const buildStats = () => {
    const now = new Date();
    const prefix = period === 'year' ? String(now.getFullYear()) : `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const logs = (state.history || []).filter(h => String(h.date || '').startsWith(prefix));
    const totalWorkouts = logs.length;
    const totalVolKg = logs.reduce((s, l) => s + (Number(l.totalVolume) || 0), 0);
    const totalMins = logs.reduce((s, l) => s + (Number(l.durationMin) || 0), 0);
    const totalSets = logs.reduce((s, l) => s + (Number(l.effectiveSets ?? l.totalSets) || 0), 0);
    const exCount = {}, gymCount = {};
    logs.forEach(l => {
      if (l.gym) gymCount[l.gym] = (gymCount[l.gym] || 0) + 1;
      (l.items || []).forEach(it => {
        exCount[it.id] = (exCount[it.id] || 0) + (it.sets || []).filter(isEffectiveSet).length;
      });
    });
    const topEx = Object.entries(exCount).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id, sets]) => ({ name: EX_MAP[id]?.name || id, sets }));
    const favGym = Object.entries(gymCount).sort((a, b) => b[1] - a[1])[0]?.[0] || (state.activeGym || '全館自由訓練');
    const tons = Math.round((totalVolKg / 1000) * 10) / 10;
    const cars = Math.round((totalVolKg / 1500) * 10) / 10;
    const titleLabel = period === 'year' ? `${now.getFullYear()} 年度訓練回顧` : `${now.getFullYear()} 年 ${now.getMonth() + 1} 月訓練回顧`;
    return { prefix, titleLabel, totalWorkouts, totalVolKg, totalMins, totalSets, topEx, favGym, tons, cars };
  };

  const drawCanvas = (canvas, st) => {
    if (!canvas) return;
    const W = 1080, H = 1350;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#141416'); g.addColorStop(0.55, '#191a1f'); g.addColorStop(1, '#141416');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(237,228,232,0.035)'; ctx.lineWidth = 1;
    for (let gx = 0; gx < W; gx += 48) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
    for (let gy = 0; gy < H; gy += 48) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
    const glow = ctx.createRadialGradient(W * 0.2, H * 0.18, 30, W * 0.2, H * 0.18, 520);
    glow.addColorStop(0, 'rgba(255,179,0,0.22)'); glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);

    const rr = (x, y, w, h, r) => {
      ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    };

    ctx.fillStyle = '#ffb300'; rr(72, 72, 295, 48, 24); ctx.fill();
    ctx.fillStyle = '#141416'; ctx.font = 'bold 24px -apple-system, sans-serif';
    ctx.fillText('GROWLAB WRAPPED', 102, 105);

    ctx.fillStyle = '#ede4e8'; ctx.font = 'bold 62px -apple-system, sans-serif';
    ctx.fillText(st.titleLabel, 72, 200);

    // Big hero tonnage card
    ctx.fillStyle = 'rgba(255,255,255,0.05)'; rr(72, 246, W - 144, 240, 32); ctx.fill();
    ctx.strokeStyle = 'rgba(255,179,0,0.28)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#9a98a0'; ctx.font = '600 28px -apple-system, sans-serif';
    ctx.fillText('累計舉起總重量', 112, 306);
    ctx.fillStyle = '#e2ff00'; ctx.font = 'bold 84px ui-monospace, monospace';
    ctx.fillText(`${st.tons} 公噸`, 112, 404);
    ctx.fillStyle = '#f8ff9c'; ctx.font = '600 28px -apple-system, sans-serif';
    ctx.fillText(`相當於舉起約 ${st.cars} 台房車（${Math.round(st.totalVolKg).toLocaleString()} kg）`, 112, 456);

    // 3 Stats
    const cols = [
      { l: '訓練場次', v: `${st.totalWorkouts} 場`, c: '#ffb300' },
      { l: '有效組數', v: `${st.totalSets} 組`, c: '#e2ff00' },
      { l: '投入時長', v: `${Math.round(st.totalMins / 60 * 10) / 10} 小時`, c: '#f8ff9c' }
    ];
    cols.forEach((k, i) => {
      const x = 72 + i * 320, y = 524, w = 296, h = 160;
      ctx.fillStyle = 'rgba(255,255,255,0.045)'; rr(x, y, w, h, 26); ctx.fill();
      ctx.strokeStyle = 'rgba(255,179,0,0.20)'; ctx.stroke();
      ctx.fillStyle = '#9a98a0'; ctx.font = '600 24px -apple-system, sans-serif';
      ctx.fillText(k.l, x + 28, y + 54);
      ctx.fillStyle = k.c; ctx.font = 'bold 44px ui-monospace, monospace';
      ctx.fillText(k.v, x + 28, y + 120);
    });

    // Top 3 Exercises
    ctx.fillStyle = 'rgba(255,255,255,0.045)'; rr(72, 724, W - 144, 340, 28); ctx.fill();
    ctx.strokeStyle = 'rgba(255,179,0,0.20)'; ctx.stroke();
    ctx.fillStyle = '#9a98a0'; ctx.font = 'bold 26px -apple-system, sans-serif';
    ctx.fillText('最常練動作 TOP 3', 112, 782);
    if (st.topEx.length) {
      st.topEx.forEach((e, i) => {
        const y = 854 + i * 82;
        ctx.fillStyle = '#ede4e8'; ctx.font = 'bold 34px -apple-system, sans-serif';
        ctx.fillText(`#${i + 1}  ${e.name.slice(0, 18)}`, 112, y);
        ctx.fillStyle = i === 0 ? '#e2ff00' : '#ffb300'; ctx.font = 'bold 30px ui-monospace, monospace';
        ctx.textAlign = 'right'; ctx.fillText(`${e.sets} 組`, W - 112, y); ctx.textAlign = 'left';
      });
    } else {
      ctx.fillStyle = '#9a98a0'; ctx.font = '600 30px -apple-system, sans-serif';
      ctx.fillText('此期間尚無訓練紀錄，開始第一練吧！', 112, 880);
    }

    // Favorite Gym
    ctx.fillStyle = 'rgba(255,255,255,0.045)'; rr(72, 1098, W - 144, 118, 24); ctx.fill();
    ctx.strokeStyle = 'rgba(255,179,0,0.18)'; ctx.stroke();
    ctx.fillStyle = '#9a98a0'; ctx.font = '600 24px -apple-system, sans-serif';
    ctx.fillText('最常報到場館', 112, 1144);
    ctx.fillStyle = '#ede4e8'; ctx.font = 'bold 32px -apple-system, sans-serif';
    ctx.fillText(st.favGym, 112, 1190);

    ctx.fillStyle = '#9a98a0'; ctx.font = '600 24px -apple-system, sans-serif';
    ctx.fillText(`GrowLab v${APP_VERSION} · TRAINING · ANALYSIS · RECOVERY`, 72, H - 56);
  };

  const paint = () => {
    const st = buildStats();
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl fade-in">
        <div class="shrink-0 px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between">
          <div>
            <h2 class="text-base font-bold">月度／年度訓練回顧</h2>
            <p class="text-[11px] text-[var(--muted-foreground)]">一鍵生成 1080×1350 專屬戰績回顧圖卡</p>
          </div>
          <button id="wr-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="flex-1 overflow-y-auto p-4 space-y-3">
          <div class="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[var(--secondary)] text-xs font-bold">
            <button id="wr-month" class="py-1.5 rounded-lg ${period === 'month' ? 'bg-[var(--card)] shadow-sm text-[var(--foreground)]' : 'text-[var(--muted-foreground)]'}">本月回顧</button>
            <button id="wr-year" class="py-1.5 rounded-lg ${period === 'year' ? 'bg-[var(--card)] shadow-sm text-[var(--foreground)]' : 'text-[var(--muted-foreground)]'}">今年回顧</button>
          </div>
          <canvas id="wr-canvas" class="w-full rounded-xl border border-[var(--border)] shadow-sm"></canvas>
        </div>
        <div class="shrink-0 px-5 py-3 border-t border-[var(--border)]">
          <button id="wr-dl" class="w-full py-2.5 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1.5" style="background:var(--accent)">${ic('download', 'w-4 h-4')}儲存回顧圖卡 PNG</button>
        </div>
      </div>
    `);
    const cv = document.getElementById('wr-canvas');
    drawCanvas(cv, st);
    document.getElementById('wr-close').onclick = closeModal;
    document.getElementById('wr-month').onclick = () => { period = 'month'; paint(); };
    document.getElementById('wr-year').onclick = () => { period = 'year'; paint(); };
    document.getElementById('wr-dl').onclick = () => {
      const a = document.createElement('a');
      a.href = cv.toDataURL('image/png');
      a.download = `GrowLab_Wrapped_${st.prefix}.png`;
      a.click();
      showToast('已下載回顧圖卡 PNG', 'success');
    };
  };
  paint();
}

function openMuscleSetBreakdownModal(muscleId, scope = '7d') {
  const m = MUSCLE_MAP[muscleId];
  if (!m || typeof getMuscleSetBreakdown !== 'function') return;
  const mCol = typeof getMuscleBadgeColor === 'function' ? getMuscleBadgeColor(m) : m.color;

  const paint = () => {
    const info = getMuscleSetBreakdown(muscleId, scope);
    const activeEntries = info.includeSec ? info.entries : info.entries.filter(e => e.isDirect);
    const skippedSec = info.includeSec ? [] : info.entries.filter(e => !e.isDirect);

    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-lg w-full max-h-[88vh] overflow-y-auto shadow-2xl fade-in">
        <div class="sticky top-0 z-10 bg-[var(--card)] border-b border-[var(--border)] px-5 py-3.5 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-xs font-bold uppercase tracking-wider" style="color:${mCol}">EFFECTIVE SETS BREAKDOWN · 正式組來源明細</div>
            <h2 class="text-base font-bold mt-0.5 truncate">${escapeHtml(m.name)} · ${escapeHtml(info.scopeLabel)}</h2>
          </div>
          <button id="msb-close" type="button" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>

        <div class="p-4 sm:p-5 space-y-4">
          <!-- Mode Toggle: Include Secondary (x0.35) vs Direct Only -->
          <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs">
            <span class="font-semibold text-[var(--muted-foreground)]">統計口徑：</span>
            <div class="inline-flex p-0.5 rounded-lg bg-[var(--card)] border border-[var(--border)] font-bold">
              <button id="msb-mode-all" type="button" class="px-2.5 py-1 rounded-md ${!state.directSetsOnly ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${!state.directSetsOnly ? 'background:var(--accent)' : ''}">含協同 (×0.35)</button>
              <button id="msb-mode-dir" type="button" class="px-2.5 py-1 rounded-md ${state.directSetsOnly ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${state.directSetsOnly ? 'background:#059669' : ''}">僅直接組</button>
            </div>
          </div>

          <!-- 3 KPI Breakdown Tiles -->
          <div class="grid grid-cols-3 gap-2 text-center">
            <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
              <div class="text-[11px] text-[var(--muted-foreground)]">直接訓練</div>
              <div class="font-mono text-lg font-extrabold text-[#059669] mt-0.5">${info.directTotal}</div>
              <div class="text-[10px] text-[var(--muted-foreground)]">組 (×1.0)</div>
            </div>
            <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] ${state.directSetsOnly ? 'opacity-45' : ''}">
              <div class="text-[11px] text-[var(--muted-foreground)]">協同貢獻</div>
              <div class="font-mono text-lg font-extrabold mt-0.5" style="color:var(--accent)">${info.secondaryTotal}</div>
              <div class="text-[10px] text-[var(--muted-foreground)]">${state.directSetsOnly ? '已排除' : '組 (×0.35)'}</div>
            </div>
            <div class="p-2.5 rounded-xl border" style="background:color-mix(in srgb, ${mCol} 10%, var(--background)); border-color:color-mix(in srgb, ${mCol} 40%, var(--border))">
              <div class="text-[11px] text-[var(--muted-foreground)]">計入合計</div>
              <div class="font-mono text-lg font-extrabold mt-0.5" style="color:${mCol}">${info.roundedTotal}</div>
              <div class="text-[10px] text-[var(--muted-foreground)]">精確 ${info.effectiveTotal} 組</div>
            </div>
          </div>

          <!-- Entry List -->
          <div class="space-y-2">
            <div class="text-xs font-bold text-[var(--muted-foreground)]">貢獻來源明細（共 ${activeEntries.length} 筆 · 點擊動作可查看詳情）</div>
            ${activeEntries.length ? activeEntries.map(e => `
              <button type="button" data-msb-ex="${e.exId}" class="w-full p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--accent)] text-left flex items-center justify-between gap-2 transition-colors">
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="font-mono text-[11px] text-[var(--muted-foreground)]">${escapeHtml((e.date || '').slice(5))}</span>
                    <span class="text-xs font-bold truncate">${escapeHtml(e.exName)}</span>
                    <span class="px-1.5 py-0.5 rounded text-[10px] font-bold" style="${e.isDirect ? 'background:rgba(16,185,129,0.16); color:#10b981' : 'background:rgba(255,179,0,0.16); color:var(--accent)'}">${e.isDirect ? '直接 ×1.0' : `協同 ×0.35${e.primaryMuscleName ? ' · ' + e.primaryMuscleName : ''}`}</span>
                  </div>
                  <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5 truncate">${escapeHtml(e.logTitle)} · 該動作做了 ${e.workSets} 正式組</div>
                </div>
                <span class="font-mono text-xs font-extrabold shrink-0" style="color:${e.isDirect ? '#10b981' : 'var(--accent)'}">+${e.contrib} 組</span>
              </button>
            `).join('') : `
              <div class="p-6 rounded-xl bg-[var(--background)] border border-[var(--border)] text-center text-xs text-[var(--muted-foreground)]">
                此期間尚無${state.directSetsOnly ? '直接' : ''}訓練「${escapeHtml(m.name)}」的正式組紀錄。
              </div>
            `}
          </div>

          ${skippedSec.length ? `
            <div class="space-y-1.5 pt-2 border-t border-[var(--border)]">
              <div class="text-[11px] font-semibold text-[var(--muted-foreground)]">以下 ${skippedSec.length} 筆為協同肌群動作（因開啟「僅直接組」未計入）：</div>
              ${skippedSec.slice(0, 6).map(e => `
                <div class="px-2.5 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-2 text-[11px]" style="opacity:0.6">
                  <span class="truncate">${escapeHtml((e.date || '').slice(5))} · ${escapeHtml(e.exName)}（${e.workSets}組 × 0.35）</span>
                  <span class="font-mono shrink-0">+${e.contrib}</span>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    `);

    document.getElementById('msb-close').onclick = closeModal;
    document.getElementById('msb-mode-all').onclick = () => {
      if (state.directSetsOnly) { state.directSetsOnly = false; savePersisted(); render(); paint(); }
    };
    document.getElementById('msb-mode-dir').onclick = () => {
      if (!state.directSetsOnly) { state.directSetsOnly = true; savePersisted(); render(); paint(); }
    };
    document.querySelectorAll('[data-msb-ex]').forEach(b => b.onclick = () => {
      const exId = b.dataset.msbEx;
      if (EX_MAP[exId]) openExerciseDetailModal(exId);
    });
  };
  paint();
}

// =========================================================================
// v12.1 FULL-SCREEN DUAL-COLUMN EXERCISE & TEMPLATE PICKER (IMG_3763 UX)
// =========================================================================
const PICKER_SUBMUSCLES = {
  chest: [
    { id: 'all', label: '全部胸' },
    { id: 'upper_chest', label: '上胸', zones: ['upper_chest'] },
    { id: 'mid_chest', label: '中胸', zones: ['mid_chest'] },
    { id: 'lower_chest', label: '下胸', zones: ['lower_chest'] }
  ],
  back: [
    { id: 'all', label: '全部背' },
    { id: 'lats', label: '背闊', zones: ['lats'] },
    { id: 'mid_traps', label: '上背/菱形', zones: ['mid_traps'] },
    { id: 'traps', label: '斜方', zones: ['upper_traps', 'lower_traps'] },
    { id: 'lower_back', label: '下背', zones: ['lower_back'] }
  ],
  shoulders: [
    { id: 'all', label: '全部肩' },
    { id: 'front_delt', label: '前束', zones: ['front_delt'] },
    { id: 'side_delt', label: '中束', zones: ['side_delt'] },
    { id: 'rear_delt', label: '後束/肩袖', zones: ['rear_delt'] }
  ],
  arms: [
    { id: 'all', label: '全部手臂' },
    { id: 'biceps', label: '二頭', zones: ['biceps'] },
    { id: 'triceps', label: '三頭', zones: ['triceps_long', 'triceps_lat'] },
    { id: 'forearms', label: '前臂', zones: ['forearm_flex', 'forearm_ext'] }
  ],
  legs: [
    { id: 'all', label: '全部腿臀' },
    { id: 'quads', label: '股四頭', zones: ['quads_rectus', 'quads_vmo', 'quads_lat'] },
    { id: 'hamstrings', label: '腿後', zones: ['hamstrings'] },
    { id: 'glutes', label: '臀部', zones: ['glute_max', 'glute_med'] },
    { id: 'adductors', label: '內收', zones: ['adductors'] },
    { id: 'calves', label: '小腿/脛前', zones: ['calves_gastroc', 'calves_soleus', 'tibialis'] }
  ],
  core: [
    { id: 'all', label: '全部核心' },
    { id: 'upper_abs', label: '上腹', zones: ['upper_abs'] },
    { id: 'lower_abs', label: '下腹', zones: ['lower_abs'] },
    { id: 'obliques', label: '腹斜', zones: ['obliques'] }
  ]
};

function openExercisePickerModal(initialSub = 'exercises') {
  let sub = initialSub === 'templates' ? 'templates' : 'exercises';
  let pMuscle = 'all';
  let pSubMuscle = 'all';
  let pIncludeSyn = false;
  let pEquip = 'all';
  let pConcept = 'all';
  let pQuery = '';
  let pTplCat = 'all';
  const SIDE_ITEMS = [
    { id: 'all', name: '全部' },
    { id: 'fav', name: '★ 收藏' },
    ...MUSCLES.filter(m => m.id !== 'all').map(m => ({ id: m.id, name: MUSCLE_SHORT_LABELS[m.id] || m.name }))
  ];
  const EQ_PILLS = [
    { id: 'all', name: '全部器材' },
    ...EQUIPMENT.filter(eq => eq.id !== 'all').map(eq => ({ id: eq.id, name: eq.name }))
  ];
  const TPL_CATS = [
    { id: 'all', label: '全部課表' },
    { id: 'strength', label: '肌力增肌' },
    { id: 'power', label: '爆發力' },
    { id: 'cardio', label: '心肺 HIIT' },
    { id: 'endurance', label: '肌耐力' },
    { id: 'hybrid', label: '混合體能' }
  ];

  // Mount picker shell ONCE to eliminate full-modal flash on every filter/muscle tap!
  openModal(`
    <div class="picker-shell shadow-2xl fade-in">
      <div class="px-3 py-2.5 border-b border-[var(--border)] flex items-center justify-between gap-2 shrink-0">
        <button type="button" id="pk-close" class="p-2 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        <div id="pk-sub-host" class="inline-flex p-0.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs font-bold"></div>
        <span class="w-7"></span>
      </div>
      <div id="pk-body-host" class="flex-1 flex flex-col overflow-hidden" style="min-height:0"></div>
      <div id="pk-footer-host" class="picker-footer"></div>
    </div>
  `);
  const pkCloseBtn = document.getElementById('pk-close');
  if (pkCloseBtn) pkCloseBtn.onclick = () => { closeModal(true); render(); };

  const paintPicker = () => {
    const prevSide = document.querySelector('#pk-body-host .picker-sidebar');
    const prevSideScroll = prevSide ? prevSide.scrollTop : 0;
    const activeGymName = state.activeGym || '';
    const queueIds = state.queue.map(q => q.id);
    const wholeSug = getWholeSessionSuggestions(state.queue, state.selectedAnchorId, pEquip);
    const antSet = new Set(wholeSug.antagonist.map(x => x.ex.id));
    const surSet = new Set(wholeSug.surrounding.map(x => x.ex.id));
    const maSet = new Set(wholeSug.multiAngle.map(x => x.ex.id));

    const subHost = document.getElementById('pk-sub-host');
    if (subHost) {
      subHost.innerHTML = `
        <button type="button" data-pk-sub="exercises" class="px-3.5 py-1.5 rounded-lg transition-all ${sub === 'exercises' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${sub === 'exercises' ? 'background:var(--accent)' : ''}">動作庫 (${EXERCISES.length})</button>
        <button type="button" data-pk-sub="templates" class="px-3.5 py-1.5 rounded-lg transition-all ${sub === 'templates' ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${sub === 'templates' ? 'background:var(--accent)' : ''}">課表庫 (${WORKOUT_TEMPLATES.length})</button>`;
    }

    let bodyHTML = '';
    if (sub === 'exercises') {
      const qLow = pQuery.trim().toLowerCase();
      const subOpts = PICKER_SUBMUSCLES[pMuscle] || null;
      const activeSubObj = subOpts ? (subOpts.find(x => x.id === pSubMuscle) || subOpts[0]) : null;
      const targetZones = activeSubObj?.zones || null;
      const synMatchedIds = new Set();

      const filteredAll = EXERCISES.filter(ex => {
        if (activeGymName && !qLow && !isExerciseAvailableAtGym(ex, activeGymName)) return false;
        if (pEquip !== 'all' && ex.equipment !== pEquip) return false;
        if (pMuscle === 'fav') {
          if (!state.favorites.includes(ex.id)) return false;
        } else if (pMuscle !== 'all') {
          const isPrimaryMuscle = ex.muscle === pMuscle || (Array.isArray(ex.altMuscles) && ex.altMuscles.includes(pMuscle));
          const isSecondaryMuscle = Array.isArray(ex.secondary) && ex.secondary.includes(pMuscle);
          if (targetZones && typeof mapMuscleNamesToZones === 'function') {
            const pZ = mapMuscleNamesToZones(ex.primaryMuscles || []);
            const hitP = targetZones.some(z => pZ.includes(z));
            if (hitP) {
              // direct sub-muscle match
            } else if (pIncludeSyn) {
              const sZ = mapMuscleNamesToZones(ex.secondaryMuscles || []);
              if (targetZones.some(z => sZ.includes(z))) synMatchedIds.add(ex.id);
              else return false;
            } else {
              return false;
            }
          } else {
            if (!isPrimaryMuscle) {
              if (pIncludeSyn && isSecondaryMuscle) synMatchedIds.add(ex.id);
              else return false;
            }
          }
        }
        if (pConcept === 'antagonist' && !antSet.has(ex.id)) return false;
        if (pConcept === 'surrounding' && !surSet.has(ex.id)) return false;
        if (pConcept === 'multiAngle' && !maSet.has(ex.id)) return false;
        if (qLow) {
          if (typeof matchesExerciseQuery === 'function') {
            if (!matchesExerciseQuery(ex, qLow)) return false;
          } else {
            const hay = `${ex.name} ${ex.en || ''} ${ex.id} ${(ex.primaryMuscles || []).join(' ')} ${(ex.secondaryMuscles || []).join(' ')}`.toLowerCase();
            if (!hay.includes(qLow)) return false;
          }
        }
        return true;
      });
      const totalMatched = filteredAll.length;
      const list = filteredAll.slice(0, 64);

      bodyHTML = `
        <div class="px-3 py-2 border-b border-[var(--border)] space-y-1.5 shrink-0 bg-[var(--card)]">
          <div class="flex items-center gap-1.5">
            <div class="relative flex-1 min-w-0">
              <span class="absolute top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" style="left:10px">${ic('search', 'w-3.5 h-3.5')}</span>
              <input id="pk-search" type="search" aria-label="搜尋動作、縮寫或肌群" value="${escapeHtml(pQuery)}" placeholder="搜尋動作、縮寫(RDL/OHP/DB)或簡繁..." class="w-full py-1.5 pr-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs focus:outline-none" style="padding-left:30px" />
            </div>
            ${pMuscle !== 'all' && pMuscle !== 'fav' ? `
              <button type="button" id="pk-syn-toggle" title="同時顯示將此部位作為協同／穩定肌的複合動作" class="px-2.5 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap shrink-0 transition-all ${pIncludeSyn ? 'text-white' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)]'}" style="${pIncludeSyn ? 'background:#0284c7;border-color:#0284c7' : ''}">含協同</button>
            ` : ''}
            ${state.queue.length > 0 ? `
              <select id="pk-concept" class="px-2 py-1.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs font-bold shrink-0">
                <option value="all" ${pConcept === 'all' ? 'selected' : ''}>全部銜接</option>
                <option value="antagonist" ${pConcept === 'antagonist' ? 'selected' : ''}>拮抗 (${wholeSug.antagonist.length})</option>
                <option value="surrounding" ${pConcept === 'surrounding' ? 'selected' : ''}>穩定 (${wholeSug.surrounding.length})</option>
                <option value="multiAngle" ${pConcept === 'multiAngle' ? 'selected' : ''}>多角 (${wholeSug.multiAngle.length})</option>
              </select>
            ` : ''}
          </div>
          <!-- Compact Multi-Row Wrapped Equipment Pills (Zero horizontal swiping) -->
          <div class="flex flex-wrap items-center gap-1">
            ${EQ_PILLS.map(ep => `
              <button type="button" data-pk-eq="${ep.id}" class="px-2 py-1 rounded-lg text-[11px] font-bold border whitespace-nowrap transition-all ${pEquip === ep.id ? 'text-white' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)]'}" style="${pEquip === ep.id ? 'background:var(--accent);border-color:var(--accent)' : ''}">${ep.name}</button>
            `).join('')}
          </div>
          ${subOpts ? `
            <div class="flex flex-wrap items-center gap-1 pt-0.5 border-t border-[var(--border)]/50">
              ${subOpts.map(so => `
                <button type="button" data-pk-subm="${so.id}" class="px-2 py-1 rounded-lg text-[11px] font-bold border whitespace-nowrap transition-all ${pSubMuscle === so.id ? 'text-white' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)]'}" style="${pSubMuscle === so.id ? 'background:#059669;border-color:#059669' : ''}">${so.label}</button>
              `).join('')}
            </div>
          ` : ''}
        </div>
        <div class="picker-body">
          <aside class="picker-sidebar">
            ${SIDE_ITEMS.map(si => `
              <button type="button" data-pk-muscle="${si.id}" class="picker-side-btn ${pMuscle === si.id ? 'active' : ''}">${si.name}</button>
            `).join('')}
          </aside>
          <div class="picker-main">
            ${list.length ? `
              <div class="picker-grid">
                ${list.map(ex => {
                  const qIdx = queueIds.indexOf(ex.id);
                  const isSel = qIdx >= 0;
                  const isSyn = synMatchedIds.has(ex.id);
                  const forb = isSel ? null : checkWholeSessionConflict(state.queue, ex, state.selectedAnchorId);
                  const caution = (!isSel && !forb && typeof checkSessionCaution === 'function') ? (checkSessionCaution(state.queue, ex) || '') : '';
                  const m = MUSCLE_MAP[ex.muscle], eq = EQUIP_MAP[ex.equipment];
                  return `
                    <div class="picker-card ${isSel ? 'selected' : ''} ${forb ? 'forbidden' : ''}" style="${!isSel && !forb && caution ? 'border-color:#d97706' : ''}">
                      <button type="button" data-pk-toggle="${ex.id}" class="w-full text-left flex flex-col flex-1">
                        <div class="relative w-full h-24 pose-stage overflow-hidden">
                          ${renderItemThumbHTML(ex.id, ex.pose, 0.88, ex.equipment, forb ? '#64748b' : m.color, Boolean(ex.isCustom))}
                          ${isSel ? `<span class="absolute w-6 h-6 rounded-full text-xs font-extrabold font-mono text-white flex items-center justify-center shadow" style="left:6px;top:6px;background:#10b981">${qIdx + 1}</span>` : ''}
                          ${isSyn ? `<span class="absolute px-1.5 py-0.5 rounded text-[10px] font-bold text-white" style="left:6px;bottom:4px;background:#0284c7">協同</span>` : ''}
                          ${forb ? `<span class="absolute px-1.5 py-0.5 rounded text-[10px] font-bold text-white" style="right:6px;bottom:4px;background:#e11d48">禁忌</span>` : ''}
                          ${!forb && caution ? `<span class="absolute px-1.5 py-0.5 rounded text-[10px] font-bold text-white" style="right:6px;bottom:4px;background:#d97706">⚠ 注意</span>` : ''}
                        </div>
                        <div class="p-2 space-y-0.5 flex-1">
                          <div class="text-xs font-bold leading-snug line-clamp-2">${escapeHtml(ex.name)}</div>
                          <div class="text-[10px] text-[var(--muted-foreground)] truncate">${m.name} · ${eq.name}</div>
                          ${forb ? `<div class="text-[10px] font-bold text-[#e11d48] leading-tight line-clamp-2 pt-0.5">⛔ ${escapeHtml(forb.title || forb.reason || '與現有課表衝突或超載')}</div>` : ''}
                          ${!forb && caution ? `<div class="text-[10px] font-semibold text-[#d97706] leading-tight line-clamp-2 pt-0.5">⚠ ${escapeHtml(caution)}</div>` : ''}
                        </div>
                      </button>
                      <button type="button" data-pk-info="${ex.id}" title="查看教學、要訣與 29 區解剖" class="absolute w-7 h-7 rounded-full bg-[var(--card)] border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] flex items-center justify-center text-xs font-bold shadow-sm" style="right:6px;top:6px">i</button>
                    </div>`;
                }).join('')}
              </div>
              ${totalMatched > 64 ? `<div class="mt-2 p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-center text-[11px] text-[var(--muted-foreground)]">僅顯示前 64 項（共 <strong class="font-mono">${totalMatched}</strong> 項），請輸入關鍵字或篩選左側肌群／器材縮小範圍。</div>` : ''}
            ` : `<div class="p-8 text-center text-xs text-[var(--muted-foreground)]">找不到符合條件的動作，請切換器材、子肌群或開啟「含協同」。</div>`}
          </div>
        </div>
      `;
    } else {
      const shownTpls = pTplCat === 'all' ? WORKOUT_TEMPLATES : WORKOUT_TEMPLATES.filter(t => t.cat === pTplCat);
      bodyHTML = `
        <div class="px-3 py-2 border-b border-[var(--border)] flex flex-wrap items-center gap-1.5 shrink-0 bg-[var(--card)]">
          ${TPL_CATS.map(c => `
            <button type="button" data-pk-tplcat="${c.id}" class="px-2.5 py-1 rounded-lg text-xs font-bold border whitespace-nowrap transition-all ${pTplCat === c.id ? 'text-white' : 'bg-[var(--background)] border-[var(--border)] text-[var(--muted-foreground)]'}" style="${pTplCat === c.id ? 'background:var(--accent);border-color:var(--accent)' : ''}">${c.label}</button>
          `).join('')}
        </div>
        <div class="picker-main space-y-3">
          ${(state.customTemplates || []).length ? `
            <div class="space-y-1.5">
              <div class="text-xs font-bold text-[#d97706]">★ 我的常用課表 (${state.customTemplates.length}/${typeof MAX_CUSTOM_TEMPLATES !== 'undefined' ? MAX_CUSTOM_TEMPLATES : 20})</div>
              <div class="grid sm:grid-cols-2 gap-2">
                ${state.customTemplates.map(ct => `
                  <div class="p-3 rounded-xl bg-[var(--background)] border border-[#d97706]/40 flex flex-col justify-between gap-2">
                    <div>
                      <div class="text-xs font-bold">${escapeHtml(ct.name)}</div>
                      <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5 line-clamp-2">${(ct.ids || []).map(id => escapeHtml(EX_MAP[id]?.name || id)).join(' · ')}</div>
                    </div>
                    <button type="button" data-pk-load-custom="${ct.id}" class="w-full py-2 rounded-lg text-white text-xs font-bold" style="background:#d97706">載入課表</button>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
          <div class="grid sm:grid-cols-2 gap-2">
            ${shownTpls.map(t => `
              <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] flex flex-col justify-between gap-2" style="border-left:3.5px solid ${t.color}">
                <div class="space-y-1">
                  <div class="text-xs font-bold">${escapeHtml(t.name)}</div>
                  <p class="text-[11px] text-[var(--muted-foreground)] leading-snug">${escapeHtml(t.desc)}</p>
                  <div class="text-[10px] text-[var(--muted-foreground)] truncate">${t.ids.map(id => EX_MAP[id]?.name || id).join(' → ')}</div>
                </div>
                <button type="button" data-pk-load-tpl="${t.id}" class="w-full py-2 rounded-lg text-white text-xs font-bold" style="background:${t.color}">一鍵載入 (${t.ids.length} 動作)</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    const bodyHost = document.getElementById('pk-body-host');
    if (bodyHost) {
      bodyHost.innerHTML = bodyHTML;
      const newSide = bodyHost.querySelector('.picker-sidebar');
      if (newSide && prevSideScroll) newSide.scrollTop = prevSideScroll;
    }
    const footerHost = document.getElementById('pk-footer-host');
    if (footerHost) {
      let jointMeterHTML = '';
      if (state.queue.length > 0) {
        const pkProf = computeSessionProfile(state.queue);
        const warnCnt = (pkProf.joints || []).filter(j => j.overloaded || j.softOverloaded || j.pct >= 75).length;
        jointMeterHTML = `
          <div class="w-full px-2.5 py-1.5 rounded-xl border border-[var(--border)]/80 space-y-1" style="background:color-mix(in srgb, var(--foreground) 5%, var(--background))">
            <div class="flex items-center justify-between gap-2 text-[10px]">
              <span class="font-bold text-[var(--muted-foreground)] flex items-center gap-1">${ic('shieldAlert', 'w-3 h-3')}即時關節負荷儀表（點看明細）</span>
              ${warnCnt > 0 ? `<span class="font-bold text-[#d97706]">⚠ ${warnCnt} 關節接近／達上限</span>` : `<span class="font-bold text-[#059669]">5 關節安全</span>`}
            </div>
            <div class="grid grid-cols-5 gap-1.5">
              ${(pkProf.joints || []).map(j => {
                const barCol = j.overloaded ? '#e11d48' : (j.softOverloaded || j.pct >= 75) ? '#f59e0b' : '#10b981';
                const pctW = j.sets > 0 ? Math.max(8, Math.min(100, j.pct)) : 0;
                return `
                  <button type="button" data-pk-joint="${j.id}" title="點擊查看 ${escapeHtml(j.name)} 計算依據與組數來源" class="min-w-0 space-y-0.5 text-left rounded-md hover:opacity-90 transition-opacity">
                    <div class="flex items-center justify-between gap-0.5 text-[10px] leading-none">
                      <span class="font-semibold text-[var(--muted-foreground)] truncate">${j.name.slice(0, 2)}</span>
                      <span class="font-mono font-bold shrink-0" style="color:${j.sets > 0 ? barCol : 'var(--muted-foreground)'}">${j.sets}/${j.cap}</span>
                    </div>
                    <div class="w-full h-1 rounded-full bg-[var(--secondary)] overflow-hidden"><div class="h-full rounded-full transition-all" style="width:${pctW}%; background:${barCol}"></div></div>
                  </button>`;
              }).join('')}
            </div>
          </div>`;
      }
      footerHost.innerHTML = `
        <div class="w-full space-y-2">
          ${jointMeterHTML}
          <div class="flex items-center justify-between gap-2">
            <div class="text-xs font-bold">已選 <span class="font-mono text-sm" style="color:#10b981">${state.queue.length}</span> 個動作</div>
            <button type="button" id="pk-done" class="px-4 py-2.5 rounded-xl text-white text-xs font-bold shadow-sm" style="background:#059669">${state.queue.length ? '增加動作並開始 ▶' : '關閉'}</button>
          </div>
        </div>`;
      footerHost.querySelectorAll('[data-pk-joint]').forEach(b => b.onclick = () => openJointLoadBreakdownModal(b.dataset.pkJoint));
    }

    const doneBtn = document.getElementById('pk-done');
    if (doneBtn) doneBtn.onclick = () => { closeModal(true); render(); };
    document.querySelectorAll('[data-pk-sub]').forEach(b => b.onclick = () => { sub = b.dataset.pkSub; paintPicker(); });
    document.querySelectorAll('[data-pk-muscle]').forEach(b => b.onclick = () => { pMuscle = b.dataset.pkMuscle; pSubMuscle = 'all'; paintPicker(); });
    document.querySelectorAll('[data-pk-subm]').forEach(b => b.onclick = () => { pSubMuscle = b.dataset.pkSubm; paintPicker(); });
    const synBtn = document.getElementById('pk-syn-toggle');
    if (synBtn) synBtn.onclick = () => { pIncludeSyn = !pIncludeSyn; paintPicker(); };
    document.querySelectorAll('[data-pk-eq]').forEach(b => b.onclick = () => { pEquip = b.dataset.pkEq; paintPicker(); });
    document.querySelectorAll('[data-pk-tplcat]').forEach(b => b.onclick = () => { pTplCat = b.dataset.pkTplcat; paintPicker(); });
    const cSel = document.getElementById('pk-concept');
    if (cSel) cSel.onchange = () => { pConcept = cSel.value; paintPicker(); };
    const sInp = document.getElementById('pk-search');
    if (sInp) {
      sInp.oninput = (e) => {
        pQuery = e.target.value;
        paintPicker();
        const fresh = document.getElementById('pk-search');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(pQuery.length, pQuery.length); }
      };
    }
    document.querySelectorAll('[data-pk-toggle]').forEach(b => b.onclick = () => {
      const id = b.dataset.pkToggle;
      const idx = state.queue.findIndex(q => q.id === id);
      if (idx >= 0) {
        state.queue.splice(idx, 1);
        saveWorkoutDraft();
        showToast(`已移除「${EX_MAP[id]?.name}」`);
      } else {
        const ex = EX_MAP[id];
        if (!ex) return;
        const forb = checkWholeSessionConflict(state.queue, ex, state.selectedAnchorId);
        if (forb) {
          showToast(`⛔ ${forb.title || '此動作與目前課表衝突或關節超載'}`, 'error');
          openExerciseDetailModal(id, true);
          return;
        }
        addToQueue(id);
      }
      paintPicker();
    });
    document.querySelectorAll('[data-pk-info]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      openExerciseDetailModal(b.dataset.pkInfo, true);
    });
    document.querySelectorAll('[data-pk-load-tpl]').forEach(b => b.onclick = () => {
      closeModal();
      loadTemplate(b.dataset.pkLoadTpl);
    });
    document.querySelectorAll('[data-pk-load-custom]').forEach(b => b.onclick = () => {
      const ct = (state.customTemplates || []).find(t => t.id === b.dataset.pkLoadCustom);
      if (!ct) return;
      state.queue = (ct.ids || []).map((id, i) => {
        const ex = EX_MAP[id];
        if (!ex) return null;
        const entry = createQueueEntry(ex);
        if (Array.isArray(ct.supersets) && ct.supersets[i]) entry.supersetNext = true;
        return entry;
      }).filter(Boolean);
      state.sessionDate = formatDateISO(new Date());
      saveWorkoutDraft();
      closeModal();
      showToast(`已載入我的課表「${ct.name}」`, 'success');
      render();
    });
  };
  paintPicker();
}

// =========================================================================
// v12.4 — SIDE-BY-SIDE SAME-CATEGORY EXERCISE COMPARISON MODAL
// =========================================================================
function openCompareExercisesModal(exIdA, exIdB = null, asOverlay = false) {
  const exA0 = EX_MAP[exIdA];
  if (!exA0) return;
  const candidates = typeof getComparableExercises === 'function' ? getComparableExercises(exIdA) : [];
  let idA = exIdA;
  let idB = (exIdB && EX_MAP[exIdB]) ? exIdB : (candidates[0]?.id || exIdA);
  let phase = 0;

  const getJointSummary = (ex) => {
    const tags = ex.tags || [];
    const out = [];
    if (tags.includes('spinalLoad') || tags.includes('heavyHinge')) out.push('下背承重');
    if (tags.includes('anteriorDelt') || tags.includes('overheadPress') || tags.includes('heavyPress')) out.push('肩前負荷');
    if (tags.includes('tricepsIsolation') || tags.includes('bicepsIsolation')) out.push('肘關節集中');
    if (tags.includes('legCompound') || tags.includes('kneeHeavy')) out.push('膝關節主導');
    if (tags.includes('gripHeavy')) out.push('握力需求高');
    return out.length ? out.join(' · ') : '關節壓力較低／溫和';
  };

  const buildChoiceTip = (a, b) => {
    const tips = [];
    if (a.equipment === 'machine' && b.equipment !== 'machine') tips.push(`「${a.name}」軌跡固定穩定、易單獨衝力竭；「${b.name}」需更多核心與小肌群穩定。`);
    else if (b.equipment === 'machine' && a.equipment !== 'machine') tips.push(`「${b.name}」軌跡固定穩定、易單獨衝力竭；「${a.name}」需更多核心與小肌群穩定。`);
    const aSp = (a.tags || []).includes('spinalLoad'), bSp = (b.tags || []).includes('spinalLoad');
    if (aSp && !bSp) tips.push(`若下背疲勞或已排硬舉，優先改選「${b.name}」可降低脊椎負荷。`);
    else if (bSp && !aSp) tips.push(`若下背疲勞或已排硬舉，優先改選「${a.name}」可降低脊椎負荷。`);
    if (a.type === 'compound' && b.type === 'isolation') tips.push(`「${a.name}」屬多關節複合動作，適合排在課表前段；「${b.name}」適合中後段孤立收尾。`);
    else if (b.type === 'compound' && a.type === 'isolation') tips.push(`「${b.name}」屬多關節複合動作，適合排在課表前段；「${a.name}」適合中後段孤立收尾。`);
    if (!tips.length) tips.push('兩者同屬相近動作模式，可依當日場館器械空位、關節舒適度與發力感受擇一執行；不同器械間重量不可直接 1:1 換算。');
    return tips.join(' ');
  };

  const paintCompare = () => {
    const a = EX_MAP[idA], b = EX_MAP[idB];
    if (!a || !b) return;
    const pool = [a, ...(typeof getComparableExercises === 'function' ? getComparableExercises(a.id) : [])];
    const eqA = EQUIP_MAP[a.equipment], eqB = EQUIP_MAP[b.equipment];
    const mA = MUSCLE_MAP[a.muscle], mB = MUSCLE_MAP[b.muscle];
    const tpA = typeof getExerciseTempo === 'function' ? getExerciseTempo(a) : null;
    const tpB = typeof getExerciseTempo === 'function' ? getExerciseTempo(b) : null;
    const phVal = phase === 0 ? 0.1 : 0.9;

    (asOverlay ? openOverlayModal : openModal)(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl fade-in">
        <div class="shrink-0 px-4 py-3 border-b border-[var(--border)] flex items-center justify-between gap-2">
          <div>
            <h2 class="text-sm sm:text-base font-bold flex items-center gap-1.5">${ic('scale', 'w-4 h-4')}同類動作並排比較</h2>
            <p class="text-[11px] text-[var(--muted-foreground)]">比較動圖、肌群、關節負荷與選用時機</p>
          </div>
          <div class="flex items-center gap-1.5">
            <div class="inline-flex p-0.5 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[11px] font-bold">
              <button type="button" data-cmp-phase="0" class="px-2 py-1 rounded ${phase === 0 ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${phase === 0 ? 'background:var(--accent)' : ''}">1. 起始</button>
              <button type="button" data-cmp-phase="1" class="px-2 py-1 rounded ${phase === 1 ? 'text-white' : 'text-[var(--muted-foreground)]'}" style="${phase === 1 ? 'background:var(--accent)' : ''}">2. 頂峰</button>
            </div>
            <button id="cmp-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
          </div>
        </div>

        <div class="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3">
          <div class="grid grid-cols-2 gap-2.5">
            ${[
              { slot: 'A', ex: a, eq: eqA, m: mA, tp: tpA },
              { slot: 'B', ex: b, eq: eqB, m: mB, tp: tpB }
            ].map(col => `
              <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-2 min-w-0">
                <select data-cmp-sel="${col.slot}" class="w-full px-2 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-bold truncate">
                  ${pool.map(opt => `<option value="${opt.id}" ${opt.id === col.ex.id ? 'selected' : ''}>${escapeHtml(opt.name)}</option>`).join('')}
                </select>
                <div class="w-full h-28 rounded-xl pose-stage border border-[var(--border)] overflow-hidden flex items-center justify-center">
                  ${renderItemThumbHTML(col.ex.id, col.ex.pose, phVal, col.ex.equipment, col.m?.color || '#ffb300')}
                </div>
                <div class="space-y-1.5 text-[11px]">
                  <div class="flex items-center gap-1 flex-wrap">
                    <span class="px-1.5 py-0.5 rounded font-bold text-white" style="background:${col.m?.color || '#475569'}">${col.eq?.name || ''}</span>
                    <span class="px-1.5 py-0.5 rounded bg-[var(--secondary)] text-[var(--muted-foreground)]">${col.ex.type === 'compound' ? '複合' : col.ex.type === 'isolation' ? '孤立' : col.ex.type}</span>
                    ${col.tp ? `<span class="px-1.5 py-0.5 rounded font-mono bg-[var(--card)] border border-[var(--border)]">${escapeHtml(col.tp.code)}</span>` : ''}
                  </div>
                  <div><span class="text-[var(--muted-foreground)]">主肌群：</span><strong>${escapeHtml((col.ex.primaryMuscles || []).join('、') || col.m?.name)}</strong></div>
                  <div><span class="text-[var(--muted-foreground)]">協同肌：</span>${escapeHtml((col.ex.secondaryMuscles || []).join('、') || '—')}</div>
                  <div><span class="text-[var(--muted-foreground)]">關節負荷：</span><span class="font-semibold text-[#d97706]">${escapeHtml(getJointSummary(col.ex))}</span></div>
                </div>
                <div class="flex items-center gap-1.5 pt-1">
                  <button type="button" data-cmp-detail="${col.ex.id}" class="btn-ghost flex-1 py-1.5 rounded-lg text-[11px] font-bold">詳情</button>
                  <button type="button" data-cmp-add="${col.ex.id}" class="flex-1 py-1.5 rounded-lg text-white text-[11px] font-bold" style="background:var(--accent)">＋ 加入</button>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="p-3 rounded-xl border border-[var(--accent)]/35 text-xs leading-relaxed" style="background:color-mix(in srgb, var(--accent) 8%, var(--background))">
            <strong style="color:var(--accent)">如何選擇：</strong>${escapeHtml(buildChoiceTip(a, b))}
          </div>
        </div>
      </div>
    `);

    document.getElementById('cmp-close').onclick = () => closeModal(asOverlay);
    document.querySelectorAll('[data-cmp-phase]').forEach(btn => btn.onclick = () => { phase = Number(btn.dataset.cmpPhase); paintCompare(); });
    document.querySelectorAll('[data-cmp-sel]').forEach(sel => sel.onchange = () => {
      if (sel.dataset.cmpSel === 'A') idA = sel.value;
      else idB = sel.value;
      paintCompare();
    });
    document.querySelectorAll('[data-cmp-detail]').forEach(btn => btn.onclick = () => openExerciseDetailModal(btn.dataset.cmpDetail, asOverlay));
    document.querySelectorAll('[data-cmp-add]').forEach(btn => btn.onclick = () => {
      addToQueue(btn.dataset.cmpAdd);
      closeModal(true);
    });
  };
  paintCompare();
}

// =========================================================================
// v12.4 — 29-ZONE ANATOMY REVERSE-LOOKUP MODAL (MUSCLE → EXERCISES)
// =========================================================================
function openZoneExercisesModal(zoneId, asOverlay = false) {
  const zMeta = ZONE_META[zoneId];
  if (!zMeta || typeof getExercisesByAnatomyZone !== 'function') return;
  const { primary, secondary } = getExercisesByAnatomyZone(zoneId);
  const queueIds = state.queue.map(q => q.id);

  const renderRow = (ex, isPrimary) => {
    const eq = EQUIP_MAP[ex.equipment], m = MUSCLE_MAP[ex.muscle];
    const inQ = queueIds.includes(ex.id);
    return `
      <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] flex items-center justify-between gap-2 text-xs">
        <button type="button" data-zrev-detail="${ex.id}" class="flex items-center gap-2 min-w-0 flex-1 text-left">
          <div class="w-12 h-10 rounded-lg pose-stage border border-[var(--border)] shrink-0 overflow-hidden">${renderItemThumbHTML(ex.id, ex.pose, 0.85, ex.equipment, m?.color || '#ffb300')}</div>
          <div class="min-w-0">
            <div class="font-bold truncate">${escapeHtml(ex.name)}</div>
            <div class="text-[11px] text-[var(--muted-foreground)] truncate">${eq?.name || ''} · ${isPrimary ? '主要發力' : '協同／穩定'}</div>
          </div>
        </button>
        <button type="button" data-zrev-add="${ex.id}" class="px-2.5 py-1.5 rounded-lg text-xs font-bold shrink-0 ${inQ ? 'text-[#059669] bg-[var(--secondary)]' : 'text-white'}" style="${inQ ? '' : 'background:var(--accent)'}">${inQ ? '已在課表' : '＋ 加入'}</button>
      </div>`;
  };

  (asOverlay ? openOverlayModal : openModal)(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-lg w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl fade-in">
      <div class="shrink-0 px-4 py-3 border-b border-[var(--border)] flex items-center justify-between gap-2">
        <div>
          <div class="text-[11px] font-bold" style="color:var(--accent)">29 區解剖反查動作</div>
          <h2 class="text-base font-bold">${escapeHtml(zMeta.name)}</h2>
        </div>
        <button id="zrev-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="flex-1 overflow-y-auto p-4 space-y-4">
        <div class="space-y-2">
          <div class="text-xs font-bold text-[#e11d48]">主要發力動作（${primary.length}）</div>
          ${primary.length ? primary.map(ex => renderRow(ex, true)).join('') : '<div class="text-xs text-[var(--muted-foreground)]">暫無將此區列為主動肌的動作</div>'}
        </div>
        <div class="space-y-2">
          <div class="text-xs font-bold text-[#d97706]">次要協同／穩定動作（${secondary.length}）</div>
          ${secondary.length ? secondary.slice(0, 24).map(ex => renderRow(ex, false)).join('') : '<div class="text-xs text-[var(--muted-foreground)]">無</div>'}
        </div>
      </div>
    </div>
  `);

  document.getElementById('zrev-close').onclick = () => closeModal(asOverlay);
  document.querySelectorAll('[data-zrev-detail]').forEach(b => b.onclick = () => openExerciseDetailModal(b.dataset.zrevDetail, asOverlay));
  document.querySelectorAll('[data-zrev-add]').forEach(b => b.onclick = () => {
    const id = b.dataset.zrevAdd;
    if (!state.queue.some(q => q.id === id)) addToQueue(id);
    openZoneExercisesModal(zoneId, asOverlay);
  });
}

function openPostureConcernModal(pcId) {
  if (typeof POSTURE_CONCERNS === 'undefined') return;
  const pc = POSTURE_CONCERNS.find(x => x.id === pcId);
  if (!pc) return;
  const stItems = (pc.stretchIds || []).map(id => STRETCH_MAP[id]).filter(Boolean);
  const exItems = (pc.exerciseIds || []).map(id => EX_MAP[id]).filter(Boolean);

  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-xl w-full max-h-[88vh] overflow-y-auto shadow-2xl fade-in" style="border-top: 4px solid ${pc.color}">
      <div class="sticky top-0 z-10 bg-[var(--card)] border-b border-[var(--border)] px-5 py-3.5 flex items-center justify-between gap-2">
        <div class="min-w-0">
          <div class="text-xs font-bold" style="color:${pc.color}">體態痛點修復指南</div>
          <h2 class="text-base font-bold mt-0.5 truncate">${escapeHtml(pc.title)}</h2>
        </div>
        <button id="pcm-close" type="button" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="p-4 sm:p-5 space-y-3.5">
        <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(pc.subtitle)}</p>
        <div class="space-y-1.5 text-xs">
          ${(pc.stages || []).map(sg => `
            <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
              <div class="font-bold text-[var(--foreground)]">${escapeHtml(sg.step)}</div>
              <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5 leading-snug">${escapeHtml(sg.desc)}</div>
            </div>
          `).join('')}
        </div>
        <div class="space-y-1.5 text-xs">
          <div class="font-bold text-[#059669]">放鬆伸展（點擊看圖解）：</div>
          <div class="flex flex-wrap gap-1.5">
            ${stItems.map(st => `<button type="button" data-pcm-st="${st.id}" class="px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[#059669]/40 hover:border-[#059669] text-[var(--foreground)] font-semibold">${escapeHtml(st.name)}</button>`).join('')}
          </div>
          <div class="font-bold pt-1.5" style="color:var(--accent)">啟動與強化動作（點擊看教學）：</div>
          <div class="flex flex-wrap gap-1.5">
            ${exItems.map(ex => `<button type="button" data-pcm-ex="${ex.id}" class="px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:border-[var(--accent)] text-[var(--foreground)] font-semibold">${escapeHtml(ex.name)}</button>`).join('')}
          </div>
        </div>
        <div class="p-2.5 rounded-xl text-[11px] text-[var(--muted-foreground)] bg-[var(--secondary)]/50 leading-relaxed">
          <strong>實證觀點：</strong>${escapeHtml(pc.evidence)}
        </div>
        <div class="text-[11px] text-[#e11d48] leading-snug">⚠ ${escapeHtml(pc.redFlag)}</div>
        <div class="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border)]">
          <button type="button" id="pcm-start-stretch" class="py-2.5 px-3 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1" style="background:#059669">${ic('play', 'w-3.5 h-3.5')}開始放鬆跟練</button>
          <button type="button" id="pcm-add-ex" class="py-2.5 px-3 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1" style="background:${pc.color}">${ic('plus', 'w-3.5 h-3.5')}加入強化動作</button>
        </div>
      </div>
    </div>
  `);

  document.getElementById('pcm-close').onclick = () => closeModal();
  document.querySelectorAll('[data-pcm-st]').forEach(b => b.onclick = () => {
    const st = STRETCH_MAP[b.dataset.pcmSt];
    if (st && typeof openStretchDetailModal === 'function') openStretchDetailModal(st.id, true);
  });
  document.querySelectorAll('[data-pcm-ex]').forEach(b => b.onclick = () => {
    if (typeof openExerciseDetailModal === 'function') openExerciseDetailModal(b.dataset.pcmEx, true);
  });
  document.getElementById('pcm-start-stretch').onclick = () => {
    closeModal();
    if (typeof openGuidedStretchPlayer === 'function' && pc.stretchIds?.length) {
      const steps = pc.stretchIds.map(id => STRETCH_MAP[id]).filter(Boolean).map(st => ({ id: st.id, sec: st.defaultSec || 40 }));
      openGuidedStretchPlayer({ id: 'posture_' + pc.id, title: pc.title + ' · 放鬆跟練', minutes: Math.max(3, Math.round(steps.reduce((s, x) => s + x.sec, 0) / 60)), steps });
    }
  };
  document.getElementById('pcm-add-ex').onclick = () => {
    let added = 0;
    (pc.exerciseIds || []).forEach(id => {
      if (EX_MAP[id] && !state.queue.some(q => q.id === id)) { addToQueue(id); added++; }
    });
    closeModal();
    state.tab = 'train'; state.trainFocusMode = 'queue';
    showToast(added > 0 ? `已加入 ${added} 項「${pc.title}」強化動作至今日課表` : '強化動作皆已在今日課表中', 'success');
    render();
  };
}

function openSaveLogAsTemplateModal(logId) {
  const log = (state.history || []).find(h => h.id === logId);
  if (!log) return;
  const maxCap = typeof MAX_CUSTOM_TEMPLATES !== 'undefined' ? MAX_CUSTOM_TEMPLATES : 20;
  const exNames = (log.items || []).map(it => EX_MAP[it.id]?.name || it.customName || it.id);
  const muscleLbl = (log.muscles || []).map(m => MUSCLE_MAP[m]?.name || m).join('＋');
  const defaultName = log.title || `${log.date} ${muscleLbl || '訓練課表'}`;

  const paint = () => {
    const tpls = state.customTemplates || [];
    const atLimit = tpls.length >= maxCap;
    openModal(`
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full max-h-[88vh] overflow-y-auto shadow-2xl fade-in">
        <div class="px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between gap-2">
          <div>
            <div class="text-xs font-bold text-[#d97706]">存成我的常用模版（${tpls.length}/${maxCap}）</div>
            <h2 class="text-base font-bold mt-0.5">以 ${escapeHtml(log.date)} 訓練建立模版</h2>
          </div>
          <button id="slt-close" type="button" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
        </div>
        <div class="p-4 sm:p-5 space-y-3.5 text-xs">
          <div class="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-[var(--muted-foreground)] leading-relaxed">
            <strong class="text-[var(--foreground)]">包含動作（${exNames.length} 項）：</strong>${escapeHtml(exNames.join(' · '))}
          </div>
          ${atLimit ? `
            <div class="p-3 rounded-xl border border-[#e11d48]/40 text-[#e11d48] space-y-2" style="background:color-mix(in srgb, #e11d48 8%, var(--background))">
              <div class="font-bold">已達常用模版上限（${maxCap}/${maxCap}）</div>
              <p class="text-[11px] leading-snug">請先刪除一個舊模版，才能儲存新的常用課表：</p>
              <div class="space-y-1.5 max-h-48 overflow-y-auto">
                ${tpls.map(ct => `
                  <div class="flex items-center justify-between gap-2 p-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)]">
                    <span class="font-semibold truncate">${escapeHtml(ct.name)}</span>
                    <button type="button" data-slt-del="${ct.id}" class="px-2 py-0.5 rounded bg-[#e11d48] text-white text-[11px] font-bold shrink-0">刪除</button>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : `
            <label class="block space-y-1">
              <span class="font-bold">模版名稱</span>
              <input id="slt-name" type="text" maxlength="40" value="${escapeHtml(defaultName)}" placeholder="例：週一胸推標準課表" class="w-full px-3 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] text-sm font-semibold" />
            </label>
            <div class="flex items-center justify-end gap-2 pt-1">
              <button id="slt-cancel" type="button" class="btn-ghost px-3.5 py-2 rounded-xl font-bold">取消</button>
              <button id="slt-save" type="button" class="px-4 py-2 rounded-xl text-white font-bold shadow-sm" style="background:#d97706">儲存模版</button>
            </div>
          `}
        </div>
      </div>
    `);
    document.getElementById('slt-close').onclick = () => closeModal();
    const cancelBtn = document.getElementById('slt-cancel');
    if (cancelBtn) cancelBtn.onclick = () => closeModal();
    document.querySelectorAll('[data-slt-del]').forEach(b => b.onclick = () => {
      deleteCustomTemplate(b.dataset.sltDel);
      showToast('已刪除舊模版');
      paint();
    });
    const saveBtn = document.getElementById('slt-save');
    if (saveBtn) saveBtn.onclick = () => {
      const nameVal = (document.getElementById('slt-name')?.value || '').trim();
      if (!nameVal) { showToast('請輸入模版名稱', 'error'); return; }
      const res = saveLogAsCustomTemplate(logId, nameVal);
      if (res?.error === 'LIMIT') { showToast(`已達 ${maxCap} 個模版上限，請先刪除舊模版`, 'error'); paint(); return; }
      if (!res) { showToast('此筆紀錄無可儲存的動作', 'error'); return; }
      closeModal();
      showToast(`已存為常用模版「${res.name}」（${(state.customTemplates || []).length}/${maxCap}）`, 'success');
      render();
    };
  };
  paint();
}

function openBodyRecordModal() {
  const prof = state.userProfile || {};
  const todayISO = formatDateISO(new Date());
  const latestBw = (state.bodyweightLogs || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)))[0];
  const latestBm = (state.bodyMeasurements || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)))[0] || {};
  const defH = prof.heightCm || latestBm.heightCm || '';
  const defW = latestBw?.kg || prof.weightKg || latestBm.weightKg || '';
  const defBf = latestBm.bodyFat || prof.bodyFat || '';

  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full max-h-[88vh] overflow-y-auto shadow-2xl fade-in">
      <div class="px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between gap-2">
        <div>
          <div class="text-xs font-bold" style="color:var(--accent)">BODY LOG · 身體數據紀錄</div>
          <h2 class="text-base font-bold mt-0.5">新增身體紀錄（身高 / 體重 / 體脂 / 圍度）</h2>
        </div>
        <button id="brm-close" type="button" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="p-4 sm:p-5 space-y-3 text-xs">
        <div class="grid grid-cols-2 gap-2.5">
          <label class="space-y-1"><span class="font-bold">紀錄日期</span><input id="brm-date" type="date" value="${todayISO}" class="w-full px-2.5 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
          <label class="space-y-1"><span class="font-bold">身高 (cm)</span><input id="brm-height" type="number" step="0.5" inputmode="decimal" value="${escapeHtml(defH)}" placeholder="例：175" class="w-full px-2.5 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
          <label class="space-y-1"><span class="font-bold">體重 (kg)</span><input id="brm-weight" type="number" step="0.1" inputmode="decimal" value="${escapeHtml(defW)}" placeholder="例：72.5" class="w-full px-2.5 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
          <label class="space-y-1"><span class="font-bold">體脂率 (%)</span><input id="brm-bf" type="number" step="0.1" inputmode="decimal" value="${escapeHtml(defBf)}" placeholder="例：16.5" class="w-full px-2.5 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
        </div>
        <div class="pt-1 border-t border-[var(--border)]/60">
          <div class="font-bold text-[var(--muted-foreground)] mb-2">圍度紀錄（cm，選填）</div>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <label class="space-y-1"><span class="font-semibold">胸圍</span><input id="brm-chest" type="number" step="0.5" inputmode="decimal" placeholder="${latestBm.chest || '98'}" class="w-full px-2.5 py-1.5 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
            <label class="space-y-1"><span class="font-semibold">腰圍</span><input id="brm-waist" type="number" step="0.5" inputmode="decimal" placeholder="${latestBm.waist || '78'}" class="w-full px-2.5 py-1.5 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
            <label class="space-y-1"><span class="font-semibold">臀圍</span><input id="brm-hip" type="number" step="0.5" inputmode="decimal" placeholder="${latestBm.hip || '95'}" class="w-full px-2.5 py-1.5 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
            <label class="space-y-1"><span class="font-semibold">手臂圍</span><input id="brm-arm" type="number" step="0.5" inputmode="decimal" placeholder="${latestBm.arm || '36'}" class="w-full px-2.5 py-1.5 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
            <label class="space-y-1"><span class="font-semibold">大腿圍</span><input id="brm-thigh" type="number" step="0.5" inputmode="decimal" placeholder="${latestBm.thigh || '56'}" class="w-full px-2.5 py-1.5 rounded-xl bg-[var(--background)] border border-[var(--border)] font-mono" /></label>
          </div>
        </div>
        <button id="brm-save" type="button" class="w-full py-2.5 rounded-xl text-white font-bold shadow-sm" style="background:var(--accent)">儲存本次身體紀錄</button>
      </div>
    </div>
  `);

  document.getElementById('brm-close').onclick = () => closeModal();
  document.getElementById('brm-save').onclick = () => {
    const date = document.getElementById('brm-date')?.value || todayISO;
    const num = (id) => { const v = parseFloat(document.getElementById(id)?.value); return Number.isFinite(v) && v > 0 ? v : null; };
    const h = num('brm-height'), w = num('brm-weight'), bf = num('brm-bf');
    const chest = num('brm-chest'), waist = num('brm-waist'), hip = num('brm-hip'), arm = num('brm-arm'), thigh = num('brm-thigh');
    if (!h && !w && !bf && !chest && !waist && !hip && !arm && !thigh) {
      showToast('請至少輸入一項身體數據', 'error'); return;
    }
    if (!state.userProfile) state.userProfile = { age: state.hrProfile?.age || 30, gender: 'unspecified' };
    if (h) state.userProfile.heightCm = h;
    if (w) {
      state.userProfile.weightKg = w;
      if (!Array.isArray(state.bodyweightLogs)) state.bodyweightLogs = [];
      const exBw = state.bodyweightLogs.find(b => b.date === date);
      if (exBw) {
        exBw.weightKg = w;
        if (bf) exBw.bodyFatPct = bf;
        if (waist) exBw.waistCm = waist;
      } else {
        const bwRec = { id: 'bw_' + Date.now(), date, weightKg: w };
        if (bf) bwRec.bodyFatPct = bf;
        if (waist) bwRec.waistCm = waist;
        state.bodyweightLogs.push(bwRec);
      }
      state.bodyweightLogs.sort((a, b) => a.date.localeCompare(b.date));
    }
    if (bf) state.userProfile.bodyFat = bf;
    if (!Array.isArray(state.bodyMeasurements)) state.bodyMeasurements = [];
    state.bodyMeasurements.unshift({
      id: 'bm_' + Date.now(), date,
      heightCm: h, weightKg: w, bodyFat: bf,
      chest, waist, hip, arm, thigh
    });
    savePersisted();
    closeModal();
    showToast('已儲存身體數據紀錄並更新分析報表', 'success');
    render();
  };
}

function openConfirmHealthURLModal(payload) {
  if (!payload || typeof payload !== 'object') return;
  const rows = [];
  if (payload.date) rows.push({ label: '日期', val: payload.date });
  if (Number.isFinite(payload.steps)) rows.push({ label: '步數', val: `${Number(payload.steps).toLocaleString()} 步` });
  if (Number.isFinite(payload.restingHR)) rows.push({ label: '靜息心率', val: `${payload.restingHR} bpm` });
  if (Number.isFinite(payload.avgHR)) rows.push({ label: '平均心率', val: `${payload.avgHR} bpm` });
  if (Number.isFinite(payload.bpSys) && Number.isFinite(payload.bpDia)) rows.push({ label: '血壓', val: `${payload.bpSys}/${payload.bpDia} mmHg` });
  if (Number.isFinite(payload.weightKg)) rows.push({ label: '體重', val: `${payload.weightKg} kg` });
  if (Number.isFinite(payload.bodyFatPct)) rows.push({ label: '體脂率', val: `${payload.bodyFatPct}%` });
  if (Number.isFinite(payload.age)) rows.push({ label: '年齡', val: `${payload.age} 歲` });
  if (!rows.length) return;

  openModal(`
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-4 fade-in">
      <div class="flex items-start justify-between gap-2">
        <div>
          <div class="text-xs font-bold uppercase tracking-wider text-[#d97706]">EXTERNAL LINK HEALTH DATA</div>
          <h3 class="text-base font-bold mt-0.5">確認寫入連結傳入的健康數據？</h3>
        </div>
        <button id="hurl-close" class="p-1.5 rounded-lg hover:bg-[var(--secondary)] text-[var(--muted-foreground)]">${ic('x', 'w-4 h-4')}</button>
      </div>
      <div class="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs space-y-1.5">
        <div class="text-[var(--muted-foreground)] mb-2">偵測到網址參數帶有以下健康數據。若非你本人透過 iPhone 捷徑觸發，請按「忽略」避免外部連結寫入假數據：</div>
        ${rows.map(r => `<div class="flex items-center justify-between py-1 border-b border-[var(--border)]/60"><span class="text-[var(--muted-foreground)]">${escapeHtml(r.label)}</span><strong class="font-mono">${escapeHtml(String(r.val))}</strong></div>`).join('')}
      </div>
      <div class="flex justify-end gap-2">
        <button id="hurl-ignore" class="btn-ghost px-3.5 py-2 rounded-xl text-xs font-semibold">忽略</button>
        <button id="hurl-confirm" class="px-4 py-2 rounded-xl text-white text-xs font-semibold" style="background:var(--accent)">確認寫入紀錄</button>
      </div>
    </div>
  `);

  document.getElementById('hurl-close').onclick = closeModal;
  document.getElementById('hurl-ignore').onclick = () => {
    closeModal();
    showToast('已忽略網址傳入的健康數據', 'info');
  };
  document.getElementById('hurl-confirm').onclick = () => {
    const saved = upsertHealthLog(payload, false);
    closeModal();
    if (saved) {
      showToast('已確認並寫入健康數據', 'success');
      render();
    } else {
      showToast('健康數據格式無效，未寫入', 'error');
    }
  };
}


