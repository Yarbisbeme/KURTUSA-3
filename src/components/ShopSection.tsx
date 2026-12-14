"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import {
  PRODUCTS,
  PRODUCT_IMG_BASE,
  STAGES,
  type Product,
  type StageFilter,
  formatMoney,
} from "@/data/catalog";

interface ShopSectionProps {
  onAddToCart: (product: Product) => void;
  onToast: (message: string) => void;
}

export function ShopSection({ onAddToCart, onToast }: ShopSectionProps) {
  const [activeStage, setActiveStage] = useState<StageFilter>("All");
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const productsRef = useRef<HTMLDivElement>(null);

  const visibleCount =
    activeStage === "All"
      ? PRODUCTS.length
      : PRODUCTS.filter((p) => p.stage === activeStage).length;

  const handleStageSelect = (stage: StageFilter) => {
    if (stage === activeStage) return;
    if (productsRef.current) {
      const cards = gsap.utils.toArray<HTMLElement>(".prod", productsRef.current);
      flipStateRef.current = Flip.getState(cards);
    }
    setActiveStage(stage);
  };

  useLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state) return;
    flipStateRef.current = null;

    Flip.from(state, {
      duration: 0.6,
      ease: "power3.inOut",
      absolute: true,
      stagger: 0.02,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }
        ),
      onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.2 }),
    });
  }, [activeStage]);

  const handleQuickAction = (p: Product) => {
    if (!p.price) {
      onToast("Demo: opens product page to choose size & options");
      return;
    }
    onAddToCart(p);
    onToast(`Added · ${p.name}`);
  };

  return (
    <section className="sec wrap max on-light" id="shop">
      <div className="sec-head">
        <div>
          <div className="kicker">Training gear</div>
          <h2 className="h2">
            <span className="reveal-line">
              <span>Built to be bitten.</span>
            </span>
          </h2>
        </div>
        <p className="lede">
          Sleeves, bite developers and leads, made by hand and labeled like everything we make.
        </p>
      </div>
      <div className="shop-top">
        <div className="chips" id="chips" role="group" aria-label="Filter by stage">
          {STAGES.map((s) => (
            <button
              key={s}
              type="button"
              className="chip"
              aria-pressed={activeStage === s}
              data-s={s}
              onClick={() => handleStageSelect(s)}
            >
              {s}
            </button>
          ))}
        </div>
        <span className="mono muted" style={{ fontSize: ".8rem" }} id="count">
          {visibleCount} products
        </span>
      </div>
      <div className="products" id="products" ref={productsRef}>
        {PRODUCTS.map((p) => {
          const isHidden = activeStage !== "All" && p.stage !== activeStage;
          return (
            <article
              key={p.id}
              className={`prod${isHidden ? " hidden" : ""}`}
              data-id={p.id}
              data-stage={p.stage}
            >
              <div className="pic">
                {p.tag && <span className="tape sm tag">{p.tag}</span>}
                <img src={`${PRODUCT_IMG_BASE}${p.img}.webp`} alt={p.name} loading="lazy" />
                <button
                  type="button"
                  className="btn btn-dark btn-sm quick"
                  data-id={p.id}
                  onClick={() => handleQuickAction(p)}
                >
                  {p.price ? "Quick add" : "Choose options"}
                </button>
              </div>
              <div className="meta">
                <div>
                  <h3>{p.name}</h3>
                  <div className="stage">{p.stage}</div>
                </div>
                <span className="price">
                  {p.price ? (p.from ? "from " : "") + formatMoney(p.price) : "See price"}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
