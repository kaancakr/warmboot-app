"use strict";
{
  const all = (selector) => [...document.querySelectorAll(selector)];
  const show = (items, key, value) => items.forEach((item) => { item.hidden = item.dataset[key] !== value; });
  const press = (buttons, chosen) => buttons.forEach((b) => b.setAttribute("aria-pressed", b === chosen));

  // The game's own lines for a quiet moment.
  const says = {
    bolt: ["All quiet, boss. I'm warmed up and ready when you are.", "Nothing on fire. I checked twice, which is new for me.",
      "Quiet in here. I alphabetized the logs.", "No news, boss. The cat and I have it under control."],
    sage: ["Nothing needs your attention. I will tell you when that changes.", "All is calm. A good moment to look at the board.",
      "No messages. Quiet days are part of the plan.", "Everything is running. The cat agrees."]
  };

  // Films run only while they are on screen, and not at all for visitors who prefer less motion.
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const seen = new Set();
  const run = (film) => {
    if (seen.has(film) && !calm.matches) film.play().catch(() => { /* The browser holds it: its still picture stays. */ });
    else film.pause();
  };
  const watch = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) seen.add(target); else seen.delete(target);
    run(target);
  }), { rootMargin: "120px" });
  all(".film").forEach((film) => watch.observe(film));
  calm.addEventListener("change", () => all(".film").forEach(run));

  // Grow the office.
  const stages = all("[data-stage]"), grow = all(".grow button"), line = document.getElementById("line");
  grow.forEach((button, i) => button.addEventListener("click", () => {
    press(grow, button);
    show(stages, "stage", String(i));
    line.textContent = [says.bolt[0], says.bolt[2], says.bolt[3]][i];
  }));

  // Take the job. Full AI looks fine first; the bug comes later, as in the game.
  const modes = all("[data-mode]"), results = all("[data-result]");
  let later;
  modes.forEach((button) => button.addEventListener("click", () => {
    clearTimeout(later);
    press(modes, button);
    show(results, "result", button.dataset.mode);
    if (button.dataset.mode === "full") later = setTimeout(() => show(results, "result", "bug"), 3200);
  }));

  // Pick an AI, and ask it how it is going.
  const picks = all("[data-pick]"), quote = document.getElementById("says"), next = { bolt: 1, sage: 1 };
  let voice = "bolt";
  picks.forEach((button) => button.addEventListener("click", () => {
    voice = button.dataset.pick;
    press(picks, button);
    show(all("[data-voice]"), "voice", voice);
    show(all("[data-about]"), "about", voice);
    quote.textContent = says[voice][next[voice]];
  }));
  document.querySelector(".ask").addEventListener("click", () => {
    next[voice] = (next[voice] + 1) % says[voice].length;
    quote.textContent = says[voice][next[voice]];
  });

  // Walk down the street.
  const walk = document.querySelector(".walk");
  all("[data-step]").forEach((button) => button.addEventListener("click", () => walk.scrollBy({ left: button.dataset.step * walk.scrollWidth / 6 })));

  // The night passes on the way down: 2:13 in the morning at the top, sunrise at the foot.
  const clock = document.querySelector(".clock");
  const tick = () => {
    const way = document.documentElement.scrollHeight - innerHeight, minutes = Math.round(133 + 267 * Math.min(1, Math.max(0, scrollY / Math.max(1, way))));
    clock.textContent = `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")} AM`;
  };
  addEventListener("scroll", tick, { passive: true });
  tick();
}
