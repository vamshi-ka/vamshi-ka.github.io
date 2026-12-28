// Collapses the menu behind a button on small screens. Without JS the links simply stay visible.
const nav = document.querySelector('nav'), btn = nav.querySelector('button');
const set = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Close' : 'Menu'; };
nav.classList.add('js');
set(false);
btn.addEventListener('click', () => set(!nav.classList.contains('open')));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); } });
document.addEventListener('click', e => { if (!nav.contains(e.target)) set(false); });

// Arriving from a "Try it" button: show the top of the page first, then scroll down to the mini app.
if (/[?&]try\b/.test(location.search)) {
  window.addEventListener("load", function () {
    history.replaceState(null, "", location.pathname);
    setTimeout(function () {
      var t = document.getElementById("try");
      if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 250);
  });
}
