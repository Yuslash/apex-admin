import React, { useState } from 'react';
import colorPalettes from '../colorPalette.js';

export default function ThemeSelector({ currentTheme, onChangeTheme }) {
  const [isOpen, setIsOpen] = useState(false); // To control dropdown visibility

  // Toggle the dropdown menu visibility
  const toggleDropdown = () => setIsOpen(!isOpen);

  // Handle theme change
  const handleThemeChange = (themeName) => {
    onChangeTheme(themeName);  // Change theme
    setIsOpen(false);           // Close the dropdown after selection
  };

  return (
    <div className="relative">
      <button
        onClick={toggleDropdown}
        aria-expanded={isOpen}
        aria-controls="theme-dropdown"
        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-lg transition duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Change Theme
      </button>

      {isOpen && (
        <div
          id="theme-dropdown"
          className="absolute top-10 right-0 bg-white shadow-lg rounded-md mt-2 w-48 border border-gray-300 z-10 transform transition-all duration-300 ease-in-out opacity-0 visible"
          style={{ opacity: isOpen ? 1 : 0, transform: isOpen ? 'scale(1)' : 'scale(0.9)' }}
        >
          <ul className="space-y-2 p-2">
            {Object.keys(colorPalettes).map((themeKey) => (
              <li key={themeKey}>
                <button
                  onClick={() => handleThemeChange(themeKey)}
                  className="w-full text-left px-4 py-2 text-sm text-gray-900 hover:bg-gray-100 rounded-md transition-colors duration-200"
                >
                  {/* Optional: Add icons or illustrations for themes */}
                  <span className="font-medium">{themeKey.charAt(0).toUpperCase() + themeKey.slice(1)} Theme</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
