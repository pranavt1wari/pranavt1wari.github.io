import { answerQuestion } from './knowledge.js';
const panel=document.getElementById('chat-panel');
const launcher=document.getElementById('chat-launcher');
const log=document.getElementById('chat-log');
const input=document.getElementById('chat-question');
let previous=[],returnFocus=launcher;
const welcome='Hi, I’m Pranav’s portfolio guide. I can help you explore his experience, skills, projects, and interests. My answers come from his resume and project notes—not a live AI model.';
function addMessage(role,text,sources=[]){
 const message=document.createElement('div');message.className='chat-message '+role;
 const label=document.createElement('span');label.className='message-label';label.textContent=role==='user'?'YOU':'PORTFOLIO GUIDE';message.append(label);
 const body=document.createElement('div');body.className='message-body';
 for(const paragraph of (Array.isArray(text)?text:[text])){const p=document.createElement('p');p.textContent=paragraph;body.append(p);}
 if(sources.length){const links=document.createElement('div');links.className='message-sources';links.setAttribute('aria-label','Answer sources');for(const source of sources){const a=document.createElement('a');a.href=source.url;a.textContent=source.label;if(source.url.startsWith('https:')||source.url.endsWith('.pdf')){a.target='_blank';a.rel='noopener';}else if(source.url.startsWith('#')){a.addEventListener('click',()=>closeChat(false));}links.append(a);}body.append(links);}
 message.append(body);log.append(message);
 while(log.children.length>30)log.firstElementChild.remove();
 log.scrollTop=log.scrollHeight;
}
function openChat(){document.getElementById('about').scrollIntoView({behavior:'smooth'});if(!panel.hidden)return;returnFocus=document.activeElement;panel.hidden=false;launcher.hidden=true;launcher.setAttribute('aria-expanded','true');input.focus({preventScroll:true});}
function closeChat(restore=true){panel.hidden=true;launcher.hidden=false;launcher.setAttribute('aria-expanded','false');if(restore&&(returnFocus instanceof HTMLElement))returnFocus.focus({preventScroll:true});}
function ask(question){const q=question.trim().slice(0,400);if(!q)return;openChat();addMessage('user',q);const reply=answerQuestion(q,previous);previous=reply.ids.length?reply.ids:previous;addMessage('assistant',reply.paragraphs,reply.sources);input.value='';input.focus({preventScroll:true});}
launcher.addEventListener('click',openChat);
document.getElementById('chat-close').addEventListener('click',()=>closeChat());
document.getElementById('chat-form').addEventListener('submit',e=>{e.preventDefault();ask(input.value);});
document.getElementById('hero-ask-form').addEventListener('submit',e=>{e.preventDefault();const hero=document.getElementById('hero-question');ask(hero.value);hero.value='';});
document.querySelectorAll('[data-question]').forEach(button=>button.addEventListener('click',()=>ask(button.dataset.question)));
document.getElementById('chat-reset').addEventListener('click',()=>{log.replaceChildren();previous=[];addMessage('assistant',welcome);input.focus();});
panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeChat();}});
addMessage('assistant',welcome);
