// slider
const caseSlider = document.querySelector(".case-slider");
if (caseSlider) {
  new Splide(caseSlider, {
    type: "loop",
    autoplay: true,
    interval: 3000,
    arrows: false,
    pagination: true,
    classes: {
      pagination: "splide__pagination is-light"
    }
  }).mount();
}
// case study counter 
const counterObserver = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target: el }) => {
  if (!isIntersecting) return;
  counterObserver.unobserve(el);

  const end = parseInt(el.textContent, 10);
  let start;
  requestAnimationFrame(function step(t) {
    start = start || t;
    const p = Math.min((t - start) / 2000, 1);
    el.textContent = Math.round(end * p) + "+";
    if (p < 1) requestAnimationFrame(step);
  });
}));

document.querySelectorAll(".stat-number").forEach(el => counterObserver.observe(el));
