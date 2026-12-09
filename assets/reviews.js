(() => {
  const initialize = () => {
    const section = document.querySelector('.reviews-section');
    const track = section?.querySelector('.reviews-track');
    if (!track || track.dataset.ready === 'true') return Boolean(track);
    const slides = [...track.children];
    if (slides.length < 2) return false;
    track.dataset.ready = 'true';
    track.id = 'carrusel-opiniones';
    track.tabIndex = 0;
    track.setAttribute('role','region');
    track.setAttribute('aria-label','Carrusel de opiniones');

    // Keep a pause control available to keyboard and screen-reader users.
    const pause = document.createElement('button');
    pause.type = 'button';
    pause.className = 'review-keyboard-pause';
    pause.setAttribute('aria-controls',track.id);
    track.after(pause);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let userPaused = false, visible = false, activePointer = false, timer = 0;
    function go(direction) {
      const dist = slides[1].getBoundingClientRect().left - slides[0].getBoundingClientRect().left;
      const max = track.scrollWidth - track.clientWidth;
      if (dist < 1 || max < 1) return;
      const last = Math.round(max / dist);
      const index = Math.min(last,Math.max(0,Math.round(track.scrollLeft / dist)));
      const dest = (index + direction + last + 1) % (last + 1);
      track.dataset.currentSlide = String(dest + 1);
      const loop = Math.abs(dest - index) > 1;
      track.scrollTo({left:Math.min(max,dest * dist),behavior:reduced.matches || loop ? 'instant' : 'smooth'});
    }
    function reset() {
      clearTimeout(timer);
      if (!visible || activePointer || userPaused || document.hidden || reduced.matches) return;
      if (section.querySelector(':focus-visible')) return;
      timer = setTimeout(() => {go(1);reset();},5000);
    }
    function refreshPause() {
      pause.hidden = reduced.matches;
      pause.textContent = userPaused ? 'Reanudar carrusel' : 'Pausar carrusel';
    }
    pause.addEventListener('click',() => {userPaused = !userPaused;refreshPause();reset();});
    track.addEventListener('keydown',e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      go(e.key === 'ArrowLeft' ? -1 : 1);
      reset();
    });
    track.addEventListener('pointerdown',() => {activePointer = true;reset();},{passive:true});
    function releasePointer() {
      if (!activePointer) return;
      activePointer = false;
      reset();
    }
    window.addEventListener('pointerup',releasePointer,{passive:true});
    window.addEventListener('pointercancel',releasePointer,{passive:true});
    window.addEventListener('blur',releasePointer);
    section.addEventListener('focusin',reset);
    section.addEventListener('focusout',() => requestAnimationFrame(reset));
    document.addEventListener('visibilitychange',reset);
    reduced.addEventListener('change',() => {refreshPause();reset();});
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.1;
      reset();
    },{threshold:0.1});
    io.observe(track);
    if (location.hash === '#opiniones') requestAnimationFrame(() => section.scrollIntoView({block:'start',behavior:'instant'}));
    refreshPause();
    return true;
  };
  document.addEventListener('DOMContentLoaded',() => {
    if (initialize()) return;
    const mo = new MutationObserver(() => {if (initialize()) mo.disconnect();});
    const root = document.getElementById('root');
    if (root) mo.observe(root,{childList:true,subtree:true});
  });
})();
