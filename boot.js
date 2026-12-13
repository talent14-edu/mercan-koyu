// Mercan Koyu v1 · Türkçe eşleştirme motoru · bağımlılık gerektirmez
(()=>{
'use strict'
const svg=(d)=>'<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'
const mute=svg('M11 4 6 9H3v6h3l5 5z M16 10l5 5m0-5-5 5'),sound=svg('M11 4 6 9H3v6h3l5 5z M15 8q4 4 0 8 M18 5q7 7 0 14')
const styles=`
*{box-sizing:border-box}
:host{display:block;color:#073d49;font-family:ui-rounded,"Trebuchet MS",system-ui,sans-serif;font-weight:700}
main{min-height:100svh;display:grid;place-items:center;padding:14px;background:radial-gradient(ellipse at 50% 5%,#156078,#022f46 70%);background-size:cover}
article{position:relative;overflow:hidden;width:min(100%,500px);border-radius:32px;background:#fff8e8;box-shadow:0 24px 70px #00192980;isolation:isolate}
header{position:absolute;top:0;left:0;right:0;padding:18px 21px;display:flex;justify-content:space-between;align-items:center;color:white;z-index:2}
header span{font-size:13px;letter-spacing:2px;font-weight:900;text-shadow:0 1px 5px #00526e}
button{cursor:pointer;border:none;color:inherit;font:inherit;touch-action:manipulation;transition:transform .16s,background .18s;display:grid;place-items:center}
button:focus-visible{outline:3px solid #ff8939;outline-offset:2px}
button:active{transform:scale(.95)}
header button{border-radius:50%;height:39px;width:39px;background:#003e5a70;border:1px solid #ffffff55}
.ocean{display:block;width:100%;background:#1083a2}
#swim{transition:transform .85s cubic-bezier(.2,.8,.4,1)}
.bob{animation:bob 3.8s ease-in-out infinite}
@keyframes bob{50%{transform:translateY(-7px) rotate(-2deg)}}
.bubble{animation:rise 6s ease-in infinite;opacity:0}
@keyframes rise{10%,75%{opacity:.6}100%{transform:translateY(-170px);opacity:0}}
section{padding:0 6% 6%;text-align:center}
.pearls{display:flex;justify-content:center;gap:9px;align-items:center;margin:0 auto 12px;width:fit-content;padding:7px 14px;background:#073e50;color:white;border-radius:24px;font-size:14px;position:relative;margin-top:-22px}
.pearls i{width:13px;height:13px;border-radius:50%;border:1px solid #86cacf;background:#296077}
.pearls i.on{background:radial-gradient(circle at 32% 30%,#fffce7,#ffc348 54%,#f77b27);border-color:#fff3b7;box-shadow:0 0 9px #ffcc65}
h1{font-size:clamp(23px,6vw,31px);line-height:1.12;margin:0 0 8px;letter-spacing:-.8px;overflow-wrap:anywhere}
p{margin:0 0 17px;color:#40666c;font-size:clamp(13px,3.6vw,16px);font-weight:600}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(9px,1.55vh,15px) 5%}
.tile{position:relative;min-height:clamp(45px,7.1svh,65px);border:2px solid #b4e3d8;border-radius:16px;background:#e5faf2;box-shadow:0 4px #a6d7ce;font-size:clamp(16px,4.6vw,22px);padding:7px 11px;overflow-wrap:anywhere;line-height:1.08}
.tile.r{background:#ffebce;border-color:#ffd29d;box-shadow:0 4px #f0bb86;color:#754124}
.tile.long{font-size:clamp(14px,3.8vw,17px)}
.tile[aria-pressed=true]{background:#006d78;color:white;border-color:#004957;box-shadow:0 4px #004957}
.tile:disabled{background:#dcebdc;border-color:#c1dfcb;color:#377059;box-shadow:0 2px #bdd7be;cursor:default}
.tile:disabled:after{content:'✓';position:absolute;top:-6px;right:-5px;font-size:13px;background:#137e61;color:white;border-radius:20px;padding:3px 5px}
.tile.miss{background:#ffcdbe;border-color:#d65c40;color:#83331d;animation:shake .27s}
@keyframes shake{30%{transform:translateX(-4px)}70%{transform:translateX(4px)}}
.end{padding:24px 0 15px}
.end strong{display:block;font-size:35px;color:#076b69;margin:18px 0}
.play{background:#066864;color:white;padding:16px 28px;border-radius:26px;margin:auto;box-shadow:0 4px #034442}
@media(hover:hover){button:enabled:hover{transform:translateY(-2px)}}
@media(max-width:530px){main{padding:0;align-items:start;background:#fff8e8}article{border-radius:0;box-shadow:none;width:100%}header{padding:10px 16px}}
@media(max-height:735px){.ocean{height:29svh;min-height:150px}header{padding:8px 14px}section{padding-bottom:12px}.pearls{margin-bottom:7px}p{margin-bottom:9px}.tile{min-height:42px}.grid{row-gap:9px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`
function reef(){
 let bubbles='',sand=''
 for(let i=0;i<22;i++)bubbles+='<circle class="bubble" cx="'+(i*137%500)+'" cy="'+(130+i*19%100)+'" r="'+(2+i%5)+'" style="animation-delay:-'+(i*.73)+'s"/>'
 for(let i=0;i<34;i++)sand+='<ellipse cx="'+(i*71%500)+'" cy="'+(226+i*13%26)+'" rx="'+(1+i%4)+'" ry="1.7"/>'
 return `<svg viewBox="0 0 500 270" class="ocean" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <defs>
 <linearGradient id="sea" x2="0" y2="1"><stop stop-color="#007693"/><stop offset=".35" stop-color="#18b9c6"/><stop offset="1" stop-color="#005778"/></linearGradient>
 <linearGradient id="shell" x2=".4" y2="1"><stop stop-color="#c8ed76"/><stop offset="1" stop-color="#259f73"/></linearGradient>
 <linearGradient id="skin" x2="0" y2="1"><stop stop-color="#b8f699"/><stop offset="1" stop-color="#48c382"/></linearGradient>
 <path id="coral" d="M0 0Q6-39-3-77M1-31Q-25-32-26-57M-13-35L-13-48M2-49Q24-46 23-76M14-54L12-64M-3-63Q-17-65-18-81" stroke-width="9" stroke-linecap="round" fill="none"/>
 <path id="weed" d="M0 0Q-27-22-24-61Q-8-47 1-21Q-2-65 20-86Q24-45 11-23Q23-42 38-40Q30-11 0 0"/>
 <g id="fish"><path d="M0 0Q20-22 44 0Q20 22 0 0L-12 10V-10Z"/><path d="M14-8Q21 0 14 8" stroke="#fff3c2" stroke-width="6" fill="none"/><circle cx="33" cy="-2" r="2.4" fill="#06415a"/></g>
 </defs>
 <path fill="url(#sea)" d="M0 0H500V270H0Z"/>
 <path fill="#a5fff4" opacity=".13" d="M136 0L10 211 203 0ZM235 0 89 244 270 0ZM321 0 203 240 401 0ZM433 0 350 193 464 0Z"/>
 <path fill="#fff" opacity=".11" d="M0 50Q81 24 188 50T385 44T530 41V0H0Z"/>
 <path fill="#056781" d="M0 124Q42 101 70 160T183 203Q231 175 298 197T417 149Q450 115 500 111V260H0Z"/>
 <g stroke="white" fill="none">${bubbles}</g>
 <use href="#fish" transform="translate(340 78) scale(-.7 .7)" fill="#ff9856"/><use href="#fish" transform="translate(375 60) scale(-.45 .45)" fill="#ffe288"/>
 <use href="#fish" transform="translate(218 176) scale(.44)" fill="#ffce60"/>
 <use href="#weed" transform="translate(52 231) scale(1.25)" fill="#084c65"/>
 <use href="#weed" transform="translate(407 234)" fill="#0c736b"/>
 <use href="#coral" transform="translate(478 219) scale(1.25)" stroke="#ff7766"/>
 <use href="#coral" transform="translate(22 226) scale(.88)" stroke="#ffa079"/>
 <use href="#weed" transform="translate(96 232) scale(.65)" fill="#69d9a5"/>
 <path fill="#efbf78" d="M0 207Q83 199 147 222T334 213T500 191V270H0Z"/>
 <path fill="#ffdfa0" d="M0 213Q97 211 166 229T367 216T500 204V270H0Z"/>
 <g fill="#dc9866">${sand}</g>
 <path fill="#fa7859" d="M70 221l9-14 4 15 16 2-13 8 4 13-14-8-12 6 4-14-12-8Z"/>
 <g transform="translate(423 210)"><path fill="#ff8791" stroke="#ab4767" stroke-width="3" d="M-30 2Q-59-32-29-31Q-25-50-9-40Q4-58 16-40Q40-47 36-25Q57-19 27 5Z"/><path d="M-25-28L-9-3M-7-34L0-6M21-32L10-3" stroke="#ffced2" stroke-width="5"/><ellipse rx="35" ry="10" fill="#973b65"/><circle cy="-8" r="13" fill="#fff2bc"/><circle cx="-4" cy="-13" r="4" fill="white"/><path d="M-38 1Q0 39 38 1Q0 13-38 1" fill="#ff817b"/></g>
 <g id="swim"><g class="bob">
 <path d="M-34 6Q-65 6-65 20Q-59 28-30 16M15 10Q18 42 35 31L39 9" fill="#2b9e73" stroke="#075960" stroke-width="3"/>
 <path d="M-48 6Q-38-45 4-32Q27-26 32 6Z" fill="url(#shell)" stroke="#094e51" stroke-width="4"/>
 <path d="M-26-22L-11-27 5-18 2-5-16 1-30-9ZM7-17L19-14 24-4 8-5M-40-4L-34-10-24 0" fill="#1c8b64"/>
 <path d="M-45 3Q-10 9 29-1Q47-35 69-13Q87 18 53 22Q37 22 30 16Q-11 30-45 11Z" fill="url(#skin)" stroke="#085956" stroke-width="3"/>
 <path d="M-37 10Q-5 24 29 9Q53 26 69 12Q59 29 31 15Q-11 30-37 10" fill="#fff2ac"/>
 <path d="M4 5Q-24 39 0 42Q18 39 21 8" fill="#67d48a" stroke="#086356" stroke-width="3"/>
 <circle cx="51" cy="-6" r="10" fill="white"/><circle cx="54" cy="-6" r="7" fill="#073d46"/><circle cx="56" cy="-9" r="2.6" fill="white"/>
 <ellipse cx="43" cy="7" rx="6" ry="3" fill="#ff9984"/><path d="M58 6q6 6 13-1" fill="none" stroke="#064e52" stroke-linecap="round" stroke-width="2.6"/>
 </g></g><path d="M0 254Q112 236 250 250T500 244V270H0Z" fill="#fff8e8"/></svg>`
}
const space=()=>{
 let stars=''
 for(let i=0;i<65;i++)stars+='<circle cx="'+(i*103%500)+'" cy="'+(i*i*11%214)+'" r="'+(i%8===0?2:1)+'" opacity="'+(.3+i%6*.12)+'"/>'
 return `<svg viewBox="0 0 500 270" class="ocean" aria-hidden="true" preserveAspectRatio="xMidYMax slice">
 <defs>
 <linearGradient id="sky" x2="0.15" y2="1"><stop stop-color="#18143e"/><stop offset=".57" stop-color="#5037bd"/><stop offset="1" stop-color="#c575f5"/></linearGradient>
 <linearGradient id="planet" x2=".4" y2="1"><stop stop-color="#fff196"/><stop offset=".55" stop-color="#ff857a"/><stop offset="1" stop-color="#c23d9a"/></linearGradient>
 <linearGradient id="hull" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".53" stop-color="#e6f7ff"/><stop offset="1" stop-color="#87a4df"/></linearGradient>
 <radialGradient id="halo"><stop stop-color="#b1faff"/><stop offset="1" stop-color="#4fddff" stop-opacity="0"/></radialGradient>
 </defs>
 <rect width="500" height="270" fill="url(#sky)"/>
 <g fill="white">${stars}</g>
 <g stroke="#d9d8ff" stroke-width="2" stroke-linecap="round"><path d="M251 38v14m-7-7h14M137 182v10m-5-5h10M310 103v9m-5-5h10"/></g>
 <g transform="translate(381 94) rotate(-22)"><circle r="52" fill="url(#planet)"/><path d="M-50-12Q-15-1 50-12M-47 21Q0 35 48 21" stroke="#ffc793" opacity=".47" fill="none" stroke-width="9"/><path d="M-51-9C-157 10 139 27 53-9" fill="none" stroke="#ffd589" stroke-width="9"/></g>
 <circle cx="60" cy="191" r="18" fill="#42d1de"/><path d="M47 181q7 25 29 14" fill="none" stroke="#45509e" stroke-width="6" opacity=".4"/>
 <path d="M0 190Q56 226 110 209T240 198T391 207T500 187V270H0" fill="#472983"/>
 <path d="M0 224Q65 210 157 231T345 224T500 215V270H0" fill="#291e61"/>
 <g id="swim"><g class="bob"><g transform="rotate(-13)">
 <ellipse cx="-39" rx="61" ry="34" fill="url(#halo)"/>
 <path d="M-34-10Q-58-14-83 1Q-52 16-34 10" fill="#ff9167"/><path d="M-36-6L-69 1-36 6" fill="#ffe684"/>
 <path d="M-40-14Q-34-46 9-17V17Q-32 45-40 14" fill="#ff5176" stroke="#331959" stroke-width="3"/>
 <rect x="-46" y="-13" width="16" height="26" rx="4" fill="#7671bb"/>
 <path d="M-35-17Q18-35 61 0Q18 35-35 17Z" fill="url(#hull)" stroke="#271757" stroke-width="3"/>
 <path d="M35-15L58 0 35 15Q39 0 35-15" fill="#ff5574"/>
 <circle cx="8" r="15" fill="#262558"/><circle cx="8" r="11" fill="#28c5ed"/><circle cx="5" cy="-4" r="4" fill="#fff"/>
 <path d="M-13 0L-45 5-51 0-45-5" fill="#ff527b"/>
 </g></g></g><path d="M0 254Q112 236 250 250T500 244V270H0Z" fill="#fff8e8"/></svg>`
}
const accents={mor:['#5a35b9','#ebe5ff','#c6b8f7','#251946'],mavi:['#105baf','#e1f1ff','#aacdf7','#092953'],pembe:['#ac295b','#ffe5ee','#f7abcd','#4c1730'],yesil:['#126754','#e3fbdd','#a3dfb7','#0b3c36'],turuncu:['#ac430c','#ffefd7','#f3c18c','#4c260f']}
function theme(c){
 const [a,b,d,e]=accents[c]||['#006d78','#e5faf2','#a6d7ce','#073e50']
 return `main{background:radial-gradient(ellipse at top,${a},${e} 80%)}
 h1,.task{color:${e}}.tile:not(.r):enabled:not(.miss):not([aria-pressed=true]){background:${b};border-color:${d};box-shadow:0 4px ${d};color:${e}}
 .pearls,.play,.tile[aria-pressed=true]{background:${a};border-color:${e}}.play{box-shadow:0 4px ${e}}
 .race.task{display:flex;align-items:center;gap:12px;margin-bottom:10px;font-size:14px;color:${a};font-variant-numeric:tabular-nums}
 progress{flex:1;min-width:0;accent-color:${a};height:12px}
 .task{font-size:clamp(24px,7vw,36px);padding:10px;grid-column:1/-1;overflow-wrap:anywhere}
 .grid.quiz{grid-template-columns:1fr 1fr}
 .grid.quiz .tile{min-height:clamp(56px,9svh,85px)}
 .grid.quiz .tile:disabled{background:#c3f6ce}
 .launch{grid-column:1/-1;margin-top:10px}
 @media(max-width:530px){main{background:#fff8e8}}`
}
function validate(data){
 const {baslik,ciftler}=data
 const valid=(s,n)=>typeof s==='string'&&s.trim().length>0&&s.length<=n
 if(!valid(baslik,38)||!Array.isArray(ciftler)||ciftler.length<3||ciftler.length>6)throw Error('Başlık ve 3–6 çift gerekli.')
 for(const key of ['a','b']){
   const values=ciftler.map(pair=>pair?.[key])
   if(!values.every(v=>valid(v,24))||new Set(values.map(v=>v.trim().toLocaleLowerCase('tr'))).size!==values.length)throw Error('Kartlar kısa ve her sütunda benzersiz olmalı.')
 }
}
function shuffle(arr){
 const copy=arr.slice()
 for(let i=copy.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
 return copy
}
function mount(host,data){
 validate(data)
 const cosmic=data.tema==="uzay",race=data.tur==="yaris",quiz=race||data.tur==="test"
 const root=host.shadowRoot||host.attachShadow({mode:'open'})
 root.innerHTML='<style>'+styles+theme(data.renk||(cosmic?'mor':''))+'</style><main><article><header><span>MERCAN KOYU</span><button id="audio"></button></header>'+(cosmic?space():reef())+'<section><div class="pearls"></div><h1></h1><p role="status"></p><div class="grid"></div></section></article></main>'
 const $=s=>root.querySelector(s), grid=$('.grid'), status=$('p'),bar=$('.pearls'), swim=$('#swim')
 $('header span').textContent=cosmic?'YILDIZ ROTASI':'MERCAN KOYU'
 const pairs=data.ciftler,n=pairs.length
 let active,matched,mistakes,busy,ctx,muted=false
 function audioLabel(){
   $('#audio').innerHTML=muted?mute:sound
   $('#audio').setAttribute('aria-label',muted?'Sesi aç':'Sesi kapat')
 }
 function tone(freq){
   if(muted||!window.AudioContext)return
   try{
     ctx??=new AudioContext()
     if(ctx.state==='suspended')ctx.resume().catch(()=>{})
     const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain()
     o.frequency.value=freq;g.gain.setValueAtTime(.085,t);g.gain.exponentialRampToValueAtTime(.0001,t+.47)
     o.connect(g).connect(ctx.destination);o.start();o.stop(t+.5)
   }catch{}
 }
 $('#audio').onclick=()=>{muted=!muted;audioLabel();tone(540)}
 audioLabel()
 function progress(){
   bar.innerHTML='<i class="on"></i>'.repeat(matched)+'<i></i>'.repeat(n-matched)+'<span>'+matched+' / '+n+'</span>'
   swim.style.transform='translate('+(90+matched/n*300)+'px,'+(118+Math.sin(matched*2)*18)+'px)'
 }
 let timer,deck,deadline
 function turn(){
   const q=deck[matched]
   grid.className='grid quiz'
   grid.innerHTML=(race?'<div class="race task"><progress max="45" value="45"></progress><span></span></div>':'')+'<div class="task question"></div>'
   $('.question').textContent=pairs[q].a
   status.textContent='Doğru karşılığı seç.'
   const ids=shuffle([q,...shuffle(deck.filter(i=>i!==q)).slice(0,3)])
   for(let id of ids){
     let card=document.createElement('button')
     card.className='tile'+(pairs[id].b.length>11?' long':'')
     card.textContent=pairs[id].b
     card.onclick=()=>{
       if(busy||!host.isConnected)return
       if(race&&performance.now()>=deadline){timeout();return}
       if(id!==q){
         mistakes++;tone(160);card.classList.add('miss');card.setAttribute('aria-disabled','true')
         card.onclick=null;status.textContent='Tekrar dene. Başka bir kart seç.';return
       }
       busy=true;matched++;progress();card.disabled=true;tone(470+matched*77)
       status.textContent='Doğru! '+pairs[q].a+' ↔ '+pairs[q].b
       if(matched===n)clearInterval(timer)
       setTimeout(()=>{if(grid.isConnected&&grid.contains(card)){busy=false;matched===n?finish():turn()}},550)
     }
     grid.append(card)
   }
   if(race)tick()
 }
 function tick(){
   if(!grid.isConnected||!$('progress')){clearInterval(timer);return}
   const t=(deadline-performance.now())/1000
   if(t<=0)return timeout()
   $('progress').value=t;$('.race span').textContent=Math.ceil(t)+' sn'
 }
 function timeout(){
   clearInterval(timer);busy=true;finish()
   $('h1').textContent='Süre doldu'
   status.textContent='Bir tur daha deneyebilirsin.'
   $('strong').textContent=matched+' / '+n+' doğru'
 }
 function finish(){
   $('h1').textContent=cosmic?'Yıldızları topladın!':'İncileri topladın!'
   status.textContent=mistakes?'Tüm çiftleri buldun. Bu kez hatasız deneyelim mi?':'Harika! Tek seferde hepsini buldun.'
   grid.className='end';grid.innerHTML='<strong></strong><button class="play">Tekrar oyna ↻</button>'
   $('strong').textContent=n+' doğru · '+mistakes+' hata'
   $('.play').onclick=()=>{start();grid.querySelector('button').focus({preventScroll:true})}
   $('.play').focus({preventScroll:true});tone(1046)
 }
 function pick(el){
   if(busy||el.disabled)return
   if(!active||el.side===active.side){
     active?.setAttribute('aria-pressed','false')
     active=active===el?null:el
     active?.setAttribute('aria-pressed','true')
     status.textContent=active?'Şimdi diğer taraftaki eşini seç.':'İki taraftan birbirine uyan kartları seç.'
     tone(360);return
   }
   const a=active,b=el;active=null
   a.setAttribute('aria-pressed','false')
   if(a.pair!==b.pair){
     mistakes++;busy=true;tone(155)
     status.textContent='Bu ikisi eşleşmedi. Bir daha dene!'
     for(let c of [a,b])c.classList.add('miss')
     setTimeout(()=>{for(let c of [a,b])c.classList.remove('miss');busy=false},600)
     return
   }
   a.disabled=b.disabled=true;matched++;progress()
   tone([523,587,659,698,784,880][matched-1])
   status.textContent='Doğru! '+pairs[a.pair].a+' ↔ '+pairs[a.pair].b
   if(matched===n){busy=true;setTimeout(finish,960)}
 }
 function start(){
   active=null;matched=mistakes=0;busy=false;progress()
   $('h1').textContent=data.baslik;status.textContent='İki taraftan birbirine uyan kartları seç.'
   grid.className='grid';grid.replaceChildren()
   if(quiz){
     deck=shuffle(pairs.map((_,i)=>i))
     if(!race)return turn()
     status.textContent='45 saniyede '+n+' soruyu çöz. Her doğru cevapla ilerle!'
     grid.innerHTML='<button class="play launch">Yarışı başlat →</button>'
     $('.launch').onclick=()=>{deadline=performance.now()+45000;turn();timer=setInterval(tick,150)}
     return
   }
   let left=shuffle(pairs.map((_,i)=>i)),right=shuffle(left)
   if(right.every((id,i)=>id===left[i]))right.push(right.shift())
   for(let i=0;i<n;i++)for(let side of ['a','b']){
     let id=(side==='a'?left:right)[i],el=document.createElement('button')
     el.side=side;el.pair=id;el.textContent=pairs[id][side]
     el.className='tile '+(side==='b'?'r':'')+(el.textContent.length>11?' long':'')
     el.setAttribute('aria-pressed','false');el.onclick=()=>pick(el);grid.append(el)
   }
 }
 start()
}
window.MercanKoyu={mount,validate}
const data=document.getElementById('oyun')
if(data){
 const host=document.createElement('div');document.body.append(host);document.body.style.margin='0'
 try{const game=JSON.parse(data.textContent);mount(host,game);document.title=game.baslik}
 catch{host.textContent='Oyun verisi eksik. Başlığı ve eşleşmeleri kontrol et.'}
}
})()
