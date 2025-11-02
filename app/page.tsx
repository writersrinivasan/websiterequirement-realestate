// File: app/page.tsx
'use client';

import { SignedIn, SignedOut } from '@clerk/nextjs';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent hydration mismatch by not rendering auth-specific content until mounted
  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-24">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-12 bg-gray-200 rounded mb-4 max-w-md mx-auto"></div>
              <div className="h-6 bg-gray-200 rounded mb-8 max-w-lg mx-auto"></div>
              <div className="h-12 bg-gray-200 rounded-lg inline-block w-48"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Content for signed out users */}
      <SignedOut>
        <div className="bg-blue-50 border-b border-blue-200 px-4 py-3">
          <div className="container mx-auto">
            <p className="text-blue-800 text-sm">
              🏠 <strong>Welcome to Real Estate App:</strong> Sign in or create an account to get started!
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-24">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Find Your Dream Home
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Discover amazing properties and connect with trusted real estate professionals.
            </p>
            
            <div className="bg-green-500 text-white px-6 py-3 rounded-lg inline-block mb-8">
              ✅ Ready to Get Started!
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8 mt-12 max-w-4xl mx-auto">
              <div className="p-6 bg-white rounded-lg shadow-md">
                <div className="text-3xl mb-4">🏡</div>
                <h3 className="font-semibold text-lg mb-2">Property Search</h3>
                <p className="text-gray-600">Find homes that match your criteria</p>
              </div>
              <div className="p-6 bg-white rounded-lg shadow-md">
                <div className="text-3xl mb-4">📍</div>
                <h3 className="font-semibold text-lg mb-2">Local Insights</h3>
                <p className="text-gray-600">Get neighborhood information</p>
              </div>
              <div className="p-6 bg-white rounded-lg shadow-md">
                <div className="text-3xl mb-4">💼</div>
                <h3 className="font-semibold text-lg mb-2">Expert Agents</h3>
                <p className="text-gray-600">Connect with experienced professionals</p>
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-12 p-6 bg-blue-50 border border-blue-200 rounded-lg max-w-2xl mx-auto">
              <h3 className="font-semibold text-lg mb-4 text-blue-800">🚀 Get Started Today</h3>
              <p className="text-blue-700 mb-4">
                Create your account to save favorite properties, set up alerts, and connect with agents.
              </p>
              <p className="text-blue-600 text-sm">
                Click "Sign Up" in the header to begin your home search journey!
              </p>
            </div>
          </div>
        </div>
      </SignedOut>

      {/* Content for signed in users */}
      <SignedIn>
        <div className="bg-green-50 border-b border-green-200 px-4 py-3">
          <div className="container mx-auto">
            <p className="text-green-800 text-sm">
              🎉 <strong>Welcome back!</strong> You're signed in and ready to explore properties.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-24">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Welcome to Your Dashboard! 🏠
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              You're successfully authenticated and ready to explore real estate.
            </p>
            
            <div className="bg-green-500 text-white px-6 py-3 rounded-lg inline-block mb-8">
              ✅ Authentication Active! 
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold mb-4">Property Search</h2>
                <p className="text-gray-600 mb-6">
                  Browse thousands of available properties in your area.
                </p>
                <button className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors">
                  Start Searching
                </button>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold mb-4">Saved Properties</h2>
                <p className="text-gray-600 mb-6">
                  View and manage your favorite properties and alerts.
                </p>
                <button className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 transition-colors">
                  View Favorites
                </button>
              </div>
            </div>
          </div>
        </div>
      </SignedIn>
    </div>
  );
}
