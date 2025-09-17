import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Upload, FileText, FileSpreadsheet } from "lucide-react";
import { Semester } from './SemesterManager';

interface ExportToolsProps {
  semesters: Semester[];
  overallGpa: number;
  overallWeightedGpa: number;
  totalCredits: number;
}

export default function ExportTools({ semesters, overallGpa, overallWeightedGpa, totalCredits }: ExportToolsProps) {
  const exportToPDF = () => {
    // Todo: Implement PDF export functionality
    console.log('Exporting to PDF...');
    alert('PDF export functionality coming soon!');
  };

  const exportToCSV = () => {
    // Todo: Implement CSV export functionality
    console.log('Exporting to CSV...');
    
    let csvContent = "Course Name,Grade,Credits,Type,Semester\n";
    
    semesters.forEach(semester => {
      semester.courses.forEach(course => {
        if (course.name && course.grade) {
          csvContent += `"${course.name}","${course.grade}",${course.credits},"${course.type}","${semester.name}"\n`;
        }
      });
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gpa_report.csv';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  const exportData = () => {
    // Todo: Export all calculator data as JSON
    const data = {
      semesters,
      overallGpa,
      overallWeightedGpa,
      totalCredits,
      exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gpa_data.json';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  const importData = () => {
    // Todo: Implement data import functionality
    console.log('Importing data...');
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const data = JSON.parse(e.target?.result as string);
            console.log('Imported data:', data);
            alert('Import functionality coming soon!');
          } catch (error) {
            alert('Invalid file format');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="w-5 h-5 text-brand-blue" />
          Export & Import Tools
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Save your GPA data or generate reports for college applications
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Button
            data-testid="button-export-pdf"
            onClick={exportToPDF}
            variant="outline"
            className="flex flex-col gap-2 h-auto p-4 hover-elevate"
          >
            <FileText className="w-6 h-6" />
            <span className="text-xs">Export PDF</span>
          </Button>
          
          <Button
            data-testid="button-export-csv"
            onClick={exportToCSV}
            variant="outline"
            className="flex flex-col gap-2 h-auto p-4 hover-elevate"
          >
            <FileSpreadsheet className="w-6 h-6" />
            <span className="text-xs">Export CSV</span>
          </Button>
          
          <Button
            data-testid="button-export-data"
            onClick={exportData}
            variant="outline"
            className="flex flex-col gap-2 h-auto p-4 hover-elevate"
          >
            <Download className="w-6 h-6" />
            <span className="text-xs">Save Data</span>
          </Button>
          
          <Button
            data-testid="button-import-data"
            onClick={importData}
            variant="outline"
            className="flex flex-col gap-2 h-auto p-4 hover-elevate"
          >
            <Upload className="w-6 h-6" />
            <span className="text-xs">Import Data</span>
          </Button>
        </div>
        
        <div className="mt-6 p-4 bg-muted rounded-md">
          <h4 className="font-semibold text-foreground mb-2">Quick Summary</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Semesters: </span>
              <span className="font-semibold">{semesters.length}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Total Courses: </span>
              <span className="font-semibold">{semesters.reduce((total, sem) => total + sem.courses.length, 0)}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Unweighted GPA: </span>
              <span className="font-semibold">{overallGpa.toFixed(2)}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Weighted GPA: </span>
              <span className="font-semibold">{overallWeightedGpa.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}