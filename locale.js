(() => {
  const root = document.documentElement
  const [keys, dict] = window.HBstrings
  const ids = new Map(keys.map((k, i) => [k, i]))
  const embedded = window.parent !== window && new URLSearchParams(location.search).has('preview')
  root.classList.toggle('embedded', embedded)
  const supported = code => code === 'it' || Object.hasOwn(dict, code)
  let lang = 'it', dark = matchMedia('(prefers-color-scheme:dark)').matches
  try {
    lang = localStorage.hbLang || 'it'
    if (localStorage.hbMode) dark = localStorage.hbMode === 'dark'
  } catch {}
  if (!supported(lang)) lang = 'it'
  root.classList.toggle('dark', dark)
  window.bankLocale = () => lang === 'it' ? 'it-IT' : lang
  window.photo = name => name + '.webp'
  const lookup = k => dict[lang]?.[ids.get(k)] || k
  const patterns = keys.filter(k => k.length > 2 && !k.includes('Horizon')).sort((a,b) => b.length-a.length)
    .map(x => x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))
  const matcher = new RegExp('(?<![\\p{L}])(' + patterns.join('|') + ')(?![\\p{L}])', 'gu')
  const tr = window.tr = value => {
    if (lang === 'it' || !value || !/[a-zA-Z]/.test(value)) return value
    const norm = value.trim().replace(/\s+/g,' ')
    const key = norm.replace(/^[ ·↗↑↓↘×›←→]+|[ ·↗↑↓↘×›←→]+$/g,'')
    if (ids.has(key)) return value.replace(value.trim(), () => norm.replace(key, () => lookup(key)))
    if (/^(Horizon |SBrotto|DEMO-)/.test(norm)) return value
    return value.replace(matcher, lookup)
  }
  // Store the source for every node and attribute. Never translate a translation.
  const source = new WeakMap()
  function update(n) {
    if (n.nodeType !== 3 || !n.parentElement || n.parentElement.closest('script,style,[translate=no]')) return
    const previous = source.get(n)
    const base = previous && previous.last === n.data ? previous.base : n.data
    const last = tr(base)
    if (n.data !== last) n.data = last
    source.set(n, {base, last})
  }
  const attrs = ['alt','placeholder','aria-label','title']
  function attribute(el, key) {
    const node = el.getAttributeNode(key)
    if (!node || el.closest('[translate=no]')) return
    const prev = source.get(node)
    const base = prev && prev.last === node.value ? prev.base : node.value
    const last = tr(base)
    if (node.value !== last) node.value = last
    source.set(node, {base,last})
  }
  function scan(el) {
    if (el.nodeType === 3) return update(el)
    if (!el.querySelectorAll) return
    const w = document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
    while (w.nextNode()) update(w.currentNode)
    for (const n of [el,...el.querySelectorAll('[alt],[aria-label],[placeholder],[title]')]) {
      for (const k of attrs) attribute(n,k)
    }
  }
  const labels = {
    ab:'Аҧсуа',av:'Авар мацӀ',az:'Azərbaycan dili',ba:'Башҡортса',be:'Беларуская',br:'Brezhoneg',
    ce:'Нохчийн',co:'Corsu',crh:'Qırımtatarca',cv:'Чӑвашла',cy:'Cymraeg',eu:'Euskara',fo:'Føroyskt',
    fur:'Furlan',fy:'Frysk',ga:'Gaeilge',gd:'Gàidhlig',gl:'Galego',gv:'Gaelg',hy:'Հայերեն',is:'Íslenska',
    ka:'ქართული',kv:'Коми',la:'Latina',lb:'Lëtzebuergesch',ltg:'Latgalīšu',mhr:'Марий йылме',
    mk:'Македонски',mt:'Malti',oc:'Occitan',os:'Ирон',rom:'Romani',scn:'Sicilianu',se:'Davvisámegiella',
    sq:'Shqip',szl:'Ślōnski',tt:'Татарча',vec:'Vèneto',udm:'Удмурт',yi:'ייִדיש'
  }
  const names = Object.keys(dict).map(code => {
    let name = labels[code]
    if (!name) {
      try { name = new Intl.DisplayNames([code], {type:'language'}).of(code) } catch { name = code }
    }
    return [code, name.charAt(0).toUpperCase()+name.slice(1)]
  }).sort((a,b) => a[1].localeCompare(b[1],'it'))
  const sel = document.getElementById('language'), btn = document.getElementById('theme')
  for (const [code,name] of [['it','Italiano'],...names]) sel.add(new Option(name,code))
  function apply() {
    const changed = root.lang !== lang
    root.lang = lang
    root.dir = lang === 'yi' ? 'rtl' : 'ltr'
    root.classList.toggle('dark',dark)
    sel.value = lang
    document.getElementById('chosen').textContent = lang.toUpperCase()
    btn.innerHTML = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round">' + (dark ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>' : '<path d="M20.7 14.2A9.2 9.2 0 0 1 9.8 3.3a9 9 0 1 0 10.9 10.9Z"/>') + '</svg>'
    const note = document.getElementById('autoNote')
    if (note) note.hidden = lang === 'it'
    if (changed) window.dispatchEvent(new Event('banklanguage'))
    scan(root)
    sel.setAttribute('aria-label', tr('Lingua'))
    btn.title = tr(dark ? 'Tema chiaro' : 'Tema scuro')
    btn.setAttribute('aria-label',btn.title)
    btn.setAttribute('aria-pressed',dark)
    const product = document.querySelector('.product')
    if (product) product.src = window.photo(lang === 'it' ? 'italia' : 'cards')
    if (!embedded) {
      try {localStorage.hbLang = lang; localStorage.hbMode = dark ? 'dark' : 'light'} catch {}
    }
  }
  const demo = document.getElementById('demo')
  const targetOrigin = location.protocol === 'file:' ? '*' : location.origin
  function sync() {
    demo?.contentWindow?.postMessage({hb:true,lang,dark},targetOrigin)
  }
  sel.onchange = () => {lang=sel.value; apply(); sync()}
  btn.onclick = () => {dark=!dark; apply(); sync()}
  window.addEventListener('message', e => {
    if (targetOrigin !== '*' && e.origin !== targetOrigin) return
    if (!e.data?.hb) return
    if (demo && e.source === demo.contentWindow && e.data.ready) return sync()
    if (embedded && e.source === parent && supported(e.data.lang)) {
      lang = e.data.lang
      dark = !!e.data.dark
      apply()
    }
  })
  // Run after app.js/demo.js have attached handlers and built their initial views.
  addEventListener('DOMContentLoaded', () => {
    apply()
    new MutationObserver(records => {
      for (const r of records) {
        if (r.type === 'characterData') update(r.target)
        else if (r.type === 'attributes') attribute(r.target,r.attributeName)
        else r.addedNodes.forEach(scan)
      }
    }).observe(root,{childList:true,subtree:true,characterData:true,attributeFilter:attrs})
    if (embedded) parent.postMessage({hb:true,ready:true},targetOrigin)
  })
})()
