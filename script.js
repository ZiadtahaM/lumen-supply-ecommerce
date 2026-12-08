(function () {
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }
  var STORE = '966500000000';
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.order') : null;
    if (!btn) return;
    var card = btn.closest('.product');
    if (!card) return;
    var msg = 'مرحبًا لومِن سبلاي،\nأرغب بطلب: ' + (card.getAttribute('data-name') || '') +
      '\nالسعر: ' + (card.getAttribute('data-price') || '') + ' ر.س\nهل هو متوفر؟';
    window.open('https://wa.me/' + STORE + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
})();
