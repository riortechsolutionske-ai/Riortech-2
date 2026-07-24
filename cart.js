/*
 * Shopping cart state and the WhatsApp-based checkout flow.
 * Cart state is in-memory only (resets on refresh) since the site is
 * static with no backend — orders are handed off to WhatsApp instead.
 */

let currentCart = [];

/* ================= CART ================= */
function findService(id){ return SERVICES.find(s=>s.id===id); }

function addToCart(serviceId){
  const svc = findService(serviceId);
  if(!svc) return;
  const existing = currentCart.find(i => i.id === serviceId);
  if(existing){ existing.qty += 1; }
  else { currentCart.push({id:svc.id, title:svc.title, price:svc.price, img:svc.img, qty:1}); }
  renderCart();
  toggleCart(true);
  toast(`${svc.title} added to cart`, 'fa-cart-plus');
}

function addPackageToCart(pkgName){
  const pkg = PACKAGES.find(p=>p.name===pkgName);
  if(!pkg) return;
  const id = 'pkg-'+pkgName.toLowerCase();
  const existing = currentCart.find(i => i.id === id);
  if(existing){ existing.qty += 1; }
  else { currentCart.push({id, title:pkg.name+' Package', price:pkg.price, img:'https://picsum.photos/id/60/200/200', qty:1}); }
  renderCart();
  toggleCart(true);
  toast(`${pkg.name} Package added to cart`, 'fa-cart-plus');
}

function changeQty(id, delta){
  const item = currentCart.find(i=>i.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) currentCart = currentCart.filter(i=>i.id!==id);
  renderCart();
}
function removeFromCart(id){
  currentCart = currentCart.filter(i=>i.id!==id);
  renderCart();
  toast('Item removed from cart', 'fa-trash');
}
function clearCart(){
  if(!currentCart.length) return;
  currentCart = [];
  renderCart();
  toast('Cart cleared', 'fa-trash');
}

function cartTotal(){ return currentCart.reduce((sum,i)=>sum + i.price*i.qty, 0); }

function renderCart(){
  const box = document.getElementById('cartItemsBox');
  const countEl = document.getElementById('cartCount');
  const totalCount = currentCart.reduce((s,i)=>s+i.qty,0);
  countEl.style.display = totalCount ? 'flex' : 'none';
  countEl.textContent = totalCount;

  if(!currentCart.length){
    box.innerHTML = `<div class="cart-empty"><i class="fa-solid fa-bag-shopping"></i><p>Your cart is empty.<br>Browse our services to get started.</p></div>`;
  } else {
    box.innerHTML = currentCart.map(i => `
      <div class="cart-item">
        <img src="${i.img}" alt="${i.title}">
        <div class="ci-info">
          <strong>${i.title}</strong>
          <div class="ci-price">KSh ${(i.price*i.qty).toLocaleString()}</div>
          <div class="qty-row">
            <button class="qty-btn" onclick="changeQty('${i.id}',-1)">−</button>
            <span class="qty-val">${i.qty}</span>
            <button class="qty-btn" onclick="changeQty('${i.id}',1)">+</button>
            <span class="ci-remove" onclick="removeFromCart('${i.id}')">Remove</span>
          </div>
        </div>
      </div>`).join('');
  }
  const total = cartTotal();
  document.getElementById('cartSubtotal').textContent = 'KSh ' + total.toLocaleString();
  document.getElementById('cartTotal').textContent = 'KSh ' + total.toLocaleString();
}

function toggleCart(force){
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  const open = force !== undefined ? force : !drawer.classList.contains('open');
  drawer.classList.toggle('open', open);
  overlay.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

/* ================= WHATSAPP CHECKOUT ================= */
function openCheckoutModal(){
  if(!currentCart.length){ toast('Your cart is empty', 'fa-triangle-exclamation'); return; }
  document.getElementById('checkoutOverlay').style.display = 'flex';
}
function closeCheckoutModal(){
  document.getElementById('checkoutOverlay').style.display = 'none';
}
function sendWhatsAppOrder(){
  const name = document.getElementById('chkName').value.trim();
  const phone = document.getElementById('chkPhone').value.trim();
  const biz = document.getElementById('chkBiz').value.trim();
  const notes = document.getElementById('chkNotes').value.trim();

  if(!name || !phone){
    toast('Please fill in your name and phone number', 'fa-triangle-exclamation');
    return;
  }

  let msg = 'Hello Riortech Solutions,%0A%0AI would like to order the following services:%0A%0A';
  currentCart.forEach(i => {
    msg += `• ${i.title}${i.qty>1 ? ' x'+i.qty : ''} - KSh ${(i.price*i.qty).toLocaleString()}%0A`;
  });
  msg += `%0AEstimated Total: KSh ${cartTotal().toLocaleString()}%0A%0A`;
  msg += `My Name: ${name}%0A`;
  msg += `Business Name: ${biz || '-'}%0A`;
  msg += `Phone Number: ${phone}%0A`;
  msg += `Additional Requirements: ${notes || '-'}%0A%0A`;
  msg += 'Please contact me to proceed.';

  window.open(`https://wa.me/254745833432?text=${msg}`, '_blank');

  closeCheckoutModal();
  currentCart = [];
  renderCart();
  toggleCart(false);
  document.getElementById('chkName').value = '';
  document.getElementById('chkBiz').value = '';
  document.getElementById('chkPhone').value = '';
  document.getElementById('chkNotes').value = '';
  toast('Order sent! Cart has been cleared.', 'fa-circle-check');
}
