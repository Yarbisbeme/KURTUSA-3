import { PRODUCT_IMG_BASE, SLEEVES, formatMoney } from "@/data/catalog";

export function SleevesSection() {
  return (
    <section className="sleeves" id="sleeves">
      <div className="sleeves-stage" id="sleeves-stage">
        <div className="sl-bgnum mono" id="sl-num">
          01
        </div>
        <div className="sl-grid wrap">
          <div className="sl-left">
            <div className="kicker" style={{ marginBottom: "1rem" }}>
              Arm sleeves
            </div>
            <h2 className="h2">
              As the dog grows,
              <br />
              so does the bite.
            </h2>
            <ol className="sl-stages" id="sl-stages">
              {SLEEVES.map((x, i) => (
                <li key={x.stage} className={i === 0 ? "on" : ""}>
                  {x.stage}
                  <span>0{i + 1}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="sl-center" id="sl-imgs">
            {SLEEVES.map((x) => (
              <div key={x.name} className="sl-img">
                <img src={`${PRODUCT_IMG_BASE}${x.img}.webp`} alt={x.name} />
              </div>
            ))}
          </div>
          <div className="sl-right" id="sl-info">
            {SLEEVES.map((x, i) => (
              <div key={x.name} className="sl-card">
                <div className="stage">
                  Stage 0{i + 1} · {x.stage}
                </div>
                <h3>{x.name}</h3>
                <p>{x.d}</p>
                <div className="expo">
                  <div className="row">
                    <span>Decoy exposure</span>
                    <span>{x.lvl}/4</span>
                  </div>
                  <div className="segs">
                    {[1, 2, 3, 4].map((k) => (
                      <b key={k} className={k <= x.lvl ? "on" : ""} />
                    ))}
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: ".8rem",
                    alignItems: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <a className="btn btn-dark btn-sm" href="#shop">
                    Shop {x.stage.toLowerCase()} sleeves <span className="arr">→</span>
                  </a>
                  <span className="mono" style={{ fontSize: ".85rem" }}>
                    {x.price
                      ? (x.from ? "Cover from " : "") + formatMoney(x.price)
                      : "See price"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="sl-progress">
          <i id="sl-bar" />
        </div>
      </div>
    </section>
  );
}
