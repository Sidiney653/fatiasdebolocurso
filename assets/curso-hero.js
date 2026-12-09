(() => {
  function setHero() {
    const title = document.querySelector('.hero-flow-copy h1');
    const action = document.querySelector('.hero-flow-action');
    const media = action?.querySelector('.hero-product-mockup');
    const cta = action?.querySelector('a[href="#oferta"],a[href="#oferta-curso"]');
    if (!title || !media || !cta) return false;
    title.textContent = 'Aprende a preparar rebanadas de pastel para vender desde casa';
    const sub = title.parentElement.querySelector('p');
    if (sub) sub.textContent = 'Con 24 clases en video y 5 guías descargables, aprende desde el primer bizcocho hasta cómo cortar, empacar y poner precio a cada porción.';
    const demo = document.createElement('figure');
    demo.className = 'curso-demo';
    demo.innerHTML = '<div class="curso-demo-player"><wistia-player media-id="rl87ri9ag5" aspect="1.7777777777777777" aria-label="Presentación del curso Rebanadas de Pastel"></wistia-player></div><figcaption>Conoce el curso y los materiales que recibirás</figcaption>';
    media.replaceWith(demo);
    const badge = document.createElement('p');
    badge.className = 'curso-hero-includes';
    badge.textContent = '24 videoaulas en español + 5 materiales descargables';
    cta.before(badge);
    cta.textContent = 'Ver qué incluye el curso';
    return true;
  }
  function start() {
    if (setHero()) return;
    const observer = new MutationObserver(() => { if (setHero()) observer.disconnect(); });
    observer.observe(document.body, {subtree:true, childList:true});
    setTimeout(() => observer.disconnect(), 8000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
})();
