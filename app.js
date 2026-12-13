(function () {
  var header = document.getElementById('header');
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  // ظل خفيف في الهيدر عند التمرير
  var onScroll = function () {
    if (window.scrollY > 8) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // قائمة الهاتف
  var closeNav = function () {
    nav.classList.remove('open');
    header.classList.remove('menu-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    header.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  });

  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeNav();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      closeNav();
      burger.focus();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth >= 900 && nav.classList.contains('open')) closeNav();
  });

  // ظهور العناصر عند التمرير
  var items = document.querySelectorAll('.card, .pending, .facts, .section h2, .section-lead, .about p');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (el) {
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  // السنة في الفوتر
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
