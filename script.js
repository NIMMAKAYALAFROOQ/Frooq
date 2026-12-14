const menu=document.getElementById('menu');
const links=document.getElementById('links');
if(menu&&links){
  menu.addEventListener('click',()=>links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
}
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();

const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion){
  // Soft floating particles in the background.
  const particleLayer=document.createElement('div');
  particleLayer.id='ambient-particles';
  document.body.prepend(particleLayer);
  for(let i=0;i<34;i++){
    const dot=document.createElement('i');
    dot.className='ambient-particle';
    dot.style.left=(Math.random()*100)+'%';
    dot.style.top=(65+Math.random()*55)+'%';
    dot.style.setProperty('--duration',(12+Math.random()*19)+'s');
    dot.style.setProperty('--delay',(-Math.random()*25)+'s');
    dot.style.setProperty('--drift',(Math.random()*130-65)+'px');
    particleLayer.appendChild(dot);
  }

  // Cursor-following ambient light.
  const glow=document.createElement('div');
  glow.className='cursor-glow';
  document.body.appendChild(glow);
  window.addEventListener('pointermove',e=>{
    glow.style.left=e.clientX+'px';
    glow.style.top=e.clientY+'px';
  },{passive:true});

  // Reveal sections and cards as they enter the viewport.
  const revealTargets=document.querySelectorAll('.section,.contact .wrap,.cards article,.project,.highlight,.timeline div');
  revealTargets.forEach(el=>el.classList.add('reveal'));
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.12});
  revealTargets.forEach(el=>observer.observe(el));

  // Mouse-responsive 3D profile card.
  const photo=document.querySelector('.photo');
  const portrait=document.querySelector('.portrait');
  if(photo&&portrait&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
    portrait.addEventListener('pointermove',e=>{
      const r=portrait.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5;
      const y=(e.clientY-r.top)/r.height-.5;
      photo.style.transform=`rotateY(${x*22-7}deg) rotateX(${-y*18+2}deg) rotateZ(1deg) translateZ(12px)`;
    });
    portrait.addEventListener('pointerleave',()=>{
      photo.style.transform='rotateY(-9deg) rotateX(3deg) rotateZ(2deg)';
    });
  }

  // Subtle 3D tilt on project and skill cards.
  document.querySelectorAll('.cards article,.project,.highlight').forEach(card=>{
    card.addEventListener('pointermove',e=>{
      if(!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;
      const r=card.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5;
      const y=(e.clientY-r.top)/r.height-.5;
      card.style.transform=`perspective(900px) rotateX(${-y*4}deg) rotateY(${x*5}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave',()=>{card.style.transform='';});
  });
}
