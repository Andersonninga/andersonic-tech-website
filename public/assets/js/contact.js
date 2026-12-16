/**
 * Andersonic Technology - Contact Form Validation & Email Submission
 *
 * Uses FormSubmit's public AJAX endpoint to forward validated inquiries
 * directly to andersonninga43@gmail.com without exposing any API secrets.
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const COMPANY_EMAIL = 'andersonninga43@gmail.com';
  const FORM_ENDPOINT = `https://formsubmit.co/ajax/${COMPANY_EMAIL}`;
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

    const fullName = form.fullName.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const company = form.company.value.trim() || 'N/A';
    const service = form.service.value;
    const budget = form.budget.value || 'Prefer to discuss';
    const projectDescription = form.projectDescription.value.trim();

    const payload = {
      name: fullName,
      email: email,
      phone: phone,
      company: company,
      service: service,
      budget: budget,
      message: projectDescription,
      _subject: `New Project Inquiry (${service}) — ${fullName}`,
      _replyto: email,
      _template: 'table'
    };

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

      const result = await response.json().catch(() => ({}));
      const accepted = response.ok && (result.success === true || result.success === 'true');

      if (!accepted) {
        throw new Error(result.message || `Server responded with status ${response.status}`);
      }

      form.reset();
      form.classList.remove('was-validated');
      showFeedback(
        'success',
        '<strong>Thank you!</strong> Your project inquiry has been sent to our team. We will get back to you shortly.'
      );
    } catch (error) {
      const summaryText =
        `Hello Andersonic Technology,\n` +
        `Name: ${fullName}\nEmail: ${email}\nPhone: ${phone}\n` +
        `Organization: ${company}\nService: ${service}\nBudget: ${budget}\n` +
        `Project: ${projectDescription}`;
      const mailtoHref = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(`Project Inquiry: ${service}`)}&body=${encodeURIComponent(summaryText)}`;
      const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`;

      showFeedback(
        'danger',
        `<strong>Unable to send inquiry automatically right now.</strong> Please send it directly via ` +
        `<a href="${waHref}" target="_blank" rel="noopener noreferrer" class="alert-link">WhatsApp</a> or ` +
        `<a href="${mailtoHref}" class="alert-link">Email (${COMPANY_EMAIL})</a>.`
      );
    } finally {
      setLoading(false);
    }
  });
});
