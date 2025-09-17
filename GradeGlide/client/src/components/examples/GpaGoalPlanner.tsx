import GpaGoalPlanner from '../GpaGoalPlanner';

export default function GpaGoalPlannerExample() {
  return (
    <div className="p-4">
      <GpaGoalPlanner 
        currentGpa={3.2}
        currentCredits={18.0}
      />
    </div>
  );
}