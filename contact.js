/* ============================================================
   ASME GADGETS — Contact Page JavaScript (js/contact.js)
   Features:
     1. Highlight today's business hours row
     2. Contact form validation & submission
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ==============================================================
     1. HIGHLIGHT TODAY'S BUSINESS HOURS
     Finds today's day and adds the .today class to that row
     ============================================================== */
  var today = new Date().getDay();
  /* getDay() returns: 0=Sunday, 1=Monday, ..., 6=Saturday */

  /* Map day number to the row data-day attribute value */
  var dayMap = { 0:'sunday', 1:'monday', 2:'tuesday', 3:'wednesday', 4:'thursday', 5:'friday', 6:'saturday' };
  var todayKey = dayMap[today];

  /* Find and highlight the matching row */
  var todayRow = document.querySelector('.hours-row[data-day="' + todayKey + '"]');
  if (todayRow) {
    todayRow.classList.add('today');

    /* Also add an "Open Now" badge if within business hours */
    var hour = new Date().getHours();
    var isWeekend = (today === 0); /* Sunday */
    var openHour  = isWeekend ? 12 : 9;
    var closeHour = isWeekend ? 17 : 19;

    if (hour >= openHour && hour < closeHour) {
      var badge = document.createElement('span');
      badge.className = 'open-badge';
      badge.textContent = '● Open Now';
      var timeEl = todayRow.querySelector('.hours-time');
      if (timeEl) { timeEl.appendChild(badge); }
    }
  }


  /* ==============================================================
     2. CONTACT FORM VALIDATION
     ============================================================== */
  var contactForm = document.getElementById('contact-form');
  var submitBtn   = document.getElementById('contact-submit');
  var formBox     = document.getElementById('contact-form-box');
  var formSuccess = document.getElementById('contact-success');

  if (!contactForm) { return; }

  /* Helper: show error */
  function showError(id, msg) {
    var field = document.getElementById(id);
    var errEl = document.getElementById(id + '-error');
    if (field)  { field.classList.add('error'); }
    if (errEl)  { errEl.textContent = msg; errEl.classList.add('visible'); }
  }

  /* Helper: clear error */
  function clearError(id) {
    var field = document.getElementById(id);
    var errEl = document.getElementById(id + '-error');
    if (field)  { field.classList.remove('error'); }
    if (errEl)  { errEl.classList.remove('visible'); }
  }

  /* Clear error on input */
  contactForm.querySelectorAll('.form-control').forEach(function (el) {
    el.addEventListener('input', function () {
      el.classList.remove('error');
      var err = document.getElementById(el.id + '-error');
      if (err) { err.classList.remove('visible'); }
    });
  });

  /* Submit */
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var valid = true;

    var name    = document.getElementById('c-name').value.trim();
    var phone   = document.getElementById('c-phone').value.trim();
    var email   = document.getElementById('c-email').value.trim();
    var subject = document.getElementById('c-subject').value;
    var message = document.getElementById('c-message').value.trim();

    /* Validate name */
    if (name.length < 2) {
      showError('c-name', 'Please enter your full name.'); valid = false;
    } else { clearError('c-name'); }

    /* Validate phone */
    var phoneClean = phone.replace(/[\s\-]/g, '');
    if (!/^\+?[0-9]{10,13}$/.test(phoneClean)) {
      showError('c-phone', 'Enter a valid phone number.'); valid = false;
    } else { clearError('c-phone'); }

    /* Validate email */
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('c-email', 'Enter a valid email address.'); valid = false;
    } else { clearError('c-email'); }

    /* Validate subject */
    if (!subject) {
      showError('c-subject', 'Please choose a subject.'); valid = false;
    } else { clearError('c-subject'); }

    /* Validate message */
    if (message.length < 10) {
      showError('c-message', 'Please write a message (at least 10 characters).'); valid = false;
    } else { clearError('c-message'); }

    if (valid) {
      /* Show loading on button */
      submitBtn.textContent = '⏳ Sending...';
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      /* Build WhatsApp message from the form data */
      var waMsg = encodeURIComponent(
        'Hello ASME Gadgets!\n\n' +
        '📋 Subject: ' + subject + '\n' +
        '👤 Name: ' + name + '\n' +
        '📞 Phone: ' + phone + '\n' +
        (email ? '📧 Email: ' + email + '\n' : '') +
        '\n💬 Message:\n' + message
      );

      setTimeout(function () {
        /* Hide form, show success */
        formBox.style.display = 'none';
        formSuccess.classList.add('visible');
        /* Open WhatsApp */
        window.open('https://wa.me/2348000000000?text=' + waMsg, '_blank');
      }, 1200);
    }
  });

});