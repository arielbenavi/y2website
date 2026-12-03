import { sizeCharts } from "../data/sizes";

const cell = { border: "1px solid black", padding: "4px 6px", textAlign: "center" };

export default function SizeChart({ blank }) {
  const chart = sizeCharts[blank];
  if (!chart) return null;

  return (
    <section style={{ marginTop: 24 }}>
      <p style={{ fontWeight: "bold", margin: "0 0 8px" }}>SIZE GUIDE (inches)</p>
      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#c0c0c0" }}>
              {["Size", "Length", "Shoulder", "Chest", "Sleeve"].map((h) => (
                <th key={h} style={cell}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {chart.sizes.map((size, i) => (
              <tr key={size}>
                <th style={cell}>{size}</th>
                {["length", "shoulder", "chest", "sleeve"].map((k) => (
                  <td key={k} style={cell}>{chart[k][i].toFixed(2)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ margin: "8px 0 0" }}>For the proper oversized look, go 2 sizes up.</p>
      <p style={{ margin: "4px 0 0" }}>Shipping usually takes around 2-3 weeks.</p>
    </section>
  );
}
