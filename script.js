(() => {
  const header = document.querySelector('.site-header');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.navigation');
  const form = document.querySelector('#quote-form');
  const status = document.querySelector('#form-status');

  const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 12);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    nav?.classList.toggle('open', open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Ouvrir le menu');
  }));

  form?.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = [...new FormData(form)].map(([key, value]) => `${key} : ${value}`).join('\n\n');
    const subject = encodeURIComponent('Demande de devis — Cimes Multiservices');
    const body = encodeURIComponent(`Bonjour,\n\nJe souhaite vous contacter au sujet de la demande suivante :\n\n${values}\n\nCordialement.`);
    status.textContent = 'Votre messagerie va s’ouvrir. Vérifiez le message puis envoyez-le pour transmettre votre demande.';
    window.location.href = `mailto:cimesmultiservices@gmail.com?subject=${subject}&body=${body}`;
  });

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
(()=>{
const r=Math.random;
document.querySelectorAll('[data-n]').forEach(b=>{const d=b.classList.contains('fx-drops');for(let k=0;k<+b.dataset.n;k++){const i=document.createElement('i');i.style.cssText=d?`left:66%;top:89%;--x:${r()*90-45}px;--y:${-r()*40}px;animation-delay:${-r()}s`:`left:${40+r()*55}%;top:${b.closest('.hero')?8+r()*30:55+r()*15}%;animation-delay:${-r()*3}s`;b.append(i)}});
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)));
document.querySelectorAll('.hero,.service-image').forEach(e=>io.observe(e));
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}));
document.querySelectorAll('.benefit,.service-card').forEach(e=>{e.classList.add('reveal');rv.observe(e)});
const m=document.querySelector('.motion');
m?.addEventListener('click',()=>{const p=document.documentElement.classList.toggle('paused');m.setAttribute('aria-pressed',p);m.textContent=p?'Relancer les animations':'Mettre en pause les animations'});
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{const s=document.querySelector('[name=Prestation]');if(s)s.value=a.dataset.service}));
})();
