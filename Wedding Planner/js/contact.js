/**
 * Maya Kapoor - Luxury Weddings & Commercial Events
 * Accessible Form Handling & Real-time DOM Validation System
 * Conforms to MDN Semantic Forms & W3C WCAG Form Guidelines
 */

const ContactFormHandler = {
  form: null,
  submitBtn: null,
  formAlert: null,
  toast: null,
  toastTimeout: null,

  init() {
    this.form = document.getElementById('eventInquiryForm');
    this.submitBtn = document.getElementById('submitBtn');
    this.formAlert = document.getElementById('formAlert');
    this.toast = document.getElementById('toastNotification');

    if (!this.form) return;

    this.bindEvents();
    this.setMinDateConstraint();
    this.bindNewsletter();
    this.bindToastDismiss();
  },

  // Ensure target event date cannot be in the past
  setMinDateConstraint() {
    const dateInput = document.getElementById('targetDate');
    if (dateInput) {
      const today = new Date();
      // Tomorrow as min date
      today.setDate(today.getDate() + 1);
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      dateInput.min = `${yyyy}-${mm}-${dd}`;
    }
  },

  bindEvents() {
    // Form submit listener
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleFormSubmit();
    });

    // Real-time input validation (clearing errors on correction)
    const inputs = this.form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          this.validateField(input);
        }
      });

      input.addEventListener('blur', () => {
        // Validate on blur if field has value
        if (input.value.trim() !== '') {
          this.validateField(input);
        }
      });
    });
  },

  // Validate a single form field
  validateField(field) {
    const id = field.id;
    let isValid = true;
    let errorMessage = '';

    const errorSpan = document.getElementById(`${field.id.replace('inquiry', '').replace('target', '').toLowerCase()}Error`) ||
                      document.getElementById(`${field.id}Error`) ||
                      field.parentElement.querySelector('.field-error');

    switch (id) {
      case 'fullName':
        if (!field.value.trim()) {
          isValid = false;
          errorMessage = 'Please provide your full name.';
        } else if (field.value.trim().length < 3) {
          isValid = false;
          errorMessage = 'Name should be at least 3 characters.';
        }
        break;

      case 'emailAddress':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!field.value.trim()) {
          isValid = false;
          errorMessage = 'Email address is required.';
        } else if (!emailRegex.test(field.value.trim())) {
          isValid = false;
          errorMessage = 'Please enter a valid email format (e.g. name@domain.com).';
        }
        break;

      case 'phoneNumber':
        const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
        const cleanPhone = field.value.trim().replace(/[\s\-\(\)]/g, '');
        if (!field.value.trim()) {
          isValid = false;
          errorMessage = 'Contact phone number is required.';
        } else if (cleanPhone.length < 8) {
          isValid = false;
          errorMessage = 'Please enter a valid telephone number with area code.';
        }
        break;

      case 'inquiryEventType':
        if (!field.value) {
          isValid = false;
          errorMessage = 'Please select an event classification.';
        }
        break;

      case 'targetDate':
        if (!field.value) {
          isValid = false;
          errorMessage = 'Please choose a target event date.';
        } else {
          const selectedDate = new Date(field.value);
          const now = new Date();
          now.setHours(0,0,0,0);
          if (selectedDate <= now) {
            isValid = false;
            errorMessage = 'Event date must be scheduled in the future.';
          }
        }
        break;

      case 'guestEstimate':
        const guestVal = parseInt(field.value, 10);
        if (!field.value) {
          isValid = false;
          errorMessage = 'Please specify estimated guest scale.';
        } else if (isNaN(guestVal) || guestVal < 10) {
          isValid = false;
          errorMessage = 'Minimum guest count is 10.';
        } else if (guestVal > 5000) {
          isValid = false;
          errorMessage = 'For inquiries above 5,000 attendees, please contact our RFP director.';
        }
        break;

      case 'budgetTier':
        if (!field.value) {
          isValid = false;
          errorMessage = 'Please select your overall anticipated budget bracket.';
        }
        break;

      case 'visionDescription':
        if (!field.value.trim()) {
          isValid = false;
          errorMessage = 'Please share a brief summary of your event vision.';
        } else if (field.value.trim().length < 15) {
          isValid = false;
          errorMessage = 'Please provide a little more detail (at least 15 characters).';
        }
        break;

      default:
        break;
    }

    // Apply or remove visual and accessible error cues
    if (!isValid) {
      field.classList.add('is-invalid');
      field.setAttribute('aria-invalid', 'true');
      if (errorSpan) {
        errorSpan.textContent = errorMessage;
      }
    } else {
      field.classList.remove('is-invalid');
      field.removeAttribute('aria-invalid');
      if (errorSpan) {
        errorSpan.textContent = '';
      }
    }

    return isValid;
  },

  // Main Form Submission Handler
  handleFormSubmit() {
    const requiredFields = [
      document.getElementById('fullName'),
      document.getElementById('emailAddress'),
      document.getElementById('phoneNumber'),
      document.getElementById('inquiryEventType'),
      document.getElementById('targetDate'),
      document.getElementById('guestEstimate'),
      document.getElementById('budgetTier'),
      document.getElementById('visionDescription')
    ];

    let isFormValid = true;
    let firstInvalidField = null;

    requiredFields.forEach(field => {
      if (field) {
        const valid = this.validateField(field);
        if (!valid) {
          isFormValid = false;
          if (!firstInvalidField) {
            firstInvalidField = field;
          }
        }
      }
    });

    if (!isFormValid) {
      this.showAlert('Please correct the highlighted fields before submitting.', 'error');
      if (firstInvalidField) {
        firstInvalidField.focus();
      }
      return;
    }

    // Form is valid: Execute submission state
    this.hideAlert();
    this.submitBtn.classList.add('loading');
    this.submitBtn.disabled = true;

    // Simulate async server transmission
    setTimeout(() => {
      this.submitBtn.classList.remove('loading');
      this.submitBtn.disabled = false;

      const userName = document.getElementById('fullName').value.trim();
      const eventType = document.getElementById('inquiryEventType').options[document.getElementById('inquiryEventType').selectedIndex].text;

      // Reset form fields
      this.form.reset();

      // Clear any remaining validation styling
      requiredFields.forEach(field => {
        if (field) {
          field.classList.remove('is-invalid');
          field.removeAttribute('aria-invalid');
        }
      });

      // Show accessible toast
      this.showToast(
        'Inquiry Transmitted',
        `Thank you, ${userName}! Your consultation request for "${eventType}" has been delivered to Maya's concierge desk. Expect correspondence within 24 hours.`
      );

      // Scroll to toast or keep focus accessible
      this.showAlert(`Thank you, ${userName}! Your consultation request was received successfully.`, 'success');
    }, 1400);
  },

  showAlert(message, type = 'error') {
    if (!this.formAlert) return;
    this.formAlert.className = `form-alert alert-${type}`;
    this.formAlert.textContent = message;
    this.formAlert.style.display = 'block';
  },

  hideAlert() {
    if (!this.formAlert) return;
    this.formAlert.style.display = 'none';
    this.formAlert.textContent = '';
  },

  showToast(title, message) {
    if (!this.toast) return;

    const titleEl = document.getElementById('toastTitle');
    const msgEl = document.getElementById('toastMessage');

    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.textContent = message;

    this.toast.classList.add('show');

    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }

    this.toastTimeout = setTimeout(() => {
      this.toast.classList.remove('show');
    }, 6000);
  },

  bindToastDismiss() {
    const closeBtn = document.getElementById('toastCloseBtn');
    if (closeBtn && this.toast) {
      closeBtn.addEventListener('click', () => {
        this.toast.classList.remove('show');
        if (this.toastTimeout) clearTimeout(this.toastTimeout);
      });
    }
  },

  // Newsletter Subscription Form
  bindNewsletter() {
    const newsletterForm = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('newsletterEmail');
    const feedback = document.getElementById('newsletterMsg');

    if (!newsletterForm) return;

    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email || !emailRegex.test(email)) {
        if (feedback) {
          feedback.style.color = '#DC2626';
          feedback.textContent = 'Please enter a valid email address.';
        }
        emailInput.focus();
        return;
      }

      if (feedback) {
        feedback.style.color = 'var(--accent-emerald)';
        feedback.textContent = 'Welcome! You are now subscribed to The Event Edit.';
      }
      emailInput.value = '';

      setTimeout(() => {
        if (feedback) feedback.textContent = '';
      }, 5000);
    });
  }
};

// Initialize on DOM load
window.ContactFormHandler = ContactFormHandler;
document.addEventListener('DOMContentLoaded', () => {
  ContactFormHandler.init();
});
