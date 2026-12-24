    (function() {
      var LOCAL_APP_VERSION = '13.4.0';
      var swReg = null;
      var waitingWorker = null;
      var refreshing = false;
      var lastCheckTs = 0;
      var bannerDismissed = false;

      function compareSemver(a, b) {
        var pa = String(a || '').replace(/^v/i, '').split('.').map(function(n) { return parseInt(n, 10) || 0; });
        var pb = String(b || '').replace(/^v/i, '').split('.').map(function(n) { return parseInt(n, 10) || 0; });
        var len = Math.max(pa.length, pb.length, 3);
        for (var i = 0; i < len; i++) {
          var da = pa[i] || 0, db = pb[i] || 0;
          if (da !== db) return da > db ? 1 : -1;
        }
        return 0;
      }

      function showUpdateBanner(remoteVer) {
        if (bannerDismissed) return;
        var host = document.getElementById('pwa-update-banner');
        if (!host) return;
        var verTxt = remoteVer ? ('v' + remoteVer) : '最新版';
        host.classList.remove('hidden');
        host.innerHTML =
          '<div class="surface-card rounded-2xl px-3.5 py-2.5 shadow-xl border-2 flex items-center justify-between gap-2.5 text-xs fade-in" style="border-color:var(--accent)">' +
            '<div class="flex items-center gap-2 min-w-0">' +
              '<span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:#10b981"></span>' +
              '<div class="min-w-0">' +
                '<div class="font-bold truncate">發現新版本（' + verTxt + '）</div>' +
                '<div class="text-[11px] text-[var(--muted-foreground)] truncate">訓練資料與草稿會完整保留</div>' +
              '</div>' +
            '</div>' +
            '<div class="flex items-center gap-1.5 shrink-0">' +
              '<button id="pwa-upd-apply" class="px-3 py-1.5 rounded-xl text-white font-bold text-xs shadow-sm" style="background:var(--accent)">立即更新</button>' +
              '<button id="pwa-upd-dismiss" aria-label="稍後提醒" class="p-1.5 rounded-lg text-[var(--muted-foreground)] hover:bg-[var(--secondary)]">✕</button>' +
            '</div>' +
          '</div>';
        var applyBtn = document.getElementById('pwa-upd-apply');
        var disBtn = document.getElementById('pwa-upd-dismiss');
        if (disBtn) disBtn.onclick = function() {
          bannerDismissed = true;
          host.classList.add('hidden');
          host.innerHTML = '';
        };
        if (applyBtn) applyBtn.onclick = function() {
          applyBtn.textContent = '更新中…';
          applyBtn.disabled = true;
          if (waitingWorker) {
            try { waitingWorker.postMessage({ type: 'SKIP_WAITING' }); } catch (e) {}
            setTimeout(function() { if (!refreshing) window.location.reload(); }, 1500);
          } else if (swReg) {
            swReg.update().then(function() {
              if (swReg.waiting) {
                waitingWorker = swReg.waiting;
                waitingWorker.postMessage({ type: 'SKIP_WAITING' });
                setTimeout(function() { if (!refreshing) window.location.reload(); }, 1500);
              } else {
                window.location.reload();
              }
            }).catch(function() { window.location.reload(); });
          } else {
            window.location.reload();
          }
        };
      }

      function trackInstalling(worker, remoteVer) {
        if (!worker) return;
        worker.addEventListener('statechange', function() {
          if (worker.state === 'installed' && navigator.serviceWorker && navigator.serviceWorker.controller) {
            waitingWorker = worker;
            bannerDismissed = false;
            showUpdateBanner(remoteVer);
          }
        });
      }

      async function checkForUpdate(manual) {
        var now = Date.now();
        if (!manual && now - lastCheckTs < 30000) return { hasUpdate: Boolean(waitingWorker) };
        lastCheckTs = now;
        var remoteVer = null;
        var hasUpdate = false;
        try {
          if (swReg) {
            try { await swReg.update(); } catch (e) {}
            if (swReg.waiting) {
              waitingWorker = swReg.waiting;
              hasUpdate = true;
            }
          }
          var res = await fetch('./sw.js?t=' + now, { cache: 'no-store' });
          if (res && res.ok) {
            var txt = await res.text();
            var vm = txt.match(/APP_VERSION\s*=\s*['"]([^'"]+)['"]/);
            if (vm && vm[1]) {
              remoteVer = vm[1];
              if (compareSemver(remoteVer, LOCAL_APP_VERSION) > 0) hasUpdate = true;
            }
          }
        } catch (e) {
          if (manual) return { hasUpdate: false, offline: true };
        }
        if (hasUpdate) {
          if (manual) bannerDismissed = false;
          showUpdateBanner(remoteVer);
        }
        return { hasUpdate: hasUpdate, remoteVersion: remoteVer };
      }

      window.__flCheckForAppUpdate = checkForUpdate;

      if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
        navigator.serviceWorker.addEventListener('controllerchange', function() {
          if (refreshing) return;
          refreshing = true;
          window.location.reload();
        });
        window.addEventListener('load', function() {
          navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(function(reg) {
            swReg = reg;
            if (reg.waiting && navigator.serviceWorker.controller) {
              waitingWorker = reg.waiting;
              showUpdateBanner();
            }
            reg.addEventListener('updatefound', function() {
              trackInstalling(reg.installing);
            });
            setTimeout(function() { checkForUpdate(false); }, 1800);
          }).catch(function() {});
        });
        document.addEventListener('visibilitychange', function() {
          if (document.visibilityState === 'visible') checkForUpdate(false);
        });
        window.addEventListener('pageshow', function(e) {
          if (e.persisted) checkForUpdate(false);
        });
        window.addEventListener('online', function() {
          checkForUpdate(false);
        });
        setInterval(function() {
          if (document.visibilityState === 'visible') checkForUpdate(false);
        }, 30 * 60 * 1000);
      }
    })();