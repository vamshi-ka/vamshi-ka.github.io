// Click-through screenshots. Click the left side to go back, the right side to go on.
// Without this script the slides still scroll sideways.
document.querySelectorAll("[data-slides]").forEach(function (box) {
  var track = box.querySelector(".track");
  var slides = track.children;
  var count = box.querySelector("[data-count]");
  var stage = document.createElement("div");
  stage.className = "stage";
  track.parentNode.insertBefore(stage, track);
  stage.appendChild(track);
  function edge(cls, label, text) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "edge " + cls; b.setAttribute("aria-label", label); b.textContent = text;
    stage.appendChild(b);
    return b;
  }
  var prev = edge("l", "Previous screen", "\u2190"), next = edge("r", "Next screen", "\u2192");
  box.classList.add("js");
  function current() { return Math.round(track.scrollLeft / track.clientWidth); }
  function show(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
  }
  function update() {
    var i = current();
    count.textContent = i + 1 + " of " + slides.length;
    var h = slides[i].querySelector(".frame").offsetHeight + "px";
    prev.style.height = next.style.height = h;
    prev.hidden = i === 0;
    next.hidden = i === slides.length - 1;
  }
  prev.addEventListener("click", function () { show(current() - 1); });
  next.addEventListener("click", function () { show(current() + 1); });
  track.addEventListener("click", function (e) {
    if (!e.target.closest(".frame")) return;
    var r = track.getBoundingClientRect();
    show(current() + (e.clientX - r.left < r.width / 2 ? -1 : 1));
  });
  track.addEventListener("scroll", function () { window.requestAnimationFrame(update); });
  window.addEventListener("resize", update);
  update();
});
