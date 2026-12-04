const select = (query) => document.querySelector(query);
const menu = select("#mobile-nav");
const toggle = select(".mobile-toggle");

function setMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  toggle
    .querySelector("use")
    .setAttribute("href", "#" + (open ? "close" : "menu"));
}
toggle.addEventListener("click", () => setMenu(menu.hidden));
menu.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !menu.hidden) {
    setMenu(false);
    toggle.focus();
  }
});

const rows = [...document.querySelectorAll(".resource")];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function updateBudget() {
  const credits = Number(select('input[name="topup"]:checked').value);
  let total = 0;
  for (const row of rows) {
    const quantity = Number(row.querySelector("output").value);
    total += quantity * Number(row.dataset.cost);
    row.querySelector('[data-change="-1"]').disabled = quantity === 0;
  }
  const left = credits - total;
  const format = (amount) => amount.toLocaleString("en-US") + " cr";
  const changed = select("#spent").textContent !== format(total) ||
    select("#remaining").textContent !== format(Math.abs(left));
  select("#spent").textContent = format(total);
  select("#balance-label").firstChild.textContent =
    left < 0 ? "Over budget " : "Remaining ";
  select("#remaining").textContent = format(Math.abs(left));
  select("#reset").disabled = total === 0;
  select(".allocation-meter").style.setProperty("--allocation", Math.min(total / credits, 1));
  if (changed && !reduced.matches) {
    for (const number of document.querySelectorAll(".budget-summary b")) {
      number.getAnimations().forEach(animation => animation.cancel());
      number.animate([{opacity: .48, transform: "translateY(5px)"}, {opacity: 1, transform: "translateY(0)"}],
        {duration: 280, easing: "cubic-bezier(.2,.7,.2,1)"});
    }
  }
}
select(".resource-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-change]");
  if (!button) return;
  const output = button.closest(".resource").querySelector("output");
  output.value = Math.max(
    0,
    Number(output.value) + Number(button.dataset.change),
  );
  updateBudget();
});
select(".topups fieldset").addEventListener("change", updateBudget);
select("#reset").addEventListener("click", () => {
  rows.forEach((row) => (row.querySelector("output").value = 0));
  updateBudget();
});
updateBudget();

const stage = select(".machine-stage");
const art = select("#machine-art");
const blueprint = select("#blueprint");
const drawing = new Image();
drawing.alt = "";
drawing.className = "blueprint-image";
drawing.src = "/assets/hardware/blueprint.webp";
blueprint.disabled = true;
drawing.decode().then(() => {
  art.append(drawing);
  blueprint.disabled = false;
  if (!reduced.matches && stage.getBoundingClientRect().bottom > 0) {
    drawing.animate(
      [{clipPath:"inset(0 0% 0 0)"}, {clipPath:"inset(0 0% 0 0)",offset:.16}, {clipPath:"inset(0 100% 0 0)"}],
      {id:"drawing-intro", duration:1500, easing:"cubic-bezier(.4,0,.2,1)"});
  }
}).catch(() => { blueprint.hidden = true; });
blueprint.addEventListener("click", () => {
  drawing.getAnimations().filter(a => a.id === "drawing-intro").forEach(a => a.cancel());
  const active = stage.classList.toggle("drawing-mode");
  blueprint.setAttribute("aria-pressed", String(active));
});
async function prepareLayers() {
  const layers = await Promise.all(
    ["bottom", "middle", "top"].map(async (name) => {
      const image = new Image();
      image.alt = "";
      image.className = "layer " + name;
      image.src = "/assets/hardware/" + name + ".webp";
      await image.decode();
      return image;
    }),
  );
  select("#machine-art").prepend(...layers);
  select(".combined").style.opacity = "0";
}
if (!reduced.matches) {
  prepareLayers().catch(() => {});
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("pending");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.06 },
  );
  for (const section of document.querySelectorAll(".reveal")) {
    if (section.getBoundingClientRect().top > innerHeight)
      section.classList.add("pending");
    observer.observe(section);
  }
}
const progress = select(".reading-progress");
let scrollFrame = 0;
function measureScroll() {
  scrollFrame = 0;
  const pageHeight = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = "scaleX(" + Math.min(1, Math.max(0, scrollY / Math.max(1,pageHeight))) + ")";
  if (reduced.matches) return;
  const travel = Math.min(1, scrollY / Math.max(1, stage.offsetHeight));
  stage.style.setProperty("--scroll", travel * 18 + "px");
  stage.style.setProperty("--spread", travel * 39 + "px");
}
function queueScroll() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(measureScroll);
}
addEventListener("scroll", queueScroll, {passive:true});
new ResizeObserver(queueScroll).observe(document.body);
measureScroll();
function setTilt(x, y) {
  stage.style.setProperty("--tilty", x * 6 + "deg");
  stage.style.setProperty("--tiltx", -y * 4 + "deg");
  stage.style.setProperty("--shiftx", x * 5 + "px");
  stage.style.setProperty("--shifty", y * 4 + "px");
}
stage.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse" || reduced.matches) return;
  const box = stage.getBoundingClientRect();
  setTilt(
    (2 * (event.clientX - box.left)) / box.width - 1,
    (2 * (event.clientY - box.top)) / box.height - 1,
  );
});
stage.addEventListener("pointerleave", () => setTilt(0, 0));

const dialog = select("#viewer");
let viewer;
let loading = false;
select("#inspect").addEventListener("click", async () => {
  dialog.showModal();
  document.documentElement.style.overflow = "hidden";
  if (viewer || loading) return;
  loading = true;
  const status = select("#view-status");
  status.hidden = false;
  status.textContent = "Loading 3D model…";
  try {
    const module = await import("/assets/viewer.js");
    viewer = await module.createViewer(select("#viewport"));
    status.hidden = true;
    const spacing = select("#layer-spacing");
    spacing.disabled = false;
    spacing.addEventListener("input", () =>
      viewer.space(Number(spacing.value)),
    );
    select("#reset-view").disabled = false;
  } catch {
    status.textContent =
      "3D is unavailable in this browser. Showing the studio render.";
    select("#reset-view").disabled = true;
  } finally {
    loading = false;
  }
});
select(".view-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
    dialog.close();
});
select("#reset-view").disabled = true;
select("#reset-view").addEventListener("click", () => {
  select("#layer-spacing").value = 35;
  viewer?.space(35);
  viewer?.reset();
});
dialog.addEventListener("close", () => {
  document.documentElement.style.overflow = "";
  select("#inspect").focus({ preventScroll: true });
});
