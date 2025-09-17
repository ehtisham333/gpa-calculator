import GpaHeader from '../GpaHeader';

export default function GpaHeaderExample() {
  return (
    <GpaHeader 
      totalGpa={3.45}
      weightedGpa={3.78}
      totalCredits={24.0}
    />
  );
}