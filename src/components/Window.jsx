import { disclaimer } from "../data/disclaimer";

export default function Window({ title, onClose, children }) {
  return (
    <div
      className="min-h-screen bg-cover bg-center p-8 flex items-center justify-center"
      style={{ backgroundImage: "url('/hoodie-bg.jpg')" }}
    >
      <div className="w-[700px] max-w-full min-w-0 bg-gray-200 border border-black shadow-lg">
        {/* Title Bar */}
        <div className="flex justify-between items-center bg-blue-700 text-white px-3 py-1 text-sm">
          <span>{title}</span>
          <button
            className="bg-red-500 text-black w-5 h-5 border border-black"
            onClick={onClose}
            aria-label="Close"
          >
            X
          </button>
        </div>

        {children}

        {/* Status bar */}
        <div
          style={{
            padding: "4px 8px",
            background: "#c0c0c0",
            color: "black",
            borderTop: "1px solid black",
            fontSize: 13,
          }}
        >
          {disclaimer}
        </div>
      </div>
    </div>
  );
}
