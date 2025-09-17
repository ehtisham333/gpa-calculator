import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calculator, Info } from "lucide-react";

export default function GradeConversionHelper() {
  const conversionTable = [
    { percentage: "97-100%", gpa: "4.3", letter: "A+", description: "Outstanding" },
    { percentage: "93-96%", gpa: "4.0", letter: "A", description: "Excellent" },
    { percentage: "90-92%", gpa: "3.7", letter: "A-", description: "Very Good" },
    { percentage: "87-89%", gpa: "3.3", letter: "B+", description: "Good Plus" },
    { percentage: "83-86%", gpa: "3.0", letter: "B", description: "Good" },
    { percentage: "80-82%", gpa: "2.7", letter: "B-", description: "Above Average" },
    { percentage: "77-79%", gpa: "2.3", letter: "C+", description: "Average Plus" },
    { percentage: "73-76%", gpa: "2.0", letter: "C", description: "Average" },
    { percentage: "70-72%", gpa: "1.7", letter: "C-", description: "Below Average" },
    { percentage: "67-69%", gpa: "1.3", letter: "D+", description: "Poor Plus" },
    { percentage: "65-66%", gpa: "1.0", letter: "D", description: "Poor" },
    { percentage: "60-64%", gpa: "0.7", letter: "D-", description: "Very Poor" },
    { percentage: "0-59%", gpa: "0.0", letter: "F", description: "Failing" },
  ];

  const weightedMultipliers = [
    { type: "Regular", multiplier: "0.0", example: "A = 4.0" },
    { type: "Honors", multiplier: "+0.5", example: "A = 4.5" },
    { type: "AP/IB", multiplier: "+1.0", example: "A = 5.0" },
    { type: "College", multiplier: "+1.0", example: "A = 5.0" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-brand-blue" />
          Grade Conversion Reference
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Exact formulas used by our calculator - based on analysis of top competitors
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Percentage to GPA Conversion Table */}
        <div>
          <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <Info className="w-4 h-4" />
            Percentage to GPA Conversion (4.3 Scale)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {conversionTable.map((row, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-md">
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="min-w-[80px] justify-center">
                    {row.percentage}
                  </Badge>
                  <Badge 
                    variant="secondary" 
                    className={`min-w-[60px] justify-center ${
                      parseFloat(row.gpa) >= 3.7 ? 'bg-gpa-excellent/10 text-gpa-excellent' :
                      parseFloat(row.gpa) >= 3.0 ? 'bg-gpa-good/10 text-gpa-good' :
                      parseFloat(row.gpa) >= 2.0 ? 'bg-gpa-average/10 text-gpa-average' :
                      'bg-gpa-poor/10 text-gpa-poor'
                    }`}
                  >
                    {row.gpa}
                  </Badge>
                </div>
                <div className="text-right">
                  <div className="font-medium text-foreground">{row.letter}</div>
                  <div className="text-xs text-muted-foreground">{row.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weighted GPA Multipliers */}
        <div>
          <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <Info className="w-4 h-4" />
            Weighted GPA Multipliers
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {weightedMultipliers.map((item, index) => (
              <div key={index} className="p-3 bg-muted rounded-md text-center">
                <div className="font-semibold text-foreground">{item.type}</div>
                <div className="text-sm text-brand-blue font-medium">{item.multiplier}</div>
                <div className="text-xs text-muted-foreground mt-1">{item.example}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Formula Explanation */}
        <div className="p-4 bg-brand-blue/5 border border-brand-blue/20 rounded-md">
          <h4 className="font-semibold text-foreground mb-2">GPA Calculation Formula</h4>
          <div className="space-y-2 text-sm">
            <div><strong>Unweighted GPA:</strong> Σ(Grade Points × Credits) ÷ Total Credits</div>
            <div><strong>Weighted GPA:</strong> Σ((Base Grade Points + Course Multiplier) × Credits) ÷ Total Credits</div>
            <div className="text-muted-foreground mt-2">
              <strong>Example:</strong> AP Chemistry with A grade (4.0 + 1.0 = 5.0 points)
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}