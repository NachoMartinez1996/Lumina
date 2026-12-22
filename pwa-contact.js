/* Componente autónomo, local y sin servicios de terceros. Configurar data-* en el script. */
(() => {
 'use strict';
 const cfg=document.currentScript.dataset, name=cfg.app||document.title, version=cfg.version||'No indicada';
 const css=document.createElement('style');
 css.textContent=`/* El diálogo hereda la paleta y las fuentes de Lumina, sin recursos nuevos. */
#pwa-contact-dialog {
 --contact-gold: #936400;
 --contact-on-gold: #fff;
 --contact-tint: rgba(184, 134, 11, .08);
 --contact-line: rgba(147, 100, 0, .23);
 box-sizing: border-box;
 position: fixed; inset: 0; margin: auto;
 width: min(510px, calc(100% - 24px)); max-width: 100%;
 max-height: calc(100vh - 24px); max-height: calc(100dvh - 24px);
 padding: 0; overflow: hidden;
 border: 1px solid var(--lumina-border, #dfd2bd); border-radius: 22px;
 background: var(--lumina-paper, #fcfaf7);
 color: var(--lumina-ink, #231b13);
 box-shadow: 0 24px 70px rgba(0, 0, 0, .32);
 text-align: left; font: 400 .94rem/1.5 Inter, "Segoe UI", system-ui, sans-serif;
 color-scheme: light;
}
body.dark #pwa-contact-dialog, html.dark #pwa-contact-dialog {
 --contact-gold: #f3cf77;
 --contact-on-gold: #231b13;
 --contact-tint: rgba(243, 207, 119, .08);
 --contact-line: rgba(243, 207, 119, .24);
 color-scheme: dark;
}
#pwa-contact-dialog[open] { display: flex; flex-direction: column; }
#pwa-contact-dialog::backdrop { background: rgba(10, 11, 14, .63); backdrop-filter: blur(2px); }
#pwa-contact-dialog .pwa-contact-header {
 display: grid; grid-template-columns: auto minmax(0, 1fr) 42px;
 align-items: center; gap: 12px; padding: 18px 20px;
 flex: none; border-bottom: 1px solid var(--contact-line);
 background: linear-gradient(140deg, var(--contact-tint), transparent 80%);
}
#pwa-contact-dialog .pwa-contact-emblem {
 display: grid; place-items: center; width: 43px; height: 43px;
 border: 1px solid var(--contact-line); border-radius: 14px;
 background: var(--contact-tint); color: var(--contact-gold); font-size: 1.15rem;
}
#pwa-contact-dialog h2 {
 margin: 0; font: 700 clamp(1.45rem, 4.8vw, 1.85rem)/1.1 "Cormorant Garamond", Georgia, serif;
 color: var(--lumina-ink, #231b13); text-align: left;
}
#pwa-contact-dialog #pwa-contact-close {
 display: grid; place-items: center; width: 42px; height: 42px;
 padding: 0; border: 1px solid transparent; border-radius: 50%;
 background: transparent; color: var(--lumina-muted, #7b6a58);
 font: 400 1.65rem/1 Inter, system-ui, sans-serif; cursor: pointer;
}
#pwa-contact-dialog #pwa-contact-close:hover { border-color: var(--contact-line); background: var(--contact-tint); color: var(--contact-gold); }
#pwa-contact-dialog .pwa-contact-body {
 min-height: 0; overflow-y: auto; overscroll-behavior: contain;
 padding: 18px 20px 20px; scrollbar-width: thin;
 scrollbar-color: var(--lumina-border, #dfd2bd) transparent;
}
#pwa-contact-dialog p {
 margin: 0; text-align: left !important; text-align-last: auto;
 color: var(--lumina-muted, #7b6a58); overflow-wrap: anywhere;
}
#pwa-contact-dialog .pwa-contact-intro { margin-bottom: 14px; }
#pwa-contact-dialog label {
 display: block; margin: 12px 0 5px; color: inherit; font-weight: 650; font-size: .85rem;
}
#pwa-contact-dialog select, #pwa-contact-dialog textarea {
 box-sizing: border-box; display: block; width: 100%; max-width: 100%; min-width: 0;
 padding: 10px 12px; border: 1px solid var(--lumina-border, #dfd2bd); border-radius: 10px;
 background: var(--lumina-paper-soft, #f6eddc); color: var(--lumina-ink, #231b13);
 font: inherit; text-align: left;
}
#pwa-contact-dialog select { min-height: 44px; cursor: pointer; }
#pwa-contact-dialog textarea { resize: vertical; min-height: 88px; max-height: 35vh; }
#pwa-contact-dialog textarea::placeholder { color: var(--lumina-muted, #7b6a58); opacity: .85; }
#pwa-contact-dialog .pwa-contact-privacy {
 display: flex; align-items: flex-start; gap: 9px; margin-top: 12px;
 padding: 10px 12px; border-radius: 10px; background: var(--contact-tint);
 font-size: .81rem; line-height: 1.45;
}
#pwa-contact-dialog .pwa-contact-privacy i { color: var(--contact-gold); margin-top: .18em; flex: none; }
#pwa-contact-dialog #pwa-contact-status { margin: 14px 0 8px; font-size: .82rem; }
#pwa-contact-dialog .pwa-contact-actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
#pwa-contact-dialog .pwa-contact-actions a, #pwa-contact-dialog .pwa-contact-actions button {
 display: flex; justify-content: center; align-items: center; gap: 8px;
 min-height: 44px; min-width: 0; width: 100%; padding: 9px 10px; margin: 0;
 border: 1px solid var(--contact-line); border-radius: 11px; background: var(--contact-tint);
 color: var(--contact-gold); font: 650 .84rem/1.25 Inter, "Segoe UI", system-ui, sans-serif;
 text-align: center; text-decoration: none; overflow-wrap: anywhere; cursor: pointer;
}
#pwa-contact-dialog .pwa-contact-actions :is(a, button):hover {
 background: var(--contact-gold); color: var(--contact-on-gold);
}
#pwa-contact-dialog .pwa-contact-actions i { font-size: 1rem; flex: none; }
#pwa-contact-dialog [hidden] { display: none !important; }
#pwa-contact-dialog :focus-visible { outline: 2px solid var(--contact-gold); outline-offset: 2px; }
@media (max-width: 370px) {
 #pwa-contact-dialog .pwa-contact-header { padding: 13px 12px; gap: 8px; }
 #pwa-contact-dialog .pwa-contact-emblem { width: 35px; height: 35px; }
 #pwa-contact-dialog .pwa-contact-body { padding: 14px 12px; }
 #pwa-contact-dialog .pwa-contact-actions :is(a, button) { gap: 5px; padding: 8px 6px; }
}
`;
 document.head.append(css);
 const d=document.createElement('dialog');d.id='pwa-contact-dialog';d.setAttribute('aria-labelledby','pwa-contact-heading');
 d.setAttribute('aria-describedby','pwa-contact-intro');
 d.innerHTML=`<div class="pwa-contact-header">
  <span class="pwa-contact-emblem" aria-hidden="true"><i class="fas fa-feather-alt"></i></span>
  <h2 id="pwa-contact-heading">Contacto y sugerencias</h2>
  <button type="button" id="pwa-contact-close" aria-label="Cerrar ventana" title="Cerrar" autofocus>×</button>
 </div>
 <div class="pwa-contact-body">
  <p class="pwa-contact-intro" id="pwa-contact-intro">¿Encontraste un error o tenés una idea para mejorar Lumina? Escribile al desarrollador.</p>
  <label for="pwa-contact-kind">Motivo</label>
  <select id="pwa-contact-kind"><option>Sugerencia</option><option>Informe de error</option><option>Consulta</option></select>
  <label for="pwa-contact-message">Mensaje</label>
  <textarea id="pwa-contact-message" rows="3" maxlength="1500" placeholder="Contame qué mejorarías…"></textarea>
  <div class="pwa-contact-privacy"><i class="fas fa-info" aria-hidden="true"></i><p>El mensaje incluye Lumina y su versión. No adjunta datos privados. Revisalo antes de enviarlo.</p></div>
  <p id="pwa-contact-status" role="status" aria-live="polite"></p>
  <div class="pwa-contact-actions">
   <a id="pwa-contact-wa" target="_blank" rel="noopener noreferrer"><i class="fas fa-comment" aria-hidden="true"></i><span>WhatsApp</span></a>
   <a id="pwa-contact-tg" target="_blank" rel="noopener noreferrer"><i class="fas fa-arrow-right" aria-hidden="true"></i><span>Telegram</span></a>
   <a id="pwa-contact-mail"><i class="fas fa-pen" aria-hidden="true"></i><span>Correo electrónico</span></a>
   <button type="button" id="pwa-contact-copy"><i class="fas fa-copy" aria-hidden="true"></i><span>Copiar mensaje</span></button>
  </div>
 </div>`;
 document.body.append(d);
 const $=id=>d.querySelector('#pwa-contact-'+id), kind=$('kind'), message=$('message'), status=$('status');
 const text=()=>name+' · Versión '+version+'\nMotivo: '+kind.value+'\n\n'+message.value.trim();
 const wa=cfg.whatsapp?'https://wa.me/'+cfg.whatsapp:'',tg=cfg.telegram?'https://t.me/'+cfg.telegram:'',mail=cfg.email?'mailto:'+cfg.email:'';
 const links=[[$('wa'),wa,'wa'],[$('tg'),tg,'tg'],[$('mail'),mail,'mail']];
 function sync(){const encoded=encodeURIComponent(text());for(const [a,url,type] of links){a.hidden=!url;if(!url)continue;a.href=type==='mail'?url+'?subject='+encodeURIComponent(name+' — '+kind.value)+'&body='+encoded:url+'?text='+encoded;}}
 function notice(){status.textContent=navigator.onLine?'Elegí un canal y enviá el mensaje desde ese servicio.':'Sin conexión. Podés copiar el mensaje para enviarlo más tarde.';}
 for(const [a] of links)a.addEventListener('click',e=>{if(!navigator.onLine){e.preventDefault();notice();}});
 kind.addEventListener('change',sync);message.addEventListener('input',sync);
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(text());status.textContent='Mensaje copiado.';}catch{const t=document.createElement('textarea');t.value=text();t.setAttribute('aria-label','Mensaje para copiar manualmente');d.querySelector('.pwa-contact-body').append(t);t.focus();t.select();let ok=false;try{ok=document.execCommand('copy')}catch{}if(ok){t.remove();status.textContent='Mensaje copiado.'}else{status.textContent='Copiá manualmente el texto seleccionado.';t.addEventListener('blur',()=>t.remove(),{once:true})}}};
 let opener;
 for(const b of document.querySelectorAll('[data-pwa-contact-open]'))b.addEventListener('click',()=>{opener=b;const root=document.documentElement,body=document.body;const theme=[root.dataset.theme,root.dataset.pwaTheme,body.dataset.theme,body.dataset.pwaTheme].find(x=>x==='dark'||x==='light');d.style.colorScheme=theme||(root.classList.contains('dark')||body.classList.contains('dark')?'dark':getComputedStyle(root).colorScheme);sync();notice();if(!d.open){d.showModal();d.querySelector('.pwa-contact-body').scrollTop=0;}});
 $('close').onclick=()=>d.close();d.addEventListener('close',()=>opener?.focus?.());window.addEventListener('online',notice);window.addEventListener('offline',notice);sync();
})();
