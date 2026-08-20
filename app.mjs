import { calculateBallpark, formatCurrency, formatNumber } from "./pricing-engine.mjs";

const STORAGE_KEY = "aduplanner-proposal-demo-v2";
const defaults = {
  areaOverride: 600,
  width: "",
  length: "",
  lowRate: 300,
  highRate: 315,
};

const form = document.querySelector("#calculator-form");
const drawer = document.querySelector("#calculator-drawer");
const backdrop = document.querySelector("#drawer-backdrop");
const errorBox = document.querySelector("#calculator-error");
const fields = {
  areaOverride: document.querySelector("#area-override"),
  width: document.querySelector("#width"),
  length: document.querySelector("#length"),
  lowRate: document.querySelector("#low-rate"),
  highRate: document.querySelector("#high-rate"),
};

function loadState() {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
  } catch {
    return { ...defaults };
  }
}

function writeFields(state) {
  Object.entries(fields).forEach(([key, element]) => {
    element.value = state[key] ?? "";
  });
}

function readFields() {
  return Object.fromEntries(
    Object.entries(fields).map(([key, element]) => [key, element.value]),
  );
}

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((node) => {
    node.textContent = value;
  });
}

function render(state) {
  try {
    const result = calculateBallpark(state);
    errorBox.hidden = true;
    form.removeAttribute("aria-invalid");

    setText("[data-area]", formatNumber(result.area));
    setText("[data-dimensions]", result.areaSource === "dimensions"
      ? `${formatNumber(result.width)}′ × ${formatNumber(result.length)}′`
      : "Dimensions pending field layout");
    setText("[data-low-rate]", formatCurrency(result.lowRate));
    setText("[data-high-rate]", formatCurrency(result.highRate));
    setText("[data-low-total]", formatCurrency(result.lowTotal));
    setText("[data-high-total]", formatCurrency(result.highTotal));
    setText(
      "[data-range]",
      `${formatCurrency(result.lowTotal)}–${formatCurrency(result.highTotal)}`,
    );
    setText(
      "[data-formula]",
      `${formatNumber(result.area)} sq ft × ${formatCurrency(result.lowRate)}–${formatCurrency(result.highRate)}/sq ft`,
    );

    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      areaOverride: state.areaOverride ?? "",
      width: state.width ?? "",
      length: state.length ?? "",
      lowRate: result.lowRate,
      highRate: result.highRate,
    }));
  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.hidden = false;
    form.setAttribute("aria-invalid", "true");
  }
}

function openDrawer() {
  drawer.dataset.open = "true";
  backdrop.hidden = false;
  document.body.dataset.drawerOpen = "true";
  fields.areaOverride.focus();
}

function closeDrawer() {
  drawer.dataset.open = "false";
  backdrop.hidden = true;
  delete document.body.dataset.drawerOpen;
  document.querySelector("#open-calculator").focus();
}

writeFields(loadState());
render(readFields());

form.addEventListener("input", (event) => {
  if (event.target === fields.areaOverride && fields.areaOverride.value !== "") {
    fields.width.value = "";
    fields.length.value = "";
  }
  if ((event.target === fields.width || event.target === fields.length)
      && (fields.width.value !== "" || fields.length.value !== "")) {
    fields.areaOverride.value = "";
  }
  render(readFields());
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  render(readFields());
  if (errorBox.hidden) closeDrawer();
});

document.querySelector("#open-calculator").addEventListener("click", openDrawer);
document.querySelector("#close-calculator").addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);
document.querySelector("#print-proposal").addEventListener("click", () => window.print());
document.querySelector("#reset-calculator").addEventListener("click", () => {
  writeFields(defaults);
  render(defaults);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && drawer.dataset.open === "true") closeDrawer();
});
