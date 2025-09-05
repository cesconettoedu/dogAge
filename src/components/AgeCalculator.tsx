import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Heart } from 'lucide-react';
import { calculateAge, calculateDogAge, formatAge } from '../utils/ageCalculations';

interface AgeData {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
}

const AgeCalculator: React.FC = () => {
  const [humanDob, setHumanDob] = useState<string>('');
  const [dogDob, setDogDob] = useState<string>('');
  const [humanAge, setHumanAge] = useState<AgeData | null>(null);
  const [dogAge, setDogAge] = useState<AgeData | null>(null);
  const [dogHumanAge, setDogHumanAge] = useState<number>(0);

  useEffect(() => {
    const updateAges = () => {
      if (humanDob) {
        const humanAgeData = calculateAge(new Date(humanDob));
        setHumanAge(humanAgeData);
      }

      if (dogDob) {
        const dogAgeData = calculateAge(new Date(dogDob));
        const dogHumanEquivalent = calculateDogAge(new Date(dogDob));
        setDogAge(dogAgeData);
        setDogHumanAge(dogHumanEquivalent);
      }
    };

    updateAges();
    const interval = setInterval(updateAges, 1000);

    return () => clearInterval(interval);
  }, [humanDob, dogDob]);

  return (
    <div className="max-w-6xl mx-auto mb-16">
      <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Age Comparison Calculator
        </h2>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Human Input */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Your Birth Date</h3>
            </div>
            <input
              type="date"
              value={humanDob}
              onChange={(e) => setHumanDob(e.target.value)}
              className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              max={new Date().toISOString().split('T')[0]}
            />
          </div>

          {/* Dog Input */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 bg-amber-100 rounded-full">
                <Heart className="h-6 w-6 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Your Dog's Birth Date</h3>
            </div>
            <input
              type="date"
              value={dogDob}
              onChange={(e) => setDogDob(e.target.value)}
              className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
              max={new Date().toISOString().split('T')[0]}
            />
          </div>
        </div>

        {(humanAge || dogAge) && (
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Human Age Display */}
              {humanAge && (
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6">
                  <h3 className="text-2xl font-bold text-blue-800 mb-4 flex items-center">
                    <Clock className="h-6 w-6 mr-2" />
                    Your Age
                  </h3>
                  <div className="space-y-3">
                    <div className="text-3xl font-bold text-blue-900">
                      {formatAge(humanAge)}
                    </div>
                    <div className="text-sm text-blue-700 space-y-1">
                      <div>Total days: {humanAge.totalDays.toLocaleString()}</div>
                      <div>Total hours: {humanAge.totalHours.toLocaleString()}</div>
                      <div>Total minutes: {humanAge.totalMinutes.toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Dog Age Display */}
              {dogAge && (
                <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl p-6">
                  <h3 className="text-2xl font-bold text-amber-800 mb-4 flex items-center">
                    <Heart className="h-6 w-6 mr-2" />
                    Your Dog's Age
                  </h3>
                  <div className="space-y-3">
                    <div className="text-lg text-amber-700">
                      Actual Age: {formatAge(dogAge)}
                    </div>
                    <div className="text-3xl font-bold text-amber-900">
                      Human Equivalent: {dogHumanAge.toFixed(1)} years
                    </div>
                    <div className="text-sm text-amber-700 space-y-1">
                      <div>Total days: {dogAge.totalDays.toLocaleString()}</div>
                      <div>Total hours: {dogAge.totalHours.toLocaleString()}</div>
                      <div>Total minutes: {dogAge.totalMinutes.toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {humanAge && dogAge && (
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6">
                <h3 className="text-2xl font-bold text-green-800 mb-4 text-center">
                  Age Comparison
                </h3>
                <div className="grid md:grid-cols-3 gap-4 text-center">
                  <div className="bg-white rounded-xl p-4">
                    <div className="text-2xl font-bold text-gray-800">
                      {(humanAge.totalDays - dogAge.totalDays).toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Days difference</div>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <div className="text-2xl font-bold text-gray-800">
                      {((dogHumanAge - (humanAge.years + humanAge.months/12 + humanAge.days/365))).toFixed(1)}
                    </div>
                    <div className="text-sm text-gray-600">Human years difference</div>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <div className="text-2xl font-bold text-gray-800">
                      {(dogAge.totalDays / humanAge.totalDays * 100).toFixed(1)}%
                    </div>
                    <div className="text-sm text-gray-600">Dog's life percentage</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AgeCalculator;