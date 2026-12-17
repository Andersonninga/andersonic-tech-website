/**
 * Andersonic Technology - Contact Form Validation & Direct Email Submission
 * Uses Web3Forms public endpoint to deliver inquiries directly to andersonninga43@gmail.com.
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const COMPANY_EMAIL = 'andersonninga43@gmail.com';
  const WHATSAPP_NUMBER = '255625838226';
  const WEB3FORMS_ACCESS_KEY = 'e4091223-bf8d-4305-ab62-f2da3bfe4514';
  const REQUEST_TIMEOUT_MS = 10000;

  const form = document.getElementById('inquiry-form');
  const submitBtn = document.getElementById('submit-inquiry-btn');
  const btnLabel = submitBtn ? submitBtn.querySelector('.btn-label') : null;
  const spinner = document.getElementById('form-spinner');
  const feedback = document.getElementById('form-feedback');

  if (!form) return;

  const setLoading = (isLoading) => {
    if (submitBtn) submitBtn.disabled = isLoading;
    if (spinner) spinner.classList.toggle('d-none', !isLoading);
    if (btnLabel) btnLabel.textContent = isLoading ? 'Sending...' : 'Submit Inquiry';
  };

  const showFeedback = (type, htmlMessage) => {
    if (!feedback) return;
    feedback.className = `alert mt-3 alert-${type} d-flex align-items-start gap-2`;
    feedback.innerHTML = htmlMessage;
    feedback.classList.remove('d-none');
    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const showToastNotification = (title, message, isSuccess) => {
    let container = document.getElementById('toast-notification-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-notification-container';
      container.className = 'toast-container position-fixed top-0 end-0 p-3';
      container.style.zIndex = '1090';
      document.body.appendChild(container);
    }

    const toastEl = document.createElement('div');
    toastEl.className = `toast align-items-center text-white border-0 ${isSuccess ? 'bg-success' : 'bg-danger'}`;
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    toastEl.innerHTML =
      `<div class="d-flex">` +
      `<div class="toast-body"><strong>${title}</strong><br>${message}</div>` +
      `<button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>` +
      `</div>`;
    container.appendChild(toastEl);

    if (typeof bootstrap !== 'undefined' && bootstrap.Toast) {
      const toast = new bootstrap.Toast(toastEl, { delay: 5000 });
      toast.show();
      toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
    }
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    event.stopPropagation();

    form.classList.add('was-validated');
    if (!form.checkValidity()) {
      showFeedback(
        'danger',
        '<i class="bi bi-exclamation-circle-fill mt-1"></i><div>Please complete all required fields accurately before submitting.</div>'
      );
      return;
    }

    const fullName = form.fullName.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const company = form.company.value.trim() || 'N/A';
    const service = form.service.value;
    const budget = form.budget.value || 'Prefer to discuss';
    const projectDescription = form.projectDescription.value.trim();

    const summaryText =
      `Hello Andersonic Technology,\n` +
      `Name: ${fullName}\nEmail: ${email}\nPhone: ${phone}\n` +
      `Organization: ${company}\nService: ${service}\nBudget: ${budget}\n` +
      `Project: ${projectDescription}`;
    const mailtoHref = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(`Project Inquiry: ${service} — ${fullName}`)}&body=${encodeURIComponent(summaryText)}`;
    const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`;

    setLoading(true);
    if (feedback) feedback.classList.add('d-none');

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Project Inquiry (${service}) — ${fullName}`,
          from_name: 'Andersonic Technology Website',
          replyto: email,
          name: fullName,
          email: email,
          phone: phone,
          company: company,
          service: service,
          budget: budget,
          message: projectDescription
        }),
        signal: controller.signal
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success !== true) {
        throw new Error(result.message || `Server responded with status ${response.status}`);
      }

      form.reset();
      form.classList.remove('was-validated');
      showFeedback(
        'success',
        '<i class="bi bi-check-circle-fill mt-1"></i><div><strong>Message Sent Successfully!</strong> Thank you for contacting Andersonic Technology. We have received your inquiry and will reply shortly.</div>'
      );
      showToastNotification('Inquiry Sent!', 'Your message has been delivered to Andersonic Technology.', true);
    } catch (error) {
      showFeedback(
        'danger',
        `<i class="bi bi-exclamation-triangle-fill mt-1"></i><div><strong>Could not send automatically right now.</strong> Send directly via ` +
        `<a href="${waHref}" target="_blank" rel="noopener noreferrer" class="alert-link">WhatsApp</a> or ` +
        `<a href="${mailtoHref}" class="alert-link">Email (${COMPANY_EMAIL})</a>.</div>`
      );
      showToastNotification('Submission Error', 'Please try again or use WhatsApp.', false);
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  });
});
