import React, { useState, useEffect } from 'react';

// Main App component containing all logic and UI
const App = () => {
  const [isSignInActive, setIsSignInActive] = useState(true);
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [captchaValue, setCaptchaValue] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [isValidCaptcha, setIsValidCaptcha] = useState(false);

  // Function to generate a random CAPTCHA string
  const generateCaptcha = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaValue(result);
    setCaptchaInput('');
    setIsValidCaptcha(false);
  };

  // Generate a new CAPTCHA on component mount
  useEffect(() => {
    generateCaptcha();
  }, []);

  // Check if CAPTCHA input matches the generated value
  useEffect(() => {
    setIsValidCaptcha(captchaInput === captchaValue);
  }, [captchaInput, captchaValue]);

  // Handle form toggling
  const toggleForms = () => {
    setIsSignInActive(!isSignInActive);
    generateCaptcha();
  };

  // Handle form submissions (placeholder)
  const handleSignInSubmit = (e) => {
    e.preventDefault();
    if (isValidCaptcha) {
      // Logic for sign-in
      console.log('Signing in with:', signInEmail, signInPassword);
    } else {
      console.log('Invalid CAPTCHA');
    }
  };

  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    // Logic for sign-up
    console.log('Signing up with:', signUpName, signUpEmail, signUpPassword);
  };

  // Common input classes
  const inputClasses = "w-full p-3 mb-4 text-gray-700 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent";
  const buttonClasses = "w-full p-3 font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition duration-300 ease-in-out";
  const disabledButtonClasses = "w-full p-3 font-semibold text-white bg-gray-400 rounded-lg cursor-not-allowed";

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4 font-['Inter']">
      <div className="w-full max-w-sm p-8 bg-white rounded-xl shadow-2xl transform transition-transform duration-500 ease-in-out">
        {isSignInActive ? (
          // Sign In Form
          <form onSubmit={handleSignInSubmit} className="flex flex-col animate-fadeIn">
            <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">Sign In</h1>
            
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-1" htmlFor="signInEmail">Email</label>
              <input
                type="email"
                id="signInEmail"
                className={inputClasses}
                placeholder="you@example.com"
                value={signInEmail}
                onChange={(e) => setSignInEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-1" htmlFor="signInPassword">Password</label>
              <input
                type="password"
                id="signInPassword"
                className={inputClasses}
                placeholder="••••••••"
                value={signInPassword}
                onChange={(e) => setSignInPassword(e.target.value)}
                required
              />
            </div>

            {/* CAPTCHA section */}
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-1">CAPTCHA</label>
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-2xl font-mono p-2 w-28 text-center tracking-widest bg-gray-200 rounded-md select-none">{captchaValue}</span>
                <button
                  type="button"
                  onClick={generateCaptcha}
                  className="text-sm text-gray-600 hover:text-indigo-600 transition duration-200"
                >
                  Refresh
                </button>
              </div>
              <input
                type="text"
                className={inputClasses}
                placeholder="Enter CAPTCHA"
                value={captchaInput}
                onChange={(e) => setCaptchaInput(e.target.value)}
                required
              />
            </div>

            <button type="submit" className={isValidCaptcha ? buttonClasses : disabledButtonClasses} disabled={!isValidCaptcha}>
              Sign In
            </button>
            
            <p className="mt-6 text-center text-gray-600 text-sm">
              Don't have an account?{' '}
              <span onClick={toggleForms} className="text-indigo-600 font-semibold cursor-pointer hover:underline">
                Sign Up
              </span>
            </p>
          </form>
        ) : (
          // Sign Up Form
          <form onSubmit={handleSignUpSubmit} className="flex flex-col animate-fadeIn">
            <h1 className="text-3xl font-bold text-center text-green-600 mb-6">Create Account</h1>

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-1" htmlFor="signUpName">Full Name</label>
              <input
                type="text"
                id="signUpName"
                className={inputClasses}
                placeholder="John Doe"
                value={signUpName}
                onChange={(e) => setSignUpName(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-1" htmlFor="signUpEmail">Email</label>
              <input
                type="email"
                id="signUpEmail"
                className={inputClasses}
                placeholder="you@example.com"
                value={signUpEmail}
                onChange={(e) => setSignUpEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-1" htmlFor="signUpPassword">Password</label>
              <input
                type="password"
                id="signUpPassword"
                className={inputClasses}
                placeholder="Create a password"
                value={signUpPassword}
                onChange={(e) => setSignUpPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="w-full p-3 font-semibold text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-300 ease-in-out">
              Sign Up
            </button>
            
            <p className="mt-6 text-center text-gray-600 text-sm">
              Already have an account?{' '}
              <span onClick={toggleForms} className="text-green-600 font-semibold cursor-pointer hover:underline">
                Sign In
              </span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default App;
