"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export const IMPACT_FRAMES = 91;

export interface ImpactStudyHandle {
  drawFrame: (index: number) => void;
}

function frameSrc(i: number): string {
  return `/assets/seq/f${String(i + 1).padStart(3, "0")}.webp`;
}

export const ImpactStudySection = forwardRef<ImpactStudyHandle>(
  function ImpactStudySection(_, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const framesRef = useRef<HTMLImageElement[]>([]);
    const curFrameRef = useRef(0);

    const drawRef = useRef<(i: number) => void>(() => {});

    drawRef.current = (i: number) => {
      const cvs = canvasRef.current;
      if (!cvs) return;
      const ctx = cvs.getContext("2d");
      if (!ctx) return;

      curFrameRef.current = i;
      const frames = framesRef.current;
      let im = frames[i];
      if (!im || !im.complete || !im.naturalWidth) {
        for (let k = i; k >= 0; k--) {
          if (frames[k] && frames[k].complete && frames[k].naturalWidth) {
            im = frames[k];
            break;
          }
        }
      }
      if (!im || !im.naturalWidth) return;

      const cw = cvs.width;
      const ch = cvs.height;
      const iw = im.naturalWidth;
      const ih = im.naturalHeight;
      const r = Math.min(window.devicePixelRatio || 1, 2);

      ctx.fillStyle = "#0d0e10";
      ctx.fillRect(0, 0, cw, ch);

      let s: number;
      let x: number;
      let y: number;

      if (cw >= ch) {
        // Landscape: fit the full frame height (never crop heads), anchor right, keep header clear
        const top = 24 * r;
        const bottom = 64 * r;
        s = (ch - top - bottom) / ih;
        if (iw * s < cw * 0.62) s = (cw * 0.62) / iw;
        s = Math.min(s, (ch - top) / ih);
        x = cw - iw * s;
        y = top + Math.max(0, (ch - top - bottom - ih * s) / 2);
      } else {
        // Portrait: full-width band under the header, text sits below
        s = cw / iw;
        x = 0;
        y = (68 + 70) * r;
      }

      ctx.drawImage(im, x, y, iw * s, ih * s);

      // Soft blend of the frame edges into the background
      const g = ctx.createLinearGradient(x, 0, x + Math.min(260 * r, iw * s * 0.3), 0);
      g.addColorStop(0, "rgba(13,14,16,1)");
      g.addColorStop(1, "rgba(13,14,16,0)");
      ctx.fillStyle = g;
      ctx.fillRect(x, y, Math.min(260 * r, iw * s * 0.3), ih * s);

      const gv = ctx.createLinearGradient(0, y + ih * s - 90 * r, 0, y + ih * s);
      gv.addColorStop(0, "rgba(13,14,16,0)");
      gv.addColorStop(1, "rgba(13,14,16,1)");
      ctx.fillStyle = gv;
      ctx.fillRect(x, y + ih * s - 90 * r, iw * s, 90 * r);

      const gt = ctx.createLinearGradient(0, y, 0, y + 50 * r);
      gt.addColorStop(0, "rgba(13,14,16,1)");
      gt.addColorStop(1, "rgba(13,14,16,0)");
      ctx.fillStyle = gt;
      ctx.fillRect(x, y, iw * s, 50 * r);
    };

    useImperativeHandle(
      ref,
      () => ({
        drawFrame: (index: number) => {
          drawRef.current(index);
        },
      }),
      []
    );

    useEffect(() => {
      const sizeCanvas = () => {
        const cvs = canvasRef.current;
        if (!cvs) return;
        const r = Math.min(window.devicePixelRatio || 1, 2);
        cvs.width = cvs.clientWidth * r;
        cvs.height = cvs.clientHeight * r;
        drawRef.current(curFrameRef.current);
      };

      sizeCanvas();

      framesRef.current = new Array(IMPACT_FRAMES);
      for (let i = 0; i < IMPACT_FRAMES; i++) {
        const im = new window.Image();
        im.onload = () => {
          if (i === 0) drawRef.current(0);
        };
        im.src = frameSrc(i);
        framesRef.current[i] = im;
      }

      window.addEventListener("resize", sizeCanvas);
      return () => {
        window.removeEventListener("resize", sizeCanvas);
      };
    }, []);

    return (
      <section className="impact" id="impact">
        <div className="impact-stage" id="impact-stage">
          <canvas id="seq" ref={canvasRef} />
          <div className="shade" />
          <div className="impact-ui">
            <div className="steps" id="steps">
              <div className="step">
                <div className="tc">00:00.0 — Approach</div>
                <h2 className="h2">The dog commits.</h2>
                <p>
                  Full speed, full grip, no hesitation. That&apos;s the dog you&apos;re training —
                  and the moment your gear has to be ready for.
                </p>
              </div>
              <div className="step">
                <div className="tc">00:01.2 — Contact</div>
                <h2 className="h2">
                  Teeth meet the suit.
                  <br />
                  Not the arm.
                </h2>
                <p>
                  Bite-resistant shell and padding take the grip where the decoy is most exposed.
                </p>
              </div>
              <div className="step">
                <div className="tc">00:02.6 — Load</div>
                <h2 className="h2">The suit carries the force.</h2>
                <p>
                  The decoy keeps moving, keeps working the dog, keeps control of the session.
                </p>
              </div>
              <div className="step">
                <div className="tc">00:04.4 — Outcome</div>
                <h2 className="h2">
                  Session over.
                  <br />
                  Nobody hurt.
                </h2>
                <p style={{ marginBottom: "1.4rem" }}>That&apos;s what you&apos;re really buying.</p>
                <a className="btn btn-primary" href="#demanet">
                  Shop bite suits <span className="arr">→</span>
                </a>
              </div>
            </div>
          </div>
          <div className="status" aria-live="polite">
            <div className="row">
              <span>DECOY STATUS</span>
              <span id="tc">00:00.0</span>
            </div>
            <div className="state" id="state">
              Exposed
            </div>
            <div className="meter">
              <i id="meter" />
            </div>
          </div>
          <div className="timeline">
            <span>APPROACH</span>
            <div className="bar">
              <i id="tbar" />
              <div className="marks">
                <b style={{ left: "24%" }} />
                <b style={{ left: "52%" }} />
                <b style={{ left: "84%" }} />
              </div>
            </div>
            <span>OUTCOME</span>
          </div>
        </div>
      </section>
    );
  }
);
