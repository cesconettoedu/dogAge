import React from 'react';
import { Info, Heart, TrendingUp } from 'lucide-react';

const DogLifespanInfo: React.FC = () => {
  const breedCategories = [
    {
      category: "Small Breeds (Under 20 lbs)",
      lifespan: "12-16 years",
      examples: "Chihuahua, Yorkshire Terrier, Pomeranian",
      color: "from-green-400 to-green-500",
      icon: "🐕‍🦺"
    },
    {
      category: "Medium Breeds (20-60 lbs)", 
      lifespan: "10-14 years",
      examples: "Golden Retriever, Border Collie, Cocker Spaniel",
      color: "from-blue-400 to-blue-500",
      icon: "🦮"
    },
    {
      category: "Large Breeds (60-90 lbs)",
      lifespan: "8-12 years", 
      examples: "Labrador Retriever, German Shepherd, Rottweiler",
      color: "from-orange-400 to-orange-500",
      icon: "🐕"
    },
    {
      category: "Giant Breeds (Over 90 lbs)",
      lifespan: "6-10 years",
      examples: "Great Dane, Saint Bernard, Mastiff, Newfoundland", 
      color: "from-red-400 to-red-500", 
      icon: "🐕‍🦺"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto mb-16">
      <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-green-100 rounded-full">
              <Info className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Understanding Dog Lifespans
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Dog lifespans vary significantly by breed, size, and genetics. Learn how different factors affect your furry friend's longevity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {breedCategories.map((breed, index) => (
            <div
  key={index}
  className="group hover:transform hover:scale-105 transition-all duration-300"
>
  <div
    className={`bg-gradient-to-br ${breed.color} p-6 rounded-2xl text-white shadow-lg relative overflow-hidden`}
    style={{
      backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))`,
    }}
  >
    <div className="text-4xl mb-3">{breed.icon}</div>
    <h3 className="font-bold text-lg mb-2">{breed.category}</h3>
    <div className="flex items-center mb-2">
      <Heart className="h-4 w-4 mr-1" />
      <span className="font-semibold">{breed.lifespan}</span>
    </div>
    <p className="text-sm opacity-90">{breed.examples}</p>
  </div>
</div>

          ))}
        </div>

        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 md:p-8">
          <div className="flex items-center mb-4">
            <TrendingUp className="h-6 w-6 text-gray-700 mr-2" />
            <h3 className="text-2xl font-bold text-gray-800">Factors Affecting Lifespan</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Size & Genetics</h4>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Smaller dogs generally live longer than larger breeds
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Mixed breeds often have fewer genetic health issues
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Some breeds are prone to specific health conditions
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Lifestyle & Care</h4>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  Regular exercise and mental stimulation
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  High-quality nutrition and weight management
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  Preventive veterinary care and vaccinations
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DogLifespanInfo;