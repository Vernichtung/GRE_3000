(() => {
  if (!['http:', 'https:'].includes(location.protocol)) return;
  const manifest = document.createElement('link');
  manifest.rel = 'manifest';
  manifest.href = './manifest.webmanifest';
  manifest.crossOrigin = 'use-credentials';
  document.head.append(manifest);
  if (!isSecureContext || !('serviceWorker' in navigator)) return;

  const setup = async () => {
    try {
      const registration = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
      const ready = await navigator.serviceWorker.ready;
      const tools = document.getElementById('offlineTools');
      const button = document.getElementById('cacheScenes');
      const status = document.getElementById('offlineStatus');
      if (!tools || !button || !status) return;
      let downloading = false;
      let saved = 0;
      let total = 12;

      function request(command) {
        const worker = registration.active || ready.active;
        return new Promise((resolve, reject) => {
          if (!worker) { reject(); return; }
          const { port1, port2 } = new MessageChannel();
          let timer;
          const resetTimer = () => {
            clearTimeout(timer);
            timer = setTimeout(() => { port1.close(); reject(); }, 45000);
          };
          port1.onmessage = ({ data }) => {
            resetTimer();
            if (data.state === 'downloading') {
              status.textContent = `正在保存动画：${data.saved} / ${data.total} 组`;
              return;
            }
            clearTimeout(timer);
            port1.close();
            if (data.state === 'ready') {
              saved = data.saved;
              total = data.total;
              resolve();
            } else reject();
          };
          resetTimer();
          worker.postMessage({ command }, [port2]);
        });
      }

      function renderStatus() {
        if (downloading) return;
        button.disabled = saved === total || !navigator.onLine;
        button.textContent = saved === total ? '全部动画已保存' : '下载全部离线动画';
        status.textContent = saved === total ? '每日练习、词表和全部动画均可离线使用。'
          : `词表与每日练习可离线使用。已保存 ${saved} / ${total} 组动画。` +
            (navigator.onLine ? '' : '联网后可下载其余动画。');
      }

      async function updateStatus() {
        if (downloading) return;
        try { await request('count-scenes'); renderStatus(); } catch {}
      }
      button.addEventListener('click', async () => {
        if (downloading) return;
        downloading = true;
        button.disabled = true;
        status.textContent = '正在检查并保存动画…';
        try {
          await request('download-scenes');
          downloading = false;
          renderStatus();
          document.dispatchEvent(new Event('cixu:scenes-saved'));
        } catch {
          downloading = false;
          await updateStatus();
          status.textContent = '下载未完成。请检查网络与可用空间，再继续下载。';
          button.disabled = !navigator.onLine;
        }
      });
      window.addEventListener('online', updateStatus);
      window.addEventListener('offline', updateStatus);
      navigator.serviceWorker.addEventListener('controllerchange', updateStatus);
      const dialog = tools.closest('dialog');
      if (dialog) new MutationObserver(updateStatus).observe(dialog, { attributes: true, attributeFilter: ['open'] });
      await updateStatus();
      tools.hidden = false;
    } catch {
      // Browsers with blocked storage still run the app normally while online.
    }
  };
  if (document.readyState === 'complete') setup();
  else window.addEventListener('load', setup, { once: true });
})();
