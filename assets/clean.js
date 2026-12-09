(() => {
  const offerHash = '#oferta-curso';
  const offerCtas = 'a[href="#oferta"],a[href="#oferta-curso"],a.btn-cta,button.btn-cta,a[href^="https://pay.hotmart.com/"],[data-clean-offer]';
  const isOfferCta = el => !!el && !el.closest('[data-offer-card], [data-faq-root], footer');

  function apply() {
    const root = document.getElementById('root');
    if (!root?.querySelector('h1')) return;
    const gallery = [...root.querySelectorAll('section')].find(sec=>sec.querySelector('img[src*="proof-"]'));
    if(gallery && !gallery.querySelector('.proof-offer')){
      const links=document.createElement('div');links.className='proof-offer';
      const a=document.createElement('a');a.href=offerHash;a.className='btn-cta';a.textContent='Quiero ver las ofertas disponibles';
      links.append(a);gallery.append(links);
    }
    root.querySelectorAll(offerCtas).forEach(el => {
      if (!isOfferCta(el)) return;
      if (el.tagName === 'A') {
        if (/COMPRAR AHORA POR/i.test(el.textContent)) el.textContent = 'Ver la oferta';
        if (el.getAttribute('href') !== offerHash) el.setAttribute('href',offerHash);
        if (el.hasAttribute('target')) el.removeAttribute('target');
      } else if (!el.hasAttribute('data-clean-offer')) el.dataset.cleanOffer = '1';
    });
    root.querySelectorAll('section.section-caramel-bg span').forEach(el=>{
      if (el.textContent.trim() === 'Consulta los planes disponibles') el.parentElement.hidden = true;
    });
    const params=new URLSearchParams(location.search);
    const allow=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
    document.querySelectorAll('a[href^="https://pay.hotmart.com/"]').forEach(a=>{
      const url=new URL(a.href);
      for (const key of allow) if (params.has(key)) url.searchParams.set(key,params.get(key));
      if(a.href!==url.href) a.href=url.href;
    });
  }
  document.addEventListener('DOMContentLoaded',()=>{
    apply();
    const mo=new MutationObserver(apply);
    mo.observe(document.body,{childList:true,subtree:true});
    setTimeout(()=>mo.disconnect(),8000);
  });
  document.addEventListener('click',e=>{
    const el=e.target.closest('#root :is(' + offerCtas + ')');
    const card=document.querySelector(offerHash);
    if(isOfferCta(el) && card && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey){
      e.preventDefault();
      e.stopPropagation();
      if (location.hash !== offerHash) history.pushState(null,'',offerHash);
      card.focus({preventScroll:true});
      card.scrollIntoView({block:'start'});
      return;
    }
    if(e.target.closest('footer a[href="#"]')) e.preventDefault();
  },true);
})();
