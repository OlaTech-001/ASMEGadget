/* =============================================================
   ASME GADGETS — Swap Page JavaScript  (js/swap.js)

   Features:
     1. Swap request form validation
     2. Form submission simulation (with WhatsApp redirect)
     3. FAQ accordion (open / close questions)
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ==============================================================
     1. FAQ ACCORDION
     Clicking a question opens it; clicking again closes it.
     Opening one also closes any currently open one.
     ============================================================== */
  var faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    var questionBtn = item.querySelector('.faq-question');

    questionBtn.addEventListener('click', function () {
      var isAlreadyOpen = item.classList.contains('open');

      /* First, close ALL items */
      faqItems.forEach(function (el) {
        el.classList.remove('open');
        /* Update aria for screen readers */
        el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      /* If it wasn't open, open it now */
      if (!isAlreadyOpen) {
        item.classList.add('open');
        questionBtn.setAttribute('aria-expanded', 'true');
      }
    });
  });


  /* ==============================================================
     2. SWAP FORM VALIDATION
     Checks each required field when the user submits
     ============================================================== */
  var swapForm    = document.getElementById('swap-form');
  var submitBtn   = document.getElementById('submit-btn');
  var formBox     = document.getElementById('form-box');       /* the form wrapper */
  var formSuccess = document.getElementById('form-success');   /* success message */

  if (!swapForm) { return; } /* safety check */

  /* ---- Helper: show an error on a specific field ---- */
  function showError(fieldId, message) {
    var field = document.getElementById(fieldId);
    var errorEl = document.getElementById(fieldId + '-error');
    if (field)   { field.classList.add('error'); }
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('visible');
    }
  }

  /* ---- Helper: clear error on a specific field ---- */
  function clearError(fieldId) {
    var field = document.getElementById(fieldId);
    var errorEl = document.getElementById(fieldId + '-error');
    if (field)   { field.classList.remove('error'); }
    if (errorEl) { errorEl.classList.remove('visible'); }
  }

  /* ---- Clear errors when user starts typing ---- */
  swapForm.querySelectorAll('.form-control').forEach(function (field) {
    field.addEventListener('input', function () {
      field.classList.remove('error');
      var errEl = document.getElementById(field.id + '-error');
      if (errEl) { errEl.classList.remove('visible'); }
    });
  });

  /* ---- Main form submit handler ---- */
  swapForm.addEventListener('submit', function (e) {
    e.preventDefault(); /* stop the page from reloading */

    var isValid = true; /* we'll set this to false if any field fails */

    /* -- Get field values -- */
    var fullName   = document.getElementById('full-name').value.trim();
    var phone      = document.getElementById('phone-number').value.trim();
    var email      = document.getElementById('email').value.trim();
    var myPhone    = document.getElementById('my-phone').value.trim();
    var myBrand    = document.getElementById('my-brand').value;
    var myStorage  = document.getElementById('my-storage').value;
    var wantPhone  = document.getElementById('want-phone').value.trim();

    /* Get the selected condition radio value */
    var conditionEl = document.querySelector('input[name="condition"]:checked');
    var condition   = conditionEl ? conditionEl.value : '';

    /* -- Validate: Full Name -- */
    if (fullName.length < 2) {
      showError('full-name', 'Please enter your full name.');
      isValid = false;
    } else {
      clearError('full-name');
    }

    /* -- Validate: Phone Number (Nigerian format) -- */
    /* Remove spaces and dashes, then check it's 10-13 digits */
    var phoneClean = phone.replace(/[\s\-]/g, '');
    if (!/^\+?[0-9]{10,13}$/.test(phoneClean)) {
      showError('phone-number', 'Enter a valid phone number (e.g. 08012345678).');
      isValid = false;
    } else {
      clearError('phone-number');
    }

    /* -- Validate: Email (if provided) -- */
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('email', 'Enter a valid email address.');
      isValid = false;
    } else {
      clearError('email');
    }

    /* -- Validate: My Phone Model -- */
    if (myPhone.length < 2) {
      showError('my-phone', 'Please enter your current phone model.');
      isValid = false;
    } else {
      clearError('my-phone');
    }

    /* -- Validate: Brand -- */
    if (!myBrand) {
      showError('my-brand', 'Please select your phone brand.');
      isValid = false;
    } else {
      clearError('my-brand');
    }

    /* -- Validate: Storage -- */
    if (!myStorage) {
      showError('my-storage', 'Please select your storage capacity.');
      isValid = false;
    } else {
      clearError('my-storage');
    }

    /* -- Validate: Phone condition selected -- */
    if (!condition) {
      showError('condition-group', 'Please select your phone condition.');
      isValid = false;
    } else {
      clearError('condition-group');
    }

    /* -- If all valid, simulate submission -- */
    if (isValid) {
      /* Show loading state on the button */
      submitBtn.textContent = '⏳ Submitting...';
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      /* Build a pre-filled WhatsApp message */
      var waMessage = encodeURIComponent(
        'Hello ASME Gadgets! I want to swap my phone.\n\n' +
        '👤 Name: ' + fullName + '\n' +
        '📱 My Phone: ' + myBrand + ' ' + myPhone + '\n' +
        '💾 Storage: ' + myStorage + '\n' +
        '⭐ Condition: ' + condition + '\n' +
        (wantPhone ? '🎯 I want: ' + wantPhone + '\n' : '') +
        '\nPlease contact me on: ' + phone
      );

      var waURL = 'https://wa.me/2349050106562?text=' + waMessage;

      /* Wait 1.5s (simulates processing), then show success and open WhatsApp */
      setTimeout(function () {
        /* Hide the form, show the success message */
        formBox.style.display = 'none';
        formSuccess.classList.add('visible');

        /* Open WhatsApp in a new tab */
        window.open(waURL, '_blank');

      }, 1500);
    }
  }); /* end form submit */

}); /* end DOMContentLoaded */