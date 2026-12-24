const worlds = document.getElementById("worlds");
const demo = document.getElementById("demo");

function findDemoTarget(hash) {
  const task = hash.match(/^#demo-task-([a-z0-9]+)$/);
  if (task) return document.getElementById(`task-${task[1]}`);

  const match = hash.match(/^#demo-([a-z0-9]+)(?:-(\d{5}))?$/);
  if (!match) return null;
  const [, source, scene] = match;
  const group = worlds.querySelector(`.world-family[data-source="${source}"]`);
  if (!group) return null;
  if (!scene) return group.querySelector(".world-card");

  return group
    .querySelector(`img[src$="/${source}-${scene}.jpg"]`)
    ?.closest(".world-card");
}

function openDemoTarget() {
  const target = findDemoTarget(location.hash);
  if (!target) return;
  target.click();
  demo.scrollIntoView();
}

// The viewer builds the scene groups after loading its manifest.
if (worlds.querySelector(".world-card")) {
  openDemoTarget();
} else {
  const observer = new MutationObserver(() => {
    if (!worlds.querySelector(".world-card")) return;
    observer.disconnect();
    openDemoTarget();
  });
  observer.observe(worlds, { childList: true });
}
window.addEventListener("hashchange", openDemoTarget);
document.querySelectorAll('a[href^="#demo-"]').forEach((link) => {
  link.addEventListener("click", () => {
    if (link.hash === location.hash) openDemoTarget();
  });
});
