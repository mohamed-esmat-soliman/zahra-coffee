'use strict';

/* Zahra — the only JavaScript on the page:
   1. the mobile nav toggle
   2. client-side validation for the contact form (there is no server) */

(function () {
  /* ---------- mobile nav ---------- */

  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');

  function closeNav(returnFocus) {
    if (!nav.classList.contains('is-open')) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) toggle.focus();
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeNav(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeNav(true);
    });

    // a resize past the breakpoint should never leave the panel half-open
    window.addEventListener('resize', function () {
      if (window.innerWidth > 780) closeNav(false);
    });
  }

  /* ---------- contact form ---------- */

  const form = document.getElementById('contact-form');
  if (!form) return;

  const note = document.getElementById('form-note');
  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('name-error'),
      validate: function (value) {
        if (!value.trim()) return 'Please tell us your name.';
        if (value.trim().length < 2) return 'That looks a little short.';
        return '';
      }
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('email-error'),
      validate: function (value) {
        const trimmed = value.trim();
        if (!trimmed) return 'We need an email address to reply to.';
        // deliberately simple: something@something.something
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) return 'That email address looks incomplete.';
        return '';
      }
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('message-error'),
      validate: function (value) {
        if (!value.trim()) return 'Add a message and we will get back to you.';
        if (value.trim().length < 10) return 'A few more words, please (10 characters or more).';
        return '';
      }
    }
  };

  function showError(field, message) {
    field.error.textContent = message;
    field.input.setAttribute('aria-invalid', message ? 'true' : 'false');
    field.input.closest('.field').classList.toggle('has-error', Boolean(message));
  }

  function validateField(field) {
    const message = field.validate(field.input.value);
    showError(field, message);
    return !message;
  }

  Object.keys(fields).forEach(function (key) {
    const field = fields[key];
    field.input.addEventListener('blur', function () {
      if (field.input.value.trim()) validateField(field);
    });
    field.input.addEventListener('input', function () {
      if (field.error.textContent) validateField(field);
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    note.textContent = '';

    const invalid = Object.keys(fields).filter(function (key) {
      return !validateField(fields[key]);
    });

    if (invalid.length) {
      note.textContent = '';
      fields[invalid[0]].input.focus();
      return;
    }

    // No backend here: the form is a demonstration, so say so plainly.
    note.textContent = 'Thanks, ' + fields.name.input.value.trim() + '. This is a demo form, so nothing was sent anywhere.';
    form.reset();
    Object.keys(fields).forEach(function (key) {
      showError(fields[key], '');
    });
  });
})();
