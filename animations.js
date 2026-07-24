/*
 * Interactive/motion behavior: animated stat counters (via
 * IntersectionObserver), testimonial carousel scrolling, and the
 * FAQ accordion open/close transition.
 */

/* ================= COUNTERS ================= */
function initCounters(){
  const counters = document.querySelectorAll('[data-count]');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting && !e.target.dataset.done){
        e.target.dataset.done = '1';
        const target = parseInt(e.target.dataset.count,10);
        let cur = 0; const step = Math.max(1, Math.ceil(target/60));
        const t = setInterval(()=>{ cur += step; if(cur>=target){cur=target; clearInterval(t);} e.target.textContent = cur.toLocaleString()+(target>=90?'+':''); }, 22);
      }
    });
  },{threshold:0.4});
  counters.forEach(c=>obs.observe(c));
}

/* ================= TESTIMONIAL CAROUSEL ================= */
function scrollTesti(dir){
  document.getElementById('testiTrack').scrollBy({left: dir*440, behavior:'smooth'});
}

/* ================= FAQ ACCORDION ================= */
function toggleFaq(containerId, i){
  const item = document.getElementById(containerId+'-'+i);
  const answer = item.querySelector('.faq-a');
  const isOpen = item.classList.contains('open');
  item.parentElement.querySelectorAll('.faq-item').forEach(f=>{f.classList.remove('open'); f.querySelector('.faq-a').style.maxHeight = null;});
  if(!isOpen){ item.classList.add('open'); answer.style.maxHeight = answer.scrollHeight+'px'; }
}
