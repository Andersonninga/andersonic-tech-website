/**
 * Andersonic Technology - Contact Form Validation & Submission
 *
 * Fast Email Backend Setup (Web3Forms - free, fast, public access key):
 * 1. Go to https://web3forms.com/#start and enter andersonninga43@gmail.com
 * 2. Paste the public access key into WEB3FORMS_ACCESS_KEY below.
 *    (Or set FORMSPREE_ENDPOINT to your Formspree URL: https://formspree.io/f/xxxxxx)
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const COMPANY_EMAIL = 'andersonninga43@gmail.com';
  const WHATSAPP_NUMBER = '255625838226';
  const WEB3FORMS_ACCESS_KEY = ''; // Paste your free Web3Forms access key here
  const FORMSPREE_ENDPOINT = '';   // Optional alternative: https://formspree.io/f/your-id
  const REQUEST_TIMEOUT_MS = 8000;

  const form = document.getElementById('inquiry-form');
  const submitBtn = document.getElementById('submit-inquiry-btn');
  const spinner = document.getElementById('form-spinner');
  const feedback = document.getElementById('form-feedback');

  if (!form) return;

  const setLoading = (isLoading) => {
    if (submitBtn) submitBtn.disabled = isLoading;
    if (spinner) spinner.classList.toggle('d-none', !isLoading);
  };

  const showFeedback = (type, htmlMessage) => {
    if (!feedback) return;
    feedback.className = `alert mt-3 alert-${type}`;
    feedback.innerHTML = htmlMessage;
    feedback.classList.remove('d-none');
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    event.stopPropagation();

    form.classList.add('was-validated');
    if (!form.checkValidity()) {
      showFeedback('danger', 'Please complete all required fields accurately before submitting.');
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
      `Name: ${fullName}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n` +
      `Organization: ${company}\n` +
      `Service: ${service}\n` +
      `Budget: ${budget}\n` +
      `Project: ${projectDescription}`;

    const mailtoHref = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(`Project Inquiry: ${service} — ${fullName}`)}&body=${encodeURIComponent(summaryText)}`;
    const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`;

    // If neither Web3Forms nor Formspree is configured yet, launch instant pre-filled options (zero hanging)
    if (!WEB3FORMS_ACCESS_KEY && !FORMSPREE_ENDPOINT) {
      showFeedback(
        'info',
        `<div class="d-flex flex-column gap-2">` +
        `<div><strong>Your inquiry is ready to send!</strong> Choose how you would like to deliver it directly to Andersonic Technology:</div>` +
        `<div class="d-flex flex-wrap gap-2 mt-1">` +
        `<a href="${mailtoHref}" class="btn btn-sm btn-primary"><i class="bi bi-envelope-fill me-1"></i>Send via Email (${COMPANY_EMAIL})</a>` +
        `<a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-success"><i class="bi bi-whatsapp me-1"></i>Send via WhatsApp</a>` +
        `</div></div>`
      );
      return;
    }

    setLoading(true);
    if (feedback) feedback.classList.add('d-none');

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      let endpoint = FORMSPREE_ENDPOINT;
      let payload = {
        name: fullName,
        email,
        phone,
        company,
        service,
        budget,
        message: projectDescription
      };

      if (WEB3FORMS_ACCESS_KEY) {
        endpoint = 'https://api.web3forms.com/submit';
        payload = {
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Project Inquiry (${service}) — ${fullName}`,
          from_name: 'Andersonic Technology Website',
          ...payload
        };
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      const result = await response.json().catch(() => ({}));
      const accepted = response.ok && (WEB3FORMS_ACCESS_KEY ? result.success === true : true);

      if (!accepted) {
        throw new Error(result.message || `Server responded with status ${response.status}`);
      }

      form.reset();
      form.classList.remove('was-validated');
      showFeedback(
        'success',
        '<strong>Thank you!</strong> Your project inquiry has been received. Our team in Arusha will contact you shortly.'
      );
    } catch (error) {
      showFeedback(
        'danger',
        `<strong>Unable to send automatically right now.</strong> Send your message directly via ` +
        `<a href="${waHref}" target="_blank" rel="noopener noreferrer" class="alert-link">WhatsApp</a> or ` +
        `<a href="${mailtoHref}" class="alert-link">Email (${COMPANY_EMAIL})</a>.`
      );
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  });
});
