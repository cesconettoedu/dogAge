import React from 'react';

interface AdBannerProps {
  size: 'leaderboard' | 'rectangle' | 'skyscraper' | 'mobile-banner';
  className?: string;
}

const AdBanner: React.FC<AdBannerProps> = ({ size, className = '' }) => {
  const getAdDimensions = () => {
    switch (size) {
      case 'leaderboard':
        return { width: '728px', height: '90px', label: '728 x 90' };
      case 'rectangle':
        return { width: '300px', height: '250px', label: '300 x 250' };
      case 'skyscraper':
        return { width: '160px', height: '600px', label: '160 x 600' };
      case 'mobile-banner':
        return { width: '320px', height: '50px', label: '320 x 50' };
      default:
        return { width: '300px', height: '250px', label: '300 x 250' };
    }
  };

  const { width, height, label } = getAdDimensions();

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="text-xs text-gray-400 mb-1 font-sans">Advertisement</div>
      <div 
        className="bg-gray-50 border border-gray-200 flex flex-col items-center justify-center relative overflow-hidden"
        style={{ width, height, maxWidth: '100%' }}
      >
        {/* Google AdSense style background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full" style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              #000 10px,
              #000 20px
            )`
          }} />
        </div>
        
        {/* Ad content */}
        <div className="text-center z-10 p-4">
          <div className="text-xs text-gray-400 font-sans mb-1">Google AdSense</div>
          <div className="text-xs text-gray-500 font-sans">{label}</div>
          <div className="mt-2 text-xs text-gray-400 font-sans">
            Ad placeholder
          </div>
        </div>

        {/* Google ads corner indicator */}
        <div className="absolute top-1 right-1">
          <div className="w-3 h-3 bg-blue-500 rounded-full opacity-20"></div>
        </div>
      </div>
    </div>
  );
};

export default AdBanner;