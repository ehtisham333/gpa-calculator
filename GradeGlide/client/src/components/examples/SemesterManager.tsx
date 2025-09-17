import SemesterManager, { Semester } from '../SemesterManager';
import { Course } from '../CourseEntry';
import { useState } from 'react';

export default function SemesterManagerExample() {
  const [semester, setSemester] = useState<Semester>({
    id: 'sem1',
    name: 'Fall 2024',
    courses: [
      {
        id: 'course1',
        name: 'AP Chemistry',
        grade: 'A-',
        gradeFormat: 'letter',
        credits: 1.0,
        type: 'AP'
      },
      {
        id: 'course2',
        name: 'Honors English',
        grade: 'B+',
        gradeFormat: 'letter',
        credits: 1.0,
        type: 'Honors'
      }
    ],
    gpa: 3.5,
    weightedGpa: 4.0,
    totalCredits: 2.0
  });

  const handleUpdateSemester = (updatedSemester: Semester) => {
    setSemester(updatedSemester);
    console.log('Semester updated:', updatedSemester);
  };

  const handleDeleteCourse = (semesterId: string, courseId: string) => {
    const updatedCourses = semester.courses.filter(course => course.id !== courseId);
    setSemester({ ...semester, courses: updatedCourses });
    console.log('Course deleted:', courseId);
  };

  const handleAddCourse = (semesterId: string) => {
    const newCourse: Course = {
      id: 'course_' + Date.now(),
      name: '',
      grade: '',
      gradeFormat: 'letter',
      credits: 1.0,
      type: 'Regular'
    };
    setSemester({ 
      ...semester, 
      courses: [...semester.courses, newCourse] 
    });
    console.log('Course added to semester:', semesterId);
  };

  return (
    <div className="p-4">
      <SemesterManager 
        semester={semester}
        onUpdateSemester={handleUpdateSemester}
        onDeleteCourse={handleDeleteCourse}
        onAddCourse={handleAddCourse}
      />
    </div>
  );
}