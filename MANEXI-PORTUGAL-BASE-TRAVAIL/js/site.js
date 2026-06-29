const header=document.querySelector('.header');
addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>40));
const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const counters=document.querySelectorAll('[data-count]');
const countObs=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const el=entry.target;const target=+el.dataset.count;let cur=0;const step=Math.max(1,Math.round(target/80));const tick=()=>{cur+=step;if(cur>=target){el.textContent=target.toLocaleString('pt-PT')+'+';return}el.textContent=cur.toLocaleString('pt-PT')+'+';requestAnimationFrame(tick)};tick();countObs.unobserve(el)}}),{threshold:.4});
counters.forEach(c=>countObs.observe(c));


// LOT 4 — formulaire intelligent simple
const serviceMap={due:'Due Diligence Técnica',amianto:'Inventário Amianto',patrimonio:'Gestão Patrimonial',callback:'Pedido de contacto'};
document.querySelectorAll('[data-form-type]').forEach(btn=>{btn.addEventListener('click',()=>{document.querySelectorAll('[data-form-type]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const input=document.getElementById('service-type');if(input) input.value=serviceMap[btn.dataset.formType]||btn.textContent.trim();});});
