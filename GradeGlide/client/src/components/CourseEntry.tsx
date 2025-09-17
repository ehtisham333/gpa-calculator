import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2 } from "lucide-react";

export interface Course {
  id: string;
  name: string;
  grade: string;
  percentage?: number; // For percentage-based grades
  gradeFormat: 'letter' | 'percentage';
  credits: number;
  type: string;
}

interface CourseEntryProps {
  course: Course;
  onUpdate: (course: Course) => void;
  onDelete: (id: string) => void;
}

const GRADES = [
  { value: "A+", label: "A+ (97-100%)", points: 4.3 },
  { value: "A", label: "A (93-96%)", points: 4.0 },
  { value: "A-", label: "A- (90-92%)", points: 3.7 },
  { value: "B+", label: "B+ (87-89%)", points: 3.3 },
  { value: "B", label: "B (83-86%)", points: 3.0 },
  { value: "B-", label: "B- (80-82%)", points: 2.7 },
  { value: "C+", label: "C+ (77-79%)", points: 2.3 },
  { value: "C", label: "C (73-76%)", points: 2.0 },
  { value: "C-", label: "C- (70-72%)", points: 1.7 },
  { value: "D+", label: "D+ (67-69%)", points: 1.3 },
  { value: "D", label: "D (65-66%)", points: 1.0 },
  { value: "D-", label: "D- (60-64%)", points: 0.7 },
  { value: "F", label: "F (0-59%)", points: 0.0 }
];

// Percentage to GPA conversion using exact formulas from top competitors
function percentageToGPA(percentage: number): number {
  if (percentage >= 97) return 4.3; // A+
  if (percentage >= 93) return 4.0; // A
  if (percentage >= 90) return 3.7; // A-
  if (percentage >= 87) return 3.3; // B+
  if (percentage >= 83) return 3.0; // B
  if (percentage >= 80) return 2.7; // B-
  if (percentage >= 77) return 2.3; // C+
  if (percentage >= 73) return 2.0; // C
  if (percentage >= 70) return 1.7; // C-
  if (percentage >= 67) return 1.3; // D+
  if (percentage >= 65) return 1.0; // D
  if (percentage >= 60) return 0.7; // D-
  return 0.0; // F
}

function percentageToLetterGrade(percentage: number): string {
  if (percentage >= 97) return "A+";
  if (percentage >= 93) return "A";
  if (percentage >= 90) return "A-";
  if (percentage >= 87) return "B+";
  if (percentage >= 83) return "B";
  if (percentage >= 80) return "B-";
  if (percentage >= 77) return "C+";
  if (percentage >= 73) return "C";
  if (percentage >= 70) return "C-";
  if (percentage >= 67) return "D+";
  if (percentage >= 65) return "D";
  if (percentage >= 60) return "D-";
  return "F";
}

const COURSE_TYPES = [
  { value: "Regular", label: "Regular", multiplier: 1.0 },
  { value: "Honors", label: "Honors", multiplier: 1.5 },
  { value: "AP", label: "AP (Advanced Placement)", multiplier: 2.0 },
  { value: "IB", label: "IB (International Baccalaureate)", multiplier: 2.0 },
  { value: "College", label: "College/Dual Enrollment", multiplier: 2.0 },
];

const CREDIT_OPTIONS = [0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 2.0, 3.0, 4.0, 5.0];

export default function CourseEntry({ course, onUpdate, onDelete }: CourseEntryProps) {
  const handlePercentageChange = (percentageStr: string) => {
    const percentage = parseFloat(percentageStr);
    if (isNaN(percentage) || percentage < 0 || percentage > 100) {
      onUpdate({ ...course, percentage: undefined, grade: "" });
      return;
    }
    
    const letterGrade = percentageToLetterGrade(percentage);
    onUpdate({ 
      ...course, 
      percentage, 
      grade: letterGrade,
      gradeFormat: 'percentage' 
    });
  };

  const handleLetterGradeChange = (letterGrade: string) => {
    onUpdate({ 
      ...course, 
      grade: letterGrade, 
      percentage: undefined,
      gradeFormat: 'letter' 
    });
  };

  const handleGradeFormatChange = (format: 'letter' | 'percentage') => {
    if (format === 'percentage') {
      onUpdate({ 
        ...course, 
        gradeFormat: format, 
        percentage: course.percentage || 85,
        grade: percentageToLetterGrade(course.percentage || 85)
      });
    } else {
      onUpdate({ 
        ...course, 
        gradeFormat: format, 
        percentage: undefined 
      });
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 p-4 bg-card border border-card-border rounded-md">
      <div>
        <label className="text-sm font-medium text-foreground mb-2 block">Course Name</label>
        <Input
          data-testid={`input-course-name-${course.id}`}
          value={course.name}
          onChange={(e) => onUpdate({ ...course, name: e.target.value })}
          placeholder="e.g., AP Chemistry"
          className="w-full"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-foreground mb-2 block">Grade Format</label>
        <Select 
          value={course.gradeFormat || 'letter'} 
          onValueChange={handleGradeFormatChange}
        >
          <SelectTrigger data-testid={`select-format-${course.id}`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="letter">Letter Grade</SelectItem>
            <SelectItem value="percentage">Percentage</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div>
        <label className="text-sm font-medium text-foreground mb-2 block">
          Grade {course.gradeFormat === 'percentage' && course.percentage ? `(${course.grade})` : ''}
        </label>
        {course.gradeFormat === 'percentage' ? (
          <Input
            data-testid={`input-percentage-${course.id}`}
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={course.percentage || ''}
            onChange={(e) => handlePercentageChange(e.target.value)}
            placeholder="e.g., 92.5"
            className="w-full"
          />
        ) : (
          <Select value={course.grade} onValueChange={handleLetterGradeChange}>
            <SelectTrigger data-testid={`select-grade-${course.id}`}>
              <SelectValue placeholder="Select grade" />
            </SelectTrigger>
            <SelectContent>
              {GRADES.map((grade) => (
                <SelectItem key={grade.value} value={grade.value}>
                  {grade.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>
      
      <div>
        <label className="text-sm font-medium text-foreground mb-2 block">Credits</label>
        <Select value={course.credits.toString()} onValueChange={(value) => onUpdate({ ...course, credits: parseFloat(value) })}>
          <SelectTrigger data-testid={`select-credits-${course.id}`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CREDIT_OPTIONS.map((credit) => (
              <SelectItem key={credit} value={credit.toString()}>
                {credit} {credit === 1 ? 'Credit' : 'Credits'}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div>
        <label className="text-sm font-medium text-foreground mb-2 block">Course Type</label>
        <Select value={course.type} onValueChange={(value) => onUpdate({ ...course, type: value })}>
          <SelectTrigger data-testid={`select-type-${course.id}`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {COURSE_TYPES.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div className="flex items-end">
        <Button
          data-testid={`button-delete-${course.id}`}
          variant="outline"
          size="icon"
          onClick={() => onDelete(course.id)}
          className="hover-elevate"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}