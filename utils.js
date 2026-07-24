/*
 * Small shared helpers used by multiple modules: toast notifications
 * and progressive image hydration (skeleton -> real image swap).
 */

function toast(msg, icon){
  const box = document.getElementById('toastBox');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<i class="fa-solid ${icon||'fa-circle-check'}"></i><span>${msg}</span>`;
  box.appendChild(el);
  setTimeout(() => { el.style.opacity='0'; el.style.transform='translateY(10px)'; el.style.transition='all .3s ease'; setTimeout(()=>el.remove(),300); }, 3200);
}

function hydrateImages(root){
  (root||document).querySelectorAll('img[data-real]').forEach(img => {
    const real = img.getAttribute('data-real');
    const loader = new Image();
    loader.onload = () => { img.src = real; img.classList.remove('skel','skel-img'); img.removeAttribute('data-real'); };
    loader.onerror = () => { img.src = real; img.classList.remove('skel','skel-img'); };
    loader.src = real;
  });
}
