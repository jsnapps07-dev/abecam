(() => {
'use strict';
/* ---------- icons ---------- */
const I = {
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.6c2.6.2 4.4 2 5 5.4"/></svg>',
  map:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  coin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><ellipse cx="12" cy="6.5" rx="7.5" ry="3"/><path d="M4.5 6.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5M4.5 11.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  flag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
  gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h0a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v0a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h9"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/></svg>',
  bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9zM10 20a2 2 0 0 0 4 0"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.6c0 5.7-7.5 10.3-7.5 10.3z"/></svg>',
  print:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9V3h10v6M7 18H5a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-2"/><rect x="7" y="14" width="10" height="7" rx="1"/></svg>',
  dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12M6 11l6 6 6-6M4 20h16"/></svg>',
};
const ALL_VIEWS = [
  ['tableau','Tableau de bord','home'],['membres','Membres','users'],['villages','Villages','map'],
  ['cotisations','Cotisations','coin'],['reunions','Réunions','cal'],['assistance','Assistance','heart'],['paiement','Payer','phone'],['suivi','Suivi','bell'],['qualite','Contrôle','flag'],['parametres','Paramètres','gear']
];
const ROLE_VIEWS = {
  admin:['tableau','membres','villages','cotisations','reunions','assistance','paiement','suivi','qualite','parametres'],
  tresorier:['tableau','membres','villages','cotisations','reunions','assistance','paiement','suivi','qualite','parametres'],
  responsable:['tableau','membres','villages','cotisations','reunions','assistance','paiement','suivi','parametres'],
  membre:['membres','villages','reunions','assistance','paiement','parametres']
};
const ROLE_LABEL = {admin:'Administrateur',tresorier:'Trésorier',responsable:'Responsable de village',membre:'Membre'};
const MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const OPS = [['orange','Orange'],['mtn','MTN'],['moov','Moov']];
const ATYPES = {mariage:['Mariage','gold'],naissance:['Naissance','ok'],hospitalisation:['Hospitalisation','warn'],deces:['Décès','bad']};

/* ---------- state ---------- */
const S = {
  user:null, profile:null, role:null, myVillage:null, db:null, unsub:[],
  ready:{membres:false,villages:false,cotis:false,reunions:false,alertes:false,config:false,assistances:false,paiements:false,mm:false},
  membres:new Map(), villages:[], cotis:new Map(), reunions:[], alertes:[], assistances:[], paiements:new Map(), mm:[], config:{nom:'ABECAM',mensuelle:2000,devise:'FCFA',indicatif:'225'}, comptes:[], suiviVillage:'',
  photoUrls:new Map(), view:'tableau', mois:new Date().toISOString().slice(0,7), q:'', fVillage:'', fStatut:'', fOp:'', cotVillage:'',
};
const resetData = () => { Object.assign(S,{ready:{membres:false,villages:false,cotis:false,reunions:false,alertes:false,config:false,assistances:false,paiements:false,mm:false},
  membres:new Map(),villages:[],cotis:new Map(),reunions:[],alertes:[],assistances:[],paiements:new Map(),mm:[],photoUrls:new Map()}); };

/* ---------- permissions (le serveur les applique aussi : RLS) ---------- */
const can = {
  member:()=>S.role==='admin'||S.role==='tresorier',
  village:()=>S.role==='admin',
  meet:()=>S.role==='admin'||S.role==='responsable',
  cot:m=>S.role==='admin'||S.role==='tresorier'||(S.role==='responsable'&&!!m.village&&m.village===S.myVillage),
  qualite:()=>S.role==='admin'||S.role==='tresorier',
  assistance:()=>S.role==='admin'||S.role==='tresorier',
  seeAssAll:()=>S.role==='admin'||S.role==='tresorier',
  config:()=>S.role==='admin',
};
const views = () => ALL_VIEWS.filter(v=>(ROLE_VIEWS[S.role]||[]).includes(v[0]));

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fr = new Intl.NumberFormat('fr-FR');
const money = n => fr.format(Math.round(n||0)).replace(/[  ]/g,' ') + ' ' + (S.config.devise||'FCFA');
const moisLabel = m => { const [y,mm]=m.split('-'); return MOIS[+mm-1]+' '+y; };
const addMonth = (m,d) => { const [y,mm]=m.split('-').map(Number); const t=new Date(y,mm-1+d,1); return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0'); };
const fullName = m => (m.civilite? m.civilite+' ':'') + m.nom;
const village = id => S.villages.find(v=>v.id===id);
const vName = id => village(id)?.nom || '—';
const actifs = () => [...S.membres.values()].filter(m=>m.statut!=='inactif');
const membresOf = vid => actifs().filter(m=>m.village===vid).sort((a,b)=>(a.ordre??999)-(b.ordre??999)||a.nom.localeCompare(b.nom));
const phones = m => OPS.filter(([k])=>m[k]).map(([k,l])=>({op:k,label:l,num:m[k]}));
const telHTML = (p,copy=true) => `<span class="tel" title="${p.label}"><i class="op ${p.op}"></i>${esc(p.num)}${copy?`<button class="copy" data-copy="${esc(p.num)}" aria-label="Copier le numéro ${esc(p.num)}">${I.copy}</button>`:''}</span>`;
const nameHTML = m => `${m.civilite?`<span class="civ">${esc(m.civilite)}</span>`:''}<span class="name">${esc(m.nom)}</span>`;
const initials = m => (m.nom||'?').replace(/[^A-Za-zÀ-ÿ' ]/g,'').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const photoURL = m => (m.photo && S.photoUrls.get(m.photo)) || '';
const avHTML = (m,cls='') => { const u=photoURL(m); return `<span class="av ${cls}" aria-hidden="true">${u?`<img src="${esc(u)}" alt="" loading="lazy">`:esc(initials(m))}</span>`; };
const loaded = () => Object.values(S.ready).every(Boolean);
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.hidden=false; clearTimeout(toast._t); toast._t=setTimeout(()=>t.hidden=true,3200); }
function cotOf(mid){ return S.cotis.get(mid) || {mensuelle:0,exceptionnelle:0}; }
function statutCot(m){
  const c=cotOf(m.id), due=+S.config.mensuelle||0;
  if (!c.mensuelle) return ['Impayé','bad'];
  if (due && c.mensuelle<due) return ['Partiel','warn'];
  return ['À jour','ok'];
}
async function guard(fn, okMsg){
  try{ await fn(); if(okMsg) toast(okMsg); return true; }
  catch(e){
    if(e && e.code==='denied') toast('Action non autorisée avec votre rôle.');
    else if(e && e.code==='auth') toast('Session expirée. Reconnectez-vous.');
    else if(e && e.code==='23505') toast('Cette référence de transaction a déjà été déclarée.');
    else if(e && e.code==='msg') toast(e.message||'Action refusée.');
    else if(e && e.code==='P0001') toast(e.message||'Action refusée.');
    else if(e && /23503/.test(e.code||'')) toast('Impossible : cet élément est utilisé ailleurs.');
    else toast('Enregistrement impossible pour le moment. Réessayez.');
    return false;
  }
}

/* ---------- écrans de connexion ---------- */
const authBox = (inner) => `<div class="auth-card"><div class="brand"><div class="brand-mark">AB</div><div><b style="color:var(--ink)">ABECAM</b><small>Gestion des membres</small></div></div>${inner}</div>`;
function showAuth(mode, msg){
  $('#app').hidden=true; const a=$('#auth'); a.hidden=false;
  const note = msg ? `<div class="auth-msg ${msg.kind||''}" role="status">${esc(msg.text)}</div>` : '';
  if(mode==='login') a.innerHTML=authBox(`<form id="fLogin" autocomplete="on">${note}
    <div class="field"><label for="aMail">Adresse e-mail</label><input id="aMail" class="input" type="email" autocomplete="username" required></div>
    <div class="field"><label for="aPw">Mot de passe</label><input id="aPw" class="input" type="password" autocomplete="current-password" required></div>
    <button class="btn primary" type="submit" style="justify-content:center">Se connecter</button>
    <button class="linkbtn" type="button" id="aForgot">Mot de passe oublié ?</button></form>`);
  if(mode==='forgot') a.innerHTML=authBox(`<form id="fForgot">${note}<p class="muted" style="margin:0">Saisissez votre e-mail : vous recevrez un lien pour choisir un nouveau mot de passe.</p>
    <div class="field"><label for="aMail">Adresse e-mail</label><input id="aMail" class="input" type="email" required></div>
    <button class="btn primary" type="submit" style="justify-content:center">Envoyer le lien</button>
    <button class="linkbtn" type="button" id="aBack">Retour</button></form>`);
  if(mode==='setpw') a.innerHTML=authBox(`<form id="fSetPw">${note}<p class="muted" style="margin:0">Choisissez votre mot de passe (8 caractères minimum).</p>
    <div class="field"><label for="aPw">Nouveau mot de passe</label><input id="aPw" class="input" type="password" autocomplete="new-password" minlength="8" required></div>
    <div class="field"><label for="aPw2">Confirmer</label><input id="aPw2" class="input" type="password" autocomplete="new-password" minlength="8" required></div>
    <button class="btn primary" type="submit" style="justify-content:center">Enregistrer</button></form>`);
  if(mode==='noprofile') a.innerHTML=authBox(`<div class="auth-msg">Votre compte (<b>${esc(S.user?.email||'')}</b>) est bien connecté, mais aucun accès à ABECAM ne lui a encore été attribué.</div>
    <p class="muted" style="margin:0">Demandez à l’administrateur de vous donner un rôle, puis revenez ici.</p>
    <button class="btn" id="aRetry" style="justify-content:center">Réessayer</button><button class="linkbtn" id="aOut">Se déconnecter</button>`);
  const f=a.querySelector('input'); f&&f.focus();
}
document.addEventListener('submit', async e=>{
  const id=e.target.id; if(!['fLogin','fForgot','fSetPw'].includes(id)) return; e.preventDefault();
  const btn=e.target.querySelector('button[type=submit]'); btn.disabled=true;
  try{
    if(id==='fLogin'){ await AB.auth.signIn($('#aMail').value.trim(), $('#aPw').value); }
    if(id==='fForgot'){ await AB.auth.reset($('#aMail').value.trim()); showAuth('login',{kind:'ok',text:'Si cette adresse existe, un e-mail vient d’être envoyé.'}); return; }
    if(id==='fSetPw'){
      if($('#aPw').value!==$('#aPw2').value){ showAuth('setpw',{kind:'err',text:'Les deux mots de passe ne correspondent pas.'}); return; }
      await AB.auth.setPassword($('#aPw').value); AB.needsPassword=false; history.replaceState(null,'',location.pathname); await enter();
    }
  }catch(err){
    const m=/Invalid login/i.test(err.message||'')?'E-mail ou mot de passe incorrect.':/weak|short|at least/i.test(err.message||'')?'Mot de passe trop faible.':'Opération impossible. Réessayez.';
    showAuth(id==='fSetPw'?'setpw':id==='fForgot'?'forgot':'login',{kind:'err',text:m});
  }
});
document.addEventListener('click', e=>{
  const id=e.target.id;
  if(id==='aForgot') showAuth('forgot'); if(id==='aBack') showAuth('login');
  if(id==='aOut') AB.auth.signOut(); if(id==='aRetry') enter();
});

/* ---------- nav ---------- */
function renderNav(){
  const openAlerts = can.qualite()? S.alertes.filter(a=>!a.resolu).length : 0;
  $('#nav').innerHTML = views().map(([k,l,ic])=>{
    let c='';
    if(k==='membres') c=`<span class="count">${actifs().length}</span>`;
    if(k==='paiement' && canDecide()){ const pn=S.mm.filter(x=>x.statut==='en_attente').length; if(pn) c=`<span class="count alert">${pn}</span>`; }
    if(k==='qualite' && openAlerts) c=`<span class="count alert">${openAlerts}</span>`;
    return `<button data-v="${k}" aria-current="${S.view===k}">${I[ic]}<span>${l}</span>${c}</button>`;
  }).join('');
  $('#assoName').textContent = S.config.nom || 'ABECAM';
  $('#mName').textContent = S.config.nom || 'ABECAM';
  const b=$('#mBadge'); b.hidden=!openAlerts; b.textContent=openAlerts;
  document.querySelectorAll('.mbar button[data-v]').forEach(x=>{ x.hidden=!(ROLE_VIEWS[S.role]||[]).includes(x.dataset.v); x.setAttribute('aria-current',S.view===x.dataset.v); });
  const fab=$('#fab'), fa={membres:can.member()&&['newMember','Nouveau membre'],reunions:can.meet()&&['newMeet','Nouvelle réunion'],assistance:can.assistance()&&['newAss','Nouvelle assistance']}[S.view];
  fab.hidden=!fa; if(fa){ fab.dataset.act=fa[0]; fab.setAttribute('aria-label',fa[1]); fab.innerHTML=I.plus; }
}
function go(v){ S.view=v; try{localStorage.setItem('abecam.view',v)}catch(x){} render(true); window.scrollTo(0,0); }
document.querySelector('.mbar').addEventListener('click', e=>{ const b=e.target.closest('button[data-v]'); if(b) go(b.dataset.v); });
$('#nav').addEventListener('click', e=>{ const b=e.target.closest('button[data-v]'); if(b){ go(b.dataset.v); $('#main').focus({preventScroll:true}); } });

/* ---------- render scheduling (don't clobber typing) ---------- */
let pending=false;
function render(force){
  if(!S.role) return;
  const ae=document.activeElement;
  if(!force && ae && $('#main').contains(ae) && /INPUT|TEXTAREA|SELECT/.test(ae.tagName)){ pending=true; return; }
  pending=false;
  if(!(ROLE_VIEWS[S.role]||[]).includes(S.view)) S.view = ROLE_VIEWS[S.role][0];
  renderNav();
  const fn = {tableau:vTableau,membres:vMembres,villages:vVillages,cotisations:vCotisations,reunions:vReunions,assistance:vAssistance,paiement:vPaiement,suivi:vSuivi,qualite:vQualite,parametres:vParametres}[S.view];
  $('#main').innerHTML = fn();
  afterRender();
}
document.addEventListener('focusout', ()=>setTimeout(()=>{ if(pending) render(); },50));

function head(eyebrow,title,actions=''){
  return `<div class="head"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1></div><div class="row">${actions}</div></div>`;
}
function emptyDb(){ return `<div class="panel"><div class="panel-b grid">${'<div class="skel"></div>'.repeat(6)}</div></div>`; }

/* ---------- carte des villages ---------- */
const REFS=[{nom:'Agboville',lat:5.92834,lon:-4.21145},{nom:'Grand-Morié',lat:5.97757,lon:-4.13955}];
const INSET={"d": "M135.7,138.9 131.8,139.2 135.7,138.9ZM15.1,13.9 17.6,13.4 21.0,9.5 25.6,7.5 27.2,7.1 29.2,9.5 30.5,11.5 36.9,12.9 39.0,14.4 40.2,13.6 39.6,11.7 40.7,9.5 43.5,9.1 47.0,9.3 47.0,5.3 47.4,2.2 50.1,3.4 53.6,4.1 53.4,1.9 54.1,0.9 57.6,0.0 58.4,3.1 58.7,6.2 59.3,8.8 58.1,11.0 59.2,12.2 63.2,13.1 65.5,11.2 66.6,9.2 71.6,7.2 75.8,7.4 79.2,10.2 84.3,10.7 87.4,14.8 89.4,19.7 93.2,21.9 97.9,25.1 101.4,25.9 105.1,26.8 108.8,23.4 116.2,20.6 123.6,19.9 130.8,20.9 134.0,21.7 136.8,24.9 139.2,27.6 141.0,30.3 143.6,32.2 145.4,30.9 145.1,34.1 145.9,35.8 144.2,40.1 145.5,42.2 147.1,46.8 147.8,48.4 150.0,62.4 148.1,63.6 147.3,64.6 147.4,66.4 143.1,69.3 142.0,72.1 140.4,75.5 138.3,85.9 137.6,88.4 133.7,93.9 132.3,98.7 131.8,101.1 132.4,106.3 135.3,115.1 137.2,122.3 138.6,125.3 142.3,126.7 143.9,131.3 143.1,133.9 142.9,137.5 140.4,138.4 137.4,138.8 136.3,138.2 134.1,133.5 132.0,133.8 129.4,138.8 113.7,134.8 104.5,134.6 98.3,136.2 111.7,135.7 97.0,137.8 89.4,138.4 81.7,136.9 79.7,138.3 86.0,138.1 74.8,139.9 62.6,143.2 43.2,150.2 38.0,153.4 29.0,157.6 25.3,157.3 24.9,146.5 25.4,141.9 26.8,139.4 27.5,136.2 28.9,130.2 29.6,128.4 28.3,121.2 27.6,121.1 23.7,119.5 19.8,117.9 19.0,115.4 17.5,111.4 13.1,109.8 9.8,110.1 6.4,108.6 3.7,105.8 1.5,105.7 0.0,104.7 6.6,97.3 6.8,94.4 7.5,90.6 4.1,79.6 2.8,78.6 6.2,77.8 9.7,77.8 12.0,72.0 13.0,68.0 14.6,65.7 13.6,63.4 11.3,63.1 8.5,61.3 8.9,56.3 10.7,55.4 15.9,55.8 19.1,56.0 21.3,58.3 22.7,57.4 21.7,51.7 16.0,48.1 16.3,43.3 20.3,40.8 18.8,39.0 17.3,35.1 15.8,32.8 12.7,32.1 11.3,26.0 11.0,18.6 12.9,16.3 15.1,13.9Z", "W": 150, "H": 158.2, "ax": 109.6, "ay": 117.3, "abx": 113.1, "aby": 133.7};
const PREC={verifiee:['Position relevée','ok'],approx:['Position approchée','warn'],a_confirmer:['À confirmer sur place','bad']};
const gl=(v,ax)=>String(+Math.abs(v).toFixed(2)).replace('.',',')+'° '+(ax==='lat'?'N':'O');
const fmtDeg=(v,ax)=>Math.abs(v).toFixed(4).replace('.',',')+'° '+(ax==='lat'?(v>=0?'N':'S'):(v>=0?'E':'O'));
function mapPanel(){
  const vs=S.villages.filter(v=>typeof v.lat==='number'&&typeof v.lon==='number');
  if(!vs.length) return `<section class="panel" style="margin-bottom:18px"><div class="empty"><h2>Carte des villages</h2><p>Aucune position enregistrée pour le moment.</p></div></section>`;
  if(!S.mapSel || !vs.some(v=>v.id===S.mapSel)) S.mapSel=vs[0].id;
  const pts=[...vs,...REFS];
  let la0=Math.min(...pts.map(p=>p.lat)), la1=Math.max(...pts.map(p=>p.lat)), lo0=Math.min(...pts.map(p=>p.lon)), lo1=Math.max(...pts.map(p=>p.lon));
  const pad=.022; la0-=pad; la1+=pad; lo0-=pad*1.6; lo1+=pad*1.6;
  const k=Math.cos((la0+la1)/2*Math.PI/180), W=matchMedia('(max-width:760px)').matches?440:760, sc=W/((lo1-lo0)*k), H=Math.round((la1-la0)*sc);
  const X=lon=>(lon-lo0)*k*sc, Y=lat=>(la1-lat)*sc;
  let g='';
  const step=.05;
  for(let a=Math.ceil(lo0/step)*step;a<lo1;a+=step){ const x=X(a).toFixed(1); g+=`<line class="m-grid" x1="${x}" y1="0" x2="${x}" y2="${H}"/><text class="m-glab" x="${+x+4}" y="${H-8}">${gl(a,'lon')}</text>`; }
  for(let a=Math.ceil(la0/step)*step;a<la1;a+=step){ const y=Y(a).toFixed(1); g+=`<line class="m-grid" x1="0" y1="${y}" x2="${W}" y2="${y}"/><text class="m-glab" x="6" y="${+y-5}">${gl(a,'lat')}</text>`; }
  const byC={}; vs.forEach(v=>(byC[v.couple]=byC[v.couple]||[]).push(v));
  const lines=Object.values(byC).filter(a=>a.length===2).map(([a,b])=>`<line class="m-couple" x1="${X(a.lon)}" y1="${Y(a.lat)}" x2="${X(b.lon)}" y2="${Y(b.lat)}"/>`).join('');
  const refs=REFS.map(r=>`<rect class="m-ref" x="${X(r.lon)-5}" y="${Y(r.lat)-5}" width="10" height="10" rx="2"/><text class="m-reflab" x="${X(r.lon)+10}" y="${Y(r.lat)+4}">${r.nom}</text>`).join('');
  const side0={}; [...vs].sort((a,b)=>b.lat-a.lat).forEach((v,i,arr)=>{ let right=X(v.lon)<W-130;
    for(const u of arr.slice(0,i)){ if(Math.abs(Y(u.lat)-Y(v.lat))<30 && Math.abs(X(u.lon)-X(v.lon))<90 && side0[u.id]===right) right=!right; }
    side0[v.id]=right; });
  const pins=vs.map(v=>{ const n=membresOf(v.id).length, r=11+Math.sqrt(n)*1.6, x=X(v.lon), y=Y(v.lat), sel=v.id===S.mapSel;
    const right = side0[v.id];
    return `<g>${v.precision&&v.precision!=='verifiee'?`<circle class="m-halo" cx="${x}" cy="${y}" r="${r+6}"/>`:''}
      <circle class="m-pin ${sel?'sel':''}" cx="${x}" cy="${y}" r="${sel?r+2:r}"/><text class="m-pin-n" x="${x}" y="${y+4}">${n}</text>
      <text class="m-lab" x="${right?x+r+6:x-r-6}" y="${y+5}" text-anchor="${right?'start':'end'}">${esc(v.nom)}</text>
      <circle class="m-hit" cx="${x}" cy="${y}" r="${r+8}" data-pin="${v.id}" tabindex="0" role="button" aria-label="Village ${esc(v.nom)}, ${n} membres"/></g>`; }).join('');
  const kmPx=sc/111.32, sx=W-24-5*kmPx, sy=24;
  const scale=`<path class="m-scale" d="M${sx},${sy} v6 h${5*kmPx} v-6"/><text class="m-scalelab" x="${sx+5*kmPx/2}" y="${sy-5}" text-anchor="middle">5 km</text>`;
  const v=village(S.mapSel), ms=membresOf(v.id), resp=v.responsable&&S.membres.get(v.responsable), [pl,pc]=PREC[v.precision]||PREC.approx;
  const q=v.lat+','+v.lon;
  const side=`<div class="mapside">
    <div class="row" style="justify-content:space-between;align-items:flex-start"><div><div class="eyebrow">Fiche ${v.couple}</div><div class="vname">${esc(v.nom)}</div></div><span class="chip ${pc}">${pl}</span></div>
    <div class="coord">${fmtDeg(v.lat,'lat')} · ${fmtDeg(v.lon,'lon')}</div>
    <div class="row" style="gap:6px"><span class="chip acc">${ms.length} membres</span>${resp?`<span class="chip">Resp. ${esc(fullName(resp))}</span>`:''}</div>
    <div class="links">
      <a href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">Google Maps ↗</a>
      <a href="https://www.google.com/maps/dir/?api=1&destination=${q}" target="_blank" rel="noopener">Itinéraire ↗</a>
      <a href="https://www.openstreetmap.org/?mlat=${v.lat}&mlon=${v.lon}#map=15/${v.lat}/${v.lon}" target="_blank" rel="noopener">OpenStreetMap ↗</a></div>
    <div class="row">${can.village()?`<button class="btn sm" data-village="${v.id}">Corriger la position</button>`:''}<button class="btn sm" data-act="copyGeo">${I.copy}Copier les coordonnées</button></div>
    <div class="vjump">${S.villages.map(x=>`<button class="btn sm ${x.id===v.id?'primary':''}" data-pin="${x.id}">${esc(x.nom)}</button>`).join('')}</div></div>`;
  return `<section class="panel" id="carte" style="margin-bottom:18px"><div class="panel-h"><h2>Carte des villages</h2><div class="legend"><span><i style="background:var(--accent);border-radius:50%"></i>Membres par village</span><span><i style="background:var(--gold);height:2px;vertical-align:3px"></i>Villages de la même fiche</span><span><i style="background:var(--ink-2)"></i>Repère</span></div></div>
   <div class="mapwrap"><div class="mapbox"><svg class="main" viewBox="0 0 ${W} ${H}" role="img" aria-label="Carte des 8 villages autour d’Agboville"><rect class="m-bg" width="${W}" height="${H}"/>${g}${lines}${refs}${pins}${scale}</svg>
     <div class="inset" aria-hidden="true"><svg viewBox="0 0 ${INSET.W} ${INSET.H}"><path class="c" d="${INSET.d}"/><circle class="r" cx="${INSET.ax}" cy="${INSET.ay}" r="7"/></svg><small>Côte d’Ivoire</small></div></div>${side}</div></section>`;
}

/* ---------- views ---------- */
function vTableau(){
  if(!loaded()) return head('Association · '+esc(S.config.nom),'Tableau de bord') + emptyDb();
  const all=actifs(), aff=all.filter(m=>m.village), nouv=all.filter(m=>!m.no);
  const scoped = S.role==='responsable' ? aff.filter(m=>m.village===S.myVillage) : aff;
  const vs = S.role==='responsable' ? S.villages.filter(v=>v.id===S.myVillage) : S.villages;
  const paid = scoped.filter(m=>cotOf(m.id).mensuelle>0);
  let totM=0,totE=0; for(const m of scoped){ const c=cotOf(m.id); totM+=+c.mensuelle||0; totE+=+c.exceptionnelle||0; }
  const attendu = scoped.length*(+S.config.mensuelle||0);
  const pct = attendu? Math.min(100,Math.round(totM/attendu*100)):0;
  const maxV = Math.max(1,...vs.map(v=>membresOf(v.id).length));
  const bars = vs.map(v=>{
    const ms=membresOf(v.id), p=ms.filter(m=>cotOf(m.id).mensuelle>0).length;
    return `<div class="bar-row"><span class="name">${esc(v.nom)}</span>
      <div class="bar-track" title="${ms.length} membres, ${p} ont cotisé"><div class="bar-fill" style="width:${ms.length/maxV*100}%"></div><div class="bar-fill paid" style="width:${p/maxV*100}%"></div></div>
      <span class="n">${p}/${ms.length}</span></div>`;
  }).join('');
  const open=can.qualite()? S.alertes.filter(a=>!a.resolu):[];
  const today=new Date().toISOString().slice(0,10);
  const next=S.reunions.filter(r=>r.date>=today).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);
  const scopeNote = S.role==='responsable' ? ` · ${esc(vName(S.myVillage))}` : '';
  return head('Association · '+esc(S.config.nom), 'Tableau de bord', `<button class="btn" data-act="mois" data-d="-1" aria-label="Mois précédent">‹</button><span class="name">${moisLabel(S.mois)}</span><button class="btn" data-act="mois" data-d="1" aria-label="Mois suivant">›</button>`) +
  `<div class="grid g-kpi">
    <div class="panel kpi feature"><span class="l">Collecte mensuelle${scopeNote} · ${moisLabel(S.mois)}</span><span class="v num">${money(totM)}</span><div class="meter"><i style="width:${pct}%"></i></div><span class="s">${pct} % de ${money(attendu)} attendus</span></div>
    <div class="panel kpi"><span class="l">Membres actifs</span><span class="v num">${all.length}</span><span class="s">${nouv.length} ajoutés depuis les fiches villages</span></div>
    <div class="panel kpi"><span class="l">Rattachés à un village</span><span class="v num">${aff.length}</span><span class="s">${all.length-aff.length} sans village</span></div>
    <div class="panel kpi"><span class="l">Exceptionnelles${scopeNote} · ${moisLabel(S.mois)}</span><span class="v num">${money(totE)}</span><span class="s">${paid.length} membres ont cotisé ce mois</span></div>
  </div>
  <div class="grid g-2" style="margin-top:18px">
    <section class="panel"><div class="panel-h"><h2>${S.role==='responsable'?'Mon village':'Les 8 villages'}</h2><div class="legend"><span><i style="background:var(--accent)"></i>Membres</span><span><i style="background:var(--gold)"></i>Ont cotisé ce mois</span></div></div><div class="panel-b bars">${bars}</div></section>
    <div class="grid" style="align-content:start">
      ${can.qualite()?`<section class="panel"><div class="panel-h"><h2>À vérifier</h2><button class="btn sm" data-go="qualite">Tout voir</button></div>
        <div class="alist">${open.slice(0,4).map(alertItem).join('') || '<div class="empty"><p>Aucune anomalie ouverte.</p></div>'}</div></section>`:''}
      <section class="panel"><div class="panel-h"><h2>Prochaines réunions</h2>${can.meet()?`<button class="btn sm" data-act="newMeet">${I.plus}Planifier</button>`:''}</div>
        <div>${next.map(meetItem).join('') || '<div class="empty"><p>Aucune réunion planifiée.</p></div>'}</div></section>
      <section class="panel"><div class="panel-h"><h2>Assistances en cours</h2><button class="btn sm" data-go="assistance">Tout voir</button></div>
        <div>${S.assistances.filter(x=>x.statut!=='cloturee').sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3).map(assItem).join('') || '<div class="empty"><p>Aucune assistance en cours.</p></div>'}</div></section>
    </div>
  </div>`;
}

function filtered(){
  const q=S.q.trim().toLowerCase(), qd=q.replace(/\D/g,'');
  return [...S.membres.values()].filter(m=>{
    if(S.fStatut==='inactif' ? m.statut!=='inactif' : m.statut==='inactif') return false;
    if(S.fVillage==='_none' ? m.village : (S.fVillage && m.village!==S.fVillage)) return false;
    if(S.fOp && !m[S.fOp]) return false;
    if(!q) return true;
    if(fullName(m).toLowerCase().includes(q) || (m.alias||'').toLowerCase().includes(q)) return true;
    return qd.length>=3 && OPS.some(([k])=>(m[k]||'').replace(/\D/g,'').includes(qd));
  }).sort((a,b)=>a.nom.localeCompare(b.nom));
}
function vMembres(){
  const actions = `<button class="btn" data-act="csv">${I.dl}Exporter</button>${can.member()?`<button class="btn primary" data-act="newMember">${I.plus}Nouveau membre</button>`:''}`;
  if(!loaded()) return head('Annuaire','Membres',actions)+emptyDb();
  const list=filtered(), showCot=S.role!=='membre';
  return head('Annuaire', 'Membres', actions) +
  `<div class="panel"><div class="panel-h">
    <div class="search"><span>${I.search}</span><input id="q" class="input" type="search" placeholder="Nom ou numéro…" value="${esc(S.q)}" aria-label="Rechercher un membre"></div>
    <div class="row">
      <select id="fVillage" class="input" style="width:auto" aria-label="Filtrer par village"><option value="">Tous les villages</option>${S.villages.map(v=>`<option value="${v.id}" ${S.fVillage===v.id?'selected':''}>${esc(v.nom)}</option>`).join('')}<option value="_none" ${S.fVillage==='_none'?'selected':''}>Sans village</option></select>
      <select id="fOp" class="input" style="width:auto" aria-label="Filtrer par opérateur"><option value="">Tous opérateurs</option>${OPS.map(([k,l])=>`<option value="${k}" ${S.fOp===k?'selected':''}>${l}</option>`).join('')}</select>
      <select id="fStatut" class="input" style="width:auto" aria-label="Statut"><option value="">Actifs</option><option value="inactif" ${S.fStatut==='inactif'?'selected':''}>Inactifs</option></select>
    </div></div>
    <div class="tbl-wrap"><table class="mtable"><thead><tr><th>Membre</th><th>Village</th><th>Orange</th><th class="hide-sm">MTN</th><th class="hide-sm">Moov</th><th class="r">${showCot?moisLabel(S.mois):''}</th></tr></thead><tbody>
    ${list.map(m=>{ const [l,c]=statutCot(m); const vis=showCot&&m.village&&(S.role!=='responsable'||m.village===S.myVillage); return `<tr class="click" data-member="${m.id}">
      <td><div class="who">${avHTML(m)}<div style="min-width:0">${nameHTML(m)} ${!m.no?'<span class="chip gold">Nouveau</span>':''}</div></div></td>
      <td>${m.village?esc(vName(m.village)):'<span class="chip warn">À rattacher</span>'}</td>
      <td>${m.orange?telHTML({op:'orange',label:'Orange',num:m.orange}):'<span class="faint">—</span>'}</td>
      <td class="hide-sm">${m.mtn?telHTML({op:'mtn',label:'MTN',num:m.mtn}):'<span class="faint">—</span>'}</td>
      <td class="hide-sm">${m.moov?telHTML({op:'moov',label:'Moov',num:m.moov}):'<span class="faint">—</span>'}</td>
      <td class="r">${vis?`<span class="chip ${c}">${l}</span>`:''}</td>
      <td class="tels mob-only">${phones(m).map(p=>telHTML(p)).join('')}</td></tr>`;}).join('')}
    </tbody></table></div>
    ${list.length?'':'<div class="empty"><p>Aucun membre ne correspond à ces filtres.</p></div>'}
    <div class="panel-b faint" style="font-size:13px">${list.length} membre${list.length>1?'s':''} affiché${list.length>1?'s':''}</div></div>`;
}

function vVillages(){
  if(!loaded()) return head('Organisation','Villages')+emptyDb();
  const none=actifs().filter(m=>!m.village);
  const showCot=S.role!=='membre';
  const cards=S.villages.map(v=>{
    const ms=membresOf(v.id); let tot=0; ms.forEach(m=>tot+=(+cotOf(m.id).mensuelle||0)+(+cotOf(m.id).exceptionnelle||0));
    const resp=v.responsable && S.membres.get(v.responsable);
    const showTot = showCot && (S.role!=='responsable' || v.id===S.myVillage);
    return `<article class="panel vcard"><div class="vcard-h"><div><div class="vname">${esc(v.nom)}</div><div class="faint" style="font-size:13px">${ms.length} membres · ${resp?'Resp. '+esc(fullName(resp)):'Pas de responsable'}</div></div><span class="fiche-tag" title="Page de la fiche d'origine">FICHE ${v.couple}</span></div>
      <ol>${ms.map(m=>`<li data-member="${m.id}">${avHTML(m,'sm')}<span class="grow">${nameHTML(m)}</span>${phones(m)[0]?`<span class="tel faint hide-sm" style="font-size:12px"><i class="op ${phones(m)[0].op}"></i>${esc(phones(m)[0].num)}</span>`:''}</li>`).join('')}</ol>
      <div class="vcard-f"><span class="faint" style="font-size:13px">${showTot?`${moisLabel(S.mois)} : <b class="num" style="color:var(--ink)">${money(tot)}</b>`:''}</span><div class="row" style="gap:6px">${typeof v.lat==='number'?`<button class="btn sm" data-pin="${v.id}" data-scroll="1">Localiser</button>`:''}${can.village()?`<button class="btn sm" data-village="${v.id}">Gérer</button>`:''}</div></div></article>`;
  }).join('');
  return head('Organisation · 8 villages couplés','Villages', showCot?`<button class="btn" data-act="cotVillage">Feuille de collecte</button>`:'') +
    mapPanel() + `<div class="grid g-vil">${cards}</div>
    <section class="panel" style="margin-top:18px"><div class="panel-h"><h2>Membres sans village <span class="chip warn">${none.length}</span></h2><span class="faint" style="font-size:13px">Présents dans la liste du 22/07/2024 mais absents des fiches villages</span></div>
    <div class="panel-b row" style="gap:8px">${none.sort((a,b)=>a.nom.localeCompare(b.nom)).map(m=>`<button class="btn sm" data-member="${m.id}">${esc(fullName(m))}</button>`).join('') || '<span class="faint">Tous les membres sont rattachés.</span>'}</div></section>`;
}

function vCotisations(){
  const nav=`<button class="btn" data-act="mois" data-d="-1" aria-label="Mois précédent">‹</button><span class="name" style="min-width:120px;text-align:center">${moisLabel(S.mois)}</span><button class="btn" data-act="mois" data-d="1" aria-label="Mois suivant">›</button>${S.role==='responsable'?'':`<button class="btn" data-act="csvCot">${I.dl}Exporter</button>`}`;
  if(!loaded()) return head('Dettes à encaisser','Cotisations',nav)+emptyDb();
  const mine = S.role==='responsable';
  const pool = mine ? S.villages.filter(v=>v.id===S.myVillage) : S.villages;
  const vs = S.cotVillage && pool.some(v=>v.id===S.cotVillage) ? pool.filter(v=>v.id===S.cotVillage) : pool;
  let gM=0,gE=0;
  const body = vs.map(v=>{
    const ms=membresOf(v.id); let tM=0,tE=0;
    const rows=ms.map((m,i)=>{ const c=cotOf(m.id); tM+=+c.mensuelle||0; tE+=+c.exceptionnelle||0; const [l,cl]=statutCot(m); const p=phones(m)[0]; const dis=can.cot(m)?'':'disabled';
      return `<tr class="lrow"><td class="faint mono">${i+1}</td><td>${nameHTML(m)}</td><td class="hide-sm">${p?telHTML(p,false):''}</td>
        <td class="r"><input class="input amt" inputmode="numeric" data-cot="${m.id}" data-k="mensuelle" value="${c.mensuelle||''}" placeholder="0" ${dis} aria-label="Mensuelle ${esc(m.nom)}"></td>
        <td class="r"><input class="input amt" inputmode="numeric" data-cot="${m.id}" data-k="exceptionnelle" value="${c.exceptionnelle||''}" placeholder="0" ${dis} aria-label="Exceptionnelle ${esc(m.nom)}"></td>
        <td class="r"><span class="chip ${cl}">${l}</span></td></tr>`;}).join('');
    gM+=tM; gE+=tE;
    return `<tr class="vhead"><td colspan="6">VILLAGE : ${esc(v.nom)} <span class="faint">· ${ms.length} membres · Fiche ${v.couple}</span></td></tr>${rows}
      <tr class="vtot"><td></td><td class="name">Total ${esc(v.nom)}</td><td class="hide-sm"></td><td class="r mono name">${fr.format(tM)}</td><td class="r mono name">${fr.format(tE)}</td><td></td></tr>`;
  }).join('');
  return head('Dettes à encaisser · '+moisLabel(S.mois),'Cotisations', nav) +
  `<div class="panel"><div class="panel-h">${pool.length>1?`<div class="tabs" role="group" aria-label="Village">
     <button data-cv="" aria-pressed="${!S.cotVillage}">Tous</button>${pool.map(v=>`<button data-cv="${v.id}" aria-pressed="${S.cotVillage===v.id}">${esc(v.nom)}</button>`).join('')}</div>`:'<span></span>'}
     <span class="faint" style="font-size:13px">Cotisation attendue : <b style="color:var(--ink)">${money(S.config.mensuelle)}</b> / mois. Saisie enregistrée automatiquement.</span></div>
   <div class="tbl-wrap"><table class="ledger"><thead><tr><th>N°</th><th>Nom et prénoms</th><th class="hide-sm">Contact</th><th class="r">Mensuelle</th><th class="r">Exceptionnelle</th><th class="r">Statut</th></tr></thead>
   <tbody>${body}</tbody><tfoot><tr><td></td><td>TOTAL ${S.cotVillage||mine?'':'GÉNÉRAL'}</td><td class="hide-sm"></td><td class="r mono">${fr.format(gM)}</td><td class="r mono">${fr.format(gE)}</td><td class="r mono">${money(gM+gE)}</td></tr></tfoot></table></div></div>`;
}

function meetItem(r){
  const d=new Date(r.date+'T12:00:00'); const host=r.chez && S.membres.get(r.chez);
  const vs=(r.villages||[]).map(vName).join(' · ');
  return `<div class="meet" data-meet="${r.id}"><div class="cal"><b>${MOIS[d.getMonth()].slice(0,3)}</b><span>${d.getDate()}</span><small>${d.getFullYear()}</small></div>
   <div style="min-width:0"><h3>Réunion du ${d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}${r.heure?' · '+esc(r.heure):''}</h3>
   <div class="muted" style="font-size:14px">Chez ${host?esc(fullName(host)):'—'}${vs?' · '+esc(vs):''}</div>
   <div class="row" style="margin-top:6px">${r.presents?.length?`<span class="chip acc">${r.presents.length} présents</span>`:''}${r.excuses?.length?`<span class="chip">${r.excuses.length} excusés</span>`:''}${r.compteRendu?'<span class="chip ok">Compte rendu</span>':''}${r.ordreDuJour?`<span class="faint" style="font-size:13px">${esc(r.ordreDuJour.split('\n')[0].slice(0,80))}</span>`:''}</div></div></div>`;
}
function vReunions(){
  const a=can.meet()?`<button class="btn primary" data-act="newMeet">${I.plus}Nouvelle réunion</button>`:'';
  if(!loaded()) return head('Vie associative','Réunions',a)+emptyDb();
  const today=new Date().toISOString().slice(0,10);
  const up=S.reunions.filter(r=>r.date>=today).sort((x,y)=>x.date.localeCompare(y.date));
  const past=S.reunions.filter(r=>r.date<today).sort((x,y)=>y.date.localeCompare(x.date));
  return head('Vie associative','Réunions',a) +
   `<div class="grid g-2"><section class="panel"><div class="panel-h"><h2>À venir</h2></div>${up.map(meetItem).join('')||'<div class="empty"><h2>Aucune réunion à venir</h2><p>Les réunions planifiées apparaîtront ici.</p></div>'}</section>
    <section class="panel"><div class="panel-h"><h2>Historique</h2></div>${past.map(meetItem).join('')||'<div class="empty"><p>Les réunions passées et leurs feuilles de présence apparaîtront ici.</p></div>'}</section></div>`;
}

const ALABEL={doublon:['Doublon probable','bad'],numero_partage:['Numéro partagé','warn'],nom_different:['Nom différent sur la fiche village','info']};
function alertItem(a){
  const [lab,sev]=ALABEL[a.type]||[a.type,'warn'];
  const ms=(a.membres||[]).map(id=>S.membres.get(id)).filter(Boolean);
  let txt='';
  if(a.type==='nom_different') txt=`Fiche village : <b>${esc(a.detail)}</b> · Liste : <b>${esc(ms[0]?fullName(ms[0]):'')}</b> (même numéro)`;
  else txt=`${ms.map(m=>`<button class="btn sm ghost" data-member="${m.id}" style="padding:0 2px;font-weight:700">${esc(fullName(m))}</button>`).join(' et ')} partagent le <span class="mono">${esc(a.tel)}</span>`;
  return `<div class="aitem"><span class="sev ${sev==='info'?'info':sev}"></span><div class="grow"><div class="row" style="gap:8px"><span class="chip ${sev==='info'?'acc':sev}">${lab}</span>${a.resolu?'<span class="chip ok">Traité</span>':''}</div><div style="margin-top:6px;font-size:14px">${txt}</div></div>
    ${a.resolu?`<button class="btn sm" data-reopen="${a.id}">Rouvrir</button>`:`<div class="row" style="gap:6px;justify-content:flex-end">${a.type==='doublon'&&ms.length===2?`<button class="btn sm" data-merge="${a.id}">Fusionner</button>`:''}<button class="btn sm" data-resolve="${a.id}">Marquer traité</button></div>`}</div>`;
}
function vQualite(){
  if(!loaded()) return head('Qualité des données','Contrôle')+emptyDb();
  const open=S.alertes.filter(a=>!a.resolu), done=S.alertes.filter(a=>a.resolu);
  const noPhone=actifs().filter(m=>!phones(m).length);
  return head('Qualité des données','Contrôle') +
   `<div class="grid g-2"><section class="panel"><div class="panel-h"><h2>Anomalies ouvertes <span class="chip ${open.length?'warn':'ok'}">${open.length}</span></h2></div><div class="alist">${open.map(alertItem).join('')||'<div class="empty"><p>Tout est en ordre.</p></div>'}</div></section>
    <div class="grid" style="align-content:start"><section class="panel"><div class="panel-h"><h2>Sans numéro</h2></div><div class="panel-b row" style="gap:8px">${noPhone.map(m=>`<button class="btn sm" data-member="${m.id}">${esc(fullName(m))}</button>`).join('')||'<span class="faint">Tous les membres ont au moins un numéro.</span>'}</div></section>
    <section class="panel"><div class="panel-h"><h2>Traitées</h2></div><div class="alist">${done.map(alertItem).join('')||'<div class="empty"><p>Aucune pour l’instant.</p></div>'}</div></section></div></div>`;
}

function vParametres(){
  const v = S.myVillage? vName(S.myVillage):'';
  return head('Mon compte et réglages','Paramètres') +
  `<section class="panel" style="max-width:640px"><div class="panel-h"><h2>Connexion</h2></div><div class="panel-b grid">
    <div><div class="faint" style="font-size:13px">Adresse e-mail</div><div class="name">${esc(S.user?.email||'')}</div></div>
    <div class="row"><span class="chip acc">${esc(ROLE_LABEL[S.role]||S.role)}</span>${v&&S.role==='responsable'?`<span class="chip">${esc(v)}</span>`:''}</div>
    <form id="pwForm" class="grid" autocomplete="off"><div class="field"><label for="npw">Nouveau mot de passe</label><input id="npw" class="input" type="password" minlength="8" autocomplete="new-password" placeholder="8 caractères minimum"></div>
    <div class="row"><button class="btn" type="submit">Changer le mot de passe</button><button class="btn danger" type="button" data-act="logout">Se déconnecter</button></div></form></div></section>` +
  (can.config()?`<section class="panel" style="max-width:640px;margin-top:18px"><div class="panel-h"><h2>Association et cotisations</h2></div><form id="cfgForm" class="panel-b grid">
    <div class="field"><label for="cfgNom">Nom de l’association</label><input id="cfgNom" class="input" value="${esc(S.config.nom)}"></div>
    <div class="f2"><div class="field"><label for="cfgMens">Cotisation mensuelle attendue</label><input id="cfgMens" class="input" inputmode="numeric" value="${esc(S.config.mensuelle)}"></div>
    <div class="field"><label for="cfgDev">Devise</label><input id="cfgDev" class="input" value="${esc(S.config.devise)}"></div></div>
    <div class="field"><label for="cfgInd">Indicatif téléphonique du pays (pour WhatsApp et SMS)</label><input id="cfgInd" class="input" inputmode="numeric" value="${esc(S.config.indicatif||'225')}" style="max-width:120px"></div>
    <div class="field"><label for="cfgMod">Message de rappel de cotisation</label><textarea id="cfgMod" class="input" rows="4">${esc(S.config.modeleRappel||DEFAULT_MODELE)}</textarea>
      <div class="faint" style="font-size:12.5px;margin-top:4px">Mots remplacés automatiquement : {nom} {mois} {montant} {association}</div></div>
    <div class="field"><label>Contribution d’assistance par défaut (par membre)</label><div class="f2">${Object.entries(ATYPES).map(([k,[l]])=>`<div class="field"><label for="cfgA_${k}" class="faint" style="font-size:13px">${l}</label><input id="cfgA_${k}" class="input" inputmode="numeric" data-ad="${k}" value="${(S.config.assistDefauts||{})[k]||''}" placeholder="0"></div>`).join('')}</div></div>
    <div class="field"><label>Numéros d’encaissement mobile money</label><div class="f2">${Object.entries(OPMM).map(([k,l])=>`<div class="field"><label for="cfgM_${k}" class="faint" style="font-size:13px">${l}</label><input id="cfgM_${k}" class="input" inputmode="tel" data-mmn="${k}" value="${esc((S.config.moyensPaiement||{})[k]||'')}" placeholder="07 00 00 00 00"></div>`).join('')}</div></div>
    <div class="field"><label for="cfgCons">Consigne affichée aux membres (facultatif)</label><textarea id="cfgCons" class="input" rows="2" placeholder="ex. Indiquez votre nom et votre village dans le motif du transfert.">${esc(S.config.consignePaiement||'')}</textarea></div>
    <div class="row"><button class="btn primary" type="submit">Enregistrer</button></div></form></section>
  <section class="panel" style="max-width:640px;margin-top:18px"><div class="panel-h"><h2>Comptes et rôles</h2><button class="btn sm primary" data-act="newCpt">${I.plus}Nouveau compte</button></div><div class="panel-b grid">
    <p class="faint" style="margin:0;font-size:13px">Créez un compte, changez son adresse e-mail, son mot de passe ou son rôle, ou supprimez-le. Le mot de passe provisoire est à transmettre à la personne.</p>
    <div class="pres" id="comptesBox" style="max-height:none"><div class="faint" style="padding:12px">Chargement…</div></div></div></section>`:'') +
  `<section class="panel" style="max-width:640px;margin-top:18px"><div class="panel-h"><h2>Exports</h2></div><div class="panel-b row">
    <button class="btn" data-act="csv">${I.dl}Annuaire des membres (CSV)</button>${S.role==='admin'||S.role==='tresorier'?`<button class="btn" data-act="csvCot">${I.dl}Cotisations de ${moisLabel(S.mois)} (CSV)</button>`:''}</div></section>`;
}

/* ---------- assistance (mariages, naissances, hospitalisations, décès) ---------- */
const pkey=(a,m)=>a+'_'+m;
const payOf=(aid,mid)=>S.paiements.get(pkey(aid,mid))?.montant||0;
function assTotals(a){
  const pool=actifs().filter(m=>m.id!==a.membre);
  const att=pool.length*(+a.montantParMembre||0);
  let col=0,n=0; for(const m of pool){ const v=payOf(a.id,m.id); col+=v; if(v>0) n++; }
  return {pool,att,col,n,reste:Math.max(0,att-col),solde:col-(+a.montantVerse||0)};
}
function assItem(x){
  const [lab,cl]=ATYPES[x.type]||[x.type,''];
  const b=x.membre&&S.membres.get(x.membre);
  const d=new Date(x.date+'T12:00:00');
  const full=can.seeAssAll(), t=full?assTotals(x):null;
  const prog=t&&t.att?Math.min(100,Math.round(t.col/t.att*100)):0;
  return `<div class="meet" data-ass="${x.id}"><div class="cal"><b>${MOIS[d.getMonth()].slice(0,3)}</b><span>${d.getDate()}</span><small>${d.getFullYear()}</small></div>
   <div style="min-width:0"><div class="row" style="gap:8px"><span class="chip ${cl}">${lab}</span>${x.statut==='cloturee'?'<span class="chip">Clôturée</span>':''}</div>
   <h3 style="margin-top:4px">${b?esc(fullName(b)):'—'}</h3>${x.concerne?`<div class="muted" style="font-size:14px">${esc(x.concerne)}</div>`:''}
   ${x.montantParMembre?`<div class="faint" style="font-size:13px;margin-top:4px">${money(x.montantParMembre)} par membre</div>`:''}
   ${t&&t.att?`<div class="meter" style="margin-top:8px"><i style="width:${prog}%"></i></div><div class="faint" style="font-size:12.5px;margin-top:4px">${money(t.col)} collectés sur ${money(t.att)} · ${t.n}/${t.pool.length} ont contribué</div>`:''}</div></div>`;
}
function vAssistance(){
  const a=can.assistance()?`<button class="btn primary" data-act="newAss">${I.plus}Nouvelle assistance</button>`:'';
  if(!loaded()) return head('Solidarité','Assistance',a)+emptyDb();
  const list=[...S.assistances].sort((x,y)=>y.date.localeCompare(x.date));
  const open=list.filter(x=>x.statut!=='cloturee'), closed=list.filter(x=>x.statut==='cloturee');
  return head('Solidarité · mariages, naissances, hospitalisations, décès','Assistance',a)+
   `<div class="grid g-2"><section class="panel"><div class="panel-h"><h2>En cours <span class="chip acc">${open.length}</span></h2></div>${open.map(assItem).join('')||'<div class="empty"><h2>Aucune assistance en cours</h2><p>Les événements (mariage, naissance, hospitalisation, décès) et la collecte auprès des membres apparaîtront ici.</p></div>'}</section>
    <section class="panel"><div class="panel-h"><h2>Clôturées</h2></div>${closed.map(assItem).join('')||'<div class="empty"><p>Aucune pour l’instant.</p></div>'}</section></div>`;
}

/* ---------- suivi : état des comptes par village + rappels de cotisation ---------- */
const DEFAULT_MODELE = "Bonjour {nom}, petit rappel de {association} : la cotisation de {mois} n'est pas encore réglée (reste {montant}). Merci de passer régler auprès de votre responsable. 🙏";
const resteCot = m => Math.max(0,(+S.config.mensuelle||0)-(+cotOf(m.id).mensuelle||0));
function normTel(n){
  const d=String(n||'').replace(/\D/g,''); const ind=String(S.config.indicatif||'').replace(/\D/g,'');
  if(!d) return ''; if(d.startsWith('00')) return d.slice(2);
  if(ind && d.length>10 && d.startsWith(ind)) return d;
  return ind+d;
}
const rappelMsg = m => String(S.config.modeleRappel||DEFAULT_MODELE)
  .replace(/\{nom\}/g,()=>fullName(m)).replace(/\{mois\}/g,()=>moisLabel(S.mois))
  .replace(/\{montant\}/g,()=>money(resteCot(m))).replace(/\{association\}/g,()=>S.config.nom||'ABECAM');
function etatRows(){
  const pool = S.role==='responsable' ? S.villages.filter(v=>v.id===S.myVillage) : S.villages;
  const due=+S.config.mensuelle||0;
  return pool.map(v=>{
    const ms=membresOf(v.id); let ok=0,part=0,imp=0,col=0,exc=0;
    for(const m of ms){ const c=cotOf(m.id); col+=+c.mensuelle||0; exc+=+c.exceptionnelle||0; const [l]=statutCot(m); if(l==='À jour') ok++; else if(l==='Partiel') part++; else imp++; }
    const att=ms.length*due;
    return {v,n:ms.length,ok,part,imp,att,col,exc,reste:Math.max(0,att-col),taux:att?Math.round(Math.min(col,att)/att*100):0};
  });
}
function lateList(){
  const pool = S.role==='responsable' ? S.villages.filter(v=>v.id===S.myVillage) : S.villages;
  const vs = S.suiviVillage && pool.some(v=>v.id===S.suiviVillage) ? pool.filter(v=>v.id===S.suiviVillage) : pool;
  return vs.flatMap(v=>membresOf(v.id)).filter(m=>resteCot(m)>0);
}
function vSuivi(){
  const acts=`<button class="btn" data-act="printEtat">${I.print}Imprimer</button><button class="btn" data-act="csvEtat">${I.dl}CSV</button>`;
  const nav=`<button class="btn" data-act="mois" data-d="-1" aria-label="Mois précédent">‹</button><span class="name" style="min-width:120px;text-align:center">${moisLabel(S.mois)}</span><button class="btn" data-act="mois" data-d="1" aria-label="Mois suivant">›</button>`;
  if(!loaded()) return head('Comptes et relances','Suivi',nav)+emptyDb();
  const rows=etatRows(); const T=rows.reduce((a,r)=>{ for(const k of ['n','ok','part','imp','att','col','exc','reste']) a[k]+=r[k]; return a; },{n:0,ok:0,part:0,imp:0,att:0,col:0,exc:0,reste:0});
  const tTaux=T.att?Math.round(Math.min(T.col,T.att)/T.att*100):0;
  const pool = S.role==='responsable' ? S.villages.filter(v=>v.id===S.myVillage) : S.villages;
  const late=lateList();
  const due=+S.config.mensuelle||0;
  const lr=late.map(m=>{ const [l,cl]=statutCot(m); const p=phones(m)[0]; const num=p?normTel(p.num):''; const msg=rappelMsg(m);
    const acts=can.cot(m)&&num?`<a class="btn sm" target="_blank" rel="noopener" href="https://wa.me/${num}?text=${encodeURIComponent(msg)}">WhatsApp</a><a class="btn sm" href="sms:+${num}?body=${encodeURIComponent(msg)}">SMS</a><button class="btn sm" data-cpmsg="${m.id}">Copier</button>`:`<span class="faint" style="font-size:12.5px">${num?'':'Pas de numéro'}</span>`;
    return `<div class="pres-r"><span class="grow">${nameHTML(m)}<div class="faint" style="font-size:12.5px">${esc(vName(m.village))}${p?' · '+esc(p.num):''}</div></div><span class="chip ${cl}">${l}</span><b class="mono" style="font-size:13px">${money(resteCot(m))}</b><div class="row" style="gap:6px">${acts}</div></div>`; }).join('');
  return head('Comptes et relances · '+moisLabel(S.mois),'Suivi',nav+acts)+
  `<div class="grid g-kpi"><div class="panel kpi feature"><span class="l">Taux de recouvrement</span><span class="v num">${tTaux} %</span><div class="meter"><i style="width:${tTaux}%"></i></div><span class="s">${money(T.col)} sur ${money(T.att)}</span></div>
    <div class="panel kpi"><span class="l">À jour</span><span class="v num">${T.ok}</span><span class="s">sur ${T.n} membres rattachés</span></div>
    <div class="panel kpi"><span class="l">Partiels</span><span class="v num">${T.part}</span><span class="s">cotisation incomplète</span></div>
    <div class="panel kpi"><span class="l">Impayés</span><span class="v num">${T.imp}</span><span class="s">reste ${money(T.reste)}</span></div></div>
  <section class="panel" style="margin-top:18px"><div class="panel-h"><h2>État des comptes par village</h2></div><div class="tbl-wrap"><table class="ledger"><thead><tr><th>Village</th><th class="r">Membres</th><th class="r">À jour</th><th class="r">Partiel</th><th class="r">Impayé</th><th class="r">Attendu</th><th class="r">Collecté</th><th class="r">Reste</th><th class="r">Taux</th></tr></thead>
    <tbody>${rows.map(r=>`<tr><td class="name">${esc(r.v.nom)}</td><td class="r mono">${r.n}</td><td class="r mono">${r.ok}</td><td class="r mono">${r.part}</td><td class="r mono">${r.imp}</td><td class="r mono">${fr.format(r.att)}</td><td class="r mono">${fr.format(r.col)}</td><td class="r mono">${fr.format(r.reste)}</td><td class="r mono"><b>${r.taux} %</b></td></tr>`).join('')}</tbody>
    <tfoot><tr><td>TOTAL</td><td class="r mono">${T.n}</td><td class="r mono">${T.ok}</td><td class="r mono">${T.part}</td><td class="r mono">${T.imp}</td><td class="r mono">${fr.format(T.att)}</td><td class="r mono">${fr.format(T.col)}</td><td class="r mono">${fr.format(T.reste)}</td><td class="r mono">${tTaux} %</td></tr></tfoot></table></div></section>
  <section class="panel" style="margin-top:18px"><div class="panel-h"><h2>Rappels de cotisation <span class="chip ${late.length?'warn':'ok'}">${late.length}</span></h2>
    <div class="row" style="gap:6px;flex-wrap:wrap;min-width:0;max-width:100%">${pool.length>1?`<div class="tabs" role="group" aria-label="Village"><button data-sv="" aria-pressed="${!S.suiviVillage}">Tous</button>${pool.map(v=>`<button data-sv="${v.id}" aria-pressed="${S.suiviVillage===v.id}">${esc(v.nom)}</button>`).join('')}</div>`:''}${late.length?`<button class="btn sm" data-act="cpLate">Copier la liste</button>`:''}</div></div>
    ${!due?'<div class="empty"><p>Définissez d’abord la cotisation mensuelle dans Paramètres.</p></div>':late.length?`<div class="pres" style="max-height:none;border:0;border-radius:0">${lr}</div><p class="faint" style="margin:10px 14px;font-size:12.5px">Chaque bouton ouvre WhatsApp ou SMS avec le message déjà rédigé : vous n’avez qu’à envoyer. Le modèle se règle dans Paramètres.</p>`:'<div class="empty"><h2>Tout est à jour</h2><p>Aucun rappel à envoyer pour '+moisLabel(S.mois)+'.</p></div>'}</section>`;
}
function exportEtat(){
  const rows=[['Village','Membres','À jour','Partiel','Impayé','Attendu','Collecté','Reste','Taux %']];
  etatRows().forEach(r=>rows.push([r.v.nom,r.n,r.ok,r.part,r.imp,r.att,r.col,r.reste,r.taux]));
  save('ABECAM_etat_comptes_'+S.mois+'.csv',rows);
}
function printEtat(){
  const rows=etatRows(); const f=n=>fr.format(n);
  const T=rows.reduce((a,r)=>{ for(const k of ['n','ok','part','imp','att','col','reste']) a[k]+=r[k]; return a; },{n:0,ok:0,part:0,imp:0,att:0,col:0,reste:0});
  $('#printArea').innerHTML=`<h1 style="font-size:20px;margin:0">${esc(S.config.nom||'ABECAM')} · État des comptes</h1><p style="margin:6px 0 10px">Cotisations de ${moisLabel(S.mois)} · cotisation mensuelle ${money(S.config.mensuelle)}</p>
  <table class="pt"><thead><tr><th>Village</th><th>Membres</th><th>À jour</th><th>Partiel</th><th>Impayé</th><th>Attendu</th><th>Collecté</th><th>Reste</th><th>Taux</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.v.nom)}</td><td>${r.n}</td><td>${r.ok}</td><td>${r.part}</td><td>${r.imp}</td><td>${f(r.att)}</td><td>${f(r.col)}</td><td>${f(r.reste)}</td><td>${r.taux} %</td></tr>`).join('')}
  <tr class="pv"><td>TOTAL</td><td>${T.n}</td><td>${T.ok}</td><td>${T.part}</td><td>${T.imp}</td><td>${f(T.att)}</td><td>${f(T.col)}</td><td>${f(T.reste)}</td><td>${T.att?Math.round(Math.min(T.col,T.att)/T.att*100):0} %</td></tr></tbody></table>`;
  window.print();
}

/* ---------- paramètres : comptes et rôles (administrateur) ---------- */
const ROLE_OPTS = ['admin','tresorier','responsable','membre'];
function comptesHTML(list){
  if(!list.length) return '<div class="faint" style="padding:12px">Aucun compte.</div>';
  return list.map(c=>{ const me=S.user&&c.user_id===S.user.id;
    const cn=c.derniere_connexion?new Date(c.derniere_connexion).toLocaleDateString('fr-FR'):'jamais';
    const lien=c.role==='responsable'&&c.village_id?' · '+esc(vName(c.village_id)):(c.role==='membre'&&c.membre_id&&S.membres.get(c.membre_id)?' · '+esc(fullName(S.membres.get(c.membre_id))):'');
    return `<div class="pres-r" data-cpt="${c.user_id}"><div class="grow" style="min-width:200px"><b class="name">${esc(c.email)}</b>${me?' <span class="chip acc">vous</span>':''}<div class="faint" style="font-size:12.5px">Dernière connexion : ${cn}${lien}</div></div>
      <span class="chip ${c.role?'acc':'warn'}">${c.role?ROLE_LABEL[c.role]:'Aucun accès'}</span><button class="btn sm" data-editcpt="${c.user_id}">Modifier</button></div>`; }).join('');
}
const genPw=()=>{ const cs='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'; const a=new Uint32Array(10); crypto.getRandomValues(a); return [...a].map(x=>cs[x%cs.length]).join(''); };
function openCompte(uid){
  if(S.role!=='admin') return;
  const isNew=!uid; const c=isNew?{user_id:'',email:'',role:'membre',village_id:'',membre_id:'',nom:''}:S.comptes.find(x=>x.user_id===uid);
  if(!c) return; const me=!isNew&&S.user&&uid===S.user.id;
  const mems=actifs().sort((a,b)=>a.nom.localeCompare(b.nom));
  drawer(isNew?'Nouveau compte':'Modifier le compte', `
   <div class="field"><label for="cpMail">Adresse e-mail</label><input id="cpMail" type="email" class="input" autocomplete="off" value="${esc(c.email)}"></div>
   <div class="field"><label for="cpPw">${isNew?'Mot de passe provisoire':'Nouveau mot de passe (laisser vide pour ne pas le changer)'}</label>
     <div class="row" style="gap:6px;flex-wrap:nowrap"><input id="cpPw" class="input" autocomplete="new-password" placeholder="8 caractères minimum" style="flex:1;min-width:0"><button type="button" class="btn sm" id="cpGen">Générer</button></div></div>
   <div class="field"><label for="cpRole">Rôle</label><select id="cpRole" class="input" ${me?'disabled':''}>${isNew?'':'<option value="">Aucun accès</option>'}${ROLE_OPTS.map(r=>`<option value="${r}" ${c.role===r?'selected':''}>${ROLE_LABEL[r]}</option>`).join('')}</select>${me?'<div class="faint" style="font-size:12.5px;margin-top:4px">Vous ne pouvez pas modifier votre propre rôle.</div>':''}</div>
   <div class="field" id="cpVilW" ${c.role==='responsable'?'':'hidden'}><label for="cpVil">Village du responsable</label><select id="cpVil" class="input"><option value="">— Choisir —</option>${S.villages.map(v=>`<option value="${v.id}" ${c.village_id===v.id?'selected':''}>${esc(v.nom)}</option>`).join('')}</select></div>
   <div class="field" id="cpMemW" ${c.role==='membre'?'':'hidden'}><label for="cpMem">Fiche du membre</label><select id="cpMem" class="input"><option value="">— Aucune —</option>${mems.map(m=>`<option value="${m.id}" ${c.membre_id===m.id?'selected':''}>${esc(fullName(m))}</option>`).join('')}</select></div>
   <div class="field"><label for="cpNom">Nom affiché (facultatif)</label><input id="cpNom" class="input" value="${esc(c.nom||'')}"></div><div id="delZone"></div>`,
   `${!isNew&&!me?'<button class="btn danger" id="cpDel" style="margin-right:auto">Supprimer</button>':''}<button class="btn" data-close>Annuler</button><button class="btn primary" id="cpSave">Enregistrer</button>`);
  $('#cpGen').onclick=()=>{ $('#cpPw').value=genPw(); };
  $('#cpRole').addEventListener('change',()=>{ $('#cpVilW').hidden=$('#cpRole').value!=='responsable'; $('#cpMemW').hidden=$('#cpRole').value!=='membre'; });
  const recap=(email,pw)=>{ const site=location.origin+location.pathname; const txt=`ABECAM Gestion\nAdresse : ${site}\nE-mail : ${email}\nMot de passe : ${pw}`;
    $('#layer .drawer-b').innerHTML=`<div class="grow"><p style="margin:0 0 10px"><b>Enregistré.</b> Transmettez ces identifiants à la personne, puis demandez-lui de changer son mot de passe dans Paramètres.</p><pre class="mono" style="white-space:pre-wrap;background:var(--sunk);padding:12px;border-radius:8px;margin:0">${esc(txt)}</pre></div>`;
    $('#layer .drawer-f').innerHTML=`<button class="btn" data-close>Fermer</button><button class="btn primary" id="cpCopy">Copier les identifiants</button>`;
    $('#cpCopy').onclick=async()=>{ try{ await navigator.clipboard.writeText(txt); toast('Identifiants copiés'); }catch(e){ toast('Copie impossible.'); } }; };
  $('#cpSave').onclick=async()=>{
    const email=$('#cpMail').value.trim().toLowerCase(), pw=$('#cpPw').value, role=me?c.role:$('#cpRole').value, vil=$('#cpVil').value, mem=$('#cpMem').value, nom=$('#cpNom').value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ toast('Adresse e-mail invalide.'); return; }
    if((isNew||pw)&&pw.length<8){ toast('Le mot de passe doit avoir 8 caractères minimum.'); return; }
    if(role==='responsable'&&!vil){ toast('Choisissez le village du responsable.'); return; }
    $('#cpSave').disabled=true;
    const ok=await guard(async()=>{
      if(isNew) await AB.adminCompte('create',{email,password:pw,role,village_id:vil,membre_id:mem,nom});
      else{
        if(email!==c.email||pw) await AB.adminCompte('update',{user_id:uid,email:email!==c.email?email:undefined,password:pw||undefined});
        if(!me&&(role!==(c.role||'')||vil!==(c.village_id||'')||mem!==(c.membre_id||'')||nom!==(c.nom||''))){ if(role) await AB.setAccess(uid,role,vil,nom,mem); else await AB.removeAccess(uid); }
      } });
    if(!ok){ const b=$('#cpSave'); if(b) b.disabled=false; return; }
    loadComptes();
    if(isNew||pw){ recap(email,pw); toast(isNew?'Compte créé':'Compte mis à jour'); } else { toast('Compte mis à jour'); closeDrawer(); }
  };
  const d=$('#cpDel'); if(d) d.onclick=()=>{ $('#delZone').innerHTML=`<div class="confirm">Supprimer définitivement le compte ${esc(c.email)} ? La personne ne pourra plus se connecter.<button class="btn sm danger" id="cpDelOk">Supprimer</button></div>`;
    $('#cpDelOk').onclick=async()=>{ if(await guard(()=>AB.adminCompte('delete',{user_id:uid}),'Compte supprimé')){ closeDrawer(); loadComptes(); } }; };
}
async function loadComptes(){
  const box=$('#comptesBox'); if(!box) return;
  try{ const list=await AB.comptes(); const b=$('#comptesBox'); if(!b) return; S.comptes=list; b.innerHTML=comptesHTML(list); }
  catch(e){ const b=$('#comptesBox'); if(b) b.innerHTML='<div class="faint" style="padding:12px">Liste indisponible pour le moment.</div>'; }
}

/* ---------- paiement par mobile money (déclaration + validation par le trésorier) ---------- */
const OPMM = {orange:'Orange Money',mtn:'MTN MoMo',moov:'Moov Money',wave:'Wave'};
const MMST = {en_attente:['En attente','warn'],valide:['Validé','ok'],refuse:['Refusé','bad']};
const canDecide = () => S.role==='admin'||S.role==='tresorier';
const mmNumbers = () => Object.entries(OPMM).map(([k,l])=>[k,l,String((S.config.moyensPaiement||{})[k]||'').trim()]).filter(x=>x[2]);
function mmMembres(){
  if(S.role==='membre'){ const m=S.profile&&S.profile.membre_id&&S.membres.get(S.profile.membre_id); return m?[m]:[]; }
  if(S.role==='responsable') return membresOf(S.myVillage);
  return actifs().sort((a,b)=>a.nom.localeCompare(b.nom));
}
function mmObjet(x){
  if(x.nature==='assistance'){ const a=S.assistances.find(v=>v.id===x.assistance); const b=a&&a.membre&&S.membres.get(a.membre); return 'Assistance '+(a?esc((ATYPES[a.type]||[a.type])[0].toLowerCase())+(b?' · '+esc(fullName(b)):''):''); }
  return (x.nature==='exceptionnelle'?'Exceptionnelle':'Mensuelle')+' '+esc(moisLabel(x.mois));
}
function mmAssLabel(a){ const b=a.membre&&S.membres.get(a.membre); return (ATYPES[a.type]||[a.type])[0]+(b?' · '+fullName(b):'')+(a.concerne?' ('+a.concerne+')':'')+' · '+new Date(a.date+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'short'}); }
function mmDefMont(mid,assId){ const a=S.assistances.find(v=>v.id===assId); if(!a) return ''; const pm=+a.montantParMembre||0; return Math.max(0,pm-payOf(a.id,mid))||pm||''; }
function mmItem(x){
  const m=S.membres.get(x.membre); const [sl,sc]=MMST[x.statut]||[x.statut,''];
  const d=x.creeLe?new Date(x.creeLe).toLocaleDateString('fr-FR',{day:'numeric',month:'short'}):'';
  const mine=S.user&&x.declare_par===S.user.id&&x.statut==='en_attente';
  const acts=(canDecide()&&x.statut==='en_attente')?`<button class="btn sm primary" data-mmok="${x.id}">Valider</button><button class="btn sm" data-mmno="${x.id}">Refuser</button>`:(mine?`<button class="btn sm" data-mmdel="${x.id}">Annuler</button>`:'');
  return `<div class="pres-r"><div class="grow" style="min-width:180px">${m?nameHTML(m):'—'}<div class="faint" style="font-size:12.5px">${m&&m.village?esc(vName(m.village))+' · ':''}${mmObjet(x)} · ${esc(OPMM[x.operateur]||x.operateur)} · réf. <span class="mono">${esc(x.reference)}</span>${d?' · '+d:''}</div>${x.statut==='refuse'&&x.motifRefus?`<div class="faint" style="font-size:12.5px">Motif : ${esc(x.motifRefus)}</div>`:''}</div>
    <b class="mono" style="font-size:13px">${money(x.montant)}</b><span class="chip ${sc}">${sl}</span><div class="row" style="gap:6px">${acts}</div></div>`;
}
function vPaiement(){
  const act=mmMembres().length?`<button class="btn primary" data-act="newPay">${I.plus}Déclarer un paiement</button>`:'';
  if(!loaded()) return head('Cotisations par mobile money','Paiement',act)+emptyDb();
  const nums=mmNumbers();
  const list=[...S.mm].sort((a,b)=>String(b.creeLe||'').localeCompare(String(a.creeLe||'')));
  const pend=list.filter(x=>x.statut==='en_attente'), done=list.filter(x=>x.statut!=='en_attente').slice(0,60);
  const how=`<section class="panel"><div class="panel-h"><h2>Comment payer</h2></div><div class="panel-b grid">
    ${nums.length?nums.map(([k,l,n])=>`<div class="row" style="gap:10px"><span class="chip acc">${l}</span><span class="mono name">${esc(n)}</span><button class="copy" data-copy="${esc(n)}" aria-label="Copier le numéro ${esc(n)}">${I.copy}</button></div>`).join(''):'<div class="faint">Les numéros d’encaissement ne sont pas encore renseignés : l’administrateur les ajoute dans Paramètres.</div>'}
    <ol style="margin:0;padding-left:18px;color:var(--ink-2);font-size:14px;line-height:1.6"><li>Envoyez le montant de la cotisation à l’un des numéros ci-dessus.</li><li>Gardez la <b>référence de la transaction</b> reçue par SMS.</li><li>Touchez « Déclarer un paiement » et saisissez cette référence.</li><li>Le trésorier vérifie, puis valide : la cotisation est alors mise à jour.</li></ol>
    ${S.config.consignePaiement?`<div class="faint" style="font-size:13px;white-space:pre-line">${esc(S.config.consignePaiement)}</div>`:''}</div></section>`;
  const unlinked=S.role==='membre'&&!mmMembres().length?'<div class="panel"><div class="panel-b faint">Votre compte n’est pas encore relié à votre fiche de membre. Demandez à l’administrateur de le faire pour pouvoir déclarer un paiement.</div></div>':'';
  const first=canDecide()?`<section class="panel"><div class="panel-h"><h2>À valider <span class="chip ${pend.length?'warn':'ok'}">${pend.length}</span></h2></div>${pend.map(mmItem).join('')||'<div class="empty"><p>Aucun paiement en attente.</p></div>'}</section>`
    :`<section class="panel"><div class="panel-h"><h2>En attente <span class="chip">${pend.length}</span></h2></div>${pend.map(mmItem).join('')||'<div class="empty"><p>Aucun paiement en attente.</p></div>'}</section>`;
  return head('Cotisations par mobile money','Paiement',act)+unlinked+`<div class="grid g-2" style="align-items:start">${how}${first}</div>
    <section class="panel" style="margin-top:18px"><div class="panel-h"><h2>Historique</h2></div>${done.map(mmItem).join('')||'<div class="empty"><p>Aucun paiement traité pour l’instant.</p></div>'}</section>`;
}
function openPaiement(preAss){
  const ms=mmMembres(); if(!ms.length) return;
  const ops=mmNumbers().length?mmNumbers().map(([k])=>k):Object.keys(OPMM);
  drawer('Déclarer un paiement', `
   <div class="field"><label for="pmMem">Membre</label><select id="pmMem" class="input">${ms.map(m=>`<option value="${m.id}">${esc(fullName(m))}${m.village?' ('+esc(vName(m.village))+')':''}</option>`).join('')}</select></div>
   <div class="field"><label for="pmObj">Objet du paiement</label><select id="pmObj" class="input"><option value="">Cotisation</option>${S.assistances.filter(a=>a.statut!=='cloturee').sort((a,b)=>b.date.localeCompare(a.date)).map(a=>`<option value="${a.id}" ${preAss===a.id?'selected':''}>Assistance : ${esc(mmAssLabel(a))}</option>`).join('')}</select></div>
   <div class="f2" id="pmCot"><div class="field"><label for="pmMois">Mois concerné</label><input id="pmMois" type="month" class="input" value="${esc(S.mois)}"></div>
   <div class="field"><label for="pmNat">Nature</label><select id="pmNat" class="input"><option value="mensuelle">Cotisation mensuelle</option><option value="exceptionnelle">Cotisation exceptionnelle</option></select></div></div>
   <div class="f2"><div class="field"><label for="pmMont">Montant envoyé</label><input id="pmMont" class="input" inputmode="numeric" placeholder="0"></div>
   <div class="field"><label for="pmOp">Moyen de paiement</label><select id="pmOp" class="input">${ops.map(k=>`<option value="${k}">${OPMM[k]}</option>`).join('')}</select></div></div>
   <div class="field"><label for="pmRef">Référence de la transaction</label><input id="pmRef" class="input" autocomplete="off" placeholder="ex. MP240101.1234.A56789"></div>
   <p class="faint" style="margin:0;font-size:13px">Le montant sera ajouté à la cotisation du membre après validation par le trésorier.</p>`,
   `<button class="btn" data-close>Annuler</button><button class="btn primary" id="pmSend">Envoyer</button>`);
  const defMont=()=>{ const m=S.membres.get($('#pmMem').value); const ass=$('#pmObj').value; $('#pmCot').hidden=!!ass;
    if(ass){ $('#pmMont').value=mmDefMont(m&&m.id,ass); return; }
    if(!m||$('#pmNat').value!=='mensuelle'){ return; } $('#pmMont').value = (m&&$('#pmMois').value===S.mois)?(resteCot(m)||S.config.mensuelle||''):(S.config.mensuelle||''); };
  const chkBenef=()=>{ const a=S.assistances.find(v=>v.id===$('#pmObj').value); if(a&&a.membre===$('#pmMem').value) toast('Le bénéficiaire ne contribue pas à sa propre assistance.'); };
  ['pmMem','pmMois','pmNat','pmObj'].forEach(i=>$('#'+i).addEventListener('change',()=>{ defMont(); chkBenef(); })); defMont();
  $('#pmSend').onclick=async()=>{
    const montant=+String($('#pmMont').value).replace(/\D/g,'')||0, reference=$('#pmRef').value.trim(), ass=$('#pmObj').value, mois=ass?'':$('#pmMois').value;
    if(!ass&&!mois){ toast('Indiquez le mois.'); return; }
    const aObj=ass&&S.assistances.find(v=>v.id===ass); if(aObj&&aObj.membre===$('#pmMem').value){ toast('Le bénéficiaire ne contribue pas à sa propre assistance.'); return; }
    if(montant<=0){ toast('Indiquez le montant envoyé.'); return; }
    if(reference.length<4){ toast('Saisissez la référence de la transaction (4 caractères minimum).'); return; }
    $('#pmSend').disabled=true;
    const data={membre:$('#pmMem').value,mois,assistance:ass,nature:ass?'assistance':$('#pmNat').value,montant,operateur:$('#pmOp').value,reference,statut:'en_attente'};
    if(await guard(()=>S.db.collection('mm').doc().set(data),'Paiement déclaré : en attente de validation')) closeDrawer();
    else { const b=$('#pmSend'); if(b) b.disabled=false; }
  };
}
function openRefus(id){
  const x=S.mm.find(v=>v.id===id); if(!x||!canDecide()) return; const m=S.membres.get(x.membre);
  drawer('Refuser le paiement', `<p style="margin:0">${m?esc(fullName(m)):''} · ${money(x.montant)} · réf. <span class="mono">${esc(x.reference)}</span></p>
   <div class="field"><label for="pmMotif">Motif du refus (visible par le membre)</label><textarea id="pmMotif" class="input" placeholder="ex. montant non reçu, référence introuvable…"></textarea></div>`,
   `<button class="btn" data-close>Annuler</button><button class="btn danger" id="pmNo">Refuser</button>`);
  $('#pmNo').onclick=async()=>{ if(await guard(()=>S.db.doc('mm/'+id).update({statut:'refuse',motifRefus:$('#pmMotif').value.trim()}),'Paiement refusé')) closeDrawer(); };
}

/* ---------- after render bindings ---------- */
function afterRender(){
  const q=$('#q'); if(q){ q.addEventListener('input',()=>{ S.q=q.value; const pos=q.selectionStart; render(true); const n=$('#q'); n.focus(); n.setSelectionRange(pos,pos); }); }
  for(const [id,key] of [['fVillage','fVillage'],['fOp','fOp'],['fStatut','fStatut']]){ const el=$('#'+id); if(el) el.addEventListener('change',()=>{S[key]=el.value; render(true);}); }
  const cf=$('#cfgForm'); if(cf) cf.addEventListener('submit',async e=>{ e.preventDefault();
    const ad={}; document.querySelectorAll('[data-ad]').forEach(i=>{ ad[i.dataset.ad]=+String(i.value).replace(/\D/g,'')||0; });
    const mmn={}; document.querySelectorAll('[data-mmn]').forEach(i=>{ mmn[i.dataset.mmn]=i.value.trim(); });
    const data={nom:$('#cfgNom').value.trim()||'ABECAM',mensuelle:+$('#cfgMens').value.replace(/\D/g,'')||0,devise:$('#cfgDev').value.trim()||'FCFA',
      indicatif:$('#cfgInd').value.replace(/\D/g,'')||'225',modeleRappel:$('#cfgMod').value.trim()||DEFAULT_MODELE,assistDefauts:ad,moyensPaiement:mmn,consignePaiement:$('#cfgCons').value.trim()};
    await guard(()=>S.db.doc('config/main').set(data),'Paramètres enregistrés'); });
  if($('#comptesBox')) loadComptes();
  const pf=$('#pwForm'); if(pf) pf.addEventListener('submit',async e=>{ e.preventDefault(); const v=$('#npw').value;
    if(v.length<8){ toast('8 caractères minimum.'); return; }
    try{ await AB.auth.setPassword(v); $('#npw').value=''; toast('Mot de passe modifié'); }catch(err){ toast('Modification impossible. Reconnectez-vous puis réessayez.'); } });
}

/* ---------- global clicks ---------- */
document.addEventListener('click', async e=>{
  const t=e.target.closest('[data-pin],[data-copy],[data-member],[data-go],[data-act],[data-village],[data-cv],[data-meet],[data-resolve],[data-reopen],[data-merge],[data-ass],[data-sv],[data-cpmsg],[data-editcpt],[data-mmok],[data-mmno],[data-mmdel]');
  if(!t || !S.role) return;
  if(t.dataset.pin){ S.mapSel=t.dataset.pin; if(S.view!=='villages'){S.view='villages';} render(true); if(t.dataset.scroll){ const c=$('#carte'); c&&c.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}); } return; }
  if(t.dataset.copy!==undefined){ e.stopPropagation(); const n=t.dataset.copy;
    try{ await navigator.clipboard.writeText(n.replace(/\s/g,'')); toast('Numéro copié : '+n); }catch(err){ toast('Copie impossible : '+n); } return; }
  if(t.dataset.member){ openMember(t.dataset.member); return; }
  if(t.dataset.go){ go(t.dataset.go); return; }
  if(t.dataset.village){ if(can.village()) openVillage(t.dataset.village); return; }
  if(t.dataset.meet){ openMeeting(t.dataset.meet); return; }
  if(t.dataset.ass){ openAssistance(t.dataset.ass); return; }
  if(t.dataset.cv!==undefined){ S.cotVillage=t.dataset.cv; render(true); return; }
  if(t.dataset.mmok){ if(canDecide()) await guard(()=>AB.validerPaiement(t.dataset.mmok),'Paiement validé : cotisation mise à jour'); return; }
  if(t.dataset.mmno){ openRefus(t.dataset.mmno); return; }
  if(t.dataset.mmdel){ await guard(()=>S.db.doc('mm/'+t.dataset.mmdel).delete(),'Déclaration annulée'); return; }
  if(t.dataset.sv!==undefined){ S.suiviVillage=t.dataset.sv; render(true); return; }
  if(t.dataset.cpmsg){ const m=S.membres.get(t.dataset.cpmsg); if(m){ try{ await navigator.clipboard.writeText(rappelMsg(m)); toast('Message copié'); }catch(err){ toast('Copie impossible.'); } } return; }
  if(t.dataset.editcpt){ openCompte(t.dataset.editcpt); return; }
  if(t.dataset.resolve){ if(can.qualite()) await guard(()=>S.db.doc('alertes/'+t.dataset.resolve).update({resolu:true}),'Anomalie marquée traitée'); return; }
  if(t.dataset.reopen){ if(can.qualite()) await guard(()=>S.db.doc('alertes/'+t.dataset.reopen).update({resolu:false})); return; }
  if(t.dataset.merge){ if(can.qualite()) openMerge(t.dataset.merge); return; }
  const a=t.dataset.act;
  if(a==='mois'){ S.mois=addMonth(S.mois,+t.dataset.d); subscribeCotis(); render(true); }
  if(a==='newMember' && can.member()) openMember(null);
  if(a==='newMeet' && can.meet()) openMeeting(null);
  if(a==='newAss' && can.assistance()) openAssistance(null);
  if(a==='cotVillage'){ go('cotisations'); }
  if(a==='csv') exportMembres();
  if(a==='logout'){ await AB.auth.signOut(); }
  if(a==='copyGeo'){ const v=village(S.mapSel); const txt=v.lat+', '+v.lon; try{ await navigator.clipboard.writeText(txt); toast('Coordonnées copiées : '+txt); }catch(err){ toast(txt); } }
  if(a==='csvCot') exportCotis();
  if(a==='newPay') openPaiement();
  if(a==='newCpt') openCompte(null);
  if(a==='csvEtat') exportEtat();
  if(a==='printEtat') printEtat();
  if(a==='cpLate'){ const l=lateList().map(m=>fullName(m)+' ('+vName(m.village)+') : '+money(resteCot(m))).join('\n'); try{ await navigator.clipboard.writeText(l); toast('Liste copiée'); }catch(err){ toast('Copie impossible.'); } }
});
document.addEventListener('change', async e=>{
  const el=e.target; if(!el.dataset || !el.dataset.cot) return;
  const mid=el.dataset.cot, k=el.dataset.k, val=+String(el.value).replace(/\D/g,'')||0;
  el.value = val||'';
  const m=S.membres.get(mid); if(!m || !can.cot(m)) return;
  const cur=cotOf(mid);
  if((+cur[k]||0)===val) return;
  const prev=S.cotis.get(mid);
  const body={membre:mid,village:m.village||'',mois:S.mois,mensuelle:+cur.mensuelle||0,exceptionnelle:+cur.exceptionnelle||0,[k]:val,maj:new Date().toISOString()};
  S.cotis.set(mid,body);
  const ok = await guard(()=>S.db.doc('cotisations/'+S.mois+'_'+mid).set(body));
  if(!ok){ if(prev) S.cotis.set(mid,prev); else S.cotis.delete(mid); render(true); }
});

/* ---------- drawers ---------- */
let drawerCleanup=null;
function drawer(title, body, foot){
  $('#layer').innerHTML=`<div class="scrim" data-close></div><aside class="drawer" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="drawer-h"><h2>${esc(title)}</h2><button class="btn ghost" data-close aria-label="Fermer">${I.x}</button></div><div class="drawer-b">${body}</div><div class="drawer-f">${foot}</div></aside>`;
  setTimeout(()=>{ const f=$('#layer .drawer-b input:not([hidden]):not([disabled]), #layer .drawer-b select:not([disabled])'); f&&f.focus(); },30);
}
function closeDrawer(){ if(drawerCleanup){ const f=drawerCleanup; drawerCleanup=null; f(); } $('#layer').innerHTML=''; if(pending) render(); }
$('#layer').addEventListener('click',e=>{ if(e.target.closest('[data-close]')) closeDrawer(); });
document.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ') && e.target.dataset && e.target.dataset.pin && e.target.tagName==='circle'){ e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click',{bubbles:true})); return; }
 if(e.key==='Escape' && $('#layer').innerHTML) closeDrawer(); });
const villageOptions = sel => `<option value="">— Sans village —</option>`+S.villages.map(v=>`<option value="${v.id}" ${sel===v.id?'selected':''}>${esc(v.nom)}</option>`).join('');
const lockDrawer = () => document.querySelectorAll('#layer .drawer-b input,#layer .drawer-b select,#layer .drawer-b textarea').forEach(x=>x.disabled=true);

function openMember(id){
  const m = id? S.membres.get(id) : {civilite:'',nom:'',orange:'',mtn:'',moov:'',village:'',statut:'actif',notes:''};
  if(!m) return;
  const ro=!can.member();
  const showCot = id && S.role!=='membre' && (S.role!=='responsable' || m.village===S.myVillage);
  const hist = showCot? `<div class="field"><label>${moisLabel(S.mois)}</label><div class="row"><span class="chip">Mensuelle ${money(cotOf(id).mensuelle)}</span><span class="chip">Exceptionnelle ${money(cotOf(id).exceptionnelle)}</span></div></div>`:'';
  const hint = h => ro?'':`<span class="hint">${h}</span>`;
  drawer(id? fullName(m) : 'Nouveau membre', `
    <div class="frame"><button type="button" class="frame-box ${photoURL(m)?'has':''}" id="phBox" aria-label="Photo du membre">${photoURL(m)?`<img src="${esc(photoURL(m))}" alt="Photo de ${esc(fullName(m))}">`:`<span class="ini">${esc(initials(m))}</span>`}${hint(photoURL(m)?'Changer':'Ajouter une photo')}</button>
      <div class="field"><label>Photo du membre</label>${ro?'':`<span class="faint" style="font-size:13px">JPG ou PNG, recadrée en portrait. Cliquez sur le cadre ou déposez une image.</span>
      <div class="row" style="margin-top:6px"><button type="button" class="btn sm" id="phPick">Choisir…</button><button type="button" class="btn sm danger" id="phDel" ${m.photo?'':'hidden'}>Retirer</button></div>
      <input type="file" id="phFile" accept="image/*" hidden>`}</div></div>
    ${id?`<div class="row" style="gap:6px">${m.no?`<span class="chip">N° ${m.no} · liste 22/07/2024</span>`:'<span class="chip gold">Ajouté depuis la fiche du 20/09/2026</span>'}${m.alias?`<span class="chip acc">Sur la fiche : ${esc(m.alias)}</span>`:''}</div>`:''}
    <div class="f2" style="grid-template-columns:110px 1fr"><div class="field"><label for="mCiv">Civilité</label><select id="mCiv" class="input">${['','M.','Mme','Dr'].map(c=>`<option ${m.civilite===c?'selected':''} value="${c}">${c||'—'}</option>`).join('')}</select></div>
    <div class="field"><label for="mNom">Nom et prénoms</label><input id="mNom" class="input" value="${esc(m.nom)}" required></div></div>
    <div class="f3">${OPS.map(([k,l])=>`<div class="field"><label for="m_${k}"><i class="op ${k}" style="display:inline-block;margin-right:6px"></i>${l}</label><input id="m_${k}" class="input mono" inputmode="tel" value="${esc(m[k]||'')}" placeholder="${k==='orange'?'07':k==='mtn'?'05':'01'} __ __ __ __"></div>`).join('')}</div>
    <div class="f2"><div class="field"><label for="mVil">Village</label><select id="mVil" class="input">${villageOptions(m.village)}</select></div>
    <div class="field"><label for="mStat">Statut</label><select id="mStat" class="input"><option value="actif">Actif</option><option value="inactif" ${m.statut==='inactif'?'selected':''}>Inactif</option></select></div></div>
    <div class="field"><label for="mNotes">Notes</label><textarea id="mNotes" class="input">${esc(m.notes||'')}</textarea></div>
    ${hist}<div id="delZone"></div>`,
   ro? `<button class="btn" data-close>Fermer</button>` :
   `${id?`<button class="btn danger" id="mDel" style="margin-right:auto">Supprimer</button>`:''}<button class="btn" data-close>Annuler</button><button class="btn primary" id="mSave">Enregistrer</button>`);
  if(ro){ lockDrawer(); $('#phBox').disabled=true; return; }
  const photo={id:m.photo||'',old:m.photo||'',uploaded:''};
  const box=$('#phBox'), file=$('#phFile');
  const showPhoto=()=>{ const u=photo.id&&S.photoUrls.get(photo.id); box.classList.toggle('has',!!u); box.innerHTML = (u?`<img src="${esc(u)}" alt="">`:`<span class="ini">${esc(initials(m.nom?m:{nom:$('#mNom').value}))}</span>`)+`<span class="hint">${u?'Changer':'Ajouter une photo'}</span>`; $('#phDel').hidden=!photo.id; };
  drawerCleanup=()=>{ if(photo.uploaded) AB.photos.remove(photo.uploaded).catch(()=>{}); };
  const handle=async f=>{
    if(!f || !/^image\//.test(f.type)){ toast('Choisissez un fichier image (JPG, PNG).'); return; }
    box.querySelector('.hint').textContent='Envoi…';
    try{
      const blob=await portrait(f); const path=await AB.photos.upload(blob);
      const [u]=await AB.photos.signed([path]); if(u) S.photoUrls.set(path,u.url);
      if(photo.uploaded) AB.photos.remove(photo.uploaded).catch(()=>{});
      photo.id=path; photo.uploaded=path; showPhoto(); toast('Photo prête. Enregistrez la fiche.');
    }catch(err){ showPhoto(); toast(err&&err.code==='denied'?'Envoi de photo non autorisé.':'Envoi de la photo impossible (1 Mo maximum, JPG/PNG).'); }
  };
  box.onclick=()=>file.click(); $('#phPick').onclick=()=>file.click();
  file.onchange=()=>handle(file.files[0]);
  box.ondragover=e=>{e.preventDefault();box.classList.add('drag')}; box.ondragleave=()=>box.classList.remove('drag');
  box.ondrop=e=>{e.preventDefault();box.classList.remove('drag');handle(e.dataTransfer.files[0])};
  $('#phDel').onclick=()=>{ photo.id=''; showPhoto(); };
  $('#mSave').onclick=async()=>{
    const nom=$('#mNom').value.trim().toUpperCase(); if(!nom){ $('#mNom').focus(); toast('Indiquez le nom du membre.'); return; }
    const fmt=v=>{ const d=v.replace(/\D/g,''); return d.replace(/(\d{2})(?=\d)/g,'$1 '); };
    const data={...m, photo:photo.id||'', civilite:$('#mCiv').value, nom, orange:fmt($('#m_orange').value), mtn:fmt($('#m_mtn').value), moov:fmt($('#m_moov').value), village:$('#mVil').value, statut:$('#mStat').value, notes:$('#mNotes').value.trim(), maj:new Date().toISOString()};
    delete data.id;
    const ref = id? S.db.doc('membres/'+id) : S.db.collection('membres').doc();
    $('#mSave').disabled=true;
    if(await guard(()=>ref.set(data), id?'Membre mis à jour':'Membre ajouté')){
      if(photo.old && photo.old!==photo.id) AB.photos.remove(photo.old).catch(()=>{});
      photo.uploaded=''; closeDrawer(); }
    else { const b=$('#mSave'); if(b) b.disabled=false; }
  };
  const del=$('#mDel'); if(del) del.onclick=()=>{
    $('#delZone').innerHTML=`<div class="confirm">Supprimer définitivement ${esc(fullName(m))} ? Préférez le statut « Inactif » pour garder l’historique.<button class="btn sm danger" id="mDelOk">Supprimer</button></div>`;
    $('#mDelOk').onclick=async()=>{ if(await guard(()=>S.db.doc('membres/'+id).delete(),'Membre supprimé')){ if(m.photo) AB.photos.remove(m.photo).catch(()=>{}); closeDrawer(); } };
  };
}

function openVillage(vid){
  const v=village(vid); if(!v) return; const ms=membresOf(vid);
  const others=actifs().filter(m=>m.village!==vid).sort((a,b)=>a.nom.localeCompare(b.nom));
  drawer('Village '+v.nom, `
    <div class="field"><label for="vResp">Responsable du village</label><select id="vResp" class="input"><option value="">— Aucun —</option>${ms.map(m=>`<option value="${m.id}" ${v.responsable===m.id?'selected':''}>${esc(fullName(m))}</option>`).join('')}</select></div>
    <div class="f3"><div class="field"><label for="vLat">Latitude</label><input id="vLat" class="input mono" inputmode="decimal" value="${v.lat??''}" placeholder="6.0113"></div>
      <div class="field"><label for="vLon">Longitude</label><input id="vLon" class="input mono" inputmode="decimal" value="${v.lon??''}" placeholder="-4.1491"></div>
      <div class="field"><label for="vPrec">Précision</label><select id="vPrec" class="input">${Object.entries(PREC).map(([k,[l]])=>`<option value="${k}" ${(v.precision||'approx')===k?'selected':''}>${l}</option>`).join('')}</select></div></div>
    <span class="faint" style="font-size:12.5px">Astuce : dans Google Maps, un appui long sur le village affiche ses coordonnées à copier ici.</span>
    <div class="field"><label>Membres (${ms.length}) — décochez pour retirer</label><div class="checks">${ms.map(m=>`<label><input type="checkbox" checked data-vm="${m.id}">${esc(fullName(m))}</label>`).join('')}</div></div>
    <div class="field"><label for="vAdd">Ajouter un membre</label><select id="vAdd" class="input"><option value="">Choisir…</option>${others.map(m=>`<option value="${m.id}">${esc(fullName(m))}${m.village?' ('+esc(vName(m.village))+')':''}</option>`).join('')}</select></div>`,
   `<button class="btn" data-close>Fermer</button><button class="btn primary" id="vSave">Enregistrer</button>`);
  $('#vAdd').onchange=e=>{ const id=e.target.value; if(!id) return; const m=S.membres.get(id);
    $('.checks').insertAdjacentHTML('beforeend',`<label><input type="checkbox" checked data-vm="${id}">${esc(fullName(m))} <span class="chip gold">ajout</span></label>`); e.target.value=''; };
  $('#vSave').onclick=async()=>{
    const ops=[];
    document.querySelectorAll('[data-vm]').forEach(cb=>{ const id=cb.dataset.vm, m=S.membres.get(id);
      if(cb.checked && m.village!==vid) ops.push(()=>S.db.doc('membres/'+id).update({village:vid}));
      if(!cb.checked && m.village===vid) ops.push(()=>S.db.doc('membres/'+id).update({village:''})); });
    const la=parseFloat($('#vLat').value.replace(',','.')), lo=parseFloat($('#vLon').value.replace(',','.')), pr=$('#vPrec').value;
    if($('#vLat').value||$('#vLon').value){
      if(!(la>=-90&&la<=90&&lo>=-180&&lo<=180)){ toast('Coordonnées invalides : latitude entre -90 et 90, longitude entre -180 et 180.'); return; }
      if(la!==v.lat||lo!==v.lon||pr!==(v.precision||'approx')) ops.push(()=>S.db.doc('villages/'+vid).update({lat:la,lon:lo,precision:pr}));
    }
    const resp=$('#vResp').value; if((v.responsable||'')!==resp) ops.push(()=>S.db.doc('villages/'+vid).update({responsable:resp}));
    let ok=true; for(const op of ops){ ok = await guard(op) && ok; if(!ok) break; }
    if(ok){ toast(ops.length? 'Village mis à jour' : 'Aucun changement'); closeDrawer(); }
  };
}

/* ---------- réunions : liste de présence (présent / excusé / absent) ---------- */
const PRES=[['p','Présent'],['e','Excusé'],['a','Absent']];
const PRES_LABEL={p:'Présent',e:'Excusé',a:'Absent'};
function groupByVillage(list){
  const groups=S.villages.map(v=>({v,ms:list.filter(m=>m.village===v.id)})).filter(g=>g.ms.length);
  const none=list.filter(m=>!m.village||!village(m.village)); if(none.length) groups.push({v:{id:'',nom:'Sans village'},ms:none});
  return groups;
}
function printSheet(r, list, st){
  const d=new Date((r.date||'')+'T12:00:00'); const host=r.chez&&S.membres.get(r.chez);
  const cnt={p:0,e:0,a:0}; list.forEach(m=>cnt[st[m.id]||'a']++);
  let i=0;
  const rows=groupByVillage(list).map(g=>`<tr class="pv"><td colspan="7">${esc(g.v.nom)} · ${g.ms.length} membres</td></tr>`+g.ms.map(m=>{ i++; const s=st[m.id]||'a'; return `<tr><td>${i}</td><td>${esc(fullName(m))}</td><td>${esc(m.village?vName(m.village):'')}</td><td>${esc(phones(m)[0]?.num||'')}</td><td class="c">${s==='p'?'✓':'☐'}</td><td class="c">${s==='e'?'✓':'☐'}</td><td class="sg"></td></tr>`; }).join('')).join('');
  $('#printArea').innerHTML=`<h1 style="font-size:20px;margin:0">${esc(S.config.nom||'ABECAM')} · Feuille de présence</h1>
    <p style="margin:6px 0 2px"><b>Réunion du ${isNaN(d)?'—':d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</b>${r.heure?' à '+esc(r.heure):''}</p>
    <p style="margin:2px 0">Chez : ${host?esc(fullName(host)):'—'}${(r.villages||[]).length?' · Villages : '+r.villages.map(vName).map(esc).join(', '):''}</p>
    ${r.ordreDuJour?`<p style="margin:2px 0 10px;white-space:pre-line"><b>Ordre du jour :</b> ${esc(r.ordreDuJour)}</p>`:'<div style="height:8px"></div>'}
    <table class="pt"><thead><tr><th>N°</th><th>Nom et prénoms</th><th>Village</th><th>Contact</th><th>Présent</th><th>Excusé</th><th>Signature</th></tr></thead><tbody>${rows}</tbody></table>
    <p style="margin-top:10px">Présents : <b>${cnt.p}</b> · Excusés : <b>${cnt.e}</b> · Absents : <b>${cnt.a}</b> · Total : <b>${list.length}</b></p>`;
  window.print();
}
function openMeeting(rid){
  const r = rid? S.reunions.find(x=>x.id===rid) : {date:new Date().toISOString().slice(0,10),heure:'',chez:'',villages:[],ordreDuJour:'',presents:[],excuses:[],compteRendu:''};
  if(!r) return;
  const ro=!can.meet();
  const all=actifs().sort((a,b)=>a.nom.localeCompare(b.nom));
  const st={}; (r.presents||[]).forEach(id=>st[id]='p'); (r.excuses||[]).forEach(id=>st[id]='e');
  drawer(rid?'Réunion':'Nouvelle réunion', `
    <div class="f2"><div class="field"><label for="rDate">Réunion du</label><input id="rDate" type="date" class="input" value="${esc(r.date)}"></div>
    <div class="field"><label for="rHeure">Heure</label><input id="rHeure" type="time" class="input" value="${esc(r.heure||'')}"></div></div>
    <div class="field"><label for="rChez">Chez</label><select id="rChez" class="input"><option value="">— Choisir l’hôte —</option>${all.map(m=>`<option value="${m.id}" ${r.chez===m.id?'selected':''}>${esc(fullName(m))}</option>`).join('')}</select></div>
    <div class="field"><label>Villages concernés</label><div class="row" style="gap:6px">${S.villages.map(v=>`<label class="chip" style="cursor:pointer"><input type="checkbox" data-rv="${v.id}" ${r.villages?.includes(v.id)?'checked':''}> ${esc(v.nom)}</label>`).join('')}</div></div>
    <div class="field"><label for="rOdj">Ordre du jour</label><textarea id="rOdj" class="input">${esc(r.ordreDuJour||'')}</textarea></div>
    <div class="field"><label>Liste de présence <span class="faint" id="rCount"></span></label>
      <div class="row" style="gap:6px">${ro?'':'<button type="button" class="btn sm" id="rAllP">Tous présents</button><button type="button" class="btn sm" id="rReset">Tout effacer</button>'}<button type="button" class="btn sm" id="rPrint">${I.print}Imprimer</button><button type="button" class="btn sm" id="rCsv">${I.dl}CSV</button></div>
      <div class="pres" id="rPres"></div></div>
    <div class="field"><label for="rCR">Compte rendu</label><textarea id="rCR" class="input" placeholder="Décisions, montants collectés, prochaines étapes…">${esc(r.compteRendu||'')}</textarea></div><div id="delZone"></div>`,
   ro? `<button class="btn" data-close>Fermer</button>` :
   `${rid?'<button class="btn danger" id="rDel" style="margin-right:auto">Supprimer</button>':''}<button class="btn" data-close>Annuler</button><button class="btn primary" id="rSave">Enregistrer</button>`);
  const scope=()=>{ const vs=[...document.querySelectorAll('[data-rv]:checked')].map(c=>c.dataset.rv);
    return all.filter(m=>(vs.length?vs.includes(m.village):true)||st[m.id]); };
  const counts=list=>{ const c={p:0,e:0,a:0}; list.forEach(m=>c[st[m.id]||'a']++); return c; };
  const renderPres=()=>{
    const list=scope(), c=counts(list);
    $('#rCount').textContent=`(${c.p} présents · ${c.e} excusés · ${c.a} absents)`;
    $('#rPres').innerHTML=groupByVillage(list).map(g=>{ const gc=counts(g.ms);
      return `<div class="pres-h">${esc(g.v.nom)} <span class="faint">· ${gc.p}/${g.ms.length} présents</span></div>`+g.ms.map(m=>`<div class="pres-r"><span class="grow">${nameHTML(m)}</span><div class="seg" role="group" aria-label="Présence de ${esc(m.nom)}">${PRES.map(([k,l])=>`<button type="button" data-ps="${m.id}" data-v="${k}" aria-pressed="${(st[m.id]||'a')===k}" ${ro?'disabled':''}>${l}</button>`).join('')}</div></div>`).join(''); }).join('')
      || '<div class="faint" style="padding:12px">Aucun membre dans ces villages.</div>';
  };
  renderPres();
  document.querySelectorAll('[data-rv]').forEach(c=>c.addEventListener('change',renderPres));
  $('#rPres').addEventListener('click',e=>{ const b=e.target.closest('[data-ps]'); if(!b||ro) return;
    const sc=$('#rPres').scrollTop; st[b.dataset.ps]=b.dataset.v==='a'?undefined:b.dataset.v; renderPres(); $('#rPres').scrollTop=sc;
    const n=$(`#rPres [data-ps="${b.dataset.ps}"][data-v="${b.dataset.v}"]`); n&&n.focus(); });
  const ap=$('#rAllP'); if(ap) ap.onclick=()=>{ scope().forEach(m=>st[m.id]='p'); renderPres(); };
  const rs=$('#rReset'); if(rs) rs.onclick=()=>{ Object.keys(st).forEach(k=>delete st[k]); renderPres(); };
  const cur=()=>({...r,date:$('#rDate').value,heure:$('#rHeure').value,chez:$('#rChez').value,villages:[...document.querySelectorAll('[data-rv]:checked')].map(c=>c.dataset.rv),ordreDuJour:$('#rOdj').value.trim()});
  $('#rPrint').onclick=()=>printSheet(cur(),scope(),st);
  $('#rCsv').onclick=()=>{ const rows=[['Village','N°','Nom et prénoms','Contact','Présence']]; let i=0;
    groupByVillage(scope()).forEach(g=>g.ms.forEach(m=>{ i++; rows.push([g.v.nom,i,fullName(m),phones(m)[0]?.num||'',PRES_LABEL[st[m.id]||'a']]); }));
    save('ABECAM_presence_'+($('#rDate').value||'reunion')+'.csv',rows); };
  if(ro){ document.querySelectorAll('#layer .drawer-b input,#layer .drawer-b select,#layer .drawer-b textarea').forEach(x=>x.disabled=true); return; }
  $('#rSave').onclick=async()=>{
    const ids=Object.keys(st).filter(k=>st[k]);
    const data={date:$('#rDate').value, heure:$('#rHeure').value, chez:$('#rChez').value,
      villages:[...document.querySelectorAll('[data-rv]:checked')].map(c=>c.dataset.rv),
      presents:ids.filter(k=>st[k]==='p'), excuses:ids.filter(k=>st[k]==='e'),
      ordreDuJour:$('#rOdj').value.trim(), compteRendu:$('#rCR').value.trim(), maj:new Date().toISOString()};
    if(!data.date){ toast('Indiquez la date de la réunion.'); return; }
    const ref= rid? S.db.doc('reunions/'+rid) : S.db.collection('reunions').doc();
    if(await guard(()=>ref.set(data), rid?'Réunion mise à jour':'Réunion planifiée')) closeDrawer();
  };
  const d=$('#rDel'); if(d) d.onclick=()=>{ $('#delZone').innerHTML=`<div class="confirm">Supprimer cette réunion et sa liste de présence ?<button class="btn sm danger" id="rDelOk">Supprimer</button></div>`;
    $('#rDelOk').onclick=async()=>{ if(await guard(()=>S.db.doc('reunions/'+rid).delete(),'Réunion supprimée')) closeDrawer(); }; };
}

/* ---------- assistance : événement + collecte ---------- */
function openAssistance(id){
  const a = id? S.assistances.find(x=>x.id===id) : {type:'deces',membre:'',concerne:'',date:new Date().toISOString().slice(0,10),montantParMembre:+(S.config.assistDefauts||{}).deces||0,montantVerse:0,statut:'ouverte',notes:''};
  if(!a) return;
  const ro=!can.assistance();
  const all=actifs().sort((x,y)=>x.nom.localeCompare(y.nom));
  const myMid=S.profile&&S.profile.membre_id;
  const canSee=m=>can.seeAssAll()||(S.role==='responsable'&&m.village===S.myVillage)||(S.role==='membre'&&m.id===myMid);
  const canPay=m=>can.cot(m);
  const collHTML=()=>{
    const bm=$('#aMem')?$('#aMem').value:a.membre;
    const pool=all.filter(m=>m.id!==bm&&canSee(m));
    if(!pool.length) return '<div class="faint" style="padding:12px">Aucune contribution à afficher.</div>';
    return groupByVillage(pool).map(g=>`<div class="pres-h">${esc(g.v.nom)} <span class="faint">· ${g.ms.length} membres</span></div>`+g.ms.map(m=>`<div class="pres-r"><span class="grow">${nameHTML(m)}</span>
      <input class="input amt" inputmode="numeric" data-pay="${m.id}" value="${payOf(a.id,m.id)||''}" placeholder="0" ${canPay(m)?'':'disabled'} aria-label="Contribution de ${esc(m.nom)}">
      ${canPay(m)?`<button type="button" class="btn sm" data-paid="${m.id}">Payé</button>`:''}</div>`).join('')).join('');
  };
  const cur=()=>$('#aMem')?({...a,membre:$('#aMem').value,montantParMembre:+String($('#aPar').value).replace(/\D/g,'')||0,montantVerse:+String($('#aVer').value).replace(/\D/g,'')||0}):a;
  const totHTML=()=>{ if(!id||!can.seeAssAll()) return ''; const t=assTotals(cur());
    return `<div class="row" style="gap:6px"><span class="chip">Attendu ${money(t.att)}</span><span class="chip ok">Collecté ${money(t.col)}</span><span class="chip ${t.reste?'warn':'ok'}">Reste ${money(t.reste)}</span><span class="chip acc">Solde ${money(t.solde)}</span><span class="chip">${t.n}/${t.pool.length} ont contribué</span></div>`; };
  drawer(id?'Assistance':'Nouvelle assistance', `
    <div class="f2"><div class="field"><label for="aType">Type</label><select id="aType" class="input">${Object.entries(ATYPES).map(([k,[l]])=>`<option value="${k}" ${a.type===k?'selected':''}>${l}</option>`).join('')}</select></div>
    <div class="field"><label for="aDate">Date</label><input id="aDate" type="date" class="input" value="${esc(a.date)}"></div></div>
    <div class="field"><label for="aMem">Membre concerné (bénéficiaire)</label><select id="aMem" class="input"><option value="">— Choisir —</option>${all.map(m=>`<option value="${m.id}" ${a.membre===m.id?'selected':''}>${esc(fullName(m))}${m.village?' ('+esc(vName(m.village))+')':''}</option>`).join('')}</select></div>
    <div class="field"><label for="aCon">Précision</label><input id="aCon" class="input" value="${esc(a.concerne||'')}" placeholder="ex. décès de son père, naissance d’une fille…"></div>
    <div class="f2"><div class="field"><label for="aPar">Contribution par membre</label><input id="aPar" class="input" inputmode="numeric" value="${a.montantParMembre||''}" placeholder="0"></div>
    <div class="field"><label for="aVer">Montant remis au bénéficiaire</label><input id="aVer" class="input" inputmode="numeric" value="${a.montantVerse||''}" placeholder="0"></div></div>
    <div class="field"><label for="aStat">Statut</label><select id="aStat" class="input"><option value="ouverte">En cours</option><option value="cloturee" ${a.statut==='cloturee'?'selected':''}>Clôturée</option></select></div>
    <div class="field"><label for="aNotes">Notes</label><textarea id="aNotes" class="input">${esc(a.notes||'')}</textarea></div>
    ${id?`<div class="field"><label>Collecte</label><div id="aTot">${totHTML()}</div>
      <div class="row" style="gap:6px">${a.statut!=='cloturee'&&mmMembres().some(m=>m.id!==a.membre)?`<button type="button" class="btn sm primary" id="aMM">${I.phone}Payer par mobile money</button>`:''}${can.seeAssAll()?`<button type="button" class="btn sm" id="aCsv">${I.dl}Exporter (CSV)</button>`:''}</div>
      <div class="pres" id="aColl">${collHTML()}</div></div>`:'<p class="faint" style="margin:0;font-size:13px">Enregistrez l’événement pour saisir les contributions des membres.</p>'}
    <div id="delZone"></div>`,
   ro? `<button class="btn" data-close>Fermer</button>` :
   `${id&&S.role==='admin'?'<button class="btn danger" id="aDel" style="margin-right:auto">Supprimer</button>':''}<button class="btn" data-close>Annuler</button><button class="btn primary" id="aSave">Enregistrer</button>`);
  if(ro){ ['aType','aDate','aMem','aCon','aPar','aVer','aStat','aNotes'].forEach(x=>{ const e=$('#'+x); if(e) e.disabled=true; }); }
  if(!id&&!ro){ $('#aType').addEventListener('change',()=>{ $('#aPar').value=+(S.config.assistDefauts||{})[$('#aType').value]||''; }); }
  const refresh=()=>{ const t=$('#aTot'); if(t) t.innerHTML=totHTML(); };
  const savePay=async(mid,val,inp)=>{
    const k=pkey(id,mid), prev=S.paiements.get(k);
    S.paiements.set(k,{assistance:id,membre:mid,montant:val}); refresh();
    const ok=await guard(()=>S.db.doc('paiements/'+k).set({assistance:id,membre:mid,montant:val,maj:new Date().toISOString()}));
    if(!ok){ if(prev) S.paiements.set(k,prev); else S.paiements.delete(k); if(inp) inp.value=prev?.montant||''; refresh(); }
  };
  const coll=$('#aColl');
  if(coll){
    coll.addEventListener('change',e=>{ const i=e.target.closest('[data-pay]'); if(!i) return;
      const v=+String(i.value).replace(/\D/g,'')||0; i.value=v||''; if(v===payOf(id,i.dataset.pay)) return; savePay(i.dataset.pay,v,i); });
    coll.addEventListener('click',e=>{ const b=e.target.closest('[data-paid]'); if(!b) return;
      const i=coll.querySelector(`[data-pay="${b.dataset.paid}"]`); const v=cur().montantParMembre;
      if(!v){ toast('Indiquez d’abord la contribution par membre, puis enregistrez.'); return; }
      i.value=v; savePay(b.dataset.paid,v,i); });
    ['aPar','aVer'].forEach(x=>$('#'+x).addEventListener('input',refresh));
    $('#aMem').addEventListener('change',()=>{ coll.innerHTML=collHTML(); refresh(); });
  }
  const mmb=$('#aMM'); if(mmb) mmb.onclick=()=>{ closeDrawer(); setTimeout(()=>openPaiement(id),0); };
  const csv=$('#aCsv'); if(csv) csv.onclick=()=>{ const c=cur(); const pool=all.filter(m=>m.id!==c.membre);
    const rows=[['Village','Nom et prénoms','Contact','Contribution attendue','Versé','Reste']];
    groupByVillage(pool).forEach(g=>g.ms.forEach(m=>{ const v=payOf(id,m.id); rows.push([g.v.nom,fullName(m),phones(m)[0]?.num||'',c.montantParMembre,v,Math.max(0,c.montantParMembre-v)]); }));
    save('ABECAM_assistance_'+(c.date||'')+'.csv',rows); };
  if(ro) return;
  $('#aSave').onclick=async()=>{
    const c=cur();
    if(!$('#aDate').value){ toast('Indiquez la date.'); return; }
    if(!c.membre && !$('#aCon').value.trim()){ toast('Choisissez le membre concerné ou ajoutez une précision.'); return; }
    const data={type:$('#aType').value,membre:c.membre,concerne:$('#aCon').value.trim(),date:$('#aDate').value,montantParMembre:c.montantParMembre,montantVerse:c.montantVerse,statut:$('#aStat').value,notes:$('#aNotes').value.trim(),maj:new Date().toISOString()};
    const ref= id? S.db.doc('assistances/'+id) : S.db.collection('assistances').doc();
    $('#aSave').disabled=true;
    if(await guard(()=>ref.set(data), id?'Assistance mise à jour':'Assistance enregistrée')){
      if(!id){ S.assistances.push({id:ref.id,...data}); closeDrawer(); openAssistance(ref.id); }
      else closeDrawer();
    } else { const b=$('#aSave'); if(b) b.disabled=false; }
  };
  const del=$('#aDel'); if(del) del.onclick=()=>{
    $('#delZone').innerHTML=`<div class="confirm">Supprimer cette assistance et toutes les contributions enregistrées ?<button class="btn sm danger" id="aDelOk">Supprimer</button></div>`;
    $('#aDelOk').onclick=async()=>{ if(await guard(()=>S.db.doc('assistances/'+id).delete(),'Assistance supprimée')) closeDrawer(); };
  };
}

function openMerge(aid){
  const a=S.alertes.find(x=>x.id===aid); if(!a) return; const [m1,m2]=a.membres.map(id=>S.membres.get(id));
  if(!m1||!m2) return;
  const card=(m,i)=>`<label class="panel" style="padding:12px 14px;display:flex;gap:10px;cursor:pointer"><input type="radio" name="keep" value="${m.id}" ${i===0?'checked':''}><div><div>${nameHTML(m)}</div><div class="row" style="gap:6px;margin-top:4px">${phones(m).map(p=>telHTML(p,false)).join('')}</div><div class="faint" style="font-size:13px">${m.village?vName(m.village):'Sans village'}${m.no?' · N° '+m.no:''}</div></div></label>`;
  drawer('Fusionner un doublon', `<p class="muted" style="margin:0">Choisissez la fiche à conserver. Les numéros et le village de l’autre fiche la complètent, puis l’autre fiche passe en statut « Inactif ».</p>${card(m1,0)}${card(m2,1)}`,
    `<button class="btn" data-close>Annuler</button><button class="btn primary" id="mgOk">Fusionner</button>`);
  $('#mgOk').onclick=async()=>{
    const keep=document.querySelector('input[name=keep]:checked').value; const k=S.membres.get(keep), o=keep===m1.id?m2:m1;
    const patch={}; for(const [op] of OPS) if(!k[op]&&o[op]) patch[op]=o[op]; if(!k.village&&o.village) patch.village=o.village;
    const ok = (!Object.keys(patch).length || await guard(()=>S.db.doc('membres/'+keep).update(patch)))
      && await guard(()=>S.db.doc('membres/'+o.id).update({statut:'inactif',notes:((o.notes||'')+' Fusionné avec '+fullName(k)+'.').trim()}))
      && await guard(()=>S.db.doc('alertes/'+aid).update({resolu:true}),'Fiches fusionnées');
    if(ok) closeDrawer();
  };
}

/* ---------- photo : recadrage portrait 4:5, 480x600 JPEG ---------- */
function portrait(file){
  return new Promise((res,rej)=>{
    const url=URL.createObjectURL(file), img=new Image();
    img.onload=()=>{ const W=480,H=600, r=W/H; let sw=img.width, sh=img.height, sx=0, sy=0;
      if(sw/sh>r){ sw=sh*r; sx=(img.width-sw)/2; } else { sh=sw/r; sy=(img.height-sh)/2.6; }
      const c=document.createElement('canvas'); c.width=W; c.height=H; c.getContext('2d').drawImage(img,sx,sy,sw,sh,0,0,W,H);
      URL.revokeObjectURL(url); c.toBlob(b=>b?res(b):rej({code:'transform_error'}),'image/jpeg',.85); };
    img.onerror=()=>{ URL.revokeObjectURL(url); rej({code:'invalid_request'}); };
    img.src=url;
  });
}

/* ---------- exports CSV ---------- */
const csvCell=v=>{ const s=String(v??''); return /[;"\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s; };
function save(name, rows){
  const text='﻿'+rows.map(r=>r.map(csvCell).join(';')).join('\r\n');
  const url=URL.createObjectURL(new Blob([text],{type:'text/csv;charset=utf-8'}));
  const a=document.createElement('a'); a.href=url; a.download=name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),4000); toast('Fichier prêt : '+name);
}
function exportMembres(){
  const rows=[['N°','Civilité','Nom et prénoms','Orange','MTN','Moov','Village','Statut','Notes']];
  [...S.membres.values()].sort((a,b)=>a.nom.localeCompare(b.nom)).forEach(m=>rows.push([m.no||'',m.civilite,m.nom,m.orange,m.mtn,m.moov,m.village?vName(m.village):'',m.statut||'actif',m.notes||'']));
  save('ABECAM_membres.csv',rows);
}
function exportCotis(){
  const rows=[['Village','N°','Nom et prénoms','Contact','Mensuelle','Exceptionnelle']];
  S.villages.forEach(v=>membresOf(v.id).forEach((m,i)=>{ const c=cotOf(m.id); rows.push([v.nom,i+1,fullName(m),phones(m)[0]?.num||'',c.mensuelle||0,c.exceptionnelle||0]); }));
  save('ABECAM_cotisations_'+S.mois+'.csv',rows);
}

/* ---------- données en direct ---------- */
let unCot=null, photoTimer=null;
function subscribeCotis(){
  if(!S.db) return; if(unCot) unCot(); S.ready.cotis=false; S.cotis=new Map();
  unCot=S.db.collection('cotisations').where('mois','==',S.mois).onSnapshot(snap=>{
    S.cotis=new Map(snap.docs.map(d=>{ const x=d.data(); return [x.membre,x]; })); S.ready.cotis=true; render();
  }, onErr);
}
function onErr(e){ if(e && e.code==='auth'){ toast('Session expirée. Reconnectez-vous.'); } setConn(false); }
function setConn(on){ $('#conn').innerHTML=`<i class="dot ${on?'on':''}"></i>${on?'Données synchronisées':'Hors ligne'}`; }
async function loadPhotoUrls(){
  const need=[...new Set([...S.membres.values()].map(m=>m.photo).filter(p=>p&&!S.photoUrls.has(p)))];
  if(!need.length) return;
  try{ for(const x of await AB.photos.signed(need)) S.photoUrls.set(x.path,x.url); render(); }catch(e){}
}
function subscribeAll(){
  const db=S.db, u=S.unsub;
  u.push(db.collection('membres').onSnapshot(snap=>{ S.membres=new Map(snap.docs.map(d=>[d.id,{id:d.id,...d.data()}])); S.ready.membres=true; render(); loadPhotoUrls(); }, onErr));
  u.push(db.collection('villages').onSnapshot(snap=>{ S.villages=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(a.ordre||0)-(b.ordre||0)); S.ready.villages=true; render(); }, onErr));
  u.push(db.collection('reunions').onSnapshot(snap=>{ S.reunions=snap.docs.map(d=>({id:d.id,...d.data()})); S.ready.reunions=true; render(); }, onErr));
  u.push(db.collection('alertes').onSnapshot(snap=>{ S.alertes=snap.docs.map(d=>({id:d.id,...d.data()})); S.ready.alertes=true; render(); }, onErr));
  u.push(db.doc('config/main').onSnapshot(snap=>{ if(snap.exists) S.config={...S.config,...snap.data()}; S.ready.config=true; render(); }, onErr));
  u.push(db.collection('assistances').onSnapshot(snap=>{ S.assistances=snap.docs.map(d=>({id:d.id,...d.data()})); S.ready.assistances=true; render(); }, onErr));
  u.push(db.collection('paiements').onSnapshot(snap=>{ S.paiements=new Map(snap.docs.map(d=>{ const x=d.data(); return [d.id,x]; })); S.ready.paiements=true; render(); }, onErr));
  u.push(db.collection('mm').onSnapshot(snap=>{ S.mm=snap.docs.map(d=>({id:d.id,...d.data()})); S.ready.mm=true; render(); }, onErr));
  subscribeCotis();
  photoTimer=setInterval(()=>{ S.photoUrls=new Map(); loadPhotoUrls(); },50*60*1000);
}
function teardown(){
  S.unsub.forEach(f=>{ try{f()}catch(e){} }); S.unsub=[]; if(unCot){ unCot(); unCot=null; } clearInterval(photoTimer);
  AB.stop(); resetData(); S.role=null; S.user=null; S.profile=null; S.myVillage=null; S.db=null;
  $('#main').innerHTML=''; $('#layer').innerHTML=''; $('#app').hidden=true;
}

/* ---------- démarrage ---------- */
async function enter(){
  const session=await AB.auth.session();
  if(!session){ showAuth('login'); return; }
  let profile;
  try{ profile=await AB.profile(session.user.id); }
  catch(e){ showAuth('login',{kind:'err',text:'Connexion à la base impossible. Réessayez dans un instant.'}); return; }
  S.user=session.user;
  if(!profile){ showAuth('noprofile'); return; }
  if(S.role && S.user.id===session.user.id && !$('#app').hidden) return;
  S.profile=profile; S.role=profile.role; S.myVillage=profile.village_id||null;
  let v=null; try{ v=localStorage.getItem('abecam.view'); }catch(e){}
  const h=location.hash.replace('#','');
  S.view = [h,v].find(x=>x && (ROLE_VIEWS[S.role]||[]).includes(x)) || ROLE_VIEWS[S.role][0];
  $('#auth').hidden=true; $('#app').hidden=false;
  $('#who').textContent=(ROLE_LABEL[S.role]||'')+' · '+(S.user.email||'');
  setConn(true); S.db=AB.db; subscribeAll(); render(true);
}
AB.auth.on((evt,session)=>{
  if(evt==='PASSWORD_RECOVERY'){ AB.needsPassword=true; S.user=session?.user||null; showAuth('setpw'); return; }
  if(evt==='SIGNED_OUT'){ teardown(); showAuth('login'); return; }
  if(evt==='SIGNED_IN' && !AB.needsPassword && !(S.role && S.user && session && S.user.id===session.user.id)) enter();
});
(async()=>{
  const s=await AB.auth.session();
  if(/error_code=|error=/.test(AB.initialHash)){ history.replaceState(null,'',location.pathname); showAuth('login',{kind:'err',text:'Ce lien n’est plus valable. Demandez-en un nouveau avec « Mot de passe oublié ».'}); return; }
  if(AB.needsPassword && s){ S.user=s.user; showAuth('setpw'); return; }
  if(s) enter(); else showAuth('login');
})();
})();
