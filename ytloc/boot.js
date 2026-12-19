if(!window.__stOrig){
 window.__stOrig=window.setTimeout; window.__ctOrig=window.clearTimeout;
 const q=new Map(); let nid=1e9; const mc=new MessageChannel(); let pumping=false;
 const pump=()=>{ const now=performance.now(); for(const [id,it] of [...q]){ if(it.t<=now){ q.delete(id); try{ typeof it.fn==='function'? it.fn(...it.a) : 0;}catch(e){ console.error(e);} } } if(q.size){ mc.port2.postMessage(0);} else pumping=false; };
 mc.port1.onmessage=pump;
 window.setTimeout=function(fn,ms,...a){ ms=+ms||0; if(ms>5000) return window.__stOrig(fn,ms,...a); const id=++nid; q.set(id,{t:performance.now()+ms,fn,a}); if(!pumping){pumping=true; mc.port2.postMessage(0);} return id; };
 window.clearTimeout=function(id){ if(q.has(id)) q.delete(id); else window.__ctOrig(id); };
 window.requestAnimationFrame=cb=>window.setTimeout(()=>cb(performance.now()),16);
 window.cancelAnimationFrame=id=>window.clearTimeout(id);
}
window.__deep=(root=document,acc=[])=>{root.querySelectorAll('*').forEach(e=>{acc.push(e); if(e.shadowRoot) window.__deep(e.shadowRoot,acc)}); return acc};
window.__rows=()=>window.__deep().filter(e=>e.tagName==='YTGN-VIDEO-TRANSLATION-ROW').map(r=>{const b=window.__deep(r).find(e=>e.tagName==='BUTTON'); const tds=[...window.__deep(r)].filter(e=>e.tagName==='TD').map(t=>(t.innerText||'').trim().replace(/\s+/g,' ')); return {el:r, btn:b, name:b?(b.textContent||'').trim():'', cells:tds};});
window.__lsHelpers=()=>{
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const W=async(fn,ms=15000)=>{const t0=Date.now(); while(Date.now()-t0<ms){const v=fn(); if(v) return v; await sleep(250);} return null;};
 const shown=e=>{ if(!e) return false; const q=e.getBoundingClientRect(); return q.width>0&&q.height>0; };
 const hostOf=t=>{let p=t; for(let i=0;i<60&&p;i++){ p=p.parentElement||(p.getRootNode&&p.getRootNode().host); if(p&&p.tagName==='YTGN-LANGUAGE-DIALOG') return p; } return null;};
 const boxes=()=>{const a=window.__deep().filter(e=>e.id==='textbox'&&shown(e)&&hostOf(e)); return {t:a.find(e=>/^Titre/.test(e.getAttribute('aria-label')||'')), d:a.find(e=>/^Description/.test(e.getAttribute('aria-label')||''))};};
 const dlgBtn=(label)=>window.__deep().find(e=>e.tagName==='YTCP-BUTTON'&&shown(e)&&(e.innerText||'').trim()===label&&hostOf(e));
 const closeDlg=async()=>{ const x=window.__deep().find(e=>shown(e)&&e.tagName==='YTCP-ICON-BUTTON'&&/Fermer|Close|Annuler/.test(e.getAttribute('aria-label')||'')&&hostOf(e)); if(x){x.click(); await sleep(900); const cd=window.__deep().find(e=>shown(e)&&e.tagName==='YTCP-CONFIRMATION-DIALOG'); if(cd){ const ig=window.__deep(cd).find(e=>e.tagName==='YTCP-BUTTON'&&/Ignorer/.test((e.innerText||'').trim())); if(ig) ig.click(); else { const c=window.__deep(cd).find(e=>e.id==='cancel-button'); c&&c.click(); } await sleep(800);} } };
 const put=async(box,text)=>{ box.focus(); const r=document.createRange(); r.selectNodeContents(box); const s=getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand('insertText',false,text); await sleep(250); return box.innerText.replace(/\n$/,'')===text; };
 const pdOpen=()=>window.__deep().filter(e=>e.tagName==='YTGN-LANGUAGE-DIALOG').map(d=>window.__deep(d).find(e=>e.tagName==='TP-YT-PAPER-DIALOG')).some(p=>p&&p.getAttribute('aria-hidden')!=='true'&&getComputedStyle(p).display!=='none');
 return {sleep,W,shown,hostOf,boxes,dlgBtn,closeDlg,put,pdOpen};
};
window.__runEdit=async(names,fn)=>{
 const {sleep,W,boxes,dlgBtn,closeDlg,put,hostOf,pdOpen}=window.__lsHelpers();
 const P=window.__eprog={done:[],skip:[],fail:[],cur:null,finished:false,out:{}};
 for(const name of names){
  if(window.__stopEdit) break;
  P.cur=name;
  try{
   const row=window.__rows().find(r=>r.name===name); if(!row) throw new Error('norow');
   row.btn.click();
   const b=await W(()=>{const x=boxes(); return x.t&&x.d&&pdOpen()?x:null;},12000); if(!b) throw new Error('nobox');
   const hd=hostOf(b.t); if(!(hd.innerText||'').trim().startsWith(name)) throw new Error('wrongdlg');
   const t=b.t.innerText.replace(/\n$/,''), d=b.d.innerText.replace(/\n$/,'');
   P.out[name]={t,d};
   const r=fn(name,t,d);
   if(!r){ P.skip.push(name); await closeDlg(); await W(()=>!pdOpen(),8000); await sleep(300); continue; }
   let ok1=true, ok2=true;
   if(r.t!==t) ok1=await put(b.t,r.t);
   if(r.d!==d) ok2=await put(b.d,r.d);
   if(!ok1||!ok2) throw new Error('mismatch'+ok1+ok2);
   await sleep(300);
   const upd=dlgBtn('Mettre à jour'); if(!upd||upd.hasAttribute('disabled')) throw new Error('noupd');
   upd.click();
   const closed=await W(()=>!pdOpen(),12000); if(!closed) throw new Error('notclosed');
   await sleep(600);
   P.done.push(name);
  }catch(err){ P.fail.push(name+':'+err.message); await closeDlg(); await sleep(1000); }
 }
 P.cur=null; P.finished=true; return P;
};
window.__stopEdit=false;
