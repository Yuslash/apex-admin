// src/ModernLoginTailwind.js
import React, { useState } from 'react';

const ModernLoginTailwind = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Add login logic here
    console.log('Logging in with', username, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-500">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Modern Login</h2>
        <form onSubmit={handleSubmit}>
          {/* Username Field */}
          <div className="relative mb-8">
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder=" "  // using an empty placeholder to trigger peer-placeholder-shown
              className="peer w-full px-2 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-red-500 transition-all"
            />
            <label 
              className="absolute left-2 top-2 text-gray-500 transition-all duration-300 pointer-events-none
                         peer-placeholder-shown:top-2 
                         peer-focus:-top-3 peer-focus:text-red-500 peer-focus:text-sm"
            >
              Username
            </label>
          </div>

          {/* Password Field */}
          <div className="relative mb-8">
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder=" "  // using an empty placeholder for the animation effect
              className="peer w-full px-2 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-red-500 transition-all"
            />
            <label 
              className="absolute left-2 top-2 text-gray-500 transition-all duration-300 pointer-events-none
                         peer-placeholder-shown:top-2 
                         peer-focus:-top-3 peer-focus:text-red-500 peer-focus:text-sm"
            >
              Password
            </label>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full py-2 px-4 border border-red-500 text-red-500 font-semibold rounded 
                       hover:bg-red-500 hover:text-white transition-colors duration-300"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default ModernLoginTailwind;
