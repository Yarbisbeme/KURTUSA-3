"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { SLEEVES, SUITS, type CartItem, type Product } from "@/data/catalog";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { LabelBand } from "@/components/LabelBand";
import {
  IMPACT_FRAMES,
  ImpactStudySection,
  type ImpactStudyHandle,
} from "@/components/ImpactStudySection";
import { NeedsSection } from "@/components/NeedsSection";
import { SleevesSection } from "@/components/SleevesSection";
import { ShopSection } from "@/components/ShopSection";
import { SuitsSection } from "@/components/SuitsSection";
import { VestSection } from "@/components/VestSection";
import { AssuranceCustomSection } from "@/components/AssuranceCustomSection";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { Toast } from "@/components/Toast";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, Flip);
}

export function KurtHomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const impactRef = useRef<ImpactStudyHandle>(null);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastState, setToastState] = useState<{ message: string; trigger: number }>({
    message: "",
    trigger: 0,
  });

  const showToast = useCallback((message: string) => {
    setToastState((prev) => ({ message, trigger: prev.trigger + 1 }));
  }, []);

  const handleAddToCart = useCallback((product: Product) => {
    if (product.price == null) return;
    const unitPrice = product.price;
    setCart((prev) => {
      const existing = prev.find((c) => c.id === product.id);
      if (existing) {
        return prev.map((c) => (c.id === product.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { ...product, price: unitPrice, qty: 1 }];
    });
    gsap.fromTo(
      "#cart-count",
      { scale: 1.6 },
      { scale: 1, duration: 0.4, ease: "back.out(3)" }
    );
  }, []);

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty >= 1)
    );
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const steps = gsap.utils.toArray<HTMLElement>(".step");
      const stateEl = document.getElementById("state");
      const tcEl = document.getElementById("tc");
      const STATES: [string, string][] = [
        ["Exposed", "#FF6A4D"],
        ["Contact", "#F2C318"],
        ["Protected", "#F2C318"],
        ["Protected", "#F2C318"],
      ];

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
          desktop: "(min-width: 901px)",
        },
        (c) => {
          const { motion, desktop } = c.conditions as {
            motion: boolean;
            reduce: boolean;
            desktop: boolean;
          };

          let heroEl: HTMLElement | null = null;
          let onMouseMove: ((e: MouseEvent) => void) | null = null;

          /* Hero — product composition: drop in, follow the cursor, scatter on scroll */
          const kis = gsap.utils.toArray<HTMLElement>(".ki");
          if (motion) {
            gsap.from(".hero2 .ln>span", {
              yPercent: 105,
              duration: 1,
              ease: "expo.out",
              stagger: 0.08,
              delay: 0.1,
            });
            gsap.fromTo(
              "#hl",
              { "--hl": 0 },
              { "--hl": 1, duration: 0.7, ease: "power3.inOut", delay: 0.75 }
            );
            gsap.from(".hero2 .lede, .hero2 .hero-ctas, .hero2 .trustbar", {
              y: 24,
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.08,
              delay: 0.5,
            });
            gsap.from(kis, {
              y: (i: number) => -160 - i * 30,
              rotation: () => gsap.utils.random(-25, 25),
              opacity: 0,
              duration: 1.1,
              ease: "power4.out",
              stagger: { each: 0.07, from: "random" },
              delay: 0.25,
            });
            gsap.from(".kit-ring", {
              scale: 0.4,
              opacity: 0,
              duration: 1.4,
              ease: "expo.out",
              delay: 0.2,
            });

            if (desktop) {
              const movers = kis.map((el) => ({
                d: +(el.dataset.d || 1),
                x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
                y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
              }));
              heroEl = document.getElementById("hero");
              onMouseMove = (e: MouseEvent) => {
                const nx = e.clientX / window.innerWidth - 0.5;
                const ny = e.clientY / window.innerHeight - 0.5;
                movers.forEach((m) => {
                  m.x(nx * -40 * m.d);
                  m.y(ny * -40 * m.d);
                });
              };
              heroEl?.addEventListener("mousemove", onMouseMove);
            }

            const kitEl = document.getElementById("kit");
            if (kitEl) {
              const kitBox = kitEl.getBoundingClientRect();
              const tl = gsap.timeline({
                scrollTrigger: {
                  trigger: "#hero",
                  start: "top top",
                  end: "bottom top",
                  scrub: 0.6,
                },
              });
              kis.forEach((el) => {
                const r = el.getBoundingClientRect();
                const dx = r.left + r.width / 2 - (kitBox.left + kitBox.width / 2);
                const dy = r.top + r.height / 2 - (kitBox.top + kitBox.height / 2);
                tl.to(
                  el,
                  {
                    xPercent: dx * 0.9,
                    yPercent: dy * 0.6,
                    rotation: dx > 0 ? 14 : -14,
                    scale: el.classList.contains("main") ? 1.25 : 0.9,
                    ease: "none",
                  },
                  0
                );
              });
              tl.to(".hero2-copy", { y: -60, opacity: 0.15, ease: "none" }, 0);
            }
          }

          /* Label band — moves with scroll, speeds up with velocity */
          const band = document.getElementById("band");
          if (band) {
            const loop = gsap.to(band, {
              xPercent: -33.333,
              repeat: -1,
              duration: 40,
              ease: "none",
            });
            if (!motion) loop.pause();
            ScrollTrigger.create({
              start: 0,
              end: "max",
              onUpdate: (s) => {
                if (!motion) return;
                const v = s.getVelocity();
                const d = v < 0 ? -1 : 1;
                gsap.to(loop, {
                  timeScale: gsap.utils.clamp(1, 8, 1 + Math.abs(v) / 250) * d,
                  duration: 0.15,
                  overwrite: true,
                  onComplete: () => {
                    gsap.to(loop, { timeScale: d, duration: 1 });
                  },
                });
              },
            });
          }

          /* Impact study — pinned frame scrub */
          const seqObj = { f: 0 };
          gsap.set(steps, { opacity: 0, y: 30 });
          if (steps[0]) gsap.set(steps[0], { opacity: 1, y: 0 });
          const marks = [0, 0.24, 0.52, 0.84];
          let active = 0;
          const setStep = (k: number) => {
            if (k === active || !steps[active] || !steps[k]) return;
            gsap.to(steps[active], {
              opacity: 0,
              y: -30,
              duration: 0.35,
              ease: "power2.in",
              overwrite: true,
            });
            gsap.fromTo(
              steps[k],
              { opacity: 0, y: 30 },
              { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", delay: 0.1, overwrite: true }
            );
            if (stateEl) {
              stateEl.textContent = STATES[k][0];
              gsap.to(stateEl, { color: STATES[k][1], duration: 0.3 });
            }
            active = k;
          };
          gsap
            .timeline({
              scrollTrigger: {
                trigger: "#impact-stage",
                start: "top top",
                end: motion ? (desktop ? "+=320%" : "+=220%") : "+=100%",
                pin: true,
                scrub: motion ? 0.4 : false,
                onUpdate: (s) => {
                  const p = s.progress;
                  let k = 0;
                  marks.forEach((m, i) => {
                    if (p >= m) k = i;
                  });
                  setStep(k);
                  const tbar = document.getElementById("tbar");
                  const meter = document.getElementById("meter");
                  if (tbar) tbar.style.width = `${p * 100}%`;
                  if (meter) meter.style.width = `${Math.min(1, p / 0.55) * 100}%`;
                  if (tcEl) tcEl.textContent = `00:0${(p * 5).toFixed(1)}`;
                },
              },
            })
            .to(seqObj, {
              f: motion ? IMPACT_FRAMES - 1 : 40,
              ease: "none",
              onUpdate: () => impactRef.current?.drawFrame(Math.round(seqObj.f)),
            });
          if (stateEl) stateEl.style.color = STATES[0][1];

          /* Sleeves — pinned progression: each stage swaps the sleeve, the copy and the exposure meter */
          const slImgs = gsap.utils.toArray<HTMLElement>(".sl-img");
          const slCards = gsap.utils.toArray<HTMLElement>(".sl-card");
          const slLis = gsap.utils.toArray<HTMLElement>("#sl-stages li");
          if (slImgs[0]) gsap.set(slImgs[0], { opacity: 1 });
          if (slCards[0]) gsap.set(slCards[0], { opacity: 1 });

          const slTl = gsap.timeline({
            scrollTrigger: {
              trigger: "#sleeves-stage",
              start: "top top",
              end: motion ? `+=${SLEEVES.length * 70}%` : "+=100%",
              pin: true,
              scrub: motion ? 0.5 : false,
              onUpdate: (s) => {
                const k = Math.min(
                  SLEEVES.length - 1,
                  Math.floor(s.progress * SLEEVES.length * 0.999 + 0.15)
                );
                slLis.forEach((li, i) => li.classList.toggle("on", i === k));
                const slNum = document.getElementById("sl-num");
                const slBar = document.getElementById("sl-bar");
                if (slNum) slNum.textContent = `0${k + 1}`;
                if (slBar) slBar.style.width = `${s.progress * 100}%`;
              },
            },
          });
          for (let i = 1; i < SLEEVES.length; i++) {
            slTl
              .to(slImgs[i - 1], {
                opacity: 0,
                scale: 0.82,
                rotation: -10,
                yPercent: -12,
                duration: 1,
                ease: "power2.in",
              })
              .fromTo(
                slImgs[i],
                { opacity: 0, scale: 1.18, rotation: 10, yPercent: 14 },
                { opacity: 1, scale: 1, rotation: 0, yPercent: 0, duration: 1, ease: "power3.out" },
                "-=.35"
              )
              .to(slCards[i - 1], { opacity: 0, y: -24, duration: 0.5 }, "<-.6")
              .fromTo(
                slCards[i],
                { opacity: 0, y: 24 },
                { opacity: 1, y: 0, duration: 0.6 },
                "<.3"
              )
              .to({}, { duration: 0.6 });
          }
          if (motion) {
            slImgs.forEach((el) => {
              const img = el.querySelector("img");
              if (img) {
                gsap.to(img, {
                  y: -10,
                  rotation: 1.5,
                  duration: 2.4,
                  ease: "sine.inOut",
                  yoyo: true,
                  repeat: -1,
                });
              }
            });
          }

          /* Bite suits — horizontal scroll (desktop) */
          if (desktop) {
            const track = document.getElementById("suits-track");
            if (track) {
              const dist = () => track.scrollWidth - window.innerWidth;
              const hz = gsap.to(track, {
                x: () => -dist(),
                ease: "none",
                scrollTrigger: {
                  trigger: "#suits-pin",
                  start: "top top",
                  end: () => `+=${dist()}`,
                  pin: true,
                  scrub: motion ? 0.6 : true,
                  invalidateOnRefresh: true,
                  onUpdate: (s) => {
                    const suitsBar = document.getElementById("suits-bar");
                    const suitN = document.getElementById("suit-n");
                    if (suitsBar) suitsBar.style.width = `${s.progress * 100}%`;
                    if (suitN) {
                      suitN.textContent = String(
                        Math.min(SUITS.length, 1 + Math.floor(s.progress * SUITS.length))
                      ).padStart(2, "0");
                    }
                  },
                },
              });
              if (motion) {
                gsap.utils.toArray<HTMLElement>(".suit-panel:not(.intro)").forEach((p) => {
                  const mediaImg = p.querySelector(".suit-media img");
                  if (mediaImg) {
                    gsap.fromTo(
                      mediaImg,
                      { scale: 1.15, xPercent: 8 },
                      {
                        scale: 1,
                        xPercent: -4,
                        ease: "none",
                        scrollTrigger: {
                          trigger: p,
                          containerAnimation: hz,
                          start: "left right",
                          end: "right left",
                          scrub: true,
                        },
                      }
                    );
                  }
                  gsap.from(p.querySelectorAll(".suit-body > *"), {
                    y: 30,
                    opacity: 0,
                    stagger: 0.06,
                    duration: 0.6,
                    ease: "power3.out",
                    scrollTrigger: {
                      trigger: p,
                      containerAnimation: hz,
                      start: "left 75%",
                    },
                  });
                });
                gsap.fromTo(
                  ".intro-photo img",
                  { yPercent: -10 },
                  {
                    yPercent: 0,
                    ease: "none",
                    scrollTrigger: {
                      trigger: "#suits-pin",
                      start: "top bottom",
                      end: "top top",
                      scrub: true,
                    },
                  }
                );
              }
            }
          }

          if (motion) {
            /* Section heading reveals */
            gsap.utils.toArray<HTMLElement>(".sec-head h2").forEach((h) => {
              gsap.from(h.querySelectorAll(".reveal-line>span"), {
                yPercent: 110,
                duration: 1,
                ease: "expo.out",
                stagger: 0.08,
                scrollTrigger: { trigger: h, start: "top 85%" },
              });
            });

            /* Need tiles rise in */
            gsap.from(".need", {
              y: 60,
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.08,
              scrollTrigger: { trigger: "#needs-grid", start: "top 82%" },
            });

            /* Products */
            gsap.from(".prod", {
              y: 40,
              opacity: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.04,
              scrollTrigger: { trigger: "#products", start: "top 85%" },
            });

            /* Vest — frame opens to full bleed as you scroll in */
            gsap
              .timeline({
                scrollTrigger: {
                  trigger: "#vest",
                  start: "top 80%",
                  end: "top top",
                  scrub: true,
                },
              })
              .to("#vest-media", { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" })
              .fromTo("#vest-media img", { yPercent: -10 }, { yPercent: 0, ease: "none" }, 0);
            gsap.from(".vest .copy > *", {
              y: 40,
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.1,
              scrollTrigger: { trigger: "#vest", start: "top 20%" },
            });

            /* Assurance numbers */
            gsap.from(".assure>div", {
              y: 30,
              opacity: 0,
              duration: 0.8,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: { trigger: ".assure", start: "top 85%" },
            });
            gsap.from(".custom", {
              clipPath: "inset(0 0 100% 0 round 6px)",
              duration: 1.1,
              ease: "expo.out",
              scrollTrigger: { trigger: ".custom", start: "top 85%" },
            });
          }

          return () => {
            if (heroEl && onMouseMove) {
              heroEl.removeEventListener("mousemove", onMouseMove);
            }
          };
        }
      );

      /* Header hides on scroll down, returns on scroll up */
      const hdr = document.getElementById("hdr");
      if (hdr) {
        ScrollTrigger.create({
          start: 200,
          end: "max",
          onUpdate: (s) => hdr.classList.toggle("hide", s.direction === 1 && s.scroll() > 400),
        });
      }
    }, rootRef);

    const onLoad = () => ScrollTrigger.refresh();
    if (document.readyState === "complete") {
      ScrollTrigger.refresh();
    } else {
      window.addEventListener("load", onLoad);
    }

    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef}>
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main id="top">
        <HeroSection />
        <LabelBand />
        <ImpactStudySection ref={impactRef} />
        <NeedsSection />
        <SleevesSection />
        <ShopSection onAddToCart={handleAddToCart} onToast={showToast} />
        <SuitsSection />
        <VestSection />
        <AssuranceCustomSection />
      </main>

      <Footer />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onToast={showToast}
      />
      <Toast message={toastState.message} trigger={toastState.trigger} />
    </div>
  );
}
