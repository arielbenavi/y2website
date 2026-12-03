import { useNavigate } from "react-router-dom";
import { disclaimer } from "../data/disclaimer";

export default function Warning() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col items-center justify-center relative"
      style={{ backgroundImage: "url('/hoodie-bg.jpg')" }}
      onClick={() => navigate("/")}
    >
      <img 
        src="/Disclaimer 2.png" 
        alt="Disclaimer" 
        className="w-[90vw] h-auto max-w-6xl"
      />
      <p
        style={{
          width: "90vw",
          boxSizing: "border-box",
          margin: 0,
          padding: "12px 16px",
          background: "#c0c0c0",
          color: "black",
          border: "1px solid black",
          textAlign: "center",
        }}
      >
        {disclaimer}
      </p>
    </div>
  );
}