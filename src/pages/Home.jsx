```jsx
import React from 'react';

const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-200 to-blue-500 text-white">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">
            StudentExamPrepPro - Ace Your Exams!
          </h1>
          <p className="text-xl mb-12">
            Your premium exam preparation tool for college students in India.
          </p>
          <a
            href="#features"
            className="bg-white text-blue-600 py-3 px-8 rounded-full font-semibold hover:bg-blue-100 transition-colors duration-300"
          >
            Explore Features
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16">
        <div className="container mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-12 text-gray-800">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-2 text-gray-700">
                Comprehensive Study Material
              </h3>
              <p className="text-gray-600">
                Access a vast library of study materials, including notes,
                textbooks, and practice questions.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-2 text-gray-700">
                Mock Tests & Practice Exams
              </h3>
              <p className="text-gray-600">
                Simulate the exam environment with realistic mock tests and
                practice exams.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-2 text-gray-700">
                Personalized Learning Paths
              </h3>
              <p className="text-gray-600">
                Get personalized learning paths based on your strengths and
                weaknesses.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-2 text-gray-700">
                AI-Powered Tutoring
              </h3>
              <p className="text-gray-600">
                Get instant help with our AI-powered tutoring system. {/* Add your API key in the .env file */}
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-2 text-gray-700">
                Progress Tracking
              </h3>
              <p className="text-gray-600">
                Track your progress and identify areas for improvement.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-2 text-gray-700">
                Exam-Specific Resources
              </h3>
              <p className="text-gray-600">
                Access resources tailored to specific college exams in India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-8 text-gray-800">
            Ready to Ace Your Exams?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Start your journey to success with StudentExamPrepPro today!
          </p>
          <a
            href="#"
            className="bg-blue-600 text-white py-3 px-8 rounded-full font-semibold hover:bg-blue-700 transition-colors duration-300"
          >
            Sign Up Now
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4 text-center">
        <p>&copy; 2024 StudentExamPrepPro. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
```