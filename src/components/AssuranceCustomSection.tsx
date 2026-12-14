export function AssuranceCustomSection() {
  return (
    <section className="sec wrap max on-light" id="custom">
      <div className="assure">
        <div>
          <div className="n">2003</div>
          <p>Over two decades making K9 equipment and selling Demanet bite suits.</p>
        </div>
        <div>
          <div className="n">USA</div>
          <p>Cut and sewn by hand in San Antonio, Texas, with hand-selected materials.</p>
        </div>
        <div>
          <div className="n">Vet-owned</div>
          <p>A veteran-owned business. Several designs patent-pending.</p>
        </div>
        <div>
          <div className="n">Direct</div>
          <p>Talk to the workshop, not a call center: 252 509-4211.</p>
        </div>
      </div>
      <div className="custom" style={{ marginTop: "clamp(3rem,6vw,5rem)" }}>
        <div>
          <div className="kicker" style={{ color: "rgba(20,21,24,.6)", marginBottom: ".8rem" }}>
            Custom shop
          </div>
          <h2 className="h2">
            Gear made for your dog,
            <br />
            your unit, your measurements.
          </h2>
          <p className="lede" style={{ marginTop: "1rem" }}>
            Custom colors, labels and sizing — built to order by the same hands that make our
            catalog.
          </p>
        </div>
        <a className="btn btn-dark" href="#contact">
          Request a custom build <span className="arr">→</span>
        </a>
      </div>
    </section>
  );
}
