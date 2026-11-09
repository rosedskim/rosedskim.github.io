(function () {
  var btn = document.querySelector('.totop');
  btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  var links = Array.prototype.slice.call(document.querySelectorAll('aside.side-toc a'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function onScroll() {
    btn.classList.toggle('show', window.scrollY > 600);
    var cur = 0;
    secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < window.innerHeight / 3) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('on', i === cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details.more').forEach(function (d) { d.setAttribute('open', ''); });
  });
})();
