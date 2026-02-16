"use client"; // zaroori hai Next.js 13 App Router me client component ke liye
import { useState } from "react";
import Link from "next/link";
import { ChevronDownIcon, XMarkIcon, Bars3Icon } from "@heroicons/react/24/outline";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              AM webSolutions
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center space-x-6">
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
            <Link href="/about" className="hover:text-blue-600">
              About
            </Link>

            {/* Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center hover:text-blue-600 focus:outline-none"
              >
                Services <ChevronDownIcon className="w-4 h-4 ml-1" />
              </button>

              {isDropdownOpen && (
                <div className="absolute left-0 mt-2 w-40 bg-white shadow-lg rounded-md py-2 z-50">
                  <Link
                    href="/services/web"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Web Development
                  </Link>
                  <Link
                    href="/services/mobile"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Mobile Apps
                  </Link>
                  <Link
                    href="/services/design"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    UI/UX Design
                  </Link>
                </div>
              )}
            </div>

            <Link href="/contact" className="hover:text-blue-600">
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md hover:bg-gray-100 focus:outline-none"
            >
              {isMenuOpen ? (
                <XMarkIcon className="block h-6 w-6" />
              ) : (
                <Bars3Icon className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-md">
          <Link
            href="/"
            className="block px-4 py-2 hover:bg-gray-100 border-b"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/about"
            className="block px-4 py-2 hover:bg-gray-100 border-b"
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>

          {/* Mobile Dropdown */}
          <div className="border-b">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full flex justify-between items-center px-4 py-2 hover:bg-gray-100 focus:outline-none"
            >
              Services <ChevronDownIcon className="w-4 h-4 ml-1" />
            </button>
            {isDropdownOpen && (
              <div className="bg-gray-50">
                <Link
                  href="/services/web"
                  className="block px-6 py-2 hover:bg-gray-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Web Development
                </Link>
                <Link
                  href="/services/mobile"
                  className="block px-6 py-2 hover:bg-gray-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Mobile Apps
                </Link>
                <Link
                  href="/services/design"
                  className="block px-6 py-2 hover:bg-gray-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  UI/UX Design
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className="block px-4 py-2 hover:bg-gray-100 border-b"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
