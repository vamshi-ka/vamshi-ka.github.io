// Guided mini apps on the case study pages. Each is a fixed example: the visitor
// clicks the highlighted control and the app moves to its next state.
function demo(sel, steps) {
  var root = document.querySelector(sel);
  if (!root) return;
  var say = root.querySelector(".d-say"), n = root.querySelector(".d-n"), i = 0, timer;
  // Between two steps, show what the tool is doing in the background, one line at a time.
  var busy = null, app = root.querySelector(".d-app"), workTimer;
  function stopWork() {
    clearTimeout(workTimer);
    if (busy) busy.remove();
    busy = null;
  }
  function work(lines, then) {
    busy = document.createElement("div");
    busy.className = "d-busy";
    busy.innerHTML = '<ol>' + lines.map(function (l) { return "<li>" + l + "</li>"; }).join("") + "</ol>";
    app.appendChild(busy);
    root.querySelectorAll(".hot").forEach(function (el) { el.classList.remove("hot"); });
    say.innerHTML = "Working…";
    var items = busy.querySelectorAll("li"), k = 0;
    (function next() {
      if (k > 0) items[k - 1].className = "ok";
      if (k === items.length) { workTimer = setTimeout(function () { stopWork(); go(then); }, 700); return; }
      items[k].className = "now";
      k++;
      workTimer = setTimeout(next, 1800);
    })();
  }
  function go(k) {
    i = k;
    clearTimeout(timer);
    var s = steps[i];
    root.dataset.step = i;
    say.innerHTML = s.say;
    n.textContent = i === steps.length - 1 ? "Done" : "Step " + (i + 1) + " of " + (steps.length - 1);
    root.classList.toggle("done", i === steps.length - 1);
    root.querySelectorAll("[data-s]").forEach(function (el) {
      var from = +el.dataset.s, to = el.dataset.e === undefined ? 99 : +el.dataset.e;
      el.hidden = !(i >= from && i <= to);
    });
    root.querySelectorAll("[data-on]").forEach(function (el) {
      el.classList.toggle("on", i >= +el.dataset.on);
    });
    root.querySelectorAll(".hot").forEach(function (el) { el.classList.remove("hot"); });
    if (s.hot) root.querySelectorAll(s.hot).forEach(function (el) { el.classList.add("hot"); });
    if (s.auto) timer = setTimeout(function () { go(k + 1); }, s.auto);
    root.dispatchEvent(new CustomEvent("step", {detail: i}));
    var sc = root.querySelector("[data-follow]");
    if (sc) sc.scrollTop = sc.scrollHeight;
  }
  root.addEventListener("click", function (e) {
    if (e.target.closest("[data-restart]")) { stopWork(); return go(0); }
    var s = steps[i];
    if (busy || !(s.hot && e.target.closest(s.hot)) || i >= steps.length - 1) return;
    if (s.work) work(s.work, i + 1); else go(i + 1);
  });
  root.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("hot")) { e.preventDefault(); e.target.click(); }
  });
  go(0);
}
