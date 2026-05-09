```jsx
// Import necessary dependencies
import React from 'react';

// Define the Footer component
const Footer = () => {
  // Return the JSX for the footer
  return (
    <footer className="bg-gray-800 text-gray-300 py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-between items-center">
          <div className="w-full md:w-4/12 xl:w-6/12">
            <h6 className="text-white text-sm uppercase">
              &copy; {new Date().getFullYear()} StudentExamPrepPro. All rights reserved.
            </h6>
          </div>
          <div className="w-full md:w-4/12 xl:w-6/12">
            <ul className="list-none mt-4">
              <li>
                <a
                  href="https://www.studentexamprep.com"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="https://www.studentexamprep.com/about"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="https://www.studentexamprep.com/contact"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div className="w-full md:w-4/12 xl:w-6/12">
            <ul className="list-none mt-4">
              <li>
                <a
                  href="https://www.studentexamprep.com/privacy-policy"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="https://www.studentexamprep.com/terms-of-service"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Export the Footer component
export default Footer;
```