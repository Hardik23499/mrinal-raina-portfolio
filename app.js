'use strict';
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('#site-nav');
function closeMenu(){nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.querySelector('span').textContent='+';}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.querySelector('span').textContent=open?'−':'+';nav.classList.toggle('open',open);});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
const tabs=Array.from(document.querySelectorAll('[role="tab"]'));
function activateTab(tab,focus=false){tabs.forEach(item=>{const selected=item===tab;item.setAttribute('aria-selected',String(selected));item.tabIndex=selected?0:-1;document.getElementById(item.getAttribute('aria-controls')).hidden=!selected;});if(focus)tab.focus();}
tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>activateTab(tab));tab.addEventListener('keydown',event=>{let next;if(event.key==='ArrowRight')next=(index+1)%tabs.length;else if(event.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=tabs.length-1;else return;event.preventDefault();activateTab(tabs[next],true);});});
const copyButton=document.getElementById('copy-email');
let copyTimer;
copyButton.addEventListener('click',async()=>{const email='mrinal25raina@gmail.com';try{await navigator.clipboard.writeText(email);copyButton.querySelector('span').textContent='Email copied';document.getElementById('copy-status').textContent='Email address copied to clipboard.';clearTimeout(copyTimer);copyTimer=setTimeout(()=>{copyButton.querySelector('span').textContent='Copy email';},2500);}catch{document.getElementById('copy-status').textContent='Copy unavailable. Email: '+email;window.location.href='mailto:'+email;}});
document.getElementById('year').textContent=String(new Date().getFullYear());
