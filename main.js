/*
 * Entry point — runs once the DOM is ready. Initializes AOS (scroll
 * animations), renders every dynamic section from the seed data, then
 * kicks off the live Firestore sync so real content can take over.
 */

/* ================= INIT ================= */
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({duration:700, once:true, offset:60, easing:'ease-out-cubic'});

  renderServiceFilters(); renderServices('All');
  renderPfFilters(); renderPortfolio('All');
  renderHomeProjects();
  renderPricing();
  renderTestimonials();
  renderFaq('homeFaq', HOME_FAQ);
  renderFaq('pricingFaq', PRICING_FAQ);
  renderFaq('contactFaq', CONTACT_FAQ);
  renderTeam();
  renderBlogFilters(); renderBlog();
  renderCart();
  initCounters();
  hydrateImages(document);

  // Pull live Portfolio + Pricing data from Firestore (falls back to
  // built-in seed data automatically if Firestore is unreachable).
  refreshLiveDataFromFirestore();

  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape'){ closeLightbox(); toggleCart(false); closeCheckoutModal(); toggleMobileMenu(false); }
  });
});

/* ================= PWA: SERVICE WORKER ================= */
/* Registers the offline/installable service worker. Skipped automatically
   on browsers without support — no feature check needed beyond this. */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {
      // Registration failures (e.g. served over plain http) shouldn't break the site.
    });
  });
}
