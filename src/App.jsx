import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import Menu from "./Components/Menu";
import Categories from "./Components/Categories";
import Reservation from "./Components/Reservation";
import Gallery from "./Components/Gallery";
import Contact from "./Components/Contact";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/menu" element={<Menu />} />

        <Route path="/categories" element={<Categories />} />

        <Route path="/reservation" element={<Reservation />} />

        <Route path="/gallery" element={<Gallery />} />

        <Route path="/contact" element={<Contact />} />
      </Routes>

      <footer className="footer">
        <h2>Royal Restaurant</h2>
        <p>Delicious Food | Great Taste | Happy Moments</p>
        <p>© 2026 Royal Restaurant. All Rights Reserved.</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;
