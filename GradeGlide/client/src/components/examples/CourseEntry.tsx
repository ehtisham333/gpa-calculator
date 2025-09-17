import CourseEntry, { Course } from '../CourseEntry';
import { useState } from 'react';

export default function CourseEntryExample() {
  const [course, setCourse] = useState<Course>({
    id: '1',
    name: 'AP Chemistry',
    grade: 'A-',
    gradeFormat: 'letter',
    credits: 1.0,
    type: 'AP'
  });

  const handleUpdate = (updatedCourse: Course) => {
    setCourse(updatedCourse);
    console.log('Course updated:', updatedCourse);
  };

  const handleDelete = (id: string) => {
    console.log('Delete course:', id);
  };

  return (
    <div className="p-4">
      <CourseEntry 
        course={course}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
      />
    </div>
  );
}