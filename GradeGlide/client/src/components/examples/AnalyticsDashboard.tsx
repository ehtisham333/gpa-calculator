import AnalyticsDashboard from '../AnalyticsDashboard';
import { Semester } from '../SemesterManager';

export default function AnalyticsDashboardExample() {
  // Todo: Replace with real data
  const mockSemesters: Semester[] = [
    {
      id: 'sem1',
      name: 'Fall 2023',
      courses: [
        { id: '1', name: 'AP Chemistry', grade: 'A-', gradeFormat: 'letter', credits: 1.0, type: 'AP' },
        { id: '2', name: 'Honors English', grade: 'B+', gradeFormat: 'letter', credits: 1.0, type: 'Honors' },
        { id: '3', name: 'Regular Math', grade: 'A', gradeFormat: 'letter', credits: 1.0, type: 'Regular' },
      ],
      gpa: 3.5,
      weightedGpa: 4.0,
      totalCredits: 3.0
    },
    {
      id: 'sem2',
      name: 'Spring 2024',
      courses: [
        { id: '4', name: 'AP Physics', grade: 'A', gradeFormat: 'letter', credits: 1.0, type: 'AP' },
        { id: '5', name: 'Honors History', grade: 'A-', gradeFormat: 'letter', credits: 1.0, type: 'Honors' },
        { id: '6', name: 'Regular PE', grade: 'A+', gradeFormat: 'letter', credits: 0.5, type: 'Regular' },
      ],
      gpa: 3.8,
      weightedGpa: 4.2,
      totalCredits: 2.5
    }
  ];

  return (
    <div className="p-4">
      <AnalyticsDashboard 
        semesters={mockSemesters}
        overallGpa={3.65}
        overallWeightedGpa={4.1}
        totalCredits={5.5}
      />
    </div>
  );
}