const $=s=>document.querySelector(s), money=n=>n.toLocaleString('it-IT',{useGrouping:'always',style:'currency',currency:'EUR'})
const data=[['Cinema',-25,30,'Tempo libero'],['Supermercato',-94,26,'Spesa'],['Treno',-84,22,'Trasporti'],['Concerto',-120,18,'Tempo libero'],['Affitto',-750,10,'Casa'],['Ristorante',-80,8,'Tempo libero'],['Alimentari',-146,4,'Spesa'],['Stipendio',2050,1,'Lavoro']]
const tabs=[...document.querySelectorAll('#tabs button')]
let active=true,online=true,limit=1200,monthly=150
const meter=p=>'<div class="meter"><div style="width:'+Math.min(100,p)+'%"></div></div>'
function rows(a){return a.map(([name,v,day,cat])=>'<div class="row"><div>'+name+'<br><span>'+day+' ott · '+cat+'</span></div><b class="'+(v>0?'plus':'')+'">'+(v>0?'+':'')+money(v)+'</b></div>').join('')||'Nessun movimento trovato.'}
function render(i){
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('h1').textContent=['Ciao, Giulia','Movimenti','Le tue carte','Obiettivi'][i]
 const card='<div class="card"><strong>Horizon Bank</strong><div class="chip"></div>'+(active?'•••• 1027':'Sospesa')+'</div>'
 const main=$('#screen')
 if(i===0){
 main.innerHTML=`<div class="grid"><div class="panel account"><small>Saldo al 31 ottobre</small><h3>3.582,00 €</h3>
 <svg viewBox="0 0 360 112" aria-label="Saldo a fine mese da luglio a ottobre"><defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#b39bff" stop-opacity=".55"/><stop offset="1" stop-color="#ab9aff" stop-opacity="0"/></linearGradient></defs><path fill="url(#a)" d="M5 87 L120 67 235 39 350 10V110H5Z"/><path stroke="#bfaeff" stroke-width="3" fill="none" d="M5 87 L120 67 235 39 350 10"/><circle cx="350" cy="10" r="5" fill="#eee"/></svg>
 <div class="row">Lug <span style="color:white">Ago</span> Set <b>Ott</b></div></div>
 <div class="panel">${card}<button class="line" data-go="2">Gestisci carta ↗</button></div></div>
 <div class="grid full"><div class="panel"><div class="row"><b>Ultimi movimenti</b><button data-go="1">Vedi tutti ↗</button></div>${rows(data.slice(0,3))}</div>
 <div class="panel"><h3>Bilancio mensile</h3><div class="row">Entrate <b class="plus">2.050,00 €</b></div><div class="row">Uscite <b>1.299,00 €</b></div><div class="row">Differenza <b>+751,00 €</b></div><button class="line" data-go="3">Pianifica il risparmio ↗</button></div></div>`
 }
 if(i===1){
 main.innerHTML='<div class="panel"><input type="search" aria-label="Cerca movimenti" placeholder="Cerca per nome o categoria"><div id="list"></div></div>'
 const input=$('input');input.oninput=()=>$('#list').innerHTML=rows(data.filter(a=>(a[0]+a[3]).toLowerCase().includes(input.value.toLowerCase().trim())))
 input.oninput()
 }
 if(i===2){
 main.innerHTML=`<div class="grid"><div class="panel">${card}<button class="btn" id="toggle">${active?'Sospendi':'Riattiva'} la carta</button></div><div class="panel"><h3>Controlli carta</h3><label class="row">Acquisti online<input type="checkbox" ${online&&active?'checked':''} ${active?'':'disabled'}></label><div class="row">Limite mensile <b id="value">${money(limit)}</b></div><input aria-label="Limite" type="range" min="100" max="3000" step="50" value="${limit}" ${active?'':'disabled'}><p>${active?'Modifica il limite per simulare un nuovo budget.':'Pagamenti sospesi nella demo.'}</p></div></div>`
 $('#toggle').onclick=()=>{active=!active;render(2);$('#toggle').focus()}
 $('input').onchange=e=>online=e.target.checked
 $('[type=range]').oninput=e=>$('#value').textContent=money(limit=+e.target.value)
 }
 if(i===3){
 main.innerHTML=`<div class="grid"><div class="panel account"><small>Viaggio · 25%</small><h3>450,00 €</h3>${meter(25)}<div class="row">Obiettivo <b>1.800,00 €</b></div>Da accantonare 1.350,00 €</div><div class="panel"><h3>Piano mensile</h3><div class="row">Al mese <b id="value"></b></div><input aria-label="Quota mensile" type="range" min="25" max="750" step="25" value="${monthly}"><p id="estimate"></p><a href="./#risparmio" class="line">Altri obiettivi ↗</a></div></div>`
 $('input').oninput=()=>{$('#value').textContent=money(monthly=+$('input').value);$('#estimate').textContent='Con questa quota raggiungi il traguardo in '+Math.ceil(1350/monthly)+' mesi, senza considerare interessi o spese.'}
 $('input').oninput()
 }
 document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{tabs[+b.dataset.go].click();scrollTo(0,0)})
}
tabs.forEach((b,i)=>b.onclick=()=>render(i));render(0)
