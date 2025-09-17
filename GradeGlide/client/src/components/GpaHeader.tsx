interface GpaHeaderProps {
  totalGpa: number;
  weightedGpa: number;
  totalCredits: number;
  className?: string;
}

export default function GpaHeader({ totalGpa, weightedGpa, totalCredits, className = "" }: GpaHeaderProps) {
  const getGpaColor = (gpa: number) => {
    if (gpa >= 3.7) return "text-gpa-excellent";
    if (gpa >= 3.0) return "text-gpa-good";
    if (gpa >= 2.0) return "text-gpa-average";
    return "text-gpa-poor";
  };

  const getGpaLabel = (gpa: number) => {
    if (gpa >= 3.7) return "Excellent";
    if (gpa >= 3.0) return "Good";
    if (gpa >= 2.0) return "Needs Improvement";
    return "Poor";
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Brand Header with Gradient */}
      <div className="w-full px-6 py-4 mb-8" style={{ background: 'linear-gradient(to right, #288CE0, #0B8E6E)' }}>
        <h2 className="text-white text-2xl font-bold text-center">GPA Calculator High School</h2>
        <p className="text-white/90 text-center mt-2">Advanced Grade Point Average Calculator with College Planning Tools</p>
      </div>

      {/* GPA Results Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-card border border-card-border rounded-md p-6 text-center">
          <div className="text-sm text-muted-foreground mb-2">Unweighted GPA</div>
          <div className={`text-3xl font-bold ${getGpaColor(totalGpa)}`}>
            {totalGpa.toFixed(2)}
          </div>
          <div className={`text-sm font-medium ${getGpaColor(totalGpa)}`}>
            {getGpaLabel(totalGpa)}
          </div>
        </div>
        
        <div className="bg-card border border-card-border rounded-md p-6 text-center">
          <div className="text-sm text-muted-foreground mb-2">Weighted GPA</div>
          <div className={`text-3xl font-bold ${getGpaColor(weightedGpa)}`}>
            {weightedGpa.toFixed(2)}
          </div>
          <div className={`text-sm font-medium ${getGpaColor(weightedGpa)}`}>
            {getGpaLabel(weightedGpa)}
          </div>
        </div>
        
        <div className="bg-card border border-card-border rounded-md p-6 text-center">
          <div className="text-sm text-muted-foreground mb-2">Total Credits</div>
          <div className="text-3xl font-bold text-foreground">
            {totalCredits.toFixed(1)}
          </div>
          <div className="text-sm font-medium text-muted-foreground">
            Credit Hours
          </div>
        </div>
      </div>
    </div>
  );
}