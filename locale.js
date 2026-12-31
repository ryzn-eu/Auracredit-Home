(()=>{
const root=document.documentElement
const [keys,dict]=window.HBstrings,ids=new Map(keys.map((k,i)=>[k,i]))
let lang='it',dark=matchMedia('(prefers-color-scheme:dark)').matches
try{lang=localStorage.hbLang||'it';dark=localStorage.hbMode?localStorage.hbMode==='dark':dark}catch{}
if(!Object.hasOwn(dict,lang))lang='it'
root.classList.toggle('dark',dark)
window.bankLocale=()=>lang==='it'?'it-IT':lang
window.photo=n=>n+'.webp'
const lookup=k=>dict[lang]?.[ids.get(k)]||k
const patterns=keys.filter(k=>k.length>2&&!k.includes('Horizon')).sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))
const matcher=new RegExp('(?<![\\p{L}])('+patterns.join('|')+')(?![\\p{L}])','gu')
const tr=window.tr=v=>{
 if(lang==='it'||!v||!/[a-zA-Z]/.test(v))return v
 const norm=v.trim().replace(/\s+/g,' '),key=norm.replace(/^[ ·↗↑↓↘×›←→]+|[ ·↗↑↓↘×›←→]+$/g,'')
 if(ids.has(key))return v.replace(v.trim(),()=>norm.replace(key,()=>lookup(key)))
 if(/^(Horizon |SBrotto|DEMO-)/.test(norm))return v
 return v.replace(matcher,lookup)
}
const source=new WeakMap()
function update(n){
 if(!n||n.nodeType!==3||!n.parentElement||n.parentElement.closest('script,style,[translate=no]'))return
 let a=source.get(n)
 if(!a||a.last!==n.data)a={base:n.data}
 a.last=tr(a.base)
 if(n.data!==a.last)n.data=a.last
 source.set(n,a)
}
function scan(el){
 if(el.nodeType===3)return update(el)
 if(!el.querySelectorAll)return
 const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
 while(w.nextNode())update(w.currentNode)
 const attrs=['alt','placeholder','aria-label']
 for(const n of [el,...el.querySelectorAll('[alt],[aria-label],[placeholder]')]){
  for(const k of attrs)if(n.hasAttribute?.(k)){
   const orig='data-it-'+k
   if(!n.hasAttribute(orig))n.setAttribute(orig,n.getAttribute(k))
   n.setAttribute(k,tr(n.getAttribute(orig)))
  }
 }
}
const alt={ab:'Аҧсуа',av:'Авар',crh:'Qırımtatarca',fur:'Furlan',ltg:'Latgalīšu',mhr:'Марий',rom:'Romani',scn:'Sicilianu',szl:'Ślōnski',vec:'Vèneto',udm:'Удмурт'}
function label(code){let l=alt[code]||new Intl.DisplayNames([code],{type:'language'}).of(code);return l.charAt(0).toUpperCase()+l.slice(1)}
addEventListener('DOMContentLoaded',()=>{
 const sel=document.getElementById('language'),btn=document.getElementById('theme')
 for(const code of ['it',...Object.keys(dict).sort((a,b)=>label(a).localeCompare(label(b)))])sel.add(new Option(label(code),code))
 function apply(){
  root.lang=lang;root.dir=lang==='yi'?'rtl':'ltr'
  root.classList.toggle('dark',dark)
  sel.value=lang
  document.getElementById('chosen').textContent=lang.toUpperCase()
  btn.textContent=dark?'☀':'☾'
  for(const id of ['autoNote','galleryLang'])if(document.getElementById(id))document.getElementById(id).hidden=lang==='it'
  scan(root)
  sel.setAttribute('aria-label',tr('Lingua'))
  btn.title=tr(dark?'Tema chiaro':'Tema scuro');btn.setAttribute('aria-label',btn.title)
  btn.setAttribute('aria-pressed',dark)
  const image=document.querySelector('.product')
  if(image)image.src=window.photo(lang==='it'?'italia':'cards')
  try{localStorage.hbLang=lang;localStorage.hbMode=dark?'dark':'light'}catch{}
 }
 function sync(){
  const target=parent===window?document.getElementById('demo')?.contentWindow:parent
  target?.postMessage({hb:true,lang,dark},'*')
 }
 sel.onchange=()=>{lang=sel.value;apply();sync()}
 btn.onclick=()=>{dark=!dark;apply();sync()}
 window.addEventListener('message',e=>{
 if(e.source!==(window===parent?document.getElementById('demo')?.contentWindow:parent)||!e.data?.hb)return
 if(e.data.ready)return sync()
 if(e.data.lang!=='it'&&!Object.hasOwn(dict,e.data.lang))return
 lang=e.data.lang;dark=!!e.data.dark;apply()
 })
 apply()
 if(parent!==window)parent.postMessage({hb:true,ready:true},'*')
 new MutationObserver(records=>{for(const r of records){if(r.type==='characterData')update(r.target);else r.addedNodes.forEach(scan)}}).observe(root,{childList:true,subtree:true,characterData:true})
})
})()
