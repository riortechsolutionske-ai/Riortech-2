/*
 * Renders dynamic sections of the site from the data in data.js:
 * services, portfolio (+ lightbox), pricing, testimonials, FAQ,
 * team and blog. Each render* function rebuilds its target grid's
 * innerHTML from the current in-memory data.
 */

/* ================= RENDER: SERVICES ================= */
function renderServiceFilters(){
  const box = document.getElementById('svcFilters');
  box.innerHTML = SERVICE_CATS.map((c,i)=>`<button class="pill ${i===0?'active':''}" data-cat="${c}" onclick="filterServices(this,'${c}')">${c}</button>`).join('');
}
function filterServices(btn, cat){
  document.querySelectorAll('#svcFilters .pill').forEach(p=>p.classList.remove('active'));
  btn.classList.add('active');
  renderServices(cat);
}
function renderServices(cat){
  cat = cat || 'All';
  const grid = document.getElementById('servicesGrid');
  const list = cat==='All' ? SERVICES : SERVICES.filter(s=>s.cat===cat);
  grid.innerHTML = list.map(s => `
    <div class="svc-card" data-aos="fade-up">
      <img class="svc-img skel" data-real="${s.img}" alt="${s.title}">
      <div class="svc-body">
        <div class="card-icon" style="margin-bottom:14px"><i class="${s.icon}"></i></div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <div class="price-tag">From KSh ${s.price.toLocaleString()}</div>
        <ul>${s.features.map(f=>`<li><i class="fa-solid fa-circle-check"></i>${f}</li>`).join('')}</ul>
        <div class="svc-actions">
          <button class="btn btn-primary btn-sm" onclick="addToCart('${s.id}')"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
          <a class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener" href="https://wa.me/254745833432?text=${encodeURIComponent('Hello Riortech Solutions, I would like to enquire about: '+s.title)}"><i class="fa-brands fa-whatsapp"></i> Inquire</a>
        </div>
      </div>
    </div>`).join('');
  hydrateImages(grid);
  AOS.refreshHard();
}

/* ================= RENDER: PORTFOLIO ================= */
let currentPfCat = 'All';
function renderPfFilters(){
  const box = document.getElementById('pfFilters');
  const cats = ['All', ...new Set(PORTFOLIO.map(p=>p.cat))];
  if(!cats.includes(currentPfCat)) currentPfCat = 'All';
  box.innerHTML = cats.map(c=>`<button class="pill ${c===currentPfCat?'active':''}" onclick="filterPf(this,'${c}')">${c}</button>`).join('');
}
function filterPf(btn, cat){
  document.querySelectorAll('#pfFilters .pill').forEach(p=>p.classList.remove('active'));
  btn.classList.add('active');
  currentPfCat = cat;
  renderPortfolio(cat);
}
function renderPortfolio(cat){
  cat = cat || currentPfCat || 'All';
  const grid = document.getElementById('portfolioGrid');
  const list = cat==='All' ? PORTFOLIO : PORTFOLIO.filter(p=>p.cat===cat);
  if(!list.length){ grid.innerHTML = '<p style="color:var(--ink-3);grid-column:1/-1;text-align:center;padding:40px 0">No projects in this category yet.</p>'; return; }
  grid.innerHTML = list.map(p => `
    <div class="pf-card" data-aos="fade-up" onclick="openLightbox('${p.id}')">
      <img class="skel" data-real="${p.img}" alt="${p.title}">
      <div class="pf-overlay">
        <div class="pf-cat">${p.cat} · ${p.industry}</div>
        <h4>${p.title}</h4>
        <p>Click to view details <i class="fa-solid fa-arrow-up-right-from-square"></i></p>
      </div>
    </div>`).join('');
  hydrateImages(grid);
  AOS.refreshHard();
}
function renderHomeProjects(){
  const grid = document.getElementById('homeProjectsGrid');
  grid.innerHTML = PORTFOLIO.slice(0,3).map(p => `
    <div class="pf-card" data-aos="fade-up" onclick="goPage('portfolio')">
      <img class="skel" data-real="${p.img}" alt="${p.title}">
      <div class="pf-overlay"><div class="pf-cat">${p.cat}</div><h4>${p.title}</h4></div>
    </div>`).join('');
  hydrateImages(grid);
}
function openLightbox(id){
  const p = PORTFOLIO.find(x=>String(x.id)===String(id));
  if(!p) return;
  document.getElementById('lbContent').innerHTML = `
    <img class="lb-img" src="${p.img}" alt="${p.title}">
    <div class="lb-body">
      <div class="eyebrow">${p.industry}</div>
      <h3 style="font-size:24px;margin-bottom:10px">${p.title}</h3>
      <p style="color:var(--ink-2)">${p.desc}</p>
      <div class="lb-tags">${(p.tech||[]).map(t=>`<span>${t}</span>`).join('')}</div>
      <div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap">
        <a class="btn btn-primary btn-sm" href="https://wa.me/254745833432?text=${encodeURIComponent('Hello Riortech Solutions, I saw '+p.title+' in your portfolio and would like a similar project.')}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Discuss a Similar Project</a>
        <button class="btn btn-outline btn-sm" onclick="closeLightbox()">Close</button>
      </div>
    </div>`;
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox(){ document.getElementById('lightbox').classList.remove('open'); }

/* ================= RENDER: PRICING ================= */
function renderPricing(){
  const grid = document.getElementById('pricingGrid');
  const sorted = [...PACKAGES].sort((a,b)=>(a.order||0)-(b.order||0));
  grid.innerHTML = sorted.map(pkg => `
    <div class="price-card ${pkg.popular?'popular':''}" data-aos="fade-up">
      ${pkg.popular ? '<div class="popular-badge">MOST POPULAR</div>' : ''}
      <div class="price-name">${pkg.name}</div>
      <div class="price-desc">${pkg.desc||''}</div>
      <div class="price-amt">KSh ${(pkg.price||0).toLocaleString()}<span> one-time</span></div>
      <ul class="price-list">
        ${(pkg.incl||[]).map(f=>`<li><i class="fa-solid fa-circle-check"></i>${f}</li>`).join('')}
        ${(pkg.excl||[]).map(f=>`<li class="no"><i class="fa-solid fa-circle-xmark"></i>${f}</li>`).join('')}
      </ul>
      <button class="btn btn-primary btn-block" onclick="addPackageToCart('${pkg.name}')"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
      <a class="btn btn-whatsapp btn-block" style="margin-top:10px" target="_blank" rel="noopener" href="https://wa.me/254745833432?text=${encodeURIComponent('Hello Riortech Solutions, I would like to order the '+pkg.name+' Package - KSh '+(pkg.price||0).toLocaleString()+'.')}"><i class="fa-brands fa-whatsapp"></i> Order via WhatsApp</a>
    </div>`).join('');
  AOS.refreshHard();
}

/* ================= RENDER: TESTIMONIALS ================= */
function renderTestimonials(){
  const track = document.getElementById('testiTrack');
  track.innerHTML = TESTIMONIALS.map(t => `
    <div class="testi-card">
      <div class="testi-stars">${'<i class="fa-solid fa-star"></i>'.repeat(t.stars)}${'<i class="fa-regular fa-star"></i>'.repeat(5-t.stars)}</div>
      <p class="testi-quote">"${t.quote}"</p>
      <div class="testi-person">
        <img class="testi-avatar" src="${t.avatar}" alt="${t.name}">
        <div><strong>${t.name}</strong><span>${t.role}</span></div>
      </div>
    </div>`).join('');
}

/* ================= RENDER: FAQ ================= */
function renderFaq(containerId, data){
  const box = document.getElementById(containerId);
  box.innerHTML = data.map((f,i) => `
    <div class="faq-item" id="${containerId}-${i}">
      <div class="faq-q" onclick="toggleFaq('${containerId}',${i})"><span>${f.q}</span><i class="fa-solid fa-plus"></i></div>
      <div class="faq-a"><p>${f.a}</p></div>
    </div>`).join('');
}

/* ================= RENDER: TEAM ================= */
function renderTeam(){
  document.getElementById('teamGrid').innerHTML = TEAM.map(m => `
    <div class="team-card card" data-aos="fade-up">
      <img class="team-img skel" data-real="${m.img}" alt="${m.name}">
      <h4>${m.name}</h4><span>${m.role}</span>
      <div class="team-social">
        <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
        <a href="#" aria-label="X"><i class="fa-brands fa-x-twitter"></i></a>
      </div>
    </div>`).join('');
  hydrateImages(document.getElementById('teamGrid'));
}

/* ================= RENDER: BLOG ================= */
function renderBlogFilters(){
  document.getElementById('blogFilters').innerHTML = BLOG_CATS.map((c,i)=>`<button class="pill ${i===0?'active':''}" onclick="filterBlog(this,'${c}')">${c}</button>`).join('');
}
let blogCat = 'All';
function filterBlog(btn,cat){
  document.querySelectorAll('#blogFilters .pill').forEach(p=>p.classList.remove('active'));
  btn.classList.add('active');
  blogCat = cat;
  renderBlog();
}
function renderBlog(){
  const q = (document.getElementById('blogSearch')?.value || '').toLowerCase();
  let list = blogCat==='All' ? BLOG : BLOG.filter(b=>b.cat===blogCat);
  if(q) list = list.filter(b => b.title.toLowerCase().includes(q) || b.excerpt.toLowerCase().includes(q));
  const grid = document.getElementById('blogGrid');
  if(!list.length){ grid.innerHTML = '<p style="color:var(--ink-3);grid-column:1/-1;text-align:center;padding:40px 0">No articles match your search.</p>'; return; }
  grid.innerHTML = list.map(b => `
    <div class="card blog-card" data-aos="fade-up">
      <img class="skel" data-real="${b.img}" alt="${b.title}">
      <div class="blog-meta"><span>${b.cat}</span><span>${b.date}</span><span>${b.read}</span></div>
      <h3>${b.title}</h3>
      <p style="color:var(--ink-2);font-size:14px">${b.excerpt}</p>
      <a class="card-link" href="#" onclick="event.preventDefault();toast('Full article coming soon!','fa-book-open')">Read Article <i class="fa-solid fa-arrow-right"></i></a>
    </div>`).join('');
  hydrateImages(grid);
  AOS.refreshHard();
}
