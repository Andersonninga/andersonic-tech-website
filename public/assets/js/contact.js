/**
 * Andersonic Technology - Contact Form Validation & Submission
 *
 * Configuration:
 * Set FORM_ENDPOINT to a valid form backend (e.g., a Firebase Cloud Function
 * URL or Formspree endpoint) to enable direct automated submissions.
 * Never store private API keys or secrets in this file.
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const FORM_ENDPOINT = ''; // Configure with your Firebase Function or Formspree URL
  const COMPANY_EMAIL = 'andersonninga43@gmail.com';
  const WHATSAPP_NUMBER = '255625838226';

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

    const payload = {
      fullName: form.fullName.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      company: form.company.value.trim() || 'N/A',
      service: form.service.value,
      budget: form.budget.value || 'Prefer to discuss',
      projectDescription: form.projectDescription.value.trim()
    };

    // If no backend endpoint is configured yet, do NOT fake success.
    // Provide direct email and WhatsApp options with pre-filled inquiry details.
    if (!FORM_ENDPOINT) {
      const summaryText =
        `Hello Andersonic Technology,\n` +
        `Name: ${payload.fullName}\n` +
        `Email: ${payload.email}\n` +
        `Phone: ${payload.phone}\n` +
        `Organization: ${payload.company}\n` +
        `Service: ${payload.service}\n` +
        `Budget: ${payload.budget}\n` +
        `Project: ${payload.projectDescription}`;

      const mailtoHref = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(`Project Inquiry: ${payload.service}`)}&body=${encodeURIComponent(summaryText)}`;
      const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`;

      showFeedback(
        'warning',
        `<strong>Direct submission service is not yet configured.</strong> Please send your validated inquiry directly via ` +
        `<a href="${waHref}" target="_blank" rel="noopener noreferrer" class="alert-link">WhatsApp</a> or ` +
        `<a href="${mailtoHref}" class="alert-link">your Email app</a>.`
      );
      return;
    }

    setLoading(true);
    if (feedback) feedback.classList.add('d-none');

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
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
        `<strong>Unable to send inquiry right now.</strong> Please reach us directly on <a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener noreferrer" class="alert-link">WhatsApp</a> or email <a href="mailto:${COMPANY_EMAIL}" class="alert-link">${COMPANY_EMAIL}</a>.`
      );
    } finally {
      setLoading(false);
    }
  });
});
