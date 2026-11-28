// The four records are ordinary anchored sections until the tab controls are ready.
const trace = document.querySelector(".trace");
if (trace) {
  const bar = trace.querySelector(".stagebar");
  const stages = [...bar.querySelectorAll(".stage")];
  const panels = stages.map(stage => document.getElementById(stage.hash.slice(1)));
  bar.setAttribute("role", "tablist");
  stages.forEach((stage, index) => {
    stage.id = "stage-" + index;
    stage.setAttribute("role", "tab");
    stage.setAttribute("aria-controls", panels[index].id);
    panels[index].setAttribute("role", "tabpanel");
    panels[index].setAttribute("aria-labelledby", stage.id);
    panels[index].tabIndex = 0;
  });

  function selectStage(index, focus = false) {
    stages.forEach((stage, i) => {
      const active = i === index;
      stage.classList.toggle("selected", active);
      stage.setAttribute("aria-selected", String(active));
      stage.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    if (focus) stages[index].focus();
  }

  function readHash() {
    const index = panels.findIndex(panel => "#" + panel.id === location.hash);
    selectStage(index < 0 ? 0 : index);
  }
  stages.forEach((stage, index) => {
    stage.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      selectStage(index);
    });
    stage.addEventListener("keydown", event => {
      const last = stages.length - 1;
      const keys = {ArrowLeft: (index + last) % stages.length, ArrowRight: (index + 1) % stages.length, Home: 0, End: last};
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      selectStage(keys[event.key], true);
    });
  });
  trace.classList.add("is-ready");
  readHash();
  window.addEventListener("hashchange", readHash);
}