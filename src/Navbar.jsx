import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <h2 className="logo">MyApp</h2>

      {/* Desktop Links */}
      <div className={`links ${open ? "open" : ""}`}>
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>

      {/* Mobile button */}
      <button className="menu-btn" onClick={() => setOpen(!open)}>
        ☰
      </button>
    </nav>
  );
}
