import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";


export default function Footer() {
  return (
    <footer className="bg-gray-500 text-white py-8 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center md:text-left">

        {/* Logo & Tagline */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-400">Leadify</h2>
          <p className="mt-2 text-sm text-gray-400">Inspiring leaders. Igniting minds.</p>
        </div>

        {/* Navigation Links */}

        <div>
          <h3 className="text-lg font-semibold mb-2">Explore</h3>
          <ul className="space-y-1 text-sm text-gray-300">
            <li><a  className="hover:text-yellow-400">Home</a></li>
            <li><a  className="hover:text-yellow-400">About</a></li>
            <li><a  className="hover:text-yellow-400">Favorites</a></li>
            <li><a  className="hover:text-yellow-400">Login</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Connect with Us</h3>
          <div className="flex justify-center md:justify-start space-x-4 text-yellow-400 text-xl">
            <FaFacebook className="hover:text-white cursor-pointer" />
            <FaTwitter className="hover:text-white cursor-pointer" />
            <FaInstagram className="hover:text-white cursor-pointer" />
            <FaLinkedin className="hover:text-white cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-8 text-center text-sm text-gray-500 border-t border-gray-700 pt-4">
        &copy; {new Date().getFullYear()} Leadify. All rights reserved.
      </div>
    </footer>
  );
}