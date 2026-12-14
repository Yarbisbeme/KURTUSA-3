"use client";

import { useState } from "react";
import { SUITS, SUIT_REMOTE_BASE } from "@/data/catalog";

export function SuitsSection() {
  const [failedSuits, setFailedSuits] = useState<Record<number, boolean>>({});

  return (
    <section className="suits" id="demanet">
      <div className="suits-pin" id="suits-pin">
        <div className="suits-head wrap">
          <div className="kicker">Demanet bite suits · since 2003</div>
          <div className="suits-count mono">
            <span id="suit-n">01</span> /{" "}
            <span id="suit-t">{String(SUITS.length).padStart(2, "0")}</span>
          </div>
        </div>
        <div className="suits-track" id="suits-track">
          <article className="suit-panel intro">
            <h2 className="h2">
              Full-body protection
              <br />
              for full commitment.
            </h2>
            <p className="lede" style={{ marginTop: "1.4rem" }}>
              When the work moves from sleeve to suit, the stakes change. Every Demanet suit is
              built to order in your size, for the discipline you compete or work in.
            </p>
            <div className="intro-photo">
              <img
                src="/assets/photos/b992218d.webp"
                alt="Decoy in a Demanet bite suit on the training field"
              />
            </div>
            <p className="mono muted" style={{ marginTop: "1.2rem", fontSize: ".78rem" }}>
              Scroll to browse the lineup →
            </p>
          </article>
          {SUITS.map((x, i) => {
            const isFailed = Boolean(failedSuits[i]);
            return (
              <article key={x.name} className="suit-panel">
                <div className={`suit-media${isFailed ? " photo" : ""}`}>
                  <span className="idx">0{i + 1}</span>
                  <img
                    src={isFailed ? `/assets/${x.fall}` : `${SUIT_REMOTE_BASE}${x.img}`}
                    alt={x.name}
                    onError={() => {
                      if (!isFailed) {
                        setFailedSuits((prev) => ({ ...prev, [i]: true }));
                      }
                    }}
                  />
                </div>
                <div className="suit-body">
                  <div
                    className="mono muted"
                    style={{
                      fontSize: ".72rem",
                      textTransform: "uppercase",
                      letterSpacing: ".06em",
                    }}
                  >
                    Built to order
                  </div>
                  <h3>{x.name}</h3>
                  <div className="price">{x.price}</div>
                  <dl>
                    <dt>Best for</dt>
                    <dd>{x.best}</dd>
                    <dt>Sizing</dt>
                    <dd>Standard sizes or made to your measurements</dd>
                    <dt>Made in</dt>
                    <dd>San Antonio, TX</dd>
                  </dl>
                  <div className="acts">
                    <a className="btn btn-primary btn-sm" href="#">
                      {x.price.startsWith("$") ? "Configure & buy" : "See options"}{" "}
                      <span className="arr">→</span>
                    </a>
                    <a className="btn btn-ghost btn-sm" href="#custom">
                      Customize
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="suits-progress wrap">
          <div>
            <i id="suits-bar" />
          </div>
        </div>
      </div>
    </section>
  );
}
