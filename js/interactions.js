/* ============================================================
   interactions.js — Nav Scroll, Tour Filter, Newsletter Form
   ============================================================ */

/* ── Nav: transparent → frosted glass on scroll ── */
(function () {
  const nav = document.querySelector('nav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
})();

/* ── Tours: category filter (trekking, cultural, luxury) ── */
function filterTours(type, btn) {
  // Update active button
  document.querySelectorAll('.filter-btn').forEach((b) =>
    b.classList.remove('active')
  );
  btn.classList.add('active');

  // Show / hide rows with fade
  document.querySelectorAll('.tour-row').forEach((row) => {
    const match = type === 'all' || row.dataset.type === type;
    row.style.display = match ? 'grid' : 'none';

    if (match) {
      row.style.opacity = '0';
      setTimeout(() => {
        row.style.transition = 'opacity 0.4s';
        row.style.opacity = '1';
      }, 10);
    }
  });
}

/* ── Newsletter: basic validation + success state ── */
(function () {
  const form   = document.querySelector('.newsletter-form');
  if (!form) return;
  
  const button = form.querySelector('button');
  const input  = form.querySelector('input');

  if (form) form.addEventListener('submit', (e) => e.preventDefault());

  if (button) {
    button.addEventListener('click', () => {
      if (input && input.value.includes('@')) {
        form.innerHTML = `
          <p style="
            font-family:'DM Mono',monospace;
            font-size:0.8rem;
            letter-spacing:0.2em;
            color:var(--gold);
            text-transform:uppercase;
          ">✓ Dhanyabad! You're on the list. Adventures await.</p>
        `;
      } else if (input) {
        input.style.borderColor = 'var(--rust)';
        input.focus();
        setTimeout(() => (input.style.borderColor = ''), 800);
      }
    });
  }
})();

// Make filterTours globally available
window.filterTours = filterTours;