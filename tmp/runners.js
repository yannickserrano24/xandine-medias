// Studio, page Langues : titre + description traduits. Données : window.__FL.langs[code] = {titre, description}.
window.__NAMES={fr:'Français',en:'Anglais',de:'Allemand',ar:'Arabe',hy:'Arménien',az:'Azerbaïdjanais',eu:'Basque',my:'Birman',be:'Biélorusse',br:'Breton',bg:'Bulgare',ca:'Catalan',zh:'Chinois',co:'Corse',ko:'Coréen',hr:'Croate',da:'Danois',es:'Espagnol',gl:'Galicien',cy:'Gallois',gd:'Gaélique écossais',el:'Grec',ka:'Géorgien',hi:'Hindi',hu:'Hongrois',iw:'Hébreu',id:'Indonésien',ga:'Irlandais',it:'Italien',ja:'Japonais',lv:'Letton',lt:'Lituanien',no:'Norvégien',nl:'Néerlandais',oc:'Occitan',fa:'Persan',pl:'Polonais',pt:'Portugais',ro:'Roumain',ru:'Russe',sr:'Serbe',scn:'Sicilien',sv:'Suédois',th:'Thaï',tr:'Turc',uk:'Ukrainien',vi:'Vietnamien',yi:'Yiddish'};
window.__runMeta=async(codes)=>{
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const W=async(fn,ms=15000)=>{const t0=Date.now(); while(Date.now()-t0<ms){const v=fn(); if(v) return v; await sleep(250);} return null;};
 const shown=e=>{ if(!e) return false; const q=e.getBoundingClientRect(); return q.width>0&&q.height>0; };
 const hostOf=t=>{let p=t; for(let i=0;i<60&&p;i++){ p=p.parentElement||(p.getRootNode&&p.getRootNode().host); if(p&&p.tagName==='YTGN-LANGUAGE-DIALOG') return p; } return null;};
 const boxes=()=>{const a=window.__deep().filter(e=>e.id==='textbox'&&shown(e)&&hostOf(e)); return {t:a.find(e=>/^Titre/.test(e.getAttribute('aria-label')||'')), d:a.find(e=>/^Description/.test(e.getAttribute('aria-label')||''))};};
 const dlgBtn=(label)=>window.__deep().find(e=>e.tagName==='YTCP-BUTTON'&&shown(e)&&(e.innerText||'').trim()===label&&hostOf(e));
 const closeDlg=async()=>{ const x=window.__deep().find(e=>shown(e)&&e.tagName==='YTCP-ICON-BUTTON'&&/Fermer|Close|Annuler/.test(e.getAttribute('aria-label')||'')&&hostOf(e)); if(x){x.click(); await sleep(900); const cd=window.__deep().find(e=>shown(e)&&e.tagName==='YTCP-CONFIRMATION-DIALOG'); if(cd){ const b=window.__deep(cd).find(e=>e.id==='confirm-button'||/Supprimer|Ignorer|Quitter/.test((e.innerText||'').trim())); /* on n'utilise que « Ignorer les modifications » si présent */ const ig=window.__deep(cd).find(e=>e.tagName==='YTCP-BUTTON'&&/Ignorer/.test((e.innerText||'').trim())); if(ig) ig.click(); else { const c=window.__deep(cd).find(e=>e.id==='cancel-button'); c&&c.click(); } await sleep(800);} } };
 const put=async(box,text)=>{ box.focus(); const r=document.createRange(); r.selectNodeContents(box); const s=getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand('insertText',false,text); await sleep(250); return box.innerText.replace(/\n$/,'')===text; };
 const P=window.__mprog={done:[],fail:[],cur:null,start:Date.now(),finished:false};
 for(const c of codes){
  if(window.__stopMeta) break;
  P.cur=c; const name=window.__NAMES[c]; const D=window.__FL.langs[c];
  try{
   if(!D) throw new Error('nodata');
   let b=boxes();
   if(!b.t){
    const row=window.__rows().find(r=>{const n=r.name.toLowerCase(),m=name.toLowerCase(); return n===m||n.startsWith(m+' (');});
    if(row){ if(/publié/i.test(row.cells[3]||'')){ P.done.push(c+':deja'); continue; } row.btn.click(); }
    else { const add=window.__deep().find(e=>e.id==='add-translations-button'&&shown(e)); if(!add) throw new Error('noadd'); add.click(); const it=await W(()=>window.__deep().find(e=>e.tagName==='TP-YT-PAPER-ITEM'&&shown(e)&&(e.innerText||'').trim()===name),6000); if(!it) throw new Error('noitem'); it.click(); }
    b=await W(()=>{const x=boxes(); return x.t&&x.d?x:null;},10000); if(!b) throw new Error('nobox');
   }
   const hd=hostOf(b.t); if(!(hd.innerText||'').trim().startsWith(name)) throw new Error('wrongdlg:'+(hd.innerText||'').trim().slice(0,20));
   const ok1=await put(b.t,D.titre); const ok2=await put(b.d,D.description);
   if(!ok1||!ok2) throw new Error('mismatch '+ok1+ok2);
   const upd=dlgBtn('Mettre à jour'); if(!upd||upd.hasAttribute('disabled')) throw new Error('noupd');
   upd.click();
   const closed=await W(()=>!boxes().t,10000); if(!closed) throw new Error('notclosed');
   await sleep(700);
   P.done.push(c);
  }catch(err){ P.fail.push(c+':'+err.message); await closeDlg(); await sleep(800); }
 }
 P.cur=null; P.finished=true; P.end=Date.now(); return P;
};
window.__stopMeta=false;
// Studio, page Langues : sous-titres seulement (titres et descriptions déjà publiés). Données : window.__SUBS = {code: texte SRT}.
// Le panneau du navigateur doit être affiché. S'arrête si YouTube demande de confirmer l'identité.
window.__deep=(root=document,acc=[])=>{root.querySelectorAll('*').forEach(e=>{acc.push(e); if(e.shadowRoot) window.__deep(e.shadowRoot,acc)}); return acc};
if(!window.__origClick){ window.__origClick=HTMLInputElement.prototype.click; HTMLInputElement.prototype.click=function(){ if(this.type==='file'){ window.__fileInput=this; return; } return window.__origClick.call(this); }; }
window.__NAMES={la:'Latin',fr:'Français',en:'Anglais',de:'Allemand',ar:'Arabe',hy:'Arménien',az:'Azerbaïdjanais',eu:'Basque',my:'Birman',be:'Biélorusse',br:'Breton',bg:'Bulgare',ca:'Catalan',zh:'Chinois',co:'Corse',ko:'Coréen',hr:'Croate',da:'Danois',es:'Espagnol',gl:'Galicien',cy:'Gallois',gd:'Gaélique écossais',el:'Grec',ka:'Géorgien',hi:'Hindi',hu:'Hongrois',iw:'Hébreu',id:'Indonésien',ga:'Irlandais',it:'Italien',ja:'Japonais',lv:'Letton',lt:'Lituanien',no:'Norvégien',nl:'Néerlandais',oc:'Occitan',fa:'Persan',pl:'Polonais',pt:'Portugais',ro:'Roumain',ru:'Russe',sr:'Serbe',scn:'Sicilien',sv:'Suédois',th:'Thaï',tr:'Turc',uk:'Ukrainien',vi:'Vietnamien',yi:'Yiddish'};
window.__rows=()=>window.__deep().filter(e=>e.tagName==='YTGN-VIDEO-TRANSLATION-ROW').map(r=>{const b=window.__deep(r).find(e=>e.tagName==='BUTTON'); const tds=[...window.__deep(r)].filter(e=>e.tagName==='TD').map(t=>(t.innerText||'').trim().replace(/\s+/g,' ')); return {el:r, btn:b, name:b?(b.textContent||'').trim():'', cells:tds};});
window.__runSubs=async(slug,codes)=>{
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const W=async(fn,ms=15000)=>{const t0=Date.now(); while(Date.now()-t0<ms){const v=fn(); if(v) return v; await sleep(300);} return null;};
 const vis=e=>e&&e.offsetParent!==null; const shown=e=>{ if(!e) return false; const q=e.getBoundingClientRect(); return q.width>0&&q.height>0; };
 const auth=()=>window.__deep().some(e=>vis(e)&&e.tagName==='YTCP-AUTH-CONFIRMATION-DIALOG');
 const P=window.__prog={slug,done:[],fail:[],cur:null,start:Date.now(),finished:false};
 const closeAll=async()=>{ for(let k=0;k<4;k++){ const dlgs=window.__deep().filter(e=>shown(e)&&/^(YTGN-LANGUAGE-DIALOG|YTVE-CAPTIONS-EDITOR-MODAL|YTVE-CAPTIONS-EDITOR-UPLOAD-DIALOG|TP-YT-PAPER-DIALOG)$/.test(e.tagName)); let x=null; for(const d of dlgs.reverse()){ x=window.__deep(d).find(e=>shown(e)&&e.tagName==='YTCP-ICON-BUTTON'&&/Fermer|Close|Annuler/.test(e.getAttribute('aria-label')||'')); if(x) break; } if(!x) x=window.__deep().find(e=>shown(e)&&e.tagName==='YTCP-ICON-BUTTON'&&/Fermer|Close/.test(e.getAttribute('aria-label')||'')); if(!x) break; x.click(); await sleep(1200); const cd=window.__deep().find(e=>shown(e)&&e.tagName==='YTCP-CONFIRMATION-DIALOG'); if(cd){ const b=window.__deep(cd).find(e=>e.id==='cancel-button'); b&&b.click(); await sleep(1000);} } };
 for(const c of codes){
  if(window.__stop) break;
  if(auth()){ P.fail.push('AUTH'); window.__stop=true; break; }
  P.cur=c; const name=window.__NAMES[c]; const srt=window.__SUBS[c];
  try{
   if(!srt) throw new Error('no srt');
   await sleep(1000);
   let row=window.__rows().find(r=>{const n=r.name.toLowerCase(),m=name.toLowerCase(); return n===m||n.startsWith(m+' (');});
   if(!row){
     const add=window.__deep().find(e=>e.id==='add-translations-button'&&shown(e)); if(!add) throw new Error('noadd');
     add.click();
     const it=await W(()=>window.__deep().find(e=>e.tagName==='TP-YT-PAPER-ITEM'&&shown(e)&&(e.innerText||'').trim()===name),6000);
     if(!it) throw new Error('noitem'); it.click();
     await W(()=>{const a=window.__deep().filter(e=>e.tagName==='YTGN-LANGUAGE-DIALOG'); return a.some(d=>window.__deep(d).some(x=>x.id==='language-details-text-button-subtitles'&&shown(x)));},10000);
     row={btn:null,cells:[]};
   }
   if(row&&/publié/i.test(row.cells[2]||'')&&c!=='ko'){ P.done.push(c+':deja'); continue; }
   if(row.btn) row.btn.click();
   let sb=await W(()=>{const a=window.__deep().filter(e=>e.tagName==='YTGN-LANGUAGE-DIALOG'); for(const d of a){const x=window.__deep(d).find(e=>e.id==='language-details-text-button-subtitles'&&shown(e)); if(x) return x;} return null;},10000);
   if(!sb) throw new Error('subs btn');
   sb.click();
   const conf=await W(()=>window.__deep().find(e=>vis(e)&&e.tagName==='YTCP-CONFIRMATION-DIALOG'),2500); if(conf){ const cb=window.__deep(conf).find(e=>e.id==='confirm-button'); cb&&cb.click(); await sleep(1500);}
   const up=await W(()=>{const a=window.__deep().filter(e=>vis(e)&&(e.innerText||'').trim()==='Téléverser un fichier'); return a[a.length-1];},35000);
   if(!up) throw new Error(auth()?'AUTH':'editor');
   up.click();
   const rad=await W(()=>window.__deep().find(e=>vis(e)&&e.tagName==='TP-YT-PAPER-RADIO-BUTTON'&&e.getAttribute('name')==='with-timing'));
   if(!rad) throw new Error('radio'); rad.click(); await sleep(300);
   const ud=window.__deep().find(e=>vis(e)&&e.tagName==='YTVE-CAPTIONS-EDITOR-UPLOAD-DIALOG');
   window.__fileInput=null; window.__deep(ud).find(e=>e.tagName==='YTCP-BUTTON'&&(e.innerText||'').trim()==='Continuer').click();
   const fi=await W(()=>window.__fileInput,8000); if(!fi) throw new Error('fileinput');
   const dt=new DataTransfer(); dt.items.add(new File([srt],slug+'-'+c+'.srt',{type:'application/x-subrip'})); fi.files=dt.files; fi.dispatchEvent(new Event('change',{bubbles:true}));
   await sleep(2500);
   const pub=await W(()=>{const a=window.__deep().filter(e=>vis(e)&&e.tagName==='YTCP-BUTTON'&&(e.innerText||'').trim()==='Publier'&&!e.hasAttribute('disabled')); return a[a.length-1];},15000);
   if(!pub) throw new Error('publish');
   pub.click();
   const ok2=await W(()=>window.__deep().some(e=>vis(e)&&/SNACKBAR|TOAST/.test(e.tagName)&&/Sous-titres.*publiés/.test(e.innerText||'')),15000);
   if(auth()) throw new Error('AUTH');
   await W(()=>!window.__deep().some(e=>vis(e)&&/^(YTVE-CAPTIONS-EDITOR-MODAL|YTGN-LANGUAGE-DIALOG)$/.test(e.tagName)),10000);
   await closeAll(); await sleep(1200);
   P.done.push(c+(ok2?'':':?'));
  }catch(err){
   P.fail.push(c+':'+err.message);
   if(/AUTH|editor/.test(err.message)){ window.__stop=true; break; }
   await closeAll(); document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true})); await sleep(1500);
  }
 }
 P.cur=null; P.finished=true; P.end=Date.now();
};
window.__stop=false;
