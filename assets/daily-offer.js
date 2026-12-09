(() => {
  const localDate = () => {
    const time = document.getElementById('offer-local-date');
    if (!time) return false;

    const now = new Date();
    const pad = value => String(value).padStart(2, '0');
    const day = pad(now.getDate());
    const month = pad(now.getMonth() + 1);
    const year = String(now.getFullYear()).padStart(4, '0');
    const iso = `${year}-${month}-${day}`;
    const text = `${day}/${month}/${year}`;
    if (time.dateTime !== iso) time.dateTime = iso;
    if (time.textContent !== text) time.textContent = text;
    time.hidden = false;
    return true;
  };

  function start() {
    if (!localDate()) {
      const mo = new MutationObserver(() => { if (localDate()) mo.disconnect(); });
      const root = document.getElementById('root');
      if (root) mo.observe(root, {childList:true, subtree:true});
    }
    // Recheck on restore and near midnight, including devices that slept.
    function tick() {
      localDate();
      const now = new Date(), tomorrow = new Date(now);
      tomorrow.setHours(24, 0, 0, 0);
      window.setTimeout(tick, Math.min(30000, Math.max(20, tomorrow - now + 20)));
    }
    tick();
    window.addEventListener('pageshow', localDate);
    window.addEventListener('focus', localDate);
    document.addEventListener('visibilitychange', localDate);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, {once:true});
  } else {
    start();
  }
})();
