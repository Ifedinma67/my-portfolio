/* ==========================================================================
   js/contact.js
   Copy-email action, toast feedback, and inquiry routing
   ========================================================================== */

const DEFAULT_EMAIL = 'frankiubaka@gmail.com';
const DEFAULT_WHATSAPP = '2347030018805';

let toastTimer = null;

export function showToast(message, duration = 2600) {
  let toast = document.getElementById('toast');

  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('is-visible');

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, duration);
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const helper = document.createElement('textarea');
  helper.value = text;
  helper.setAttribute('readonly', '');
  helper.style.position = 'fixed';
  helper.style.opacity = '0';
  document.body.appendChild(helper);
  helper.select();

  try {
    return document.execCommand('copy');
  } finally {
    helper.remove();
  }
}

export function initContact() {
  const copyButtons = document.querySelectorAll('[data-copy-email], #copy-email-btn');
  const form = document.getElementById('contact-form');

  copyButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      const email = button.dataset.email || DEFAULT_EMAIL;
      try {
        const ok = await copyText(email);
        showToast(ok ? `Copied ${email} to clipboard.` : `Email: ${email}`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  });

  if (!form) {
    return;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const inquiry = String(formData.get('inquiry') || 'General Inquiry').trim();
    const message = String(formData.get('message') || '').trim();

    const email = form.dataset.email || DEFAULT_EMAIL;
    const whatsapp = form.dataset.whatsapp || DEFAULT_WHATSAPP;

    const lines = [
      `Name: ${name || 'Visitor'}`,
      `Inquiry: ${inquiry}`,
      `Message: ${message || 'Hello, I would like to connect.'}`
    ];
    const body = lines.join('\n');

    const submitter = event.submitter;
    const channel =
      submitter?.dataset.channel ||
      (submitter?.id === 'send-email-btn' ? 'email' : 'whatsapp');

    if (channel === 'email') {
      const mailto =
        `mailto:${email}` +
        `?subject=${encodeURIComponent(`Portfolio Inquiry: ${inquiry}`)}` +
        `&body=${encodeURIComponent(body)}`;
      showToast('Opening your email client...');
      window.location.href = mailto;
      return;
    }

    const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(body)}`;
    showToast('Opening WhatsApp...');
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}