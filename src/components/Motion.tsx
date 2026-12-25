"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

// All page motion lives here. Nothing runs when the visitor prefers reduced
// motion: the server HTML already shows every section in its final state.

export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = document.documentElement;
    const mm = gsap.matchMedia();
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      lenis = new Lenis({ autoRaf: false, anchors: { offset: -72 }, lerp: 0.11 });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Below the fold: each block rises once as it enters.
      // One entrance for the whole site: fade, a 20px rise and a small step forward, 0.7 s, power3.out.
      gsap.utils.toArray<HTMLElement>("[data-reveal], .sc-card").forEach((el) => {
        // Already on screen when the page opens: leave it as it is, so nothing flashes.
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        gsap.from(el, {
          opacity: 0,
          y: 20,
          scale: 0.97,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        if (group.getBoundingClientRect().top < window.innerHeight) return;
        gsap.from(group.children, {
          opacity: 0,
          y: 20,
          scale: 0.97,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      });

      // Large headings rise from behind a clean edge. The clip is taken off afterwards.
      gsap.utils.toArray<HTMLElement>("main h2:not(.sr-only, .h3, .h4)").forEach((el) => {
        const block = el.parentElement!;
        if (el.closest("#story") || block.getBoundingClientRect().top < window.innerHeight) return;
        gsap.fromTo(
          el,
          { yPercent: 100, clipPath: "inset(-10% -5% 100% -5%)" },
          { yPercent: 0, clipPath: "inset(-10% -5% 0% -5%)", duration: 1, ease: "expo.out", clearProps: "transform,clipPath", scrollTrigger: { trigger: block, start: "top 86%", once: true } },
        );
      });

      // The till picture opens from a framed picture to the full width of the
      // window while it scrolls in. It is tied to the scroll and never replays.
      gsap.utils.toArray<HTMLElement>("[data-open]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(0% 8% round 28px)" },
          { clipPath: "inset(0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: el, start: "top 90%", end: "top 25%", scrub: matchMedia("(hover: none) and (pointer: coarse)").matches ? true : 0.3 } },
        );
      });

      // Feature screenshots: the main screen rises with its panel, then the
      // phone, receipt or statement on top of it settles in a beat later.
      gsap.utils.toArray<HTMLElement>(".row__visual").forEach((panel) => {
        const frame = panel.querySelector(".frame");
        const extra = panel.querySelectorAll(".row__pay, .row__receipt");
        const tl = gsap.timeline({ scrollTrigger: { trigger: panel, start: "top 80%", once: true }, defaults: { ease: "power3.out" } });
        if (frame) tl.from(frame, { x: 14, opacity: 0, duration: 0.55 }, 0.1);
        if (extra.length) tl.from(extra, { y: 14, opacity: 0, duration: 0.46 }, 0.2);
      });
      // Stock bars and money split fill as they come into view.
      gsap.utils.toArray<HTMLElement>("[data-fill],[data-seg]").forEach((el) => {
        gsap.from(el, {
          width: 0,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
    });

    // "Follow one sale" is pinned and scrubbed on screens at least 1024 x 600.
    // Each step gets about one screen of scrolling. Shorter laptops, phones and
    // reduced motion keep the stacked layout, where every step has its screens.
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (min-height: 600px)", () => {
      const section = document.querySelector<HTMLElement>(".sale");
      if (!section) return;
      const steps = gsap.utils.toArray<HTMLElement>(".sale__step");
      let current = -1;
      const setActive = (i: number) => {
        if (i === current) return;
        current = i;
        steps.forEach((s, n) => {
          s.classList.toggle("is-active", n === i);
          s.classList.toggle("is-done", n < i);
        });
      };
      section.classList.add("sale--live");
      setActive(0);

      gsap.set(".pane--1, .pane--2", { autoAlpha: 0 });

      // The steps and the stage are pinned under the header together. About
      // 80% of a screen of scrolling moves the story one step on; the line on
      // the left fills with it, and the step in view opens.
      const grid = section.querySelector<HTMLElement>(".sale__grid");
      // On shorter windows the stage shrinks as a whole so it always fits
      // under the header with some air around it.
      const stage = section.querySelector<HTMLElement>(".stage");
      const fit = () => {
        if (!stage) return;
        stage.style.zoom = "1";
        const room = window.innerHeight - 72 - 56;
        stage.style.zoom = String(Math.min(1, room / stage.offsetHeight));
      };
      fit();
      ScrollTrigger.addEventListener("refreshInit", fit);
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: grid,
          start: () => `top ${Math.max(88, (window.innerHeight - (grid?.offsetHeight ?? 0)) / 2 + 36)}px`,
          end: () => `+=${Math.round(window.innerHeight * 1.65)}`,
          pin: true,
          scrub: 0.32,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const time = self.progress * tl.duration();
            setActive(time < 1.0 ? 0 : time < 2.0 ? 1 : 2);
          },
        },
      });
      // The line reaches each number at the moment its step becomes active.
      const rail = section.querySelector<HTMLElement>(".sale__rail");
      const at = (i: number) => () => {
        const num = steps[i]?.querySelector<HTMLElement>(".sale__num");
        if (!rail || !num) return 0;
        const r = rail.getBoundingClientRect();
        const n = num.getBoundingClientRect();
        return Math.min(1, (n.top + n.height / 2 - r.top) / r.height);
      };
      tl.fromTo(".sale__rail-fill", { scaleY: 0 }, { scaleY: at(0), ease: "none", duration: 0.2 }, 0)
        .to(".sale__rail-fill", { scaleY: at(1), ease: "none", duration: 0.8 }, 0.2)
        .to(".sale__rail-fill", { scaleY: at(2), ease: "none", duration: 1.0 }, 1.0)
        .to(".sale__rail-fill", { scaleY: 1, ease: "none", duration: 1.0 }, 2.0);

      // Scroll switches roles. Each visible demo advances on its own clock.
      tl.to(".pane--0", { autoAlpha: 0, y: -24, duration: 0.3 }, 1)
        .fromTo(".pane--1", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.35 }, 1.1)
        .to(".pane--1", { autoAlpha: 0, y: -24, duration: 0.3 }, 2)
        .fromTo(".pane--2", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 2.05);
      const panes = section.querySelectorAll<HTMLElement>("[data-pane]");
      panes[0]?.setAttribute("data-ready", "");
      const reveal = [0, 1.3, 2.24];
      tl.eventCallback("onUpdate", () => {
        const time = tl.time();
        panes.forEach((pane, i) => {
          pane.toggleAttribute("data-ready", time >= reveal[i] && (i === 2 || time < i + 1.05));
        });
      });
      const settle = [0.78, 1.55, 2.65];
      const onClick = (e: Event) => {
        const i = steps.indexOf(e.currentTarget as HTMLElement);
        const st = tl.scrollTrigger;
        if (i < 0 || !st) return;
        const y = st.start + (st.end - st.start) * (settle[i] / tl.duration());
        if (lenis) lenis.scrollTo(y, { duration: 1.1 });
        else window.scrollTo({ top: y, behavior: "smooth" });
      };
      steps.forEach((s) => s.addEventListener("click", onClick));

      return () => {
        panes.forEach((pane) => pane.removeAttribute("data-ready"));
        steps.forEach((s) => s.removeEventListener("click", onClick));
        ScrollTrigger.removeEventListener("refreshInit", fit);
        if (stage) stage.style.zoom = "";
        section.classList.remove("sale--live");
        steps.forEach((s) => s.classList.remove("is-active", "is-done"));
      };
    });
    // Feature cards: each little screen plays once when it scrolls into view,
    // again after it has left the screen, and again on hover once finished.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = Array.from(document.querySelectorAll<HTMLElement>(".sc-card"));
      if (!cards.length) return;
      const started = new WeakMap<HTMLElement, number>();
      const play = (c: HTMLElement) => {
        c.classList.remove("is-on");
        void c.offsetWidth;
        c.classList.add("is-on");
        started.set(c, performance.now());
      };
      cards.forEach((c) => c.classList.add("sc-armed"));
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            const c = e.target as HTMLElement;
            if (e.intersectionRatio >= 0.45 && !c.classList.contains("is-on")) play(c);
            else if (!e.isIntersecting) c.classList.remove("is-on");
          });
        },
        { threshold: [0, 0.45] },
      );
      const onEnter = (e: Event) => {
        const c = e.currentTarget as HTMLElement;
        if (performance.now() - (started.get(c) ?? 0) > 5600) play(c);
      };
      cards.forEach((c) => {
        io.observe(c);
        c.addEventListener("pointerenter", onEnter);
      });
      return () => {
        io.disconnect();
        cards.forEach((c) => {
          c.removeEventListener("pointerenter", onEnter);
          c.classList.remove("sc-armed", "is-on");
        });
      };
    });
    root.classList.add("motion-ready");
    return () => {
      mm.revert();
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);

  return null;
}
