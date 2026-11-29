'use strict';
const menu=document.querySelector('#menu'), toggle=document.querySelector('.menu-toggle');
function closeMenu(){menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Abrir menu')}
toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){closeMenu();toggle.focus()}});matchMedia('(min-width:768px)').addEventListener('change',e=>{if(e.matches)closeMenu()});
const motion=document.querySelector('.motion-toggle'), reduce=matchMedia('(prefers-reduced-motion: reduce)');let paused=false;
motion.addEventListener('click',()=>{paused=!paused;document.body.classList.toggle('motion-paused',paused);motion.setAttribute('aria-pressed',String(paused));motion.textContent=paused?'Retomar movimento':'Pausar movimento';motion.setAttribute('aria-label',paused?'Retomar animações':'Pausar animações')});
if(!reduce.matches&&'IntersectionObserver' in window){const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pending');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});document.querySelectorAll('.about-copy,.procedure,.approach-list,.questions').forEach(el=>{el.classList.add('reveal','pending');io.observe(el)})}
