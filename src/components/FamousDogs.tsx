import React from 'react';
import { Star, Calendar, MapPin } from 'lucide-react';
import { calculateDogAge } from '../utils/ageCalculations';

interface FamousDog {
  name: string;
  breed: string;
  birthDate: string;
  deathDate?: string;
  category: string;
  description: string;
  imageUrl: string;
  notableFact: string;
}

const FamousDogs: React.FC = () => {
  const famousDogs: FamousDog[] = [
    {
      name: "Lassie",
      breed: "Rough Collie",
      birthDate: "1940-06-04",
      deathDate: "1958-06-18",
      category: "Movie Star",
      description: "The most famous dog in Hollywood history, starring in TV shows and movies for decades.",
      imageUrl: "https://images.pexels.com/photos/1390361/pexels-photo-1390361.jpeg",
      notableFact: "Actually played by multiple male Rough Collies over the years"
    },
    {
      name: "Balto",
      breed: "Siberian Husky",
      birthDate: "1919-01-01",
      deathDate: "1933-03-14",
      category: "Historical Hero",
      description: "Lead sled dog who delivered life-saving serum to Nome, Alaska during the 1925 diphtheria outbreak.",
      imageUrl: "https://images.pexels.com/photos/1458916/pexels-photo-1458916.jpeg",
      notableFact: "Statue erected in Central Park, New York City"
    },
    {
      name: "Toto",
      breed: "Cairn Terrier", 
      birthDate: "1933-01-01",
      deathDate: "1945-09-01",
      category: "Movie Star",
      description: "Dorothy's loyal companion in The Wizard of Oz, one of cinema's most beloved dogs.",
      imageUrl: "https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg",
      notableFact: "Real name was Terry, earned $125 per week during filming"
    },
    {
      name: "Rin Tin Tin",
      breed: "German Shepherd",
      birthDate: "1918-09-10",
      deathDate: "1932-08-10", 
      category: "Movie Star",
      description: "Silent film star who appeared in 27 Hollywood films and saved Warner Bros from bankruptcy.",
      imageUrl: "https://images.pexels.com/photos/1562983/pexels-photo-1562983.jpeg",
      notableFact: "Found as a puppy in a WWI battlefield in France"
    },
    {
      name: "Boo",
      breed: "Pomeranian",
      birthDate: "2006-03-16",
      deathDate: "2019-01-18",
      category: "Internet Celebrity",
      description: "The 'World's Cutest Dog' with millions of Facebook followers and his own book series.",
      imageUrl: "https://images.pexels.com/photos/1629781/pexels-photo-1629781.jpeg",
      notableFact: "Had over 16 million Facebook followers at peak popularity"
    },
    {
      name: "Laika",
      breed: "Mixed breed",
      birthDate: "1954-01-01",
      deathDate: "1957-11-03",
      category: "Space Pioneer", 
      description: "First animal to orbit Earth aboard Soviet spacecraft Sputnik 2 in 1957.",
      imageUrl: "https://images.pexels.com/photos/1521304/pexels-photo-1521304.jpeg",
      notableFact: "Paved the way for human space exploration"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-yellow-100 rounded-full">
              <Star className="h-8 w-8 text-yellow-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Famous Throughout History
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Explore the lives of legendary dogs and see how their ages compare to human equivalents.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {famousDogs.map((dog, index) => {
            const dogHumanAge = calculateDogAge(new Date(dog.birthDate), dog.deathDate ? new Date(dog.deathDate) : undefined);
            const isAlive = !dog.deathDate;

            return (
              <div key={index} className="group bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={dog.imageUrl} 
                    alt={dog.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{dog.name}</h3>
                      <p className="text-gray-600">{dog.breed}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      isAlive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {dog.category}
                    </span>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-4 w-4 mr-2" />
                      {new Date(dog.birthDate).getFullYear()}
                      {dog.deathDate && ` - ${new Date(dog.deathDate).getFullYear()}`}
                    </div>
                    
                    <div className="bg-white rounded-lg p-3">
                      <div className="text-lg font-semibold text-gray-800">
                        Human Age: {dogHumanAge.toFixed(1)} years
                      </div>
                      {isAlive && (
                        <div className="text-sm text-green-600 font-medium">Currently alive</div>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                    {dog.description}
                  </p>

                  <div className="bg-amber-50 rounded-lg p-3 border-l-4 border-amber-400">
                    <p className="text-sm text-amber-800 font-medium">
                      💡 {dog.notableFact}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FamousDogs;