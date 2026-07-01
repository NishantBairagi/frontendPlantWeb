import { useState } from "react";
import logo from "../assets/logo.png";
import bag from "../assets/bag.png";
import search from "../assets/search.png";
import "./Navbar.css";
import line1 from "../assets/line1.png";
import line2 from "../assets/line2.png";
import polygon from "../assets/Polygon1.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative z-99 ">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4 h-20 ">
        <div className="flex items-center mt-6">
          <img src={logo} alt="Logo" className="h-10 w-full" />
        </div>

        <ul className="flex gap-4 text-white menu">
          <li><a href="#">Home</a></li>

          <div className="flex items-center">
            <select className="plant-dropdown">
              <option>Plants Type</option>
              <option>Indoor Plants</option>
              <option>Outdoor Plants</option>
            </select>

            <img
              src={polygon}
              alt="Arrow"
              className="w-3 h-2 -ml-4 pointer-events-none"
            />
          </div>

          <li><a href="#">More</a></li>
          <li><a href="#">Contact</a></li>
        </ul>

        <div className="flex gap-4 items-center">
          <img src={search} alt="Search" className="h-6 w-6" />
          <img src={bag} alt="Bag" className="h-6 w-6" />

          {/* Mobile Menu Button */}
          <div
            className="menu2 cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <span className="cross-icon text-white text-3xl">&times;</span>
            ) : (
              <>
                <img src={line1} className="mt-2 w-6" alt="" />
                <img src={line2} className="m-2 w-4" alt="" />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute right-2 mobile-menu">
          <ul>
            <li><a href="#">Home</a></li>

            <li>
              <select className="plant-dropdown-mobile">
                <option>Plants Type</option>
                <option>Indoor Plants</option>
                <option>Outdoor Plants</option>
              </select>
            </li>

            <li><a href="#">More</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}