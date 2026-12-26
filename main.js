// WhatsApp do CT, só números com 55. Vazio = os botões abrem o Instagram.
const ZAP="5511973517438";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
document.documentElement.classList.add("js");
const link=(a,m)=>{a.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(m)}`:"https://www.instagram.com/ct_fight_up/";a.target="_blank";a.rel="noopener"};
$$("[data-zap]").forEach(a=>link(a,a.dataset.zap));
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.15});$$(".ver").forEach(e=>io.observe(e));

// horário (sempre no fuso de Bragança Paulista); ?t=2026-12-28T18:30 simula
const FER="1-1 4-21 5-1 9-7 10-12 11-2 11-15 11-20 12-25".split(" "),MOV="2027-2-8 2027-2-9 2027-3-26 2027-5-27 2028-2-28 2028-2-29 2028-4-14 2028-6-15".split(" ");
const DIAS=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
function agora(){const q=new URLSearchParams(location.search).get("t");const d=q?new Date(q):new Date(new Date().toLocaleString("en-US",{timeZone:"America/Sao_Paulo"}));return isNaN(d)?new Date():d}
const feriado=d=>{const m=d.getMonth()+1+"-"+d.getDate();return FER.includes(m)||MOV.includes(d.getFullYear()+"-"+m)};
function hora(){const d=agora(),h=d.getHours()+d.getMinutes()/60,util=d.getDay()%6!=0,fer=feriado(d),st=$("#st"),s2=$("#st2");let ab=false;
$$(".r").forEach(r=>{const a=+r.dataset.a,b=+r.dataset.b,on=util&&!fer&&h>=a&&h<b;ab=ab||on;r.classList.toggle("on",on);r.style.setProperty("--f",on?(h-a)/(b-a):0)});
let t,u;const prox=()=>{const n=new Date(d);do n.setDate(n.getDate()+1);while(n.getDay()%6==0||feriado(n));const dif=Math.round((new Date(n).setHours(12,0,0,0)-new Date(d).setHours(12,0,0,0))/864e5);return dif==1?"Abre amanhã às 9h":`Abre ${DIAS[n.getDay()]}, dia ${n.getDate()}, às 9h`};
if(fer&&util){t="Hoje é feriado";u="Confirme o horário no WhatsApp"}else if(ab){t="Aberto agora";u=h<11?"Até as 11h, volta às 16h":"Até as 22h"}else{t=util&&h>=7.5&&h<9?"Abre às 9h":"Fechado agora";u=util&&h>=7.5&&h<9?"Antes disso, pergunte no WhatsApp":util&&h<9?"Abre hoje às 9h":util&&h<16?"Abre hoje às 16h":prox()}
st.textContent=t;s2.textContent=u;st.classList.toggle("aberta",ab);
$("#rd").textContent=(ab?(h<11?"Round 1 em andamento. ":"Round 2 em andamento. "):"")+"De segunda a sexta. Sábado e domingo não abre."}
hora();setInterval(hora,30000);
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
