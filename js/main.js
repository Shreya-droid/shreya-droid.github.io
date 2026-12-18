// Slide-out navigation panel on phones and tablets.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var panel = document.querySelector('.site-nav');

  if (!toggle || !panel) {
    return;
  }

  function setOpen(open) {
    panel.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  toggle.addEventListener('click', function (event) {
    event.stopPropagation();
    setOpen(!panel.classList.contains('is-open'));
  });

  // Close when a page is chosen, when tapping outside the panel, or with Escape.
  document.addEventListener('click', function (event) {
    if (!panel.contains(event.target) || event.target.closest('a')) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      setOpen(false);
    }
  });
})();
