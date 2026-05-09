```jsx
// Import necessary dependencies
import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import { AuthProvider } from './context/AuthContext';
import { GroqProvider } from './context/GroqContext';
import { OpenAIApiProvider } from './context/OpenAIApiContext';
import { GeminiProvider } from './context/GeminiContext';

// Define the App component
function App() {
  // Check for API keys and show a friendly message if missing
  const checkApiKeys = () => {
    if (!process.env.GROQ_API_KEY || !process.env.OPENAI_API_KEY || !process.env.GEMINI_API_KEY) {
      alert('Please add your API keys in the .env file.');
    }
  };

  // Call the checkApiKeys function when the component mounts
  React.useEffect(() => {
    checkApiKeys();
  }, []);

  return (
    // Use the AuthProvider, GroqProvider, OpenAIApiProvider, and GeminiProvider contexts
    <AuthProvider>
      <GroqProvider>
        <OpenAIApiProvider>
          <GeminiProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/profile" element={<Profile />} />
              </Routes>
            </BrowserRouter>
          </GeminiProvider>
        </OpenAIApiProvider>
      </GroqProvider>
    </AuthProvider>
  );
}

// Render the App component to the DOM
ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
```