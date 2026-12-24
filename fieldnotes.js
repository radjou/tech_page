const stages = [
  ["Retrieved passage", "Policy excerpt · Customers may request a refund within 30 days of purchase."],
  ["Context for the model", "Question: What is the refund window?\nEvidence: Customers may request a refund within 30 days of purchase."],
  ["Example answer", "You can request a refund within 30 days of purchase. Source: refund policy."]
];
const stageButtons = [...document.querySelectorAll("[data-stage]")];
stageButtons.forEach(button => button.addEventListener("click", () => {
  const stage = stages[Number(button.dataset.stage)];
  if (!stage) return;
  stageButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  document.querySelector("#demo-label").textContent = stage[0];
  document.querySelector("#demo-text").textContent = stage[1];
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelector(".demo-output").animate(
      [{opacity:.55, transform:"translateY(5px)"}, {opacity:1, transform:"translateY(0)"}],
      {duration:280, easing:"ease-out"}
    );
  }
}));
const ribbon = document.querySelector(".topic-ribbon");
const ribbonToggle = ribbon?.querySelector("button");
if (ribbon && ribbonToggle && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  ribbon.classList.add("is-active");
  ribbonToggle.hidden = false;
}
ribbonToggle?.addEventListener("click", () => {
  const paused = ribbon.classList.toggle("is-paused");
  document.documentElement.classList.toggle("motion-paused", paused);
  ribbonToggle.textContent = paused ? "Resume motion" : "Pause motion";
  ribbonToggle.setAttribute("aria-pressed", String(paused));
});
const header = document.querySelector(".topbar");
if (header) {
  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  updateHeader();
  window.addEventListener("scroll", updateHeader, {passive:true});
}
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
if ("IntersectionObserver" in window && !reduced.matches) {
  const elements = [...document.querySelectorAll("[data-reveal]")];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.08});
  elements.forEach(element => observer.observe(element));
  document.documentElement.classList.add("motion-ready");
  reduced.addEventListener("change", () => {
    if (reduced.matches) {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    }
  });
}
