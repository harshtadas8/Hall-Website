import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./components/Home";
import Events from "./pages/Events";
import GC from "./pages/Gc";
import Gallery from "./pages/Gallery";
import Notices from "./pages/Notices";
import Contacts from "./pages/Contacts";
import HCM from "./pages/Hcm";
import Navbar from "./components/Home/Navbar";
import Footer from "./components/Home/Footer";
import ScrollToTop from "./components/ScrollToTop";
import LoadingSpinner from "./components/LoadingSpinner";
import "./input.css";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000); // Simulate a loading time of 1 second
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <ScrollToTop />
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/gc" element={<GC />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/notices" element={<Notices />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/hcm" element={<HCM />} />
          </Routes>
          <Footer />
        </div>
      )}
    </Router>
  );
}

export default App;
