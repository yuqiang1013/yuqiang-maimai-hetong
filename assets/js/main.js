(function () {
  var t = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (t && nav) {
    t.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.qa .item').forEach(function (item) {
    var btn = item.querySelector('button');
    var ans = item.querySelector('.ans');
    if (!btn || !ans) return;
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      item.parentNode.querySelectorAll('.item.open').forEach(function (o) {
        o.classList.remove('open');
        o.querySelector('.ans').style.maxHeight = '0px';
        o.querySelector('button').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        ans.style.maxHeight = ans.scrollHeight + 40 + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach(function (i) { io.observe(i); });
  } else {
    items.forEach(function (i) { i.classList.add('in'); });
  }
  document.querySelectorAll('.qa .item').forEach(function (i) {
    if (i.hasAttribute('data-open')) {
      var a = i.querySelector('.ans');
      i.classList.add('open');
      a.style.maxHeight = a.scrollHeight + 40 + 'px';
      i.querySelector('button').setAttribute('aria-expanded', 'true');
    }
  });
})();
