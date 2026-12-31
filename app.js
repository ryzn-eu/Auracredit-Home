const $=s=>document.querySelector(s), money=n=>n.toLocaleString('it-IT',{useGrouping:'always',style:'currency',currency:'EUR'})
const deadline=Date.parse('2027-10-27T00:00:00+02:00')
function tick(){
 let t=Math.ceil((deadline-Date.now())/1000)
 if(t<=0){$('#timer').textContent='Data prevista raggiunta';$('.outline').remove();return}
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
 $('#summary').innerHTML='<small>Saldo a fine mese</small><h3>'+money(balance)+'</h3>Entrate '+money(a[0])+' · Uscite '+money(-sum(a.slice(1)))
 const shown=a.filter(n=>!filter||(filter===1)===(n>0))
 $('#rows').innerHTML=shown.map(n=>'<div class="row">'+titles[a.indexOf(n)]+'<b class="'+(n>0?'plus':'')+'">'+(n>0?'+':'')+money(n)+'</b></div>').join('')
 $('#total').innerHTML='Totale selezione <b>'+money(sum(shown))+'</b>'
}
choice('#months',i=>{month=i;ledger()},2)
$('#filter').onchange=ledger
choice('#colors',i=>{const style=$('#card').style;style.background=['','linear-gradient(140deg,#e1d7fe,#aa92dc)','linear-gradient(130deg,#fff,#bfc7da)'][i];style.color=i?'#171834':'white'})
function card(){
 const on=$('#enabled').checked
 $('#limit').disabled=$('#online').disabled=!on
 $('#cap').textContent=money(+$('#limit').value)
 $('#card').style.opacity=on?1:.55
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
choice('#goals',i=>{inputs.forEach((x,j)=>x.value=goals[i][j]);calc()})
$('#inputs').oninput=calc
const topics={
 saldo:['Saldo e movimenti','Il saldo iniziale di agosto è di 1.750 €. Al saldo iniziale aggiungiamo le entrate e sottraiamo le uscite. Il risultato diventa il saldo iniziale del mese successivo.','Il filtro aggiorna il totale della selezione. Il saldo di fine mese considera sempre tutti i movimenti. Nella demo non ci sono pagamenti in attesa.'],
 trasparenza:['Trasparenza','La gestione del conto è prevista in capo al fondo finanziario HorizonInvest. Questa anteprima non documenta autorizzazioni bancarie, la custodia dei fondi o la copertura di un sistema di garanzia.','Canoni, commissioni, limiti, requisiti e procedure di reclamo non sono ancora pubblicati. I valori mostrati sono esempi. Prima di ogni adesione consulta i documenti contrattuali e verifica il soggetto autorizzato sui registri ufficiali.'],
 privacy:['Privacy della demo','I valori del simulatore e le scelte nella demo restano nella memoria della pagina. Vengono azzerati al ricaricamento. Questo sito non usa cookie di profilazione né moduli per raccogliere credenziali.','GitHub Pages ospita il sito e può trattare dati tecnici di connessione, incluso il tuo indirizzo IP. Tutti i caratteri e le immagini sono ospitati sul sito.'],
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
['Chi gestirà il conto?','Il progetto indica il fondo finanziario HorizonInvest per la gestione del conto. Ulteriori dettagli nella sezione Trasparenza.'],
['Quanto costerà il servizio?','Canoni, commissioni e condizioni non sono ancora definiti pubblicamente. Limiti e importi della demo sono illustrativi.'],
['Come provo l’home banking?','Apri la demo e scegli una schermata. Puoi cambiare mese, filtrare i movimenti o simulare la sospensione della carta. Non servono credenziali.'],
['Posso trasferire denaro o investire?','No. Non ci sono bonifici reali, depositi o strumenti di investimento. Il simulatore somma i versamenti e non prevede rendimenti.'],
['Come vengono salvate le mie scelte?','Le simulazioni restano nella pagina. Ricaricala per ripristinare i dati iniziali.'],
['Ho ricevuto una richiesta di pagamento. Cosa faccio?','Non pagare e non condividere dati. Se hai già trasferito denaro, contatta immediatamente il tuo intermediario tramite i suoi canali ufficiali.']]
function search(){
 $('#faq').innerHTML=questions.filter(q=>q.join(' ').toLowerCase().includes($('#search').value.toLowerCase().trim())).map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')||'Nessun risultato. Prova con “conto” o “carta”.'
}
$('#search').oninput=search;search()
let screenIndex=0,phone=matchMedia('(max-width:760px)').matches
function gallery(){
 const img=$('#shot')
 img.src=$('#zoom').href='screens/'+(phone?390:1366)+'-'+screenIndex+'.png'
 img.alt=['Riepilogo','Movimenti','Carte','Obiettivi'][screenIndex]+' · demo '+(phone?'smartphone':'desktop')+' · apri immagine'
 img.classList.toggle('phone',phone)
 $('.gallery').scrollTop=0
}
choice('#views',i=>{screenIndex=i;gallery()})
choice('#device',i=>{phone=!!i;gallery()},Number(phone))
