"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { PRODUCT_IMG_BASE, type CartItem, formatMoney } from "@/data/catalog";

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onToast: (message: string) => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onToast,
}: CartDrawerProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const hasMountedRef = useRef(false);

  const totalCount = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    if (isOpen) {
      gsap.to(backdropRef.current, { autoAlpha: 1, duration: 0.25 });
      gsap.to(drawerRef.current, { x: 0, duration: 0.5, ease: "expo.out" });
    } else {
      gsap.to(drawerRef.current, { x: "100%", duration: 0.35, ease: "power3.in" });
      gsap.to(backdropRef.current, { autoAlpha: 0, duration: 0.25 });
    }
  }, [isOpen]);

  return (
    <>
      <div id="backdrop" ref={backdropRef} onClick={onClose} />
      <aside id="drawer" ref={drawerRef} aria-label="Cart">
        <header>
          <b>
            Your cart (<span id="d-count">{totalCount}</span>)
          </b>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            id="cart-close"
            onClick={onClose}
          >
            Close
          </button>
        </header>
        <div id="cart-items">
          {items.length > 0 ? (
            items.map((item) => (
              <div key={item.id} className="ci">
                <div className="pic">
                  <img src={`${PRODUCT_IMG_BASE}${item.img}.webp`} alt="" />
                </div>
                <div>
                  <div style={{ fontWeight: 600, lineHeight: 1.3 }}>{item.name}</div>
                  <div className="muted" style={{ fontSize: ".82rem" }}>
                    {item.stage}
                  </div>
                  <div className="qty">
                    <button
                      type="button"
                      aria-label="Decrease"
                      onClick={() => onUpdateQty(item.id, -1)}
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      aria-label="Increase"
                      onClick={() => onUpdateQty(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <b className="mono" style={{ fontSize: ".9rem" }}>
                  {formatMoney(item.price * item.qty)}
                </b>
              </div>
            ))
          ) : (
            <p className="muted" style={{ padding: "2.5rem 0" }}>
              Your cart is empty.
            </p>
          )}
        </div>
        <footer>
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
            <span>Subtotal</span>
            <span id="subtotal" className="mono">
              {formatMoney(subtotal)}
            </span>
          </div>
          <p className="ship">Shipping and taxes calculated at checkout.</p>
          <button
            type="button"
            className="btn btn-dark"
            id="checkout"
            onClick={() =>
              onToast(items.length ? "Demo · checkout not connected" : "Your cart is empty")
            }
          >
            Checkout <span className="arr">→</span>
          </button>
        </footer>
      </aside>
    </>
  );
}
