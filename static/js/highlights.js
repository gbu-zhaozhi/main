(() => {
  const panel = document.querySelector(".lab-motion");
  const button = panel.querySelector("button");
  const videos = Array.from(panel.querySelectorAll("video"));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let enabled = !reduced.matches;
  const visible = new Set();

  function update() {
    button.textContent = enabled ? button.dataset.pause : button.dataset.play;
    for (const video of videos) {
      if (!enabled || document.hidden || !visible.has(video)) {
        video.pause();
      } else if (video.paused) {
        video.play().catch(error => {
          if (error.name === "NotAllowedError") {
            enabled = false;
            update();
          }
        });
      }
    }
  }

  button.hidden = false;
  button.addEventListener("click", () => { enabled = !enabled; update(); });
  reduced.addEventListener("change", () => { enabled = !reduced.matches; update(); });
  document.addEventListener("visibilitychange", update);
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    update();
  });
  videos.forEach(video => observer.observe(video));
  update();
})();
