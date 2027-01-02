// ===========================================================
//  «Μια μέρα στη Zen Villa» — οι φωτογραφίες αλλάζουν από το πρωί ως τη νύχτα καθώς κατεβαίνει ο επισκέπτης.
//  Χωρίς αυτό το αρχείο, ή όταν η συσκευή ζητάει λιγότερη κίνηση, οι πέντε στιγμές φαίνονται ως απλή λίστα.
// ===========================================================
(function () {
  const day = document.getElementById("experiences");
  if (!window.gsap || !window.ScrollTrigger || !day) return;
  gsap.registerPlugin(ScrollTrigger);

  // From morning light to night
  const SKY = ["#ffffff", "#fdf8ea", "#f5e3cb", "#3b2f36", "#14202b"];
  const INK = ["#272727", "#272727", "#272727", "#f3ece2", "#f3ece2"];

  gsap.matchMedia().add("(prefers-reduced-motion: no-preference) and (min-height: 560px)", () => {
    const stage = day.querySelector(".day-stage");
    const moments = gsap.utils.toArray(".moment", day);
    const times = day.querySelector(".day-times");
    const buttons = [...times.children];
    day.classList.add("day-live");
    times.hidden = false;
    moments.forEach((m) => { m.querySelector("img").loading = "eager"; });

    const mark = (i) => buttons.forEach((b, n) => { if (n === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    mark(0);

    const last = moments.length - 1;
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: day, start: "top top", end: "bottom bottom", scrub: 0.4,
        onUpdate: (self) => mark(Math.round(self.progress * last)),
      },
    });
    // Each step is 1 long: still, then the change in the middle, then still.
    moments.forEach((m, i) => {
      if (!i) return;
      const at = i - 1 + 0.25, was = moments[i - 1];
      tl.fromTo(m.querySelector(".moment-img"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, ease: "power1.inOut" }, at)
        .fromTo(m.querySelector("img"), { scale: 1.14 }, { scale: 1, duration: 0.5, ease: "power1.out" }, at)
        .to(was.querySelector(".moment-text"), { opacity: 0, y: -18, duration: 0.2 }, at)
        .fromTo(m.querySelector(".moment-text"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.2 }, at + 0.3)
        .to(stage, { backgroundColor: SKY[i], duration: 0.3 }, at + 0.1)
        .to(stage, { "--day-ink": INK[i], duration: 0.04 }, at + 0.23);
    });
    tl.to({}, { duration: 0.25 }, last - 0.25);

    const go = buttons.map((b, i) => {
      const f = () => {
        const top = day.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top + (day.offsetHeight - window.innerHeight) * (i / last), behavior: "smooth" });
      };
      b.addEventListener("click", f);
      return f;
    });

    // The scene changed the height of the page: bring a #link back to its place.
    const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));

    return () => {
      buttons.forEach((b, i) => b.removeEventListener("click", go[i]));
      day.classList.remove("day-live");
      times.hidden = true;
    };
  });
})();
