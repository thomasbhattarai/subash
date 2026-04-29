/* ============================================================
   cursor.js — Custom Cursor Tracking & Hover Effects
   ============================================================ */

(function () {
  const cursor = document.getElementById('cursor');
  const trail  = document.getElementById('cursor-trail');

  // Move dot instantly, trail with slight delay
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX - 6 + 'px';
    cursor.style.top  = e.clientY - 6 + 'px';

    setTimeout(() => {
      trail.style.left = e.clientX - 20 + 'px';
      trail.style.top  = e.clientY - 20 + 'px';
    }, 80);
  });

  // Expand cursor on interactive elements
  const interactiveSelectors = 'a, button, .dest-card, .tour-row, .exp-card, .filter-btn';
  document.querySelectorAll(interactiveSelectors).forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
})();