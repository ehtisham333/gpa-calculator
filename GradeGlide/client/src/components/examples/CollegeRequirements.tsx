import CollegeRequirements from '../CollegeRequirements';

export default function CollegeRequirementsExample() {
  return (
    <div className="p-4">
      <CollegeRequirements 
        currentGpa={3.45}
        weightedGpa={3.78}
      />
    </div>
  );
}