const controls = [...document.querySelectorAll("input")];
const results = document.querySelector("dl");
const preview = document.querySelector("#preview");
function update() {
  document.querySelector('[role="status"]').textContent = "";
  if (controls.some((input) => !input.validity.valid)) {
    preview.replaceChildren();
    results.innerHTML =
      "<dt>Check inputs</dt><dd>Use the ranges beside the fields.</dd>";
    return;
  }
  const [width, height, x, y] = controls.map((input) =>
    input.type === "color" ? input.value : input.valueAsNumber,
  );
  const scale = Math.min(width / x, height / y);
  const w = Math.max(1, Math.round(scale * x));
  const h = Math.max(1, Math.round(scale * y));
  const left = Math.floor((width - w) / 2);
  const top = Math.floor((height - h) / 2);
  results.replaceChildren();
  function row(label, value) {
    const term = document.createElement("dt");
    const definition = document.createElement("dd");
    term.textContent = label;
    definition.textContent = value;
    results.append(term, definition);
  }
  row("Crop size", w + " × " + h + " px");
  row("Left inset", left + " px");
  row("Top inset", top + " px");
  row("Right inset", width - w - left + " px");
  row("Bottom inset", height - h - top + " px");
  row("Area retained", ((100 * w * h) / (width * height)).toFixed(1) + "%");

  preview.innerHTML = `<svg viewBox="0 0 ${width} ${height}" aria-hidden="true"><rect width="100%" height="100%" fill="#29433a"/><rect x="${left}" y="${top}" width="${w}" height="${h}" fill="#93efbc"/></svg>`;
}
for (const input of controls) input.addEventListener("input", update);
function apply(values) {
  controls.forEach((input, index) => (input.value = values[index]));
  update();
}
document.querySelector(".buttons").addEventListener("click", (event) => {
  const values = event.target.dataset.values;
  if (values) apply(values.split(","));
});
document.querySelector("#reset").onclick = () =>
  apply(controls.map((input) => input.defaultValue));
document.querySelector("#copy").onclick = async () => {
  const status = document.querySelector('[role="status"]');
  try {
    await navigator.clipboard.writeText(results.innerText);
    status.textContent = " Copied";
  } catch {
    status.textContent = " Select the results and copy manually.";
  }
};

update();
