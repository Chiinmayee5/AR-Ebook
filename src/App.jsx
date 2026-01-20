import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import LaunchAR from "./pages/LaunchAR";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />       {/* Home page */}
        <Route path="/about" element={<About />} /> {/* About Us page */}
        <Route path="/contact" element={<Contact />} />

         <Route path="/launch-ar" element={<LaunchAR />} />
      </Routes>
    </Router>
  );
}

export default App;
