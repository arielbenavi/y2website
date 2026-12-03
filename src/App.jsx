import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Desktop from "./pages/Desktop";
import Category from "./pages/Category";
import Product from "./pages/Product";
import Warning from "./pages/Warning";
import FAQ from "./pages/FAQ";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Desktop />} />
        <Route path="/hoodies" element={<Category category="hoodies" title="🧥 HOODIES" />} />
        <Route path="/tshirts" element={<Category category="tshirts" title="👕 T-Shirts" />} />
        <Route path="/product/:slug" element={<Product />} />
        <Route path="/warning" element={<Warning />} />
        <Route path="/faq" element={<FAQ />} />
      </Routes>
    </Router>
  );
}

export default App;
