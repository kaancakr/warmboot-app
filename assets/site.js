"use strict";
{
  const all = (selector) => [...document.querySelectorAll(selector)];
  const show = (items, key, value) => items.forEach((item) => { item.hidden = item.dataset[key] !== value; });
  const press = (buttons, chosen) => buttons.forEach((b) => b.setAttribute("aria-pressed", b === chosen));

  // The game's own lines for a quiet moment.
  const says = {
    "bolt": [
      "All quiet, boss. I'm warmed up and ready when you are.",
      "Nothing on fire. I checked twice, which is new for me.",
      "Quiet in here. I alphabetized the logs.",
      "No news, boss. The cat and I have it under control."
    ],
    "sage": [
      "Nothing needs your attention. I will tell you when that changes.",
      "All is calm. A good moment to look at the board.",
      "No messages. Quiet days are part of the plan.",
      "Everything is running. The cat agrees."
    ]
  };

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

  // Ask an AI how it is going.
  const next = { bolt: 1, sage: 1 };
  all("[data-ask]").forEach((button) => button.addEventListener("click", () => {
    const who = button.dataset.ask;
    next[who] = (next[who] + 1) % says[who].length;
    document.querySelector(`[data-says=${who}]`).textContent = says[who][next[who]];
  }));
}
