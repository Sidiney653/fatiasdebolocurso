(() => {
  function setHero() {
    const title = document.querySelector('.hero-flow-copy h1');
    const action = document.querySelector('.hero-flow-action');
    const media = action?.querySelector('.hero-product-mockup');
    const cta = action?.querySelector('a[href="#oferta"],a[href="#oferta-curso"]');
    if (!title || !media || !cta) return false;
    title.textContent = 'Aprende a preparar, cortar y vender rebanadas de pastel desde casa';
    const sub = title.parentElement.querySelector('p');
    if (sub) sub.textContent = 'Del primer bizcocho a una rebanada lista para vender: aprende el proceso paso a paso, aunque estés empezando.';
    const demo = document.createElement('figure');
    demo.className = 'curso-demo';
    demo.innerHTML = '<div class="curso-demo-player"><iframe src="https://fast.wistia.net/embed/iframe/rl87ri9ag5?web_component=true&amp;seo=false&amp;videoFoam=false" title="Presentación del curso Rebanadas de Pastel" class="wistia_embed" name="wistia_embed" width="960" height="540" allow="autoplay; fullscreen" allowfullscreen></iframe></div><figcaption>Conoce el curso y los materiales que recibirás</figcaption>';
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
