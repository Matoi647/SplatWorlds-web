// Show the environment count or GPU under the method when column two scrolls away.
function attachRowContext(table) {
  const body = table.tBodies[0];
  const benchmark = table.id === "benchmark-results";

  function labelRows() {
    for (const row of body.rows) {
      const value = row.cells[1].textContent.trim();
      const context = benchmark
        ? value + " envs"
        : value.match(/H20|RTX 3090/)?.[0];
      if (context) row.cells[0].dataset.context = context;
    }
  }

  labelRows();
  // Switching policies replaces the benchmark rows. The efficiency table is static.
  if (benchmark)
    new MutationObserver(labelRows).observe(body, { childList: true });
}

const scrollers = document.querySelectorAll(
  ".table-scroll, .comparison-scroll, .bar-chart-scroll",
);
for (const scroller of scrollers) {
  const table = scroller.querySelector("#benchmark-results, #efficiency table");
  if (table) attachRowContext(table);

  function updateEdges() {
    const { scrollWidth, clientWidth, scrollLeft } = scroller;
    scroller.classList.toggle(
      "more-right",
      scrollWidth - clientWidth - scrollLeft > 1,
    );
    scroller.classList.toggle("more-left", scrollLeft > 1);
    if (table) {
      const width = table.tHead.rows[0].cells[1].offsetWidth;
      scroller.classList.toggle("show-context", scrollLeft >= width);
    }
  }

  scroller.addEventListener("scroll", updateEdges, { passive: true });
  const resize = new ResizeObserver(updateEdges);
  resize.observe(scroller);
  resize.observe(scroller.firstElementChild);
}
