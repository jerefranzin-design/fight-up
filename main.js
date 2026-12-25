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

// uppercut: segurar carrega (vai e volta), soltar lança a seta
const T=$("#torre"),B=$("#carga"),S=$("#uppercut"),N=$("#num"),R=$("#res"),P=$("#pedido");
const BASE=.12,CICLO=950;let modo="parado",t0=0,c=0,h=BASE,v=0,alvo=BASE,ult=null,melhor=0,raf=0,antes=0;
const aula=()=>$(".chips input:checked").value;
const pinta=(sq=0)=>{T.style.setProperty("--h",h.toFixed(4));T.style.setProperty("--sq",sq.toFixed(3));B.style.setProperty("--c",modo=="carga"?c:0)};
function pedido(){const a=aula();P.firstElementChild.textContent="Marcar uma aula de "+a;link(P,ult===null?`Olá! Quero marcar uma aula de ${a} no CT Fight Up.`:`Olá! Meu uppercut no site subiu ${ult} de 100. Agora quero marcar uma aula de ${a} no CT Fight Up.`)}
function quadro(t){const dt=Math.min(.032,(t-antes)/1000||.016);antes=t;
if(modo=="carga"){const f=((t-t0)/CICLO)%2;c=Math.max(0,f<1?f:2-f);h=BASE-.1*c;N.textContent=Math.round(c*100);pinta(c+Math.sin(t/18)*.05*c)}
else if(modo=="voo"){v+=((alvo-h)*190-v*(h>alvo?16:13))*dt;h+=v*dt;const teto=1;if(h>teto){h=teto;v=-Math.abs(v)*.22}if(h<.02){h=.02;v=0}
N.textContent=Math.min(ult,Math.max(0,Math.round(h*100)));if(ult==100&&h>.97)S.classList.add("max");
if(Math.abs(v)<.004&&Math.abs(alvo-h)<.002){h=alvo;modo="parado";N.textContent=ult;pinta();return}pinta(Math.max(0,-v*.05))}
else return;raf=requestAnimationFrame(quadro)}
function carrega(){if(modo=="carga")return;cancelAnimationFrame(raf);S.classList.remove("max");modo="carga";c=0;B.classList.add("on");B.lastElementChild.textContent="Agora solte!";t0=antes=performance.now();raf=requestAnimationFrame(quadro)}
function solta(cancelou){if(modo!="carga")return;cancelAnimationFrame(raf);B.classList.remove("on");B.lastElementChild.textContent="Segure e solte";
if(cancelou&&c<.25){modo="parado";h=BASE;N.textContent=ult??0;pinta();return}
ult=Math.max(3,Math.round(c*100));if(ult>=96)ult=100;melhor=Math.max(melhor,ult);
const f=ult<40?"Só aqueceu. Segure mais.":ult<75?"Subiu bem.":ult<100?"Quase no topo!":"Lá em cima!";
R.textContent=`${f} ${ult==100?"":"Seu melhor: "+melhor+"."}`.trim();pedido();alvo=ult/100;v=0;
if(calmo){h=alvo;modo="parado";N.textContent=ult;S.classList.toggle("max",ult==100);pinta();return}
modo="voo";antes=performance.now();raf=requestAnimationFrame(quadro)}
for(const e of[B,T]){e.addEventListener("pointerdown",x=>{if(x.button)return;if(e==T&&x.pointerType!="mouse")return;try{e.setPointerCapture(x.pointerId)}catch{}carrega()});e.addEventListener("pointerup",()=>solta());e.addEventListener("pointercancel",()=>solta(true));e.addEventListener("contextmenu",x=>x.preventDefault())}
B.addEventListener("keydown",e=>{if(e.key==" "||e.key=="Enter"){e.preventDefault();if(!e.repeat)carrega()}});B.addEventListener("keyup",e=>{if(e.key==" "||e.key=="Enter"){e.preventDefault();solta()}});
B.addEventListener("blur",()=>solta(true));
$$(".chips input").forEach(i=>i.addEventListener("change",pedido));pedido();pinta();
