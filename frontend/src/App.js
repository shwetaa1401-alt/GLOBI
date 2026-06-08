import { BrowserRouter, Routes, Route } from "react-router-dom";
import "@/App.css";

import Layout from "@/components/site/Layout";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Solutions from "@/pages/Services";
import Advisory from "@/pages/Advisory";
import Infrastructure from "@/pages/Fulfillment";
import Industries from "@/pages/Industries";
import Contact from "@/pages/Contact";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/services" element={<Solutions />} />
            <Route path="/advisory" element={<Advisory />} />
            <Route path="/infrastructure" element={<Infrastructure />} />
            <Route path="/fulfillment" element={<Infrastructure />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
