// ============================================================
// JUNIPER & BEAN — WEBSITE JAVASCRIPT
// 1. Mobile navigation menu
// 2. Highlight the active page in the nav
// 3. Smooth page transitions
// 4. Menu filter buttons
// 5. "Order Now" buttons (toast message + order counter)
// 6. Booking and contact form confirmations
// 7. Current year in the footer
// ============================================================

// Tiny helpers so the rest of the code stays short and readable.
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

/* ---------- 1. Mobile navigation menu ---------- */
const navToggle = $('#nav-toggle');
const navLinks = $('#nav-links');

if (navToggle && navLinks) {
  // Open or close the menu when the hamburger is tapped.
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  });

  // Close the menu after a link is tapped.
  $$('a', navLinks).forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------- 2. Highlight the active page in the nav ---------- */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

$$('.nav-links a:not(.nav-cta)').forEach((link) => {
  const target = (link.getAttribute('href') || '').split('#')[0];
  if (target === currentPage) {
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  }
});

/* ---------- 3. Smooth page transitions ---------- */
// Fade the page out, then open the next page.
$$('a[href]').forEach((link) => {
  const href = link.getAttribute('href');

  if (
    !href ||
    href.startsWith('#') ||
    href.startsWith('http') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    link.target === '_blank'
  ) {
    return;
  }

  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return; // let new-tab clicks work

    event.preventDefault();
    document.body.classList.add('is-leaving');

    window.setTimeout(() => {
      window.location.href = href;
    }, 220);
  });
});

/* ---------- 4. Menu filter buttons ---------- */
const filterButtons = $$('.filter-btn');
const menuGroups = $$('.menu-group');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const choice = button.dataset.filter;   // "all", "beverages", "snacks" or "sweets"

    filterButtons.forEach((b) => b.classList.toggle('is-active', b === button));

    menuGroups.forEach((group) => {
      const show = choice === 'all' || group.dataset.group === choice;
      group.hidden = !show;
    });
  });
});

/* ---------- 5. "Order Now" buttons ---------- */
const toast = $('#toast');
let toastTimer;

// Show a short message at the bottom of the screen.
function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

const orderPill = $('#order-pill');
const orderCount = $('#order-count');
let orders = 0;

$$('.order-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.dataset.item;   // the dish name from data-item="..."

    orders += 1;
    if (orderCount) orderCount.textContent = String(orders);
    if (orderPill) orderPill.hidden = false;

    showToast(item + ' added to your order');
  });
});

if (orderPill) {
  orderPill.addEventListener('click', () => {
    showToast('Your order has ' + orders + (orders === 1 ? ' item.' : ' items.'));
  });
}

/* ---------- 6. Booking and contact form confirmations ---------- */
function showFormMessage(form, text, type) {
  const box = $('.form-msg', form);
  if (!box) return;

  box.textContent = text;
  box.className = 'form-msg ' + (type || '');
}

// Table booking form (Visit page)
const bookingForm = $('#booking-form');

if (bookingForm) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();   // stop the page reloading

    const name = $('#booking-name').value.trim();
    const date = $('#booking-date').value;
    const time = $('#booking-time').value;
    const guests = $('#booking-guests').value;

    if (!name || !date) {
      showFormMessage(bookingForm, 'Please add your name and pick a date.', 'error');
      return;
    }

    // Turn "2026-12-31" into "31 December 2026" for the confirmation.
    const prettyDate = new Date(date + 'T00:00:00').toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    showFormMessage(
      bookingForm,
      'Thank you, ' + name + '! Your table for ' + guests + ' on ' + prettyDate +
        (time ? ' at ' + time : '') + ' is requested — we will confirm by phone shortly.',
      'success'
    );
    bookingForm.reset();
  });
}

// Contact / message form (Visit page)
const contactForm = $('#contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = $('#contact-name').value.trim();

    if (!name) {
      showFormMessage(contactForm, 'Please add your name.', 'error');
      return;
    }

    showFormMessage(
      contactForm,
      'Thanks, ' + name + '! Your message has been sent — we reply within one working day.',
      'success'
    );
    contactForm.reset();
  });
}

/* ---------- 7. Current year in the footer ---------- */
$$('[data-current-year]').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
