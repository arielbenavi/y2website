import { Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom";
import Window from "../components/Window";
import AddToCart from "../components/AddToCart";
import SizeChart from "../components/SizeChart";
import { findProduct, redirects } from "../data/products";

export default function Product() {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const p = findProduct(slug);

  if (!p) return <Navigate to={redirects[slug] ?? "/"} replace />;

  const selected = p.colors.find((c) => c.id === params.get("color")) ?? p.colors[0];

  return (
    <Window title={p.name} onClose={() => navigate(`/${p.category}`)}>
      {/* Inline styles: the Tailwind theme (spacing, colors, sm:) is not loaded in index.css */}
      <div style={{ padding: 16, background: "white", color: "black" }}>
        <div
          style={{
            display: "grid",
            gap: 16,
            gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
          }}
        >
          {["front", "back"].map((side) => (
            <figure key={side} style={{ margin: 0 }}>
              <a href={selected[side]} style={{ color: "black" }} target="_blank" rel="noopener noreferrer">
                <img
                  key={selected[side]}
                  src={selected[side]}
                  alt={`${p.name} ${selected.name} ${side}`}
                  className="w-full aspect-square object-contain border border-black block"
                />
              </a>
              <figcaption className="text-center uppercase" style={{ marginTop: 6 }}>
                {side}
              </figcaption>
            </figure>
          ))}
        </div>

        <p style={{ fontWeight: "bold", margin: "16px 0 4px" }}>{p.name}</p>
        <p style={{ margin: "0 0 8px" }}>{p.price}</p>

        {p.colors.length > 1 && (
          <div style={{ margin: "0 0 12px" }}>
            <p style={{ margin: "0 0 6px" }}>Color: {selected.name}</p>
            <div className="flex" style={{ gap: 10 }}>
              {p.colors.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={c.name}
                  aria-pressed={c === selected}
                  onClick={() => setParams({ color: c.id }, { replace: true })}
                  className="cursor-pointer"
                  style={{
                    width: 40,
                    height: 40,
                    padding: 0,
                    background: c.hex,
                    borderRadius: "50%",
                    border: "1px solid black",
                    boxShadow: c === selected ? "0 0 0 2px white, 0 0 0 5px #000080" : "none",
                  }}
                />
              ))}
            </div>
          </div>
        )}

        <AddToCart />
        <SizeChart blank={p.blank} />
      </div>
    </Window>
  );
}
