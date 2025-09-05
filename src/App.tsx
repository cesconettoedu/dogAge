import React from 'react';
import AgeCalculator from './components/AgeCalculator';
import DogLifespanInfo from './components/DogLifespanInfo';
import FamousDogs from './components/FamousDogs';
import AdBanner from './components/AdBanner';
import SidebarAds from './components/SidebarAds';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 relative">
      <SidebarAds />
      
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          {/* Top banner ad */}
          <div className="mb-8 flex justify-center">
            <AdBanner size="leaderboard" className="hidden md:block" />
            <AdBanner size="mobile-banner" className="md:hidden" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
            🐕 Dog Age Calculator
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Discover your dog's equivalent human age and explore the fascinating world of canine lifespans
          </p>
        </header>

        <AgeCalculator />
        
        {/* Ad between sections */}
        <div className="flex justify-center my-16">
          <AdBanner size="rectangle" />
        </div>
        
        <DogLifespanInfo />
        
        {/* Ad between sections */}
        <div className="flex justify-center my-16">
          <AdBanner size="rectangle" />
        </div>
        
        <FamousDogs />
        
        {/* Bottom banner ad */}
        <div className="mt-16 flex justify-center">
          <AdBanner size="leaderboard" className="hidden md:block" />
          <AdBanner size="mobile-banner" className="md:hidden" />
        </div>
      </div>
    </div>
  );
}

export default App;