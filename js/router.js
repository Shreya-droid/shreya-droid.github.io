// Shows one content block at a time, chosen by the address:
//   index.html            -> home
//   index.html#education  -> education, and so on.
(function () {
  var content = document.querySelector('.content');
  var views = document.querySelectorAll('.view');
  var links = document.querySelectorAll('.site-nav a[href^="#"]');

  if (!content || !views.length) {
    return;
  }

  function currentName() {
    var name = window.location.hash.slice(1).toLowerCase();
    return document.getElementById(name) ? name : 'home';
  }

  function show(name) {
    views.forEach(function (view) {
      view.hidden = view.id !== name;
    });

    links.forEach(function (link) {
      if (link.getAttribute('href') === '#' + name) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    content.dataset.view = name;
    document.title = document.getElementById(name).dataset.title;
  }

  window.addEventListener('hashchange', function () {
    show(currentName());
    window.scrollTo(0, 0);
  });

  show(currentName());
})();
