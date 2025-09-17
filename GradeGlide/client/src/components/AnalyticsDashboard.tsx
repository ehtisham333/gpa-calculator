import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Award, BookOpen, Target } from "lucide-react";
import { Semester } from './SemesterManager';

interface AnalyticsDashboardProps {
  semesters: Semester[];
  overallGpa: number;
  overallWeightedGpa: number;
  totalCredits: number;
}

export default function AnalyticsDashboard({ 
  semesters, 
  overallGpa, 
  overallWeightedGpa, 
  totalCredits 
}: AnalyticsDashboardProps) {
  // Calculate grade distribution
  const gradeDistribution = calculateGradeDistribution(semesters);
  const courseTypeDistribution = calculateCourseTypeDistribution(semesters);
  const semesterTrends = semesters.map((sem, index) => ({
    semester: sem.name || `Semester ${index + 1}`,
    unweighted: parseFloat(sem.gpa.toFixed(2)),
    weighted: parseFloat(sem.weightedGpa.toFixed(2)),
    credits: sem.totalCredits
  }));

  const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'];

  const getGpaProgress = (gpa: number) => {
    return (gpa / 4.3) * 100; // 4.3 is max possible GPA
  };

  const getPerformanceInsights = () => {
    const insights = [];
    
    if (overallGpa >= 3.7) {
      insights.push("Excellent academic performance! You're competitive for top-tier colleges.");
    } else if (overallGpa >= 3.0) {
      insights.push("Good academic standing. Focus on challenging courses to boost your weighted GPA.");
    } else {
      insights.push("Room for improvement. Consider academic support and study strategies.");
    }
    
    const weightedBoost = overallWeightedGpa - overallGpa;
    if (weightedBoost > 0.3) {
      insights.push("Great job taking challenging AP/Honors courses!");
    } else {
      insights.push("Consider adding more AP or Honors courses to boost your weighted GPA.");
    }
    
    return insights;
  };

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Overall GPA</p>
                <p className="text-2xl font-bold">{overallGpa.toFixed(2)}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-gpa-good" />
            </div>
            <Progress value={getGpaProgress(overallGpa)} className="mt-2" />
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Weighted GPA</p>
                <p className="text-2xl font-bold">{overallWeightedGpa.toFixed(2)}</p>
              </div>
              <Award className="h-8 w-8 text-brand-blue" />
            </div>
            <Progress value={getGpaProgress(overallWeightedGpa)} className="mt-2" />
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Credits</p>
                <p className="text-2xl font-bold">{totalCredits.toFixed(1)}</p>
              </div>
              <BookOpen className="h-8 w-8 text-brand-teal" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">GPA Boost</p>
                <p className="text-2xl font-bold">+{(overallWeightedGpa - overallGpa).toFixed(2)}</p>
              </div>
              <Target className="h-8 w-8 text-gpa-average" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Semester Trends */}
        <Card>
          <CardHeader>
            <CardTitle>GPA Trends by Semester</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={semesterTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="semester" />
                <YAxis domain={[0, 4.5]} />
                <Tooltip />
                <Bar dataKey="unweighted" fill="#3B82F6" name="Unweighted GPA" />
                <Bar dataKey="weighted" fill="#10B981" name="Weighted GPA" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Grade Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Grade Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={gradeDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {gradeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-2 mt-4">
              {gradeDistribution.map((entry, index) => (
                <div key={entry.grade} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-sm">{entry.grade}: {entry.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {getPerformanceInsights().map((insight, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-muted rounded-md">
                <TrendingUp className="w-5 h-5 text-brand-blue mt-0.5" />
                <p className="text-sm">{insight}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Helper functions
function calculateGradeDistribution(semesters: Semester[]) {
  const gradeCounts: { [key: string]: number } = {};
  
  semesters.forEach(semester => {
    semester.courses.forEach(course => {
      if (course.grade) {
        const gradeCategory = getGradeCategory(course.grade);
        gradeCounts[gradeCategory] = (gradeCounts[gradeCategory] || 0) + 1;
      }
    });
  });
  
  return Object.entries(gradeCounts).map(([grade, count]) => ({ grade, count }));
}

function calculateCourseTypeDistribution(semesters: Semester[]) {
  const typeCounts: { [key: string]: number } = {};
  
  semesters.forEach(semester => {
    semester.courses.forEach(course => {
      if (course.type) {
        typeCounts[course.type] = (typeCounts[course.type] || 0) + 1;
      }
    });
  });
  
  return Object.entries(typeCounts).map(([type, count]) => ({ type, count }));
}

function getGradeCategory(grade: string): string {
  if (['A+', 'A', 'A-'].includes(grade)) return 'A Range';
  if (['B+', 'B', 'B-'].includes(grade)) return 'B Range';
  if (['C+', 'C', 'C-'].includes(grade)) return 'C Range';
  if (['D+', 'D', 'D-'].includes(grade)) return 'D Range';
  return 'F';
}