import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Calculator, TrendingUp, GraduationCap, BarChart3, Download } from "lucide-react";

import GpaHeader from './GpaHeader';
import SemesterManager, { Semester } from './SemesterManager';
import GpaGoalPlanner from './GpaGoalPlanner';
import CollegeRequirements from './CollegeRequirements';
import AnalyticsDashboard from './AnalyticsDashboard';
import ExportTools from './ExportTools';
import GradeConversionHelper from './GradeConversionHelper';
import { Course } from './CourseEntry';

function generateSemesterId(): string {
  return 'semester_' + Math.random().toString(36).substr(2, 9);
}

function generateCourseId(): string {
  return 'course_' + Math.random().toString(36).substr(2, 9);
}

export default function GpaCalculatorApp() {
  // Todo: Replace with persistent storage
  const [semesters, setSemesters] = useState<Semester[]>([]);
  const [overallStats, setOverallStats] = useState({
    gpa: 0,
    weightedGpa: 0,
    totalCredits: 0
  });

  // Initialize with one semester if none exist
  useEffect(() => {
    if (semesters.length === 0) {
      const initialSemester: Semester = {
        id: generateSemesterId(),
        name: 'Current Semester',
        courses: [],
        gpa: 0,
        weightedGpa: 0,
        totalCredits: 0
      };
      setSemesters([initialSemester]);
    }
  }, []);

  // Recalculate overall stats whenever semesters change
  useEffect(() => {
    const stats = calculateOverallStats(semesters);
    setOverallStats(stats);
  }, [semesters]);

  const handleUpdateSemester = (updatedSemester: Semester) => {
    setSemesters(prevSemesters => 
      prevSemesters.map(semester => 
        semester.id === updatedSemester.id ? updatedSemester : semester
      )
    );
  };

  const handleDeleteCourse = (semesterId: string, courseId: string) => {
    setSemesters(prevSemesters => 
      prevSemesters.map(semester => {
        if (semester.id === semesterId) {
          const updatedCourses = semester.courses.filter(course => course.id !== courseId);
          const gpaData = calculateSemesterGPA(updatedCourses);
          return { ...semester, courses: updatedCourses, ...gpaData };
        }
        return semester;
      })
    );
  };

  const handleAddCourse = (semesterId: string) => {
    setSemesters(prevSemesters => 
      prevSemesters.map(semester => {
        if (semester.id === semesterId) {
          const newCourse: Course = {
            id: generateCourseId(),
            name: '',
            grade: '',
            gradeFormat: 'letter',
            credits: 1.0,
            type: 'Regular'
          };
          const updatedCourses = [...semester.courses, newCourse];
          const gpaData = calculateSemesterGPA(updatedCourses);
          return { ...semester, courses: updatedCourses, ...gpaData };
        }
        return semester;
      })
    );
  };

  const addNewSemester = () => {
    const newSemester: Semester = {
      id: generateSemesterId(),
      name: `Semester ${semesters.length + 1}`,
      courses: [],
      gpa: 0,
      weightedGpa: 0,
      totalCredits: 0
    };
    setSemesters(prev => [...prev, newSemester]);
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      <GpaHeader 
        totalGpa={overallStats.gpa}
        weightedGpa={overallStats.weightedGpa}
        totalCredits={overallStats.totalCredits}
      />
      
      <Tabs defaultValue="calculator" className="w-full">
        <TabsList className="grid w-full grid-cols-5 mb-8">
          <TabsTrigger value="calculator" className="flex items-center gap-2">
            <Calculator className="w-4 h-4" />
            Calculator
          </TabsTrigger>
          <TabsTrigger value="planning" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Goal Planning
          </TabsTrigger>
          <TabsTrigger value="colleges" className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4" />
            Colleges
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Analytics
          </TabsTrigger>
          <TabsTrigger value="export" className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="calculator" className="space-y-6">
          <div className="space-y-6">
            {semesters.map((semester) => (
              <SemesterManager
                key={semester.id}
                semester={semester}
                onUpdateSemester={handleUpdateSemester}
                onDeleteCourse={handleDeleteCourse}
                onAddCourse={handleAddCourse}
              />
            ))}
            
            <div className="flex justify-center">
              <Button
                data-testid="button-add-semester"
                onClick={addNewSemester}
                variant="outline"
                className="hover-elevate"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Semester
              </Button>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="planning">
          <GpaGoalPlanner 
            currentGpa={overallStats.gpa}
            currentCredits={overallStats.totalCredits}
          />
        </TabsContent>
        
        <TabsContent value="colleges">
          <CollegeRequirements 
            currentGpa={overallStats.gpa}
            weightedGpa={overallStats.weightedGpa}
          />
        </TabsContent>
        
        <TabsContent value="analytics">
          <AnalyticsDashboard 
            semesters={semesters}
            overallGpa={overallStats.gpa}
            overallWeightedGpa={overallStats.weightedGpa}
            totalCredits={overallStats.totalCredits}
          />
        </TabsContent>
        
        <TabsContent value="export">
          <div className="space-y-6">
            <ExportTools 
              semesters={semesters}
              overallGpa={overallStats.gpa}
              overallWeightedGpa={overallStats.weightedGpa}
              totalCredits={overallStats.totalCredits}
            />
            <GradeConversionHelper />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Helper functions
function calculateOverallStats(semesters: Semester[]): { gpa: number; weightedGpa: number; totalCredits: number } {
  if (semesters.length === 0) {
    return { gpa: 0, weightedGpa: 0, totalCredits: 0 };
  }

  let totalGradePoints = 0;
  let totalWeightedGradePoints = 0;
  let totalCredits = 0;

  const gradePoints: { [key: string]: number } = {
    'A+': 4.3, 'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D+': 1.3, 'D': 1.0, 'D-': 0.7,
    'F': 0.0
  };

  const typeMultipliers: { [key: string]: number } = {
    'Regular': 0,
    'Honors': 0.5,
    'AP': 1.0,
    'IB': 1.0,
    'College': 1.0
  };

  semesters.forEach(semester => {
    semester.courses.forEach(course => {
      if (course.grade && course.credits > 0) {
        const basePoints = gradePoints[course.grade] || 0;
        const weightMultiplier = typeMultipliers[course.type] || 0;
        
        totalGradePoints += basePoints * course.credits;
        totalWeightedGradePoints += (basePoints + weightMultiplier) * course.credits;
        totalCredits += course.credits;
      }
    });
  });

  return {
    gpa: totalCredits > 0 ? totalGradePoints / totalCredits : 0,
    weightedGpa: totalCredits > 0 ? totalWeightedGradePoints / totalCredits : 0,
    totalCredits
  };
}

function calculateSemesterGPA(courses: Course[]): { gpa: number; weightedGpa: number; totalCredits: number } {
  if (courses.length === 0) {
    return { gpa: 0, weightedGpa: 0, totalCredits: 0 };
  }

  const gradePoints: { [key: string]: number } = {
    'A+': 4.3, 'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D+': 1.3, 'D': 1.0, 'D-': 0.7,
    'F': 0.0
  };

  const typeMultipliers: { [key: string]: number } = {
    'Regular': 0,
    'Honors': 0.5,
    'AP': 1.0,
    'IB': 1.0,
    'College': 1.0
  };

  let totalGradePoints = 0;
  let totalWeightedGradePoints = 0;
  let totalCredits = 0;

  courses.forEach(course => {
    if (course.grade && course.credits > 0) {
      const basePoints = gradePoints[course.grade] || 0;
      const weightMultiplier = typeMultipliers[course.type] || 0;
      
      totalGradePoints += basePoints * course.credits;
      totalWeightedGradePoints += (basePoints + weightMultiplier) * course.credits;
      totalCredits += course.credits;
    }
  });

  return {
    gpa: totalCredits > 0 ? totalGradePoints / totalCredits : 0,
    weightedGpa: totalCredits > 0 ? totalWeightedGradePoints / totalCredits : 0,
    totalCredits
  };
}