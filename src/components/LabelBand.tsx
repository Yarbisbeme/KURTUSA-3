const BAND_ITEMS = [
  "Handmade in San Antonio, TX",
  "Veteran-owned",
  "Since 2003",
  "Built to be bitten",
];

export function LabelBand() {
  const repeats = [0, 1, 2];

  return (
    <div className="band" aria-hidden="true">
      <div className="band-track" id="band">
        {repeats.map((rep) =>
          BAND_ITEMS.map((text, idx) => (
            <span key={`${rep}-${idx}`} style={{ display: "contents" }}>
              <span className="tape">Kurt USA.</span>
              <span className="txt">{text}</span>
            </span>
          ))
        )}
      </div>
    </div>
  );
}
