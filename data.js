/* Couche données ABECAM : Supabase (authentification, tables, temps réel, photos).
   Expose window.AB. Aucune clé secrète ici : la sécurité vient des règles RLS de la base. */
(() => {
  const C = window.ABECAM_CONFIG;
  const AB = window.AB = {};
  AB.initialHash = location.hash || '';
  AB.needsPassword = /type=(invite|recovery)/.test(AB.initialHash);

  const sb = AB.sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });

  /* ---------- correspondance champs application <-> colonnes ---------- */
  const SPEC = {
    membres: { table: 'abecam_membres', pk: 'id',
      map: { village: 'village_id', photo: 'photo_path' },
      cols: ['id','no','civilite','nom','orange','mtn','moov','village_id','ordre','statut','notes','alias','source','photo_path','maj'],
      nullable: ['village_id','photo_path','alias','source'] },
    villages: { table: 'abecam_villages', pk: 'id', map: {},
      cols: ['id','nom','couple','ordre','responsable','lat','lon','precision'],
      nullable: ['responsable'] },
    cotisations: { table: 'abecam_cotisations', pk: null,
      map: { membre: 'membre_id', village: 'village_id' },
      cols: ['membre_id','mois','village_id','mensuelle','exceptionnelle','maj'],
      nullable: ['village_id'] },
    reunions: { table: 'abecam_reunions', pk: 'id',
      map: { ordreDuJour: 'ordre_du_jour', compteRendu: 'compte_rendu' },
      cols: ['id','date','heure','chez','villages','ordre_du_jour','presents','excuses','compte_rendu','maj'],
      nullable: ['heure','chez'] },
    assistances: { table: 'abecam_assistances', pk: 'id',
      map: { membre: 'membre_id', montantParMembre: 'montant_par_membre', montantVerse: 'montant_verse' },
      cols: ['id','type','membre_id','concerne','date','montant_par_membre','montant_verse','statut','notes','maj'],
      nullable: ['membre_id'] },
    paiements: { table: 'abecam_assistance_paiements', pk: null,
      map: { assistance: 'assistance_id', membre: 'membre_id' },
      cols: ['assistance_id','membre_id','montant','maj'], nullable: [] },
    alertes: { table: 'abecam_alertes', pk: 'id', map: {},
      cols: ['id','type','tel','membres','detail','resolu'],
      nullable: ['tel','detail'] },
    config: { table: 'abecam_config', pk: 'id', map: { modeleRappel: 'modele_rappel', assistDefauts: 'assist_defauts', moyensPaiement: 'moyens_paiement', consignePaiement: 'consigne_paiement' },
      cols: ['id','nom','mensuelle','devise','indicatif','modele_rappel','assist_defauts','moyens_paiement','consigne_paiement'], nullable: [] },
    mm: { table: 'abecam_paiements_mm', pk: 'id', map: { membre: 'membre_id', assistance: 'assistance_id', motifRefus: 'motif_refus', creeLe: 'cree_le', traiteLe: 'traite_le' },
      cols: ['id','membre_id','assistance_id','mois','nature','montant','operateur','reference','statut','motif_refus','cree_le','traite_le','declare_par'], nullable: ['motif_refus','mois','assistance_id'] }
  };
  const REV = {};
  for (const [k, s] of Object.entries(SPEC)) REV[k] = Object.fromEntries(Object.entries(s.map).map(([a, b]) => [b, a]));

  function toDb(coll, obj) {
    const s = SPEC[coll], out = {};
    for (const [k, v] of Object.entries(obj || {})) {
      const col = s.map[k] || k;
      if (!s.cols.includes(col) || v === undefined) continue;
      out[col] = (s.nullable.includes(col) && v === '') ? null : v;
    }
    return out;
  }
  function fromDb(coll, row) {
    const s = SPEC[coll], out = {};
    for (const [col, v] of Object.entries(row)) {
      const k = REV[coll][col] || col;
      out[k] = (v === null && s.nullable.includes(col) && col !== 'alias' && col !== 'source') ? '' : v;
    }
    return out;
  }
  const rowId = (coll, r) => coll === 'cotisations' ? r.mois + '_' + r.membre_id : coll === 'paiements' ? r.assistance_id + '_' + r.membre_id : String(r[SPEC[coll].pk]);
  const newId = coll => coll === 'membres' ? 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5) : crypto.randomUUID();

  function fail(error) {
    const code = error && (error.code === '42501' || /row-level security|permission denied/i.test(error.message || '')) ? 'denied'
      : (error && error.code === 'PGRST301') ? 'auth' : (error && error.code) || 'error';
    const e = new Error((error && error.message) || 'Erreur'); e.code = code; return e;
  }

  /* ---------- lecture en direct (récupération + temps réel) ---------- */
  let chanSeq = 0;
  function listen(coll, filter, cb, onErr) {
    const s = SPEC[coll]; let dead = false, timer = null;
    const load = async () => {
      const rows = [];
      for (let from = 0; ; from += 1000) {
        let q = sb.from(s.table).select('*').order(s.cols[0]).range(from, from + 999);
        if (filter) q = q.eq(filter[0], filter[1]);
        const { data, error } = await q;
        if (dead) return;
        if (error) { onErr && onErr(fail(error)); return; }
        rows.push(...data);
        if (data.length < 1000) break;
      }
      const data = rows;
      cb(data.map(r => ({ id: rowId(coll, r), data: () => fromDb(coll, r), _row: r })));
    };
    load();
    const ch = sb.channel('ab-' + coll + '-' + (++chanSeq))
      .on('postgres_changes', { event: '*', schema: 'public', table: s.table }, () => { clearTimeout(timer); timer = setTimeout(load, 200); })
      .subscribe();
    return () => { dead = true; clearTimeout(timer); sb.removeChannel(ch); };
  }

  const db = {
    collection(coll) {
      return {
        doc: id => docRef(coll, id || newId(coll)),
        where: (field, op, value) => ({ onSnapshot: (cb, err) => listen(coll, [SPEC[coll].map[field] || field, value], docs => cb({ docs }), err) }),
        onSnapshot: (cb, err) => listen(coll, null, docs => cb({ docs }), err)
      };
    },
    doc(path) { const i = path.indexOf('/'); return docRef(path.slice(0, i), path.slice(i + 1)); }
  };

  function docRef(coll, id) {
    const s = SPEC[coll];
    return {
      id,
      async set(data) {
        let row = toDb(coll, data), conflict;
        if (coll === 'config') { row.id = 1; conflict = 'id'; }
        else if (coll === 'cotisations') { conflict = 'membre_id,mois'; }
        else if (coll === 'paiements') { conflict = 'assistance_id,membre_id'; }
        else { row[s.pk] = id; conflict = s.pk; }
        if (coll === 'mm') { const r = await sb.from(s.table).insert(row); if (r.error) throw fail(r.error); return; }
        const { error } = await sb.from(s.table).upsert(row, { onConflict: conflict });
        if (error) throw fail(error);
      },
      async update(patch) {
        let q = sb.from(s.table).update(toDb(coll, patch));
        q = coll === 'config' ? q.eq('id', 1) : q.eq(s.pk, id);
        const { data, error } = await q.select();
        if (error) throw fail(error);
        if (!data.length) throw fail({ code: '42501', message: 'row-level security' });
      },
      async delete() {
        const { data, error } = await sb.from(s.table).delete().eq(s.pk, id).select();
        if (error) throw fail(error);
        if (!data.length) throw fail({ code: '42501', message: 'row-level security' });
      },
      onSnapshot(cb, err) {
        return listen(coll, null, docs => {
          const d = coll === 'config' ? docs[0] : docs.find(x => x.id === id);
          cb({ exists: !!d, data: () => d ? d.data() : null });
        }, err);
      }
    };
  }
  AB.db = db;

  /* ---------- authentification ---------- */
  AB.auth = {
    session: async () => (await sb.auth.getSession()).data.session,
    signIn: async (email, password) => { const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error; },
    signOut: async () => { await sb.auth.signOut(); },
    reset: async (email) => { const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname }); if (error) throw error; },
    setPassword: async (password) => { const { error } = await sb.auth.updateUser({ password }); if (error) throw error; },
    on: cb => sb.auth.onAuthStateChange((evt, session) => setTimeout(() => cb(evt, session), 0))
  };
  AB.profile = async uid => {
    const { data, error } = await sb.from('abecam_profiles').select('*').eq('user_id', uid).maybeSingle();
    if (error) throw fail(error);
    return data;
  };
  AB.stop = () => sb.removeAllChannels();

  /* ---------- gestion des comptes (administrateur) ---------- */
  AB.comptes = async () => {
    const { data, error } = await sb.rpc('abecam_comptes');
    if (error) throw fail(error);
    return data || [];
  };
  AB.setAccess = async (uid, role, villageId, nom, membreId) => {
    const row = { user_id: uid, role, village_id: role === 'responsable' ? villageId : null, membre_id: role === 'membre' ? (membreId || null) : null, nom: nom || null };
    const { error } = await sb.from('abecam_profiles').upsert(row, { onConflict: 'user_id' });
    if (error) throw fail(error);
  };
  AB.adminCompte = async (action, payload) => {
    const { data, error } = await sb.functions.invoke('abecam-comptes', { body: { action, ...payload } });
    if (error) {
      let msg = 'Opération impossible pour le moment.';
      try { const j = await error.context.json(); if (j && j.error) msg = j.error; } catch (e) {}
      throw Object.assign(new Error(msg), { code: 'msg' });
    }
    if (data && data.error) throw Object.assign(new Error(data.error), { code: 'msg' });
    return data;
  };
  AB.validerPaiement = async id => {
    const { error } = await sb.rpc('abecam_valider_paiement', { p_id: id });
    if (error) throw fail(error);
  };
  AB.removeAccess = async uid => {
    const { data, error } = await sb.from('abecam_profiles').delete().eq('user_id', uid).select();
    if (error) throw fail(error);
    if (!data || !data.length) throw Object.assign(new Error('denied'), { code: 'denied' });
  };

  /* ---------- photos (bucket privé : liens signés temporaires) ---------- */
  AB.photos = {
    upload: async blob => {
      const path = crypto.randomUUID() + '.jpg';
      const { error } = await sb.storage.from(C.BUCKET).upload(path, blob, { contentType: 'image/jpeg', upsert: false });
      if (error) throw fail(error);
      return path;
    },
    remove: async path => { await sb.storage.from(C.BUCKET).remove([path]); },
    signed: async paths => {
      if (!paths.length) return [];
      const { data, error } = await sb.storage.from(C.BUCKET).createSignedUrls(paths, 3600);
      if (error) throw fail(error);
      return data.filter(x => x.signedUrl).map(x => ({ path: x.path, url: x.signedUrl }));
    }
  };
})();
