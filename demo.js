const $=s=>document.querySelector(s), money=n=>n.toLocaleString(window.bankLocale(),{useGrouping:'always',style:'currency',currency:'EUR'}),sum=a=>a.reduce((s,x)=>s+x[1],0)
const seed=[
['Cinema',-25,30,'Tempo libero'],['Supermercato',-94,26,'Spesa'],['Treno',-84,22,'Trasporti'],['Concerto',-120,18,'Tempo libero'],['Affitto',-750,10,'Casa'],['Ristorante',-80,8,'Tempo libero'],['Alimentari',-146,4,'Spesa'],['Stipendio',2050,1,'Lavoro'],
...[[1950,-750,-310,-78,-180],[1950,-750,-275,-96,-380]].flatMap((values,i)=>values.map((v,j)=>[['Stipendio','Affitto','Supermercato','Treno','Ristorante'][j],v,[1,7,13,20,26][j],['Lavoro','Casa','Spesa','Trasporti','Tempo libero'][j],9-i]).reverse())].map(([n,v,d,c,m=10],i)=>[n,v,d,c,m,100-i])
const tabs=[...document.querySelectorAll('#tabs button')],modal=$('#modal'),main=$('#screen'),months=['Agosto','Settembre','Ottobre']
const names=['Elena Bianchi','Marco Rossi','Luca Conti','Studio Verdi'],cats=['Casa','Spesa','Trasporti','Tempo libero','Bonifico'],budget=[900,350,150,300,500]
let rows=seed.slice(),id=101,active=true,online=true,limit=1200,monthly=150,saved=450,page=0,period=10,scheduled=[],log=[],mask=false
const current=()=>rows.filter(r=>r[4]===10),balance=()=>Math.round((1750+sum(rows))*100)/100
const meter=p=>`<div class="meter"><div style="width:${Math.min(100,p)}%;background:${p>100?'#cc544d':''}"></div></div>`
const btn=(a,t,c='line')=>`<button class="${c}" data-do="${a}">${t}</button>`
const pair=(n,v)=>`<div class="row"><span>${n}</span><b>${v}</b></div>`
const options=a=>a.map(x=>`<option value="${x}">${x}</option>`).join('')
const panel=(s,c='')=>`<div class="panel ${c}">${s}</div>`
const grid=(a,b)=>`<div class="grid">${panel(a)}${panel(b)}</div>`
function popup(title,body){
 modal.innerHTML=btn('close','Chiudi ×')+`<h3 id="heading">${title}</h3>${body}`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
const shortMonth=m=>new Intl.DateTimeFormat(bankLocale(),{month:'short'}).format(new Date(2027,m-1,15))
function list(a){
 return a.map(([name,v,d,c,m,k])=>`<button class="row movement" data-do="detail:${k}"><strong>${name[0]}</strong><div>${name}<br><span>${d} ${shortMonth(m)} · ${c}</span></div><b class="${v>0?'plus':''}">${v>0?'+':''}${money(v)} ›</b></button>`).join('')||'<p>Nessun movimento trovato.</p>'
}
function chart(){
 const opening=1750+sum(rows.filter(r=>r[4]<10))
 const points=Array.from({length:31},(_,i)=>opening+sum(current().filter(r=>r[2]<=i+1)))
 const min=Math.min(...points),max=Math.max(...points)
 const line=points.map((v,i)=>[i*12,102-92*(v-min)/(max-min||1)])
 return `<svg class="chart" viewBox="-5 0 370 115" aria-label="Saldo giornaliero di ottobre"><defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#b39bff" stop-opacity=".6"/><stop offset="1" stop-color="#ab9aff" stop-opacity="0"/></linearGradient></defs><path fill="url(#a)" d="M${line.join(' L')}V115H0Z"/><polyline points="${line.join(' ')}" fill="none" stroke="#beaaff" stroke-width="3"/>${line.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="6" data-tip="${i+1} ottobre · ${money(points[i])}"/>`).join('')}</svg><div id="tip">1 ott ───── 31 ott</div>`
}
const flow=a=>pair('Entrate',money(sum(a.filter(r=>r[1]>0))))+pair('Uscite',money(-sum(a.filter(r=>r[1]<0))))+pair('Variazione',money(sum(a)))
const periodSelect=()=>`<select aria-label="Mese" id="period">${months.map((m,i)=>`<option value="${8+i}" ${period===8+i?'selected':''}>${m}</option>`).join('')}</select>`
function render(i=page){
 page=i;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('h1').textContent=i?tabs[i].dataset.original:'Ciao, Giulia'
 main.getAnimations().forEach(x=>x.cancel())
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)main.animate([{opacity:.3,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:280})
 const card=`<div class="card"><strong>Banca Horizon</strong><div class="chip"></div>${active?'••••   1027':'Sospesa'}</div>`
 const a=rows.filter(r=>r[4]===period)
 if(!i){
 main.innerHTML=`<div class="grid">${panel(`<div class="cap"><small>Saldo disponibile</small>${btn('mask',mask?'Mostra':'Nascondi','')}</div><h3>${mask?'••••••':money(balance())}</h3>${mask?'':chart()}`,'account')}${panel(card+btn('go:2','Gestisci carta ↗'))}</div>
 <div class="shortcut">${[['send','↗','Bonifico'],['buy','▣','Acquisto'],['save','＋','Accantona'],['go:5','◔','Analisi'],['go:6','◷','Scadenze'],['go:7','⇩','Estratto']].map(([action,s,t])=>btn(action,'<b>'+s+'</b>'+t,'')).join('')}</div>
 ${grid('<div class="cap"><h3>Ultimi movimenti</h3>'+btn('go:1','Tutti ↗','')+'</div>'+list(rows.slice(0,4)),'<h3>Bilancio di ottobre</h3>'+flow(current())+btn('go:5','Esplora le spese ↗'))}`
 if(!mask)$('.chart').onpointermove=e=>{const box=$('.chart').getBoundingClientRect(),n=Math.max(0,Math.min(30,Math.round((e.clientX-box.left)/box.width*30)));const dot=$('.chart').querySelectorAll('circle')[n];$('#tip').textContent=dot.dataset.tip;$('.chart .on')?.classList.remove('on');dot.classList.add('on')}
 }
 if(i===1){
 main.innerHTML=panel(`<div class="cap">${periodSelect()}<select aria-label="Tipo" id="type">${options(['Tutti','Entrate','Uscite'])}</select>${btn('csv','CSV ↓')}</div><input id="query" type="search" placeholder="Cerca per nome o categoria" aria-label="Ricerca"><div id="matches"></div>`)
 const refresh=()=>{const f=selection();$('#matches').innerHTML=pair(f.length+' movimenti',money(sum(f)))+list(f)}
 $('#query').oninput=$('#type').onchange=refresh;refresh()
 }
 if(i===2){
 main.innerHTML=grid(card+btn('toggle',active?'Sospendi la carta':'Riattiva la carta','btn'),`<h3>Controlli carta</h3><label class="row">Acquisti online<input id="web" type="checkbox" ${online&&active?'checked':''} ${active?'':'disabled'}></label>${pair('Limite mensile','<b id="lim">'+money(limit)+'</b>')}<input id="slider" aria-label="Limite" type="range" min="100" max="3000" step="50" value="${limit}" ${active?'':'disabled'}>${pair('Già spesi',money(spent()))}${btn('buy','Simula un acquisto ↗')}`)+panel('<h3>Pagamenti con carta · ottobre</h3>'+list(cardRows()),'full')
 $('#web').onchange=e=>online=e.target.checked
 $('#slider').oninput=e=>$('#lim').textContent=money(limit=+e.target.value)
 }
 if(i===3){
 main.innerHTML=grid(`<div class="lake"><small>Viaggio sul lago</small><h3>${money(saved)}</h3>${meter(saved/18)}Obiettivo 1.800 €</div>${btn('save','Accantona','btn')} ${btn('withdraw','Riporta sul conto')}`,`<h3>Piano mensile</h3>${pair('Al mese','<span id="quota"></span>')}<input id="quotaInput" aria-label="Quota mensile" type="range" min="25" max="750" step="25" value="${monthly}"><p id="estimate"></p>${pair('Disponibile sul conto',money(balance()))}<p>Le somme spostate nel salvadanaio riducono la disponibilità e restano di tua proprietà.</p>`)
 $('#quotaInput').oninput=()=>{$('#quota').textContent=money(monthly=+$('#quotaInput').value);$('#estimate').textContent=saved>=1800?'Obiettivo raggiunto!':'Mesi al traguardo con questa quota, senza interessi o spese: '+Math.ceil((1800-saved)/monthly)}
 $('#quotaInput').oninput()
 }
 if(i===4)main.innerHTML=grid('<h3>Invia denaro</h3><p>Seleziona un contatto della rubrica di esempio. Puoi inviare subito o prenotare per novembre.</p>'+names.map((n,j)=>btn('send:'+j,n+' ↗','row movement')).join(''),'<h3>Altri pagamenti</h3>'+pair('Disponibilità',money(balance()))+btn('buy','Acquisto con carta','btn')+btn('bill','Paga una bolletta demo')+'<br>'+btn('go:6','Pagamenti programmati ↗'))
 if(i===5)main.innerHTML=grid('<h3>Andamento mensile</h3>'+periodSelect()+flow(a)+pair('Saldo finale',money(1750+sum(rows.filter(r=>r[4]<=period))))+'<p>Le uscite comprendono anche gli accantonamenti. I budget a destra considerano solo le categorie di spesa.</p>', '<h3>Budget per categoria</h3>'+cats.map((c,j)=>{const v=-sum(a.filter(r=>r[3]===c));return pair(c,money(v)+' / '+budget[j]+' €')+meter(v*100/budget[j])}).join('')+btn('budget','Modifica i budget ↗'))
 if(i===6)main.innerHTML=grid('<h3>Novembre 2027</h3><p>I pagamenti in agenda non modificano il saldo. Puoi anticiparli o annullarli.</p>'+btn('future','Programma un bonifico','btn')+pair('Saldo dopo le scadenze',money(balance()-scheduled.reduce((s,x)=>s+x.v,0))),'<h3>In programma</h3>'+(scheduled.map((x,j)=>pair(x.day+' nov · '+x.name,money(x.v))+btn('pay:'+j,'Esegui ora')+' · '+btn('cancel:'+j,'Annulla')).join('')||'<p>Nessun pagamento programmato.</p>'))
 if(i===7)main.innerHTML=grid('<h3>Estratto conto demo</h3>'+periodSelect()+flow(a)+btn('csv','Scarica CSV','btn')+btn('print','Visualizza e stampa ↗'),'<h3>Registro attività</h3><p>Solo modifiche effettuate in questa sessione.</p>'+(log.join('<hr>')||'Nessuna variazione.')+'<br>'+btn('reset','Ripristina demo'))
 if($('#period'))$('#period').onchange=e=>{period=+e.target.value;render()}
 const art={4:'pagamenti',5:'credito',6:'data'}
 if(art[i]) main.querySelector('.panel').insertAdjacentHTML('afterbegin','<img class="illustration" alt="" src="visual/'+art[i]+'.webp">')
 if(embedded)parent.postMessage({hb:true,screen:i},targetOrigin)
}
function selection(){const t=$('#type')?.selectedIndex,q=$('#query')?.value.toLowerCase().trim()||'';return rows.filter(r=>r[4]===period&&(!t||(t===1)===(r[1]>0))&&[r[0],r[3],tr(r[0]),tr(r[3])].join(' ').toLowerCase().includes(q))}
function cardRows(){return current().filter(r=>['Spesa','Trasporti','Tempo libero'].includes(r[3]))}
function spent(){return -sum(cardRows())}
function payment(kind,j=0){
 const buy=kind==='buy',save=['save','withdraw'].includes(kind),title=({buy:'Acquisto',save:'Accantona',withdraw:'Sposta sul conto',bill:'Bolletta'})[kind]||'Bonifico'
 const people=buy?['Libreria','Bottega','Negozio online']:save?['Viaggio sul lago']:kind==='bill'?['Energia','Acqua','Gas']:names
 popup(title+' · Demo',`<form id="payment"><label>${save?'Obiettivo':'Destinatario'}<select id="who">${options(people)}</select></label>
 <label>Importo in euro<input type="number" step=".01" min=".01" max="1000000" required id="amount" value="50"></label>
 ${people===names?'<label>Esecuzione<select id="when">'+options(['Subito','5 novembre','15 novembre','25 novembre'])+'</select></label>':''}
 <p>Disponibile ${money(kind==='withdraw'?saved:balance())}</p><p role="alert"></p><button class="btn">Controlla i dati</button></form>`)
 $('#who').selectedIndex=j
 if(kind==='future')$('#when').selectedIndex=1
 $('#payment').onsubmit=e=>{
 e.preventDefault()
 const name=$('#who').value,v=+$('#amount').value,day=parseInt($('#when')?.value)||0
 let error=''
 if(buy&&(!active||(!online&&name==='Negozio online')))error='Acquisto bloccato dalle impostazioni della carta.'
 else if(buy&&Math.round((spent()+v)*100)>limit*100)error='Limite mensile superato.'
 else if(kind==='save'&&Math.round((saved+v)*100)>180000)error='La somma supera il traguardo.'
 else if(!day&&v>(kind==='withdraw'?saved:balance()))error='Disponibilità insufficiente.'
 if(error){$('#payment p[role]').textContent=error;return}
 const cat=save?'Salvadanaio':buy?'Spesa':kind==='bill'?'Casa':'Bonifico'
 confirmTx({name,v,day,cat,kind})
 }
}
function confirmTx(tx,index=-1){
 const {name,v,day,cat,kind}=tx
 const incoming=kind==='withdraw'
 if(!day&&!incoming&&v>balance())return popup('Saldo insufficiente','<p>Il pagamento resta in agenda.</p>')
 popup('Verifica la simulazione',pair(cat,name)+pair('Importo',money(v))+pair('Data',day?day+' novembre':'31 ottobre')+(day?pair('Saldo dopo le scadenze',money(balance()-v-scheduled.reduce((s,x)=>s+x.v,0))):pair('Saldo dopo l’operazione',money(balance()+(incoming?v:-v))))+'<p>Operazione dimostrativa, senza trasferimento reale.</p>'+btn('ok','Conferma simulazione','btn'))
 $('#modal .btn').onclick=()=>{
 if(day){scheduled.push(tx);scheduled.sort((a,b)=>a.day-b.day)}
 else{
 if(index>=0)scheduled.splice(index,1)
 if(cat==='Salvadanaio')saved=Math.round((saved+(incoming?-v:v))*100)/100
 rows.unshift([name,incoming?v:-v,31,cat,10,id++])
 }
 log.unshift((day?'Programmato · ':'Eseguito · ')+name+' · '+money(v))
 period=10;render(day?6:0)
 popup(day?'Aggiunto in agenda':'Simulazione completata',pair(name,money(v))+(day?'':btn('detail:'+(id-1),'Apri dettaglio ↗')))
 }
}
document.onclick=e=>{
 const b=e.target.closest('[data-do]')
 if(!b)return
 const [action,num]=b.dataset.do.split(':'),j=+num||0
 if(action==='close')modal.close()
 if(action==='go')tabs[j].click()
 if(action==='mask'){mask=!mask;render()}
 if(action==='toggle'){active=!active;log.unshift(active?'Carta riattivata':'Carta sospesa');render()}
 if(['send','bill','buy','future','save','withdraw'].includes(action))payment(action,j)
 if(action==='pay')confirmTx({...scheduled[j],day:0},j)
 if(action==='cancel'){log.unshift('Annullato · '+scheduled[j].name);scheduled.splice(j,1);render()}
 if(action==='detail'){
 const [n,v,d,c,m]=rows.find(r=>r[5]===j)
 popup(n,pair('Importo',money(v))+pair('Data',d+' '+months[m-8]+' 2027')+pair('Categoria',c)+pair('Riferimento','DEMO-'+j)+'<p>Movimento simulato · Nessun valore contabile</p>'+btn('paper','Stampa dettaglio'))
 }
 if(action==='budget'){
 popup('Budget mensili','<form id="bud">'+cats.map((c,k)=>`<label>${c}<input type="number" min="1" max="99999" required value="${budget[k]}"></label>`).join('')+'<button class="btn">Salva</button></form>')
 $('#bud').onsubmit=e=>{e.preventDefault();$('#bud').querySelectorAll('input').forEach((x,k)=>budget[k]=+x.value);modal.close();render()}
 }
 if(action==='print')popup('Estratto demo · '+months[period-8],flow(selection())+list(selection())+btn('paper','Stampa'))
 if(action==='paper')window.print()
 if(action==='csv'){
 const a=document.createElement('a')
 a.href='data:text/csv;charset=utf-8,'+encodeURIComponent(['Data','Voce','Categoria','Euro','Riferimento'].map(window.tr).join(';')+'\n'+selection().map(([n,v,d,c,m,k])=>[d+'/'+m+'/2027',window.tr(n),window.tr(c),v.toFixed(2).replace('.',','),'DEMO-'+k].join(';')).join('\n'))
 a.download='Demo-Horizon-'+period+'.csv';a.click()
 }
 if(action==='reset'){
 popup('Ripristinare la demo?','<p>Le operazioni simulate saranno cancellate.</p>'+btn('restart','Ripristina','btn'))
 }
 if(action==='restart'){
 rows=seed.slice();id=101;active=online=true;monthly=150;saved=450;limit=1200;scheduled=[];log=[];period=10;mask=false;budget.splice(0,5,900,350,150,300,500);modal.close();render(0)
 }
}
tabs.forEach(b=>b.dataset.original=b.textContent);tabs.forEach((b,j)=>b.onclick=()=>{render(j);window.scrollTo({top:0,behavior:'instant'});if(!embedded)b.scrollIntoView({block:'nearest',inline:'nearest'})})
const embedded=parent!==window && new URLSearchParams(location.search).has('preview')
const targetOrigin=location.protocol==='file:'?'*':location.origin
const validScreen=n=>Number.isInteger(n)&&n>=0&&n<tabs.length
addEventListener('message',e=>{
 if(!embedded||e.source!==parent||(targetOrigin!=='*'&&e.origin!==targetOrigin)||!e.data?.hb||!validScreen(e.data.screen))return
 modal.close()
 render(e.data.screen)
 window.scrollTo({top:0,behavior:'instant'})
})
addEventListener('banklanguage',()=>{
 const query=$('#query')?.value,type=$('#type')?.selectedIndex
 render()
 if($('#query')){$('#query').value=query||'';$('#type').selectedIndex=type||0;$('#query').oninput()}
})
const initial=Number(new URLSearchParams(location.search).get('screen'))
render(validScreen(initial)?initial:0)
