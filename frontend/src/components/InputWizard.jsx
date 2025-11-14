import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Sparkles } from 'lucide-react';
import RoomForm from './forms/RoomForm';
import InstructorForm from './forms/InstructorForm';
import StudentGroupForm from './forms/StudentGroupForm';
import CourseForm from './forms/CourseForm';

const InputWizard = ({
  rooms,
  setRooms,
  instructors,
  setInstructors,
  studentGroups,
  setStudentGroups,
  courses,
  setCourses,
  onGenerate,
  isGenerating
}) => {
  const [activeTab, setActiveTab] = useState('rooms');

  const handleNext = () => {
    const tabs = ['rooms', 'instructors', 'groups', 'courses'];
    const currentIndex = tabs.indexOf(activeTab);
    if (currentIndex < tabs.length - 1) {
      setActiveTab(tabs[currentIndex + 1]);
    }
  };

  const handleBack = () => {
    const tabs = ['rooms', 'instructors', 'groups', 'courses'];
    const currentIndex = tabs.indexOf(activeTab);
    if (currentIndex > 0) {
      setActiveTab(tabs[currentIndex - 1]);
    }
  };

  return (
    <Card className="shadow-elegant border-border/50">
      <CardHeader className="bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 border-b border-border">
        <CardTitle className="text-xl font-semibold">Setup Wizard</CardTitle>
        <CardDescription>Configure rooms, instructors, student groups, and courses</CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="rooms" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Rooms
            </TabsTrigger>
            <TabsTrigger value="instructors" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Instructors
            </TabsTrigger>
            <TabsTrigger value="groups" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Student Groups
            </TabsTrigger>
            <TabsTrigger value="courses" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Courses
            </TabsTrigger>
          </TabsList>

          <TabsContent value="rooms" className="space-y-4">
            <RoomForm rooms={rooms} setRooms={setRooms} />
          </TabsContent>

          <TabsContent value="instructors" className="space-y-4">
            <InstructorForm instructors={instructors} setInstructors={setInstructors} />
          </TabsContent>

          <TabsContent value="groups" className="space-y-4">
            <StudentGroupForm studentGroups={studentGroups} setStudentGroups={setStudentGroups} />
          </TabsContent>

          <TabsContent value="courses" className="space-y-4">
            <CourseForm 
              courses={courses} 
              setCourses={setCourses} 
              instructors={instructors}
            />
          </TabsContent>
        </Tabs>

        {/* Navigation and Generate Buttons */}
        <div className="flex justify-between items-center mt-6 pt-6 border-t border-border">
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={activeTab === 'rooms'}
            >
              Back
            </Button>
            <Button
              variant="outline"
              onClick={handleNext}
              disabled={activeTab === 'courses'}
            >
              Next
            </Button>
          </div>
          
          <Button
            onClick={onGenerate}
            disabled={isGenerating}
            className="gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
          >
            <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
            {isGenerating ? 'Generating...' : 'Generate Timetable'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default InputWizard;
