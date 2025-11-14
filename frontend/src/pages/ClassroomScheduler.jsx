import React, { useState } from 'react';
import { Calendar, Users, BookOpen, DoorOpen, Download, RefreshCw, AlertCircle, CheckCircle2 } from 'lucide-react';
import InputWizard from '../components/InputWizard';
import TimetableGrid from '../components/TimetableGrid';
import { generateSchedule } from '../utils/scheduler';
import { Button } from '../components/ui/button';
import { Alert, AlertDescription } from '../components/ui/alert';
import { toast } from 'sonner';
import { Toaster } from '../components/ui/sonner';

const ClassroomScheduler = () => {
  const [rooms, setRooms] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [studentGroups, setStudentGroups] = useState([]);
  const [courses, setCourses] = useState([]);
  const [schedule, setSchedule] = useState(null);
  const [conflicts, setConflicts] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    // Validation
    if (rooms.length === 0) {
      toast.error('Please add at least one room');
      return;
    }
    if (instructors.length === 0) {
      toast.error('Please add at least one instructor');
      return;
    }
    if (courses.length === 0) {
      toast.error('Please add at least one course');
      return;
    }

    setIsGenerating(true);
    toast.info('Generating schedule...');

    // Simulate async operation for better UX
    setTimeout(() => {
      try {
        const result = generateSchedule(courses, rooms, instructors);
        setSchedule(result.schedule);
        setConflicts(result.conflicts);
        
        if (result.conflicts.length === 0) {
          toast.success('Schedule generated successfully with no conflicts!');
        } else {
          toast.warning(`Schedule generated with ${result.conflicts.length} conflict(s)`);
        }
      } catch (error) {
        toast.error('Failed to generate schedule. Please check your inputs.');
        console.error('Schedule generation error:', error);
      } finally {
        setIsGenerating(false);
      }
    }, 800);
  };

  const handleRegenerate = () => {
    if (schedule) {
      handleGenerate();
    }
  };

  const handleExportCSV = () => {
    if (!schedule || schedule.length === 0) {
      toast.error('No schedule to export');
      return;
    }

    // Create CSV content
    const headers = ['Course ID', 'Course Title', 'Instructor', 'Room', 'Day', 'Hour'];
    const rows = schedule.map(session => [
      session.courseId,
      session.courseTitle,
      session.instructorName,
      session.roomName,
      session.day,
      session.hour
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    // Create and download blob
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `timetable_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success('Schedule exported successfully!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Toaster position="top-right" richColors />
      
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Dynamic Classroom Scheduler</h1>
                <p className="text-sm text-muted-foreground">Constraint-based timetable generator</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {schedule && (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleRegenerate}
                    disabled={isGenerating}
                    className="gap-2"
                  >
                    <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                    Regenerate
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={handleExportCSV}
                    className="gap-2 bg-primary hover:bg-primary-hover"
                  >
                    <Download className="w-4 h-4" />
                    Export CSV
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Rooms</p>
                <p className="text-2xl font-bold text-foreground">{rooms.length}</p>
              </div>
              <div className="p-3 bg-primary/10 rounded-full">
                <DoorOpen className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>
          
          <div className="bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Instructors</p>
                <p className="text-2xl font-bold text-foreground">{instructors.length}</p>
              </div>
              <div className="p-3 bg-accent/10 rounded-full">
                <Users className="w-6 h-6 text-accent" />
              </div>
            </div>
          </div>
          
          <div className="bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Courses</p>
                <p className="text-2xl font-bold text-foreground">{courses.length}</p>
              </div>
              <div className="p-3 bg-success/10 rounded-full">
                <BookOpen className="w-6 h-6 text-success" />
              </div>
            </div>
          </div>
          
          <div className="bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Conflicts</p>
                <p className="text-2xl font-bold text-foreground">{conflicts.length}</p>
              </div>
              <div className={`p-3 rounded-full ${conflicts.length === 0 ? 'bg-success/10' : 'bg-destructive/10'}`}>
                {conflicts.length === 0 ? (
                  <CheckCircle2 className="w-6 h-6 text-success" />
                ) : (
                  <AlertCircle className="w-6 h-6 text-destructive" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Conflict Alert */}
        {schedule && conflicts.length > 0 && (
          <Alert className="mb-6 border-destructive/50 bg-destructive/10">
            <AlertCircle className="h-4 w-4 text-destructive" />
            <AlertDescription className="text-destructive">
              Found {conflicts.length} scheduling conflict(s). Conflicting sessions are highlighted in red in the timetable.
            </AlertDescription>
          </Alert>
        )}

        {/* Input Wizard */}
        <InputWizard
          rooms={rooms}
          setRooms={setRooms}
          instructors={instructors}
          setInstructors={setInstructors}
          studentGroups={studentGroups}
          setStudentGroups={setStudentGroups}
          courses={courses}
          setCourses={setCourses}
          onGenerate={handleGenerate}
          isGenerating={isGenerating}
        />

        {/* Timetable Grid */}
        {schedule && schedule.length > 0 && (
          <div className="mt-8">
            <TimetableGrid schedule={schedule} conflicts={conflicts} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 backdrop-blur-sm mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-muted-foreground">
            Dynamic Classroom Scheduler • Constraint-based algorithm with greedy placement and local search optimization
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ClassroomScheduler;
