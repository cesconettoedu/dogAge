import React from 'react';
import AdBanner from './AdBanner';

const SidebarAds: React.FC = () => {
  return (
    <div className="hidden lg:block fixed right-4 top-1/2 transform -translate-y-1/2 space-y-8 z-10">
      <AdBanner size="skyscraper" />
    </div>
  );
};

export default SidebarAds;