export function HeroSection() {
  return (
    <section className="hero2" id="hero">
      <div className="hero2-grid wrap">
        <div className="hero2-copy">
          <div className="kicker">
            <span className="tape sm">Kurt USA.</span> Bite protection · Handmade in San Antonio, TX
          </div>
          <h1 className="h1">
            <span className="ln">
              <span>The bite is part</span>
            </span>
            <span className="ln">
              <span>of the job.</span>
            </span>
            <span className="ln">
              <span>
                <mark id="hl">The injury isn&apos;t.</mark>
              </span>
            </span>
          </h1>
          <p className="lede">
            Bite suits, sleeves and K9 training gear built by hand for the decoys and handlers who
            stand in front of the dog — so every session ends the way it started.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-dark" href="#needs">
              Find your protection <span className="arr">→</span>
            </a>
            <a className="btn btn-ghost" href="#impact">
              See it take a bite
            </a>
          </div>
          <div className="trustbar">
            <div>
              <b>Since 2003</b>Making K9 gear in the USA
            </div>
            <div>
              <b>Handmade</b>Hand-selected materials
            </div>
            <div>
              <b>Veteran-owned</b>Built by people who&apos;ve served
            </div>
            <div>
              <b>Trusted by units</b>Military &amp; police K9
            </div>
          </div>
        </div>
        <div className="kit" id="kit" aria-hidden="true">
          <div className="kit-ring" />
          <img
            className="ki"
            data-d="0.6"
            style={{ left: "2%", top: "6%", width: "30%" }}
            src="/assets/products/fc2d4c59.webp"
            alt=""
          />
          <img
            className="ki"
            data-d="0.8"
            style={{ left: "50%", top: "2%", width: "40%" }}
            src="/assets/products/4bde9286.webp"
            alt=""
          />
          <img
            className="ki"
            data-d="0.9"
            style={{ left: "6%", top: "44%", width: "15%" }}
            src="/assets/products/e9650b9f.webp"
            alt=""
          />
          <img
            className="ki main"
            data-d="1.2"
            style={{ left: "27%", top: "26%", width: "46%" }}
            src="/assets/products/023716e7.webp"
            alt=""
          />
          <img
            className="ki"
            data-d="0.5"
            style={{ left: "68%", top: "40%", width: "30%" }}
            src="/assets/products/6b740385.webp"
            alt=""
          />
          <img
            className="ki"
            data-d="0.7"
            style={{ left: "22%", top: "72%", width: "30%" }}
            src="/assets/products/437a2d42.webp"
            alt=""
          />
          <img
            className="ki"
            data-d="0.65"
            style={{ left: "60%", top: "78%", width: "26%" }}
            src="/assets/products/d1c7ac54.webp"
            alt=""
          />
          <div className="kit-label mono">
            <span>FIG. 01</span>
            <span>Everything between you and the bite</span>
          </div>
        </div>
      </div>
    </section>
  );
}
