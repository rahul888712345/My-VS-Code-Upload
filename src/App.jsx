import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Navbar from "./component/Navbar.jsx";
import Home from "./component/Home.jsx";
import About from "./component/About.jsx";
import Contact from "./component/Contact.jsx";
import Services from "./component/Services.jsx";
import Register from "./component/Register.jsx";
export default function App() {
  return (
    <BrowserRouter>
      {/* The Navbar stays visible on every page because it's outside <Routes> */}
      <Navbar />

      <Routes>
        {/* The '/' path is your main landing page */}
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}
