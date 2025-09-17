import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, GraduationCap, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { useState, useMemo } from 'react';

// Todo: Replace with real college data from API
const COLLEGE_DATA = [
  { name: "Harvard University", minGpa: 3.9, avgGpa: 4.0, type: "Ivy League", state: "MA" },
  { name: "Stanford University", minGpa: 3.9, avgGpa: 3.95, type: "Private", state: "CA" },
  { name: "MIT", minGpa: 3.9, avgGpa: 3.98, type: "Private", state: "MA" },
  { name: "UC Berkeley", minGpa: 3.7, avgGpa: 3.89, type: "Public", state: "CA" },
  { name: "UCLA", minGpa: 3.7, avgGpa: 3.88, type: "Public", state: "CA" },
  { name: "University of Michigan", minGpa: 3.6, avgGpa: 3.82, type: "Public", state: "MI" },
  { name: "Georgia Tech", minGpa: 3.5, avgGpa: 3.75, type: "Public", state: "GA" },
  { name: "Penn State", minGpa: 3.2, avgGpa: 3.55, type: "Public", state: "PA" },
  { name: "Arizona State University", minGpa: 2.8, avgGpa: 3.4, type: "Public", state: "AZ" },
  { name: "University of Phoenix", minGpa: 2.5, avgGpa: 3.0, type: "Private", state: "AZ" },
];

interface CollegeRequirementsProps {
  currentGpa: number;
  weightedGpa: number;
}

export default function CollegeRequirements({ currentGpa, weightedGpa }: CollegeRequirementsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredColleges = useMemo(() => {
    return COLLEGE_DATA.filter(college => 
      college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      college.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
      college.type.toLowerCase().includes(searchTerm.toLowerCase())
    ).sort((a, b) => b.minGpa - a.minGpa);
  }, [searchTerm]);

  const getAdmissionStatus = (college: any) => {
    const gpa = Math.max(currentGpa, weightedGpa); // Use higher GPA
    if (gpa >= college.avgGpa) return { status: 'strong', icon: CheckCircle, color: 'text-gpa-excellent' };
    if (gpa >= college.minGpa) return { status: 'competitive', icon: AlertCircle, color: 'text-gpa-average' };
    return { status: 'reach', icon: XCircle, color: 'text-gpa-poor' };
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Ivy League': return 'bg-purple-100 text-purple-800';
      case 'Private': return 'bg-blue-100 text-blue-800';
      case 'Public': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-brand-blue" />
          College Admission Requirements
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          See how your GPA matches up with college requirements
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            data-testid="input-college-search"
            placeholder="Search colleges by name, state, or type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredColleges.map((college, index) => {
            const admission = getAdmissionStatus(college);
            const Icon = admission.icon;
            
            return (
              <div key={index} className="flex items-center justify-between p-4 bg-card border border-card-border rounded-md hover-elevate">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-semibold text-foreground">{college.name}</h4>
                    <Badge className={getTypeColor(college.type)} variant="secondary">
                      {college.type}
                    </Badge>
                    <Badge variant="outline">{college.state}</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Min GPA: <span className="font-medium">{college.minGpa.toFixed(1)}</span> | 
                    Avg GPA: <span className="font-medium">{college.avgGpa.toFixed(2)}</span>
                  </div>
                </div>
                
                <div className={`flex items-center gap-2 ${admission.color}`}>
                  <Icon className="w-5 h-5" />
                  <div className="text-right">
                    <div className="font-semibold capitalize">{admission.status}</div>
                    <div className="text-xs text-muted-foreground">
                      {admission.status === 'strong' ? 'Good Match' : 
                       admission.status === 'competitive' ? 'Possible' : 'Reach School'}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {filteredColleges.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No colleges found matching your search.</p>
          </div>
        )}
        
        <div className="mt-6 p-4 bg-muted rounded-md">
          <h4 className="font-semibold text-foreground mb-2">Your Current Status</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Unweighted GPA: </span>
              <span className="font-semibold">{currentGpa.toFixed(2)}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Weighted GPA: </span>
              <span className="font-semibold">{weightedGpa.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}