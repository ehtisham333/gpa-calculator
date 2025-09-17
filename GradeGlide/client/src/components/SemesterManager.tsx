import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, BookOpen, Calendar } from "lucide-react";
import CourseEntry, { Course } from './CourseEntry';
import { useState } from 'react';

export interface Semester {
  id: string;
  name: string;
  courses: Course[];
  gpa: number;
  weightedGpa: number;
  totalCredits: number;
}

interface SemesterManagerProps {
  semester: Semester;
  onUpdateSemester: (semester: Semester) => void;
  onDeleteCourse: (semesterId: string, courseId: string) => void;
  onAddCourse: (semesterId: string) => void;
}

function generateCourseId(): string {
  return 'course_' + Math.random().toString(36).substr(2, 9);
}

export default function SemesterManager({ 
  semester, 
  onUpdateSemester, 
  onDeleteCourse, 
  onAddCourse 
}: SemesterManagerProps) {
  const [isEditingName, setIsEditingName] = useState(false);
  
  const handleCourseUpdate = (updatedCourse: Course) => {
    const updatedCourses = semester.courses.map(course => 
      course.id === updatedCourse.id ? updatedCourse : course
    );
    
    // Recalculate GPA and credits
    const gpaData = calculateSemesterGPA(updatedCourses);
    
    onUpdateSemester({
      ...semester,
      courses: updatedCourses,
      ...gpaData
    });
  };

  const handleSemesterNameChange = (name: string) => {
    onUpdateSemester({ ...semester, name });
  };

  const addNewCourse = () => {
    onAddCourse(semester.id);
  };

  return (
    <Card className="mb-6">
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <Calendar className="w-5 h-5 text-brand-blue" />
          {isEditingName ? (
            <Input
              data-testid={`input-semester-name-${semester.id}`}
              value={semester.name}
              onChange={(e) => handleSemesterNameChange(e.target.value)}
              onBlur={() => setIsEditingName(false)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setIsEditingName(false);
              }}
              className="text-lg font-semibold max-w-xs"
              autoFocus
            />
          ) : (
            <CardTitle 
              className="text-lg cursor-pointer hover:text-brand-blue transition-colors"
              onClick={() => setIsEditingName(true)}
              data-testid={`text-semester-title-${semester.id}`}
            >
              {semester.name || 'Click to add semester name'}
            </CardTitle>
          )}
        </div>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="text-center">
            <div className="font-semibold text-foreground">{semester.gpa.toFixed(2)}</div>
            <div>Unweighted</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-foreground">{semester.weightedGpa.toFixed(2)}</div>
            <div>Weighted</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-foreground">{semester.totalCredits.toFixed(1)}</div>
            <div>Credits</div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          {semester.courses.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">No courses added yet</p>
              <p className="text-sm">Click "Add Course" to get started</p>
            </div>
          ) : (
            semester.courses.map((course) => (
              <CourseEntry
                key={course.id}
                course={course}
                onUpdate={handleCourseUpdate}
                onDelete={(courseId) => onDeleteCourse(semester.id, courseId)}
              />
            ))
          )}
          
          <Button
            data-testid={`button-add-course-${semester.id}`}
            onClick={addNewCourse}
            variant="outline"
            className="w-full hover-elevate"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Course
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Helper function to calculate GPA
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