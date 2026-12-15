import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

// Page Views
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-[#030712] text-slate-100 selection:bg-bento-lime/30 selection:text-bento-lime">
        {/* Reset scroll on route changes */}
        <ScrollToTop />

        {/* Sticky top-level Glassmorphism Navbar */}
        <Navbar />

        {/* Multi-Page Route Outlet */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Corporate Footer with Slogans & Links */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

