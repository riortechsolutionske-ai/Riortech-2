/*
 * Page routing, splash screen, mobile menu and nav scroll state.
 * This is a single-page app: "pages" are just <div> sections toggled
 * via a class, with the URL hash used only as an optional bookmark.
 */

document.getElementById('yearNow').textContent = new Date().getFullYear();

/* ---------------- SPLASH ---------------- */
/* Hide splash on a fixed short timer rather than window 'load' — waiting for
   'load' means waiting on every external font/image/script to finish, which
   can hang for a long time on slow or restricted connections. */
function hideSplash(){
  const splash = document.getElementById('splash');
  if(splash && !splash.classList.contains('hide')) splash.classList.add('hide');
}
document.addEventListener('DOMContentLoaded', () => setTimeout(hideSplash, 1100));
setTimeout(hideSplash, 3500); // hard safety fallback no matter what

/* ---------------- ROUTER ---------------- */
/* Wrapped in try/catch: some sandboxed preview environments block the
   History API entirely and throw a SecurityError on any history/location
   access. Navigation still works via goPage() either way — the hash is
   purely a nice-to-have for bookmarking/sharing links, never required. */
const PAGES = ['home','services','portfolio','pricing','about','contact','blog','admin'];
function goPage(name, skipScroll){
  if(!PAGES.includes(name)) name = 'home';
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-'+name);
  if(target) target.classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.toggle('active', a.dataset.page === name));
  try { history.replaceState(null,'','#'+name); } catch(err) { /* blocked in sandboxed preview — safe to ignore */ }
  if(!skipScroll) window.scrollTo({top:0, behavior:'instant' in window ? 'instant':'auto'});
  toggleMobileMenu(false);
  toggleCart(false);
  AOS.refreshHard();
}
window.addEventListener('DOMContentLoaded', () => {
  let initial = 'home';
  try { initial = location.hash ? location.hash.replace('#','') : 'home'; } catch(err) { /* blocked in sandboxed preview */ }
  goPage(initial, true);
});
try {
  window.addEventListener('hashchange', () => {
    let name = 'home';
    try { name = location.hash.replace('#',''); } catch(err) {}
    goPage(name);
  });
} catch(err) { /* blocked in sandboxed preview */ }

/* ---------------- NAV SCROLL STATE ---------------- */
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 10);
});

/* ---------------- MOBILE MENU ---------------- */
function toggleMobileMenu(force){
  const el = document.getElementById('mobileMenu');
  const open = force !== undefined ? force : !el.classList.contains('open');
  el.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
