import { useState } from "react";
import Logo from "../assets/logo.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Nav */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          {/* Logo */}
          <div className="text-2xl">
            <img src={Logo} alt="Logo" />
          </div>

          {/* Menu (Desktop) */}
          <ul className="hidden md:flex space-x-6 text-gray-700 font-medium">
            <li>
              <a href="#home" className="hover:text-blue-500">
                Medical Documents
              </a>
            </li>
            <li>
              <a href="#document" className="hover:text-blue-500">
                Voice Input
              </a>
            </li>
          </ul>

          {/* Hamburger Button (Mobile) */}
          <div className="md:hidden">
            <button
              className="text-gray-700 hover:text-blue-500 focus:outline-none"
              onClick={() => setIsOpen(true)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Overlay */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Slide Menu */}
      <div
        className={`fixed top-0 left-0 w-64 h-full bg-white shadow-lg p-6 z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* ปุ่มปิด */}
        <button
          className="mb-6 text-gray-700 hover:text-red-500"
          onClick={() => setIsOpen(false)}
        >
          ✖ Close
        </button>

        {/* เมนู */}
        <ul className="space-y-4 text-gray-700 font-medium">
          <li>
            <a
              href="#home"
              className="block hover:text-blue-500"
              onClick={() => setIsOpen(false)}
            >
              Medical Documents
            </a>
          </li>
          <li>
            <a
              href="#document"
              className="block hover:text-blue-500"
              onClick={() => setIsOpen(false)}
            >
              Voice Input
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
