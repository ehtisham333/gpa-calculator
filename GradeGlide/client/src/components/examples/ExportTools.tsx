import ExportTools from '../ExportTools';
import { Semester } from '../SemesterManager';

export default function ExportToolsExample() {
  // Todo: Replace with real data
  const mockSemesters: Semester[] = [
    {
      id: 'sem1',
      name: 'Fall 2024',
      courses: [
        { id: '1', name: 'AP Chemistry', grade: 'A-', gradeFormat: 'letter', credits: 1.0, type: 'AP' },
        { id: '2', name: 'Honors English', grade: 'B+', gradeFormat: 'letter', credits: 1.0, type: 'Honors' },
      ],
      gpa: 3.5,
      weightedGpa: 4.0,
      totalCredits: 2.0
    }
  ];

  return (
    <div className="p-4">
      <ExportTools 
        semesters={mockSemesters}
        overallGpa={3.45}
        overallWeightedGpa={3.78}
        totalCredits={24.0}
      />
    </div>
  );
}