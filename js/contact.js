/* ========================================
   UJENZI SOLVING – Contact Page
   ======================================== */

function initContactPage() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name    = document.getElementById('cf-name').value.trim();
    const phone   = document.getElementById('cf-phone').value.trim();
    const message = document.getElementById('cf-message').value.trim();

    if (!name || !message) return;

    const wa = SETTINGS.whatsapp || '255758123456';
    const text = `Hello,\n\nMy name is ${name}.\n\nPhone: ${phone || 'Not provided'}\n\nMessage:\n${message}\n\nThank you.`;
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank');
  });
}
