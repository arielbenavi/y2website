import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import Window from "../components/Window";
import AddToCart from "../components/AddToCart";
import { findProduct } from "../data/products";

export default function Product() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const p = findProduct(slug);

  if (!p) return <Navigate to="/" replace />;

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
              <a href={p[side]} style={{ color: "black" }} target="_blank" rel="noopener noreferrer">
                <img
                  src={p[side]}
                  alt={`${p.name} ${side}`}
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
        <div className="flex items-baseline" style={{ gap: 16 }}>
          <AddToCart />
          <Link to="/faq" style={{ color: "black" }}>
            Size guide
          </Link>
        </div>
      </div>
    </Window>
  );
}
