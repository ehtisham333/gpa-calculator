import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Target, Calculator, TrendingUp } from "lucide-react";
import { useState } from 'react';

interface GpaGoalPlannerProps {
  currentGpa: number;
  currentCredits: number;
}

export default function GpaGoalPlanner({ currentGpa, currentCredits }: GpaGoalPlannerProps) {
  const [targetGpa, setTargetGpa] = useState<string>('');
  const [additionalCredits, setAdditionalCredits] = useState<string>('');
  const [results, setResults] = useState<{
    requiredGpa: number;
    feasible: boolean;
    recommendation: string;
  } | null>(null);

  const calculateRequiredGpa = () => {
    const target = parseFloat(targetGpa);
    const newCredits = parseFloat(additionalCredits);
    
    if (isNaN(target) || isNaN(newCredits) || target < 0 || target > 4.3 || newCredits <= 0) {
      setResults(null);
      return;
    }

    const currentTotalPoints = currentGpa * currentCredits;
    const targetTotalPoints = target * (currentCredits + newCredits);
    const requiredNewPoints = targetTotalPoints - currentTotalPoints;
    const requiredGpa = newCredits > 0 ? requiredNewPoints / newCredits : 0;
    
    const feasible = requiredGpa <= 4.3;
    
    let recommendation = '';
    if (!feasible) {
      recommendation = `This goal is not achievable. Even with perfect grades (4.3 GPA) in ${newCredits} credits, you would only reach ${((currentTotalPoints + 4.3 * newCredits) / (currentCredits + newCredits)).toFixed(2)} GPA.`;
    } else if (requiredGpa >= 4.0) {
      recommendation = `You need mostly A's and A+ grades. Consider taking AP/Honors courses for weighted credit.`;
    } else if (requiredGpa >= 3.0) {
      recommendation = `You need a mix of A's and B's. This goal is achievable with consistent effort.`;
    } else {
      recommendation = `This goal is very achievable. You can reach it with average to good grades.`;
    }

    setResults({
      requiredGpa,
      feasible,
      recommendation
    });
  };

  const getGpaColorClass = (gpa: number) => {
    if (gpa >= 3.7) return 'text-gpa-excellent';
    if (gpa >= 3.0) return 'text-gpa-good';
    if (gpa >= 2.0) return 'text-gpa-average';
    return 'text-gpa-poor';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="w-5 h-5 text-brand-blue" />
          GPA Goal Planner
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Plan what grades you need to reach your target GPA
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Target GPA</label>
            <Input
              data-testid="input-target-gpa"
              type="number"
              min="0"
              max="4.3"
              step="0.01"
              value={targetGpa}
              onChange={(e) => setTargetGpa(e.target.value)}
              placeholder="e.g., 3.5"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Additional Credits</label>
            <Input
              data-testid="input-additional-credits"
              type="number"
              min="0.25"
              step="0.25"
              value={additionalCredits}
              onChange={(e) => setAdditionalCredits(e.target.value)}
              placeholder="e.g., 6.0"
            />
          </div>
        </div>
        
        <div className="flex justify-center">
          <Button
            data-testid="button-calculate-goal"
            onClick={calculateRequiredGpa}
            disabled={!targetGpa || !additionalCredits}
            className="hover-elevate"
          >
            <Calculator className="w-4 h-4 mr-2" />
            Calculate Required GPA
          </Button>
        </div>

        {results && (
          <div className="space-y-4">
            <Alert className={results.feasible ? "border-gpa-excellent bg-gpa-excellent/5" : "border-gpa-poor bg-gpa-poor/5"}>
              <TrendingUp className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-2">
                  <div className="font-semibold">
                    {results.feasible ? (
                      <span className="text-gpa-excellent">
                        Required GPA in next {additionalCredits} credits: {' '}
                        <span className={`text-xl ${getGpaColorClass(results.requiredGpa)}`}>
                          {results.requiredGpa.toFixed(2)}
                        </span>
                      </span>
                    ) : (
                      <span className="text-gpa-poor">Goal Not Achievable</span>
                    )}
                  </div>
                  <p className="text-sm">{results.recommendation}</p>
                </div>
              </AlertDescription>
            </Alert>
            
            {results.feasible && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="text-center p-4 bg-muted rounded-md">
                  <div className="text-lg font-bold text-foreground">{currentGpa.toFixed(2)}</div>
                  <div className="text-sm text-muted-foreground">Current GPA</div>
                </div>
                <div className="text-center p-4 bg-muted rounded-md">
                  <div className={`text-lg font-bold ${getGpaColorClass(results.requiredGpa)}`}>
                    {results.requiredGpa.toFixed(2)}
                  </div>
                  <div className="text-sm text-muted-foreground">Required GPA</div>
                </div>
                <div className="text-center p-4 bg-muted rounded-md">
                  <div className={`text-lg font-bold ${getGpaColorClass(parseFloat(targetGpa))}`}>
                    {parseFloat(targetGpa).toFixed(2)}
                  </div>
                  <div className="text-sm text-muted-foreground">Target GPA</div>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}