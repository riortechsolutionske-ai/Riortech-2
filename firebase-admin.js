/*
 * Firebase/Firestore integration and the admin dashboard (auth, and
 * CRUD for portfolio projects + pricing packages). Firestore is treated
 * as optional: if it fails to load or is unreachable, every function
 * here degrades gracefully and the site keeps running on the built-in
 * seed data from data.js.
 */

/* Firebase project config for Riortech Solutions.
   If this fails to load (offline, blocked, or misconfigured), the site
   falls back gracefully to the built-in sample data below — nothing breaks. */
const firebaseConfig = {
  apiKey: "AIzaSyCHepgtQ_axU8NspVhks9anmZQpzpXUMNg",
  authDomain: "riortech-af066.firebaseapp.com",
  projectId: "riortech-af066",
  storageBucket: "riortech-af066.firebasestorage.app",
  messagingSenderId: "541388373122",
  appId: "1:541388373122:web:9dee57a5f8da476024c89b",
  measurementId: "G-L80KFC3EK0"
};
let fbApp, db, auth, fbReady = false;
try {
  fbApp = firebase.initializeApp(firebaseConfig);
  db = firebase.firestore();
  auth = firebase.auth();
  fbReady = true;
} catch(err){
  console.warn('Firebase failed to initialize — using built-in sample data instead.', err);
}

/* ---------------- FIRESTORE: LOAD + SEED ---------------- */
/* On first load ever, Firestore collections are empty, so we seed them
   with the built-in sample data. After that, Firestore is the source of
   truth for every visitor. If Firestore can't be reached at all, the
   seed arrays already loaded above keep the site fully functional. */
async function syncPortfolioFromFirestore(){
  if(!fbReady) return;
  try{
    const snap = await db.collection('portfolio').orderBy('order').get();
    if(snap.empty){
      const batch = db.batch();
      PORTFOLIO_SEED.forEach((p,i) => {
        const ref = db.collection('portfolio').doc(String(p.id));
        batch.set(ref, {...p, order:i});
      });
      await batch.commit();
    } else {
      PORTFOLIO.length = 0;
      snap.forEach(doc => PORTFOLIO.push({id:doc.id, ...doc.data()}));
    }
  } catch(err){
    console.warn('Could not sync portfolio from Firestore, using seed data.', err);
  }
}
async function syncPricingFromFirestore(){
  if(!fbReady) return;
  try{
    const snap = await db.collection('pricing').orderBy('order').get();
    if(snap.empty){
      const batch = db.batch();
      PACKAGES.forEach((p,i) => {
        const ref = db.collection('pricing').doc();
        batch.set(ref, {...p, order:i});
      });
      await batch.commit();
      // re-fetch so in-memory PACKAGES get real Firestore doc ids
      const snap2 = await db.collection('pricing').orderBy('order').get();
      PACKAGES.length = 0;
      snap2.forEach(doc => PACKAGES.push({id:doc.id, ...doc.data()}));
    } else {
      PACKAGES.length = 0;
      snap.forEach(doc => PACKAGES.push({id:doc.id, ...doc.data()}));
    }
  } catch(err){
    console.warn('Could not sync pricing from Firestore, using seed data.', err);
  }
}
async function refreshLiveDataFromFirestore(){
  await Promise.all([syncPortfolioFromFirestore(), syncPricingFromFirestore()]);
  renderPfFilters(); renderPortfolio();
  renderHomeProjects();
  renderPricing();
  if(document.getElementById('page-admin').classList.contains('active')) renderAdminLists();
}

/* ---------------- ADMIN: AUTH ---------------- */
function adminLogin(){
  const email = document.getElementById('adminEmail').value.trim();
  const pass = document.getElementById('adminPassword').value;
  const errEl = document.getElementById('adminLoginError');
  errEl.style.display = 'none';
  if(!fbReady){ errEl.textContent = 'Firebase is not connected right now — please try again shortly.'; errEl.style.display='block'; return; }
  if(!email || !pass){ errEl.textContent = 'Enter both email and password.'; errEl.style.display='block'; return; }
  auth.signInWithEmailAndPassword(email, pass).catch(err => {
    errEl.textContent = 'Login failed: ' + (err.message || 'check your email and password.');
    errEl.style.display = 'block';
  });
}
function adminLogout(){
  if(fbReady) auth.signOut();
}
if(typeof fbReady !== 'undefined'){
  document.addEventListener('DOMContentLoaded', () => {
    const statusNote = document.getElementById('fbStatusNote');
    if(!fbReady){
      if(statusNote) statusNote.textContent = 'Firebase is not connected — admin login is unavailable until it is.';
      return;
    }
    if(statusNote) statusNote.textContent = 'Connected to Riortech Firebase project.';
    auth.onAuthStateChanged(user => {
      const loginView = document.getElementById('adminLoginView');
      const dashView = document.getElementById('adminDashView');
      if(user){
        loginView.style.display = 'none';
        dashView.style.display = 'block';
        document.getElementById('adminUserEmail').textContent = user.email;
        renderAdminLists();
      } else {
        loginView.style.display = 'block';
        dashView.style.display = 'none';
      }
    });
  });
}

/* ---------------- ADMIN: TABS ---------------- */
function setAdminTab(btn, tab){
  document.querySelectorAll('#adminDashView .filter-pills .pill').forEach(p=>p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('adminTab-portfolio').style.display = tab==='portfolio' ? 'block':'none';
  document.getElementById('adminTab-pricing').style.display = tab==='pricing' ? 'block':'none';
}

/* ---------------- ADMIN: RENDER LISTS ---------------- */
function renderAdminLists(){
  renderAdminPfList();
  renderAdminPkgList();
}
function renderAdminPfList(){
  const box = document.getElementById('adminPfList');
  if(!box) return;
  if(!PORTFOLIO.length){ box.innerHTML = '<p style="color:var(--ink-3)">No portfolio projects yet — add your first one above.</p>'; return; }
  box.innerHTML = PORTFOLIO.map(p => `
    <div class="admin-row">
      <img src="${p.img}" alt="${p.title}">
      <div class="ar-info"><strong>${p.title}</strong><span>${p.cat} · ${p.industry||'—'}</span></div>
      <div class="ar-actions">
        <button onclick='editPortfolioItem(${JSON.stringify(String(p.id))})' aria-label="Edit"><i class="fa-solid fa-pen"></i></button>
        <button class="danger" onclick="deletePortfolioItem('${p.id}')" aria-label="Delete"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`).join('');
}
function renderAdminPkgList(){
  const box = document.getElementById('adminPkgList');
  if(!box) return;
  if(!PACKAGES.length){ box.innerHTML = '<p style="color:var(--ink-3)">No packages yet — add your first one above.</p>'; return; }
  const sorted = [...PACKAGES].sort((a,b)=>(a.order||0)-(b.order||0));
  box.innerHTML = sorted.map(p => `
    <div class="admin-row">
      <div class="ar-info"><strong>${p.name} ${p.popular?'⭐':''}</strong><span>KSh ${(p.price||0).toLocaleString()} · ${(p.incl||[]).length} features included</span></div>
      <div class="ar-actions">
        <button onclick='editPackage(${JSON.stringify(String(p.id))})' aria-label="Edit"><i class="fa-solid fa-pen"></i></button>
        <button class="danger" onclick="deletePackage('${p.id}')" aria-label="Delete"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`).join('');
}

/* ---------------- ADMIN: PORTFOLIO CRUD ---------------- */
function resetPfForm(){
  document.getElementById('pfEditId').value = '';
  document.getElementById('pfTitle').value = '';
  document.getElementById('pfCat').value = '';
  document.getElementById('pfIndustry').value = '';
  document.getElementById('pfTech').value = '';
  document.getElementById('pfImg').value = '';
  document.getElementById('pfDesc').value = '';
  document.getElementById('pfFormTitle').textContent = 'Add New Project';
  document.getElementById('pfSaveLabel').textContent = 'Add Project';
}
function editPortfolioItem(id){
  const p = PORTFOLIO.find(x=>String(x.id)===String(id));
  if(!p) return;
  document.getElementById('pfEditId').value = p.id;
  document.getElementById('pfTitle').value = p.title||'';
  document.getElementById('pfCat').value = p.cat||'';
  document.getElementById('pfIndustry').value = p.industry||'';
  document.getElementById('pfTech').value = (p.tech||[]).join(', ');
  document.getElementById('pfImg').value = p.img||'';
  document.getElementById('pfDesc').value = p.desc||'';
  document.getElementById('pfFormTitle').textContent = 'Edit Project';
  document.getElementById('pfSaveLabel').textContent = 'Save Changes';
  window.scrollTo({top:0, behavior:'smooth'});
}
async function savePortfolioItem(){
  if(!fbReady){ toast('Not connected to Firebase — cannot save.', 'fa-triangle-exclamation'); return; }
  const title = document.getElementById('pfTitle').value.trim();
  const cat = document.getElementById('pfCat').value.trim();
  if(!title || !cat){ toast('Title and Category are required.', 'fa-triangle-exclamation'); return; }
  const editId = document.getElementById('pfEditId').value;
  const data = {
    title, cat,
    industry: document.getElementById('pfIndustry').value.trim(),
    tech: document.getElementById('pfTech').value.split(',').map(t=>t.trim()).filter(Boolean),
    img: document.getElementById('pfImg').value.trim() || 'https://picsum.photos/id/60/700/560',
    desc: document.getElementById('pfDesc').value.trim(),
  };
  try{
    if(editId){
      data.order = (PORTFOLIO.find(x=>String(x.id)===String(editId))||{}).order ?? PORTFOLIO.length;
      await db.collection('portfolio').doc(String(editId)).set(data, {merge:true});
      toast('Project updated', 'fa-circle-check');
    } else {
      data.order = PORTFOLIO.length;
      const ref = await db.collection('portfolio').add(data);
      toast('Project added', 'fa-circle-check');
    }
    resetPfForm();
    await refreshLiveDataFromFirestore();
  } catch(err){
    toast('Save failed: ' + err.message, 'fa-triangle-exclamation');
  }
}
async function deletePortfolioItem(id){
  if(!fbReady) return;
  if(!confirm('Delete this project permanently?')) return;
  try{
    await db.collection('portfolio').doc(String(id)).delete();
    toast('Project deleted', 'fa-trash');
    await refreshLiveDataFromFirestore();
  } catch(err){
    toast('Delete failed: ' + err.message, 'fa-triangle-exclamation');
  }
}

/* ---------------- ADMIN: PRICING CRUD ---------------- */
function resetPkgForm(){
  document.getElementById('pkgEditId').value = '';
  document.getElementById('pkgName').value = '';
  document.getElementById('pkgPrice').value = '';
  document.getElementById('pkgDesc').value = '';
  document.getElementById('pkgIncl').value = '';
  document.getElementById('pkgExcl').value = '';
  document.getElementById('pkgPopular').checked = false;
  document.getElementById('pkgFormTitle').textContent = 'Add New Package';
  document.getElementById('pkgSaveLabel').textContent = 'Add Package';
}
function editPackage(id){
  const p = PACKAGES.find(x=>String(x.id)===String(id));
  if(!p) return;
  document.getElementById('pkgEditId').value = p.id;
  document.getElementById('pkgName').value = p.name||'';
  document.getElementById('pkgPrice').value = p.price||0;
  document.getElementById('pkgDesc').value = p.desc||'';
  document.getElementById('pkgIncl').value = (p.incl||[]).join('\n');
  document.getElementById('pkgExcl').value = (p.excl||[]).join('\n');
  document.getElementById('pkgPopular').checked = !!p.popular;
  document.getElementById('pkgFormTitle').textContent = 'Edit Package';
  document.getElementById('pkgSaveLabel').textContent = 'Save Changes';
  window.scrollTo({top:0, behavior:'smooth'});
}
async function savePackage(){
  if(!fbReady){ toast('Not connected to Firebase — cannot save.', 'fa-triangle-exclamation'); return; }
  const name = document.getElementById('pkgName').value.trim();
  const price = parseInt(document.getElementById('pkgPrice').value, 10);
  if(!name || !price){ toast('Name and Price are required.', 'fa-triangle-exclamation'); return; }
  const editId = document.getElementById('pkgEditId').value;
  const data = {
    name, price,
    desc: document.getElementById('pkgDesc').value.trim(),
    incl: document.getElementById('pkgIncl').value.split('\n').map(t=>t.trim()).filter(Boolean),
    excl: document.getElementById('pkgExcl').value.split('\n').map(t=>t.trim()).filter(Boolean),
    popular: document.getElementById('pkgPopular').checked,
  };
  try{
    if(editId){
      data.order = (PACKAGES.find(x=>String(x.id)===String(editId))||{}).order ?? PACKAGES.length;
      await db.collection('pricing').doc(String(editId)).set(data, {merge:true});
      toast('Package updated', 'fa-circle-check');
    } else {
      data.order = PACKAGES.length;
      await db.collection('pricing').add(data);
      toast('Package added', 'fa-circle-check');
    }
    resetPkgForm();
    await refreshLiveDataFromFirestore();
  } catch(err){
    toast('Save failed: ' + err.message, 'fa-triangle-exclamation');
  }
}
async function deletePackage(id){
  if(!fbReady) return;
  if(!confirm('Delete this package permanently?')) return;
  try{
    await db.collection('pricing').doc(String(id)).delete();
    toast('Package deleted', 'fa-trash');
    await refreshLiveDataFromFirestore();
  } catch(err){
    toast('Delete failed: ' + err.message, 'fa-triangle-exclamation');
  }
}
