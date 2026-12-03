import { Link, useNavigate } from "react-router-dom";
import Window from "../components/Window";
import AddToCart from "../components/AddToCart";
import { productsIn } from "../data/products";

export default function Category({ category, title }) {
  const navigate = useNavigate();

  return (
    <Window title={title} onClose={() => navigate("/")}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-white text-black text-sm">
        {productsIn(category).map((p) => (
          <div key={p.slug} className="border border-gray-500 p-2 bg-gray-100">
            <Link
              to={`/product/${p.slug}`}
              className="block hover:brightness-95"
              style={{ textDecoration: "none", color: "black" }}
            >
              <img
                src={p.colors[0].front}
                alt={`${p.name} front`}
                loading="lazy"
                className="w-full h-40 aspect-square object-cover border border-black mb-2"
              />
              <p className="font-bold">{p.name}</p>
              <p>{p.price}</p>
              {p.colors.length > 1 && (
                <p>{p.colors.map((c) => c.name).join(" / ")}</p>
              )}
            </Link>
            <AddToCart />
          </div>
        ))}
      </div>
    </Window>
  );
}
