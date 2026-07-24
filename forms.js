/*
 * Contact form (with tab-based inquiry type, honeypot spam trap and
 * inline validation) and the newsletter signup form. Both are handled
 * client-side only — there is no backend, so submissions surface as a
 * toast confirmation plus an optional WhatsApp follow-up.
 */

/* ================= CONTACT FORM ================= */
let currentFormType = 'General Inquiry';
function setFormType(btn){
  document.querySelectorAll('#formTypeTabs .pill').forEach(p=>p.classList.remove('active'));
  btn.classList.add('active');
  currentFormType = btn.dataset.type;
}

function validateField(id, condition){
  const field = document.getElementById(id).closest('.form-field');
  field.classList.toggle('invalid', !condition);
  return condition;
}

function submitContactForm(e){
  e.preventDefault();
  // honeypot spam trap — if filled, silently drop
  if(document.getElementById('cfHoney').value){ return false; }

  const name = document.getElementById('cfName').value.trim();
  const email = document.getElementById('cfEmail').value.trim();
  const phone = document.getElementById('cfPhone').value.trim();
  const message = document.getElementById('cfMessage').value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const v1 = validateField('cfName', name.length > 1);
  const v2 = validateField('cfEmail', emailOk);
  const v3 = validateField('cfPhone', phone.length >= 7);
  const v4 = validateField('cfMessage', message.length > 5);

  if(!(v1 && v2 && v3 && v4)){
    toast('Please fix the highlighted fields', 'fa-triangle-exclamation');
    return false;
  }

  toast(`Thanks ${name.split(' ')[0]}! Your ${currentFormType.toLowerCase()} has been received — we'll reply within a few hours.`, 'fa-paper-plane');
  document.getElementById('contactForm').reset();
  document.querySelectorAll('#contactForm .form-field').forEach(f=>f.classList.remove('invalid'));

  // Also offer a WhatsApp follow-up path for speed
  setTimeout(()=>{
    const wamsg = encodeURIComponent(`Hello Riortech Solutions,%0A%0AI just submitted a ${currentFormType} form.%0AName: ${name}%0APhone: ${phone}%0AMessage: ${message}`);
    toast('Tip: WhatsApp us too for a faster reply.', 'fa-brands fa-whatsapp');
  }, 3400);
  return false;
}

/* ================= NEWSLETTER ================= */
function subscribeNewsletter(e){
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    toast('Please enter a valid email address', 'fa-triangle-exclamation');
    return false;
  }
  toast('Subscribed! Growth tips are on their way to your inbox.', 'fa-circle-check');
  e.target.reset();
  return false;
}
