const tasks = [
  ["handover", "HandOverBottle"],
  ["stack", "StackCube"],
  ["lemon", "PickPlaceLemon"],
];
const sources = [
  ["hyworld", "SplatWorlds-unseen"],
  ["marble", "Marble"],
  ["interiorgs", "InteriorGS"],
  ["real2sim", "Real2Sim"],
];
const gallery = document.getElementById("benchmark-videos");
const template = document.getElementById("rollout-player");
for (const [id, name] of sources) {
  const player = template.content.firstElementChild.cloneNode(true);
  const video = player.querySelector("video");
  const label = player.querySelector(".source-label");
  label.dataset.source = id === "hyworld" ? "splatworlds" : id;
  label.textContent = name;
  const taskLabel = player.querySelector(".rollout-task");
  const pageLabel = player.querySelector(".rollout-page");
  let page = 0;

  function showRollout(step) {
    page = (page + step + tasks.length) % tasks.length;
    const [slug, task] = tasks[page];
    const path = `./assets/paper/videos/benchmark-${id}-${slug}`;
    video.poster = path + ".webp";
    video.src = path + ".mp4";
    video.setAttribute("aria-label", `${task} rollout in ${name}`);
    taskLabel.textContent = task;
    pageLabel.textContent = `${page + 1} / ${tasks.length}`;
    if (step) playRollout(video);
  }

  video.addEventListener("ended", () => showRollout(1));
  for (const button of player.querySelectorAll("button")) {
    button.setAttribute("aria-label", `${button.ariaLabel} in ${name}`);
    button.addEventListener("click", () =>
      showRollout(Number(button.dataset.step)),
    );
  }
  showRollout(0);
  gallery.append(player);
}

// Preserve manual pauses when a video leaves the viewport or the tab is hidden.
const playback = new Map();
const visibilityObserver = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    const state = playback.get(target);
    state.visible = isIntersecting;
    updatePlayback(target, state);
  }
});

for (const video of document.querySelectorAll(".research-section video")) {
  playback.set(video, { visible: false, active: false, resume: true });
  visibilityObserver.observe(video);
}
document.addEventListener("visibilitychange", () => {
  for (const [video, state] of playback) updatePlayback(video, state);
});

function updatePlayback(video, state) {
  const active = state.visible && !document.hidden;
  if (state.active === active) return;
  state.active = active;
  if (!active) {
    state.resume = !video.paused;
    video.pause();
  } else if (state.resume) {
    playRollout(video);
  }
}

function playRollout(video) {
  video.play().catch((error) => {
    if (!["AbortError", "NotAllowedError"].includes(error.name)) {
      console.warn("Cannot play rollout", video.src, error);
    }
  });
}
