import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function animate(root: HTMLElement) {
  const events = new AbortController();
  if (matchMedia("(pointer:fine)").matches) {
    let last = 0;
    root.addEventListener(
      "pointermove",
      (e) => {
        if (e.timeStamp - last < 95 || !e.isPrimary) return;
        last = e.timeStamp;
        const dot = document.createElement("i");
        dot.className = "trail";
        dot.style.left = e.clientX + "px";
        dot.style.top = e.clientY + "px";
        root.append(dot);
        const a = dot.animate(
          [
            { opacity: 0.65, transform: "scale(1)" },
            { opacity: 0, transform: "translateY(-15px) scale(.2)" },
          ],
          { duration: 430 },
        );
        a.onfinish = () => dot.remove();
      },
      { signal: events.signal },
    );
    root.querySelectorAll<HTMLElement>(".actions .primary").forEach((b) => {
      b.addEventListener(
        "pointermove",
        (e) => {
          let r = b.getBoundingClientRect();
          b.style.translate =
            (e.clientX - r.left - r.width / 2) * 0.05 +
            "px " +
            (e.clientY - r.top - r.height / 2) * 0.1 +
            "px";
        },
        { signal: events.signal },
      );
      const reset = () => b.style.removeProperty("translate");
      b.addEventListener("pointerleave", reset, { signal: events.signal });
      events.signal.addEventListener("abort", reset);
    });
  }
  const ctx = gsap.context(() => {
    if (innerWidth > 850) {
      gsap.to(".filament i", {
        y: () => innerHeight * 0.71,
        ease: "none",
        scrollTrigger: {
          invalidateOnRefresh: true,
          trigger: root.querySelector("#home"),
          start: "top top",
          endTrigger: root.querySelector("#contact"),
          end: "bottom bottom",
          scrub: 0.25,
        },
      });
      for (const name of [".world", "living-system", ".research", ".closing"]) {
        gsap.from(name, {
          transformPerspective: 1000,
          rotationX: 10,
          scale: 0.91,
          y: 35,
          ease: "none",
          scrollTrigger: {
            trigger: name,
            start: "top 98%",
            end: "top 46%",
            scrub: 0.45,
          },
        });
      }
      gsap.from(".closing", {
        clipPath: "inset(0 100% 0 0)",
        scrollTrigger: {
          trigger: ".closing",
          start: "top 92%",
          end: "top 57%",
          scrub: 0.4,
        },
      });
    }
    gsap.from(".identity", {
      scrollTrigger: {
        trigger: ".identity",
        start: "top 98%",
        end: "center 65%",
        scrub: 0.45,
      },
      rotationY: 22,
      y: 45,
      scale: 0.94,
    });
    gsap.from(".showcase figure", {
      scrollTrigger: {
        trigger: ".showcase figure",
        start: "top 98%",
        end: "center 65%",
        scrub: 0.45,
      },
      rotationX: 14,
      y: 36,
      duration: 0.8,
    });
    gsap.from(".award", {
      scrollTrigger: { trigger: ".award", start: "top 95%" },
      rotationY: -24,
      scale: 0.9,
      duration: 1,
    });
    const score = root.querySelector(".score")!;
    gsap.fromTo(
      score,
      { textContent: 0 },
      {
        textContent: 97,
        snap: { textContent: 1 },
        duration: 1.2,
        scrollTrigger: { trigger: score, start: "top 96%" },
      },
    );
  }, root);
  return () => {
    events.abort();
    ctx.revert();
    const score = root.querySelector(".score");
    if (score) score.textContent = "97";
  };
}
