```jsx
import React from 'react';

function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto py-4 px-5 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="text-2xl font-bold text-indigo-600">
          StudentExamPrepPro
        </a>

        {/* Navigation Menu */}
        <nav>
          <ul className="flex space-x-6">
            <li>
              <a href="/" className="hover:text-indigo-500 transition duration-300">
                Home
              </a>
            </li>
            <li>
              <a href="/exams" className="hover:text-indigo-500 transition duration-300">
                Exams
              </a>
            </li>
            <li>
              <a href="/study-guides" className="hover:text-indigo-500 transition duration-300">
                Study Guides
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-indigo-500 transition duration-300">
                About
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-indigo-500 transition duration-300">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
```