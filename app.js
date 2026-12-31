const $=s=>document.querySelector(s), money=n=>n.toLocaleString(window.bankLocale(),{useGrouping:'always',style:'currency',currency:'EUR'})
const deadline=Date.parse('2027-10-27T00:00:00+02:00')
function tick(){
 let t=Math.ceil((deadline-Date.now())/1000)
 if(t<=0){$('#timer').textContent='Data prevista raggiunta';$('.outline')?.remove();return}
 $('#timer').innerHTML=[Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].map((n,i)=>'<div><b>'+String(n).padStart(2,'0')+'</b>'+['Giorni','Ore','Minuti','Secondi'][i]+'</div>').join('')
 setTimeout(tick,1000)
}
tick()
function menu(on){$('#nav').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on);$('#menu').textContent=on?'×':'☰'}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
$('#nav').onclick=()=>menu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function choice(id,fn,initial=0){
 const buttons=[...$(id).querySelectorAll('button')]
 buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(i)})
 buttons[initial].click()
}
const entries=[[1950,-750,-275,-96,-380],[1950,-750,-310,-78,-180],[2050,-750,-240,-84,-225]],titles=['Stipendio','Affitto','Spesa alimentare','Trasporti','Tempo libero']
const sum=a=>a.reduce((x,y)=>x+y,0)
let month
function ledger(){
 const a=entries[month],filter=$('#filter').selectedIndex
 const balance=1750+sum(entries.slice(0,month+1).flat())
 $('#cashChart').innerHTML=entries.map((values,i)=>{
 const v=1750+sum(entries.slice(0,i+1).flat())
 return '<button aria-pressed="'+(month===i)+'" data-month="'+i+'"><b>'+money(v)+'</b><span style="height:'+Math.round(v/37)+'px"></span>'+['Agosto','Settembre','Ottobre'][i]+'</button>'
 }).join('')
 $('#summary').innerHTML='<small>Saldo a fine mese</small><h3>'+money(balance)+'</h3>Entrate '+money(a[0])+' · Uscite '+money(-sum(a.slice(1)))
 const shown=a.filter(n=>!filter||(filter===1)===(n>0))
 $('#rows').innerHTML=shown.map(n=>'<div class="row">'+titles[a.indexOf(n)]+'<b class="'+(n>0?'plus':'')+'">'+(n>0?'+':'')+money(n)+'</b></div>').join('')
 $('#total').innerHTML='Totale selezione <b>'+money(sum(shown))+'</b>'
}
choice('#months',i=>{month=i;ledger()},2)
$('#filter').onchange=ledger
$('#cashChart').onclick=e=>{
 const b=e.target.closest('button')
 if(b)$('#months').children[+b.dataset.month].click()
}
choice('#colors',i=>{const style=$('#card').style;style.background=['','linear-gradient(140deg,#e1d7fe,#aa92dc)','linear-gradient(130deg,#fff,#bfc7da)'][i];style.color=i?'#171834':'white'})
function card(){
 const on=$('#enabled').checked
 $('#limit').disabled=$('#online').disabled=!on
 $('#cap').textContent=money(+$('#limit').value)
 $('#card').classList.toggle('blocked',!on);$('#online').setAttribute('aria-disabled',!on); $('.stage').classList.toggle('suspended',!on)
 $('#state').textContent=on?'••••   1027':'Sospesa'
 $('#status').textContent=on?($('#online').checked?'Acquisti in negozio e online abilitati.':'Solo acquisti in negozio.'):'Tutti gli acquisti sono sospesi.'
}
$('#carte').oninput=card;card()
const goals=[[1800,450,150],[25000,8500,550],[3000,600,200]]
$('#inputs').innerHTML=['Obiettivo','Già risparmiati','Versamento mensile'].map((l,i)=>'<label>'+l+' (€)<input type="number" step="1" min="'+(i===1?0:1)+'" max="10000000" required></label>').join('')
const inputs=[...document.querySelectorAll('#inputs input')]
function calc(){
 const valid=inputs.every(x=>x.validity.valid)
 const [goal,start,pay]=inputs.map(x=>+x.value),rest=Math.max(0,goal-start),n=Math.ceil(rest/pay),pc=valid?Math.min(100,Math.floor(100*start/goal)):0
 $('#ring').style.background='conic-gradient(#674ceb '+pc+'%,#dfdbf3 0)'
 $('#percent').textContent=valid?pc+'%':'—'
 $('#remaining').textContent=valid?'Mancano '+money(rest):'Controlla gli importi'
 $('#duration').textContent=valid?(n?n+(n===1?' mese':' mesi'):'Obiettivo raggiunto'):'Usa euro interi'
 $('#last').textContent=valid?(n?'Ultimo versamento di '+money(rest-(n-1)*pay):'Hai già la somma necessaria.'):'Obiettivo e rata devono essere positivi. Massimo 10 milioni per campo.'
}
choice('#goals',i=>{$('#goalPic').src=window.photo(['lago','casa','visual/risparmio'][i]);inputs.forEach((x,j)=>x.value=goals[i][j]);calc()})
$('#inputs').oninput=calc
const topics={
 saldo:['Saldo e movimenti','Il saldo iniziale di agosto è di 1.750 €. Al saldo iniziale aggiungiamo le entrate e sottraiamo le uscite. Il risultato diventa il saldo iniziale del mese successivo.','Il filtro aggiorna il totale della selezione. Il saldo di fine mese considera sempre tutti i movimenti. Nella demo non ci sono pagamenti in attesa.'],
 trasparenza:['Trasparenza','La gestione del conto è prevista in capo al fondo finanziario Horizon Capital Found. Questa anteprima non documenta autorizzazioni bancarie, la custodia dei fondi o la copertura di un sistema di garanzia.','Canoni, commissioni, limiti, requisiti e procedure di reclamo non sono ancora pubblicati. I valori mostrati sono esempi. Prima di ogni adesione consulta i documenti contrattuali e verifica il soggetto autorizzato sui registri ufficiali.'],
 privacy:['Privacy della demo','I valori del simulatore e le scelte nella demo restano nella memoria della pagina. Vengono azzerati al ricaricamento. Questo sito non usa cookie di profilazione né moduli per raccogliere credenziali.','Se il sito è ospitato su GitHub Pages, il gestore può trattare dati tecnici di connessione, incluso il tuo indirizzo IP. Tutti i caratteri e le immagini sono ospitati sul sito.'],
 sms:['Messaggi con link','Un avviso di conto bloccato può indurti ad aprire una pagina falsa. Anche il nome del mittente può essere falsificato.','Evita il link. Apri direttamente l’app del tuo intermediario o digita il suo indirizzo ufficiale. Se hai inserito dati su un sito sospetto, contattalo subito tramite un canale verificato.'],
 telefono:['Chiamate inattese','Un numero familiare sul display non prova chi stia chiamando. Non comunicare PIN o codici temporanei e non installare software di controllo remoto.','Chiudi la chiamata e usa il numero indicato sulla tua carta o sul sito ufficiale. Spiega cosa è successo prima di autorizzare qualsiasi operazione.'],
 carta:['Addebiti sconosciuti','Verifica importo, data e abbonamenti. Il nome legale dell’esercente può essere diverso dall’insegna del negozio.','Se sospetti una frode, blocca subito la carta tramite il tuo emittente e chiedi come contestare il movimento. Conserva ricevute e comunicazioni. Il blocco nella demo non agisce su carte reali.']
}
document.querySelectorAll('[data-info]').forEach(b=>b.onclick=()=>{
 const [title,...parts]=topics[b.dataset.info]
 $('#title').textContent=title
 $('#body').innerHTML=parts.map(p=>'<p>'+p+'</p>').join('')
 $('dialog').showModal()
})
document.querySelectorAll('.quiz button').forEach((b,i)=>b.onclick=()=>$('#answer').textContent=['Un numero di pratica può essere inventato. Riaggancia e richiama un numero verificato.','Esatto. Usa il numero ufficiale della tua banca e non trasferire denaro su richiesta di chi ti chiama.','Anche una piccola somma può finire a un truffatore. Non inviare denaro e avvisa la tua banca.'][i])
const questions=[
['Quando è previsto il lancio?','Il 27 ottobre 2027. Il conto alla rovescia termina alle 00:00, ora italiana. Il promemoria non attiva servizi né apre un conto.'],
['Posso già registrarmi o richiedere la carta?','No. Questa è una presentazione pubblica del progetto. Non chiediamo documenti, anticipi o codici di accesso.'],
['Chi gestirà il conto?','Il progetto indica il fondo finanziario Horizon Capital Found per la gestione del conto. Ulteriori dettagli nella sezione Trasparenza.'],
['Quanto costerà il servizio?','Canoni, commissioni e condizioni non sono ancora definiti pubblicamente. Limiti e importi della demo sono illustrativi.'],
['Come provo l’home banking?','Apri la demo e scegli una schermata. Puoi cambiare mese, filtrare i movimenti o simulare la sospensione della carta. Non servono credenziali.'],
['Posso trasferire denaro o investire?','No. Non ci sono bonifici reali, depositi o strumenti di investimento. Il simulatore somma i versamenti e non prevede rendimenti.'],
['Come vengono salvate le mie scelte?','Le simulazioni restano nella pagina. Ricaricala per ripristinare i dati iniziali.'],
['Ho ricevuto una richiesta di pagamento. Cosa faccio?','Non pagare e non condividere dati. Se hai già trasferito denaro, contatta immediatamente il tuo intermediario tramite i suoi canali ufficiali.']]
function search(){
 $('#faq').innerHTML=questions.filter(q=>q.map(window.tr).join(' ').toLowerCase().includes($('#search').value.toLowerCase().trim())).map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')||'Nessun risultato. Prova con “conto” o “carta”.'
}
$('#search').oninput=search;search()
let screenIndex=0,phone=matchMedia('(max-width:800px)').matches
const viewport=$('#demo')
const sampleNames=[...document.querySelectorAll('#views button')].map(b=>b.textContent)
const targetOrigin=location.protocol==='file:'?'*':location.origin
function gallery(sync=true){
 $('#zoom').href='screens/'+(phone?390:1366)+'-'+screenIndex+'.png'
 $('#screenName').textContent=sampleNames[screenIndex]
 $('#openScreen').href='demo.html?screen='+screenIndex
 viewport.classList.toggle('phone',phone)
 if(sync)viewport.contentWindow?.postMessage({hb:true,screen:screenIndex},targetOrigin)
}
choice('#views',i=>{screenIndex=i;gallery()})
choice('#device',i=>{phone=!!i;gallery(false)},Number(phone))
window.addEventListener('message',e=>{
 if(e.source!==viewport.contentWindow||!e.data?.hb||(targetOrigin!=='*'&&e.origin!==targetOrigin))return
 if(e.data.ready)return gallery()
 const i=e.data.screen
 if(!Number.isInteger(i)||i<0||i>=sampleNames.length)return
 screenIndex=i
 Array.from($('#views').children).forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 gallery(false)
})
const slides=[...document.querySelectorAll('.slide')]
$('#dots').innerHTML=['Privati','Business','Grandi opere'].map(x=>'<button aria-label="'+x+'"></button>').join('')
let slide=0
choice('#dots',i=>{slide=i;slides.forEach((s,j)=>{s.inert=j!==i;s.classList.toggle('active',i===j)})})
$('#next').onclick=()=>$('#dots').children[(slide+1)%3].click()
$('#prev').onclick=()=>$('#dots').children[(slide+2)%3].click()
let startX
$('#cover').ontouchstart=e=>startX=e.touches[0].clientX
$('#cover').ontouchend=e=>{const x=e.changedTouches[0].clientX-startX;if(Math.abs(x)>75)$(x<0?'#next':'#prev').click()}
const detail=(a,b)=>`<div class="row"><span>${a}</span><b>${b}</b></div>`
let savedQuote=null,currentQuote=null
const amountRatio=(part,total)=>Number.isFinite(part/total)?Math.min(100,Math.max(0,100*part/total)):0
function compare(){
 const prev=savedQuote,q=currentQuote
 $('#discard').hidden=!prev
 $('#compare').hidden=!!prev
 $('#compare').disabled=!q
 const box=$('#comparison')
 if(!prev||!q){box.replaceChildren();return}
 const row=(label,x,y)=>'<div class="compareGrid"><span>'+label+'</span><b>'+x+'</b><b>'+y+'</b></div>'
 box.innerHTML='<small>Confronta due piani</small><p>Modifica durata, capitale o tasso per confrontare il secondo piano con il primo.</p>'+
 row('','A','B')+row('Capitale (€)',money(prev.p),money(q.p))+row('Numero rate',prev.n,q.n)+
 row('TAN ipotetico (%)',pct(prev.t),pct(q.t))+row('Rata',money(prev.pmt),money(q.pmt))+
 row('Interessi complessivi',money(prev.interest),money(q.interest))+row('Totale rimborsato',money(prev.total),money(q.total))+
 detail('Variazione · B − A',money(q.pmt-prev.pmt))
}
$('#compare').onclick=()=>{savedQuote=currentQuote;compare()}
$('#discard').onclick=()=>{savedQuote=null;compare()}
function debtChart(cash){
 const max=Math.max(0,...cash),min=Math.min(0,...cash),r=max-min||1
 const bars=cash.map((v,i)=>'<button data-week="'+i+'" aria-pressed="'+(i===0)+'" aria-label="Settimana '+(i+1)+' · '+money(v)+'"><span class="'+(v<0?'down':'')+'" style="top:'+(max-Math.max(0,v))*106/r+'px;height:'+Math.max(2,106*Math.abs(v)/r)+'px"></span><b>'+(i+1)+'</b></button>').join('')
 return '<div class="timeline">'+bars+'</div><div id="weekValue">'+detail('Settimana 1',money(cash[0]))+'</div>'
}
let cashPlan=[]
$('#businessResult').onclick=e=>{
 const b=e.target.closest('button[data-week]')
 if(!b)return
 const i=+b.dataset.week
 document.querySelectorAll('[data-week]').forEach(x=>x.setAttribute('aria-pressed',b===x))
 $('#weekValue').innerHTML=detail('Settimana '+(i+1),money(cashPlan[i]))
}
const pct=n=>n.toLocaleString(bankLocale(),{maximumFractionDigits:3})+'%'
const factor=n=>n.toLocaleString(bankLocale(),{minimumFractionDigits:2,maximumFractionDigits:2})+'×'

function fields(el,out,labels,defaults,calculate){
 const box=$(el),target=$(out)
 box.classList.add('fields')
 box.innerHTML=labels.map((n,i)=>`<label>${n}<input type="number" step="any" min="0" max="10000000000" required value="${defaults[i]}"></label>`).join('')
 function update(){
 const inputs=[...box.querySelectorAll('input')]
 if(out==='#quote')currentQuote=null
 target.innerHTML=inputs.every(x=>x.validity.valid)&&calculate(...inputs.map(x=>+x.value))||'<p>Verifica gli importi e i limiti indicati.</p>'
 if(out==='#quote')compare()
 }
 box.oninput=update;update()
}
choice('#loanType',i=>{
 savedQuote=null
 $('#loanArt').alt=['Mutuo','Prestiti personali','Officina di produzione di mobili'][i];$('#loanArt').src=window.photo(['casa','prestito','industria'][i])
 $('#loanIntro').textContent=['Per l’acquisto di casa, sottrai l’anticipo dal prezzo e inserisci la quota da finanziare.','Per una spesa personale, confronta l’effetto della durata sulla rata e sugli interessi.','Per un nuovo impianto, confronta le rate con il margine aggiuntivo atteso.'][i]
 fields('#loanFields','#quote',['Capitale (€)','Durata in anni (1–40)','TAN ipotetico (%)'],[[180000,25,3.5],[15000,5,6],[350000,8,4.5]][i],(p,y,t)=>{
 if(!p||!Number.isInteger(y)||!y||y>40||t>100)return ''
 const rate=t/1200,n=y*12,pmt=rate?p*rate/(-Math.expm1(-n*Math.log1p(rate))):p/n
 let debt=p,table=''
 for(let a=1;a<=y;a++){
 let interest=0
 for(let k=0;k<12;k++){interest+=debt*rate;debt+=debt*rate-pmt}
 table+=detail('Anno '+a,money(Math.max(0,debt)))
 }
 currentQuote={p,n,t,pmt,total:pmt*n,interest:Math.max(0,pmt*n-p)}
 return '<small>Rata mensile indicativa</small><h2>'+money(pmt)+'</h2><div class="loanStrip" aria-hidden="true"><div style="width:'+amountRatio(p,pmt*n)+'%"></div></div>'+detail('Numero rate',n)+detail('Interessi complessivi',money(Math.max(0,pmt*n-p)))+detail('Totale rimborsato',money(pmt*n))+'<details><summary>Debito residuo anno per anno</summary>'+table+'</details>'
 })
})
const business=[
 ['cassa','Credito per la liquidità aziendale','Una linea di credito può coprire lo scarto fra incassi e pagamenti. Calcola gli interessi sull’importo utilizzato a saldo costante, su base 365 giorni e senza commissioni.',['Fido accordato (€)','Quota utilizzata (€)','Giorni di utilizzo','Tasso annuo (%)'],[100000,35000,60,5],(f,v,d,t)=>v>f||!f||!Number.isInteger(d)||t>100?'':detail('Margine disponibile',money(f-v))+detail('Interessi stimati',money(v*t*d/36500))],
 ['industria','Investimenti aziendali','Confronta il costo di un impianto con il flusso di cassa netto annuo che può generare. Il tempo di recupero semplice non considera il costo del capitale o il valore residuo.',['Costo iniziale (€)','Capitale proprio (€)','Flusso netto annuo (€)'],[750000,200000,125000],(c,e,f)=>!c||e>c?'':detail('Capitale da reperire',money(c-e))+detail('Recupero investimento',f?(c/f).toLocaleString(window.bankLocale(),{maximumFractionDigits:2})+' anni':'Non raggiunto')],
 ['diritti','Cessione di diritti aziendali','Crediti commerciali, marchi e royalties hanno regole diverse. Verifica titolarità, vincoli alla cessione, durata e chi sopporta il mancato pagamento. L’esempio riguarda solo l’anticipo su crediti commerciali.',['Crediti nominali (€)','Quota anticipata (%)','Costi stimati (€)'],[240000,80,3600],(v,q,c)=>!v||q>100||c>v*q/100?'':detail('Anticipo netto',money(v*q/100-c))+detail('Quota non anticipata',money(v*(1-q/100)))],
 ['manager','Risanamento e continuità','Se la liquidità è a rischio, stima il fabbisogno su tredici settimane. L’esempio assume flussi settimanali costanti e una scadenza straordinaria alla quarta settimana. Non presume l’intervento di un fondo.',['Liquidità iniziale (€)','Incassi settimanali (€)','Uscite settimanali (€)','Scadenza extra (€)'],[120000,38000,45000,50000],(c,e,u,x)=>{
 const cash=Array.from({length:13},(_,j)=>c+(j+1)*(e-u)-(j>=3?x:0)),first=cash.findIndex(v=>v<0)
 cashPlan=cash
 return debtChart(cash)+detail('Prima settimana in rosso',first<0?'Nessuna':first+1)+detail('Deficit massimo',money(Math.max(0,-Math.min(...cash))))+'<details><summary>Piano a 13 settimane</summary>'+cash.map((v,j)=>detail('Settimana '+(j+1),money(v))).join('')+'</details>'
 }]
]
choice('#businessNav',i=>{
 const [image,title,text,labels,defaults,fn]=business[i]
 $('#businessTitle').textContent=title;$('#businessText').textContent=text;$('#businessPic').src=window.photo(image);$('#businessPic').alt=['Il titolare di un bar verifica gli incassi','Officina di produzione di mobili','Contratti aziendali','Riunione aziendale'][i]
 fields('#businessFields','#businessResult',labels,defaults,fn)
})
fields('#bigFields','#bigResult',['Debito richiesto (> 1.000)','Mezzi propri','Cassa annua per il debito','Rimborso annuo con interessi'],[1400,600,165,125],(d,e,f,r)=>{
 if(d<=1000)return '<p>La scheda è riservata a debiti superiori a 1.000 milioni di euro.</p>'
 if(!r)return ''
 return detail('Costo totale',money((d+e)*1000000))+detail('Quota di debito',pct(100*d/(d+e)))+detail('Copertura annua (DSCR)',factor(f/r))+detail('Con cassa ridotta del 20%',factor(.8*f/r))
})
addEventListener('banklanguage',()=>{
 ledger();card();calc();search()
 for(const box of document.querySelectorAll('.fields'))box.oninput()
})
document.addEventListener('click',e=>{
 if(!e.target.closest('header')&&$('#nav').classList.contains('open'))menu(false)
 const quiz=e.target.closest('.quiz button')
 if(quiz)document.querySelectorAll('.quiz button').forEach(b=>b.setAttribute('aria-pressed',b===quiz))
})
const observer=new IntersectionObserver(items=>items.forEach(e=>{if(e.isIntersecting){e.target.classList.add('appeared');observer.unobserve(e.target)}}))
document.querySelectorAll('.section h2,.tiles a,.guides button,.pillars article,.wide img,.stage').forEach(x=>observer.observe(x))
document.querySelector('#colors').addEventListener('click',()=>{
 document.querySelector('.stage').classList.add('changed')
 $('#card').removeAttribute('aria-hidden')
})
