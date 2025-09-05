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

export const calculateAge = (birthDate: Date): AgeData => {
  const now = new Date();
  const birth = new Date(birthDate);
  
  const totalMilliseconds = now.getTime() - birth.getTime();
  const totalMinutes = Math.floor(totalMilliseconds / (1000 * 60));
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.floor(totalHours / 24);
  
  let years = now.getFullYear() - birth.getFullYear();
  let months = now.getMonth() - birth.getMonth();
  let days = now.getDate() - birth.getDate();
  
  if (days < 0) {
    months--;
    const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += lastMonth.getDate();
  }
  
  if (months < 0) {
    years--;
    months += 12;
  }
  
  const remainingHours = totalHours % 24;
  const remainingMinutes = totalMinutes % 60;

  return {
    years,
    months,
    days,
    hours: remainingHours,
    minutes: remainingMinutes,
    totalDays,
    totalHours,
    totalMinutes
  };
};

export const calculateDogAge = (birthDate: Date, deathDate?: Date): number => {
  const endDate = deathDate || new Date();
  const birth = new Date(birthDate);
  
  const totalDays = Math.floor((endDate.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
  const actualDogYears = totalDays / 365.25;
  
  // Modern scientific formula: 16 * ln(dog age) + 31
  // For puppies under 1 year, use a different calculation
  if (actualDogYears < 1) {
    return actualDogYears * 15; // Puppies age quickly in the first year
  } else if (actualDogYears < 2) {
    return 15 + ((actualDogYears - 1) * 9); // Second year is about 9 human years
  } else {
    // After 2 years, use logarithmic formula
    return 24 + ((actualDogYears - 2) * 4); // Approximately 4-5 human years per dog year after age 2
  }
};

export const formatAge = (age: AgeData): string => {
  const parts = [];
  
  if (age.years > 0) parts.push(`${age.years}y`);
  if (age.months > 0) parts.push(`${age.months}m`);
  if (age.days > 0) parts.push(`${age.days}d`);
  if (age.hours > 0) parts.push(`${age.hours}h`);
  if (age.minutes > 0) parts.push(`${age.minutes}min`);
  
  return parts.slice(0, 3).join(' ') || '0 minutes';
};