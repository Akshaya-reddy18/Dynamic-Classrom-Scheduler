import React, { useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Trash2, Plus } from 'lucide-react';
import { toast } from 'sonner';

const CourseForm = ({ courses, setCourses, instructors }) => {
  const [newCourse, setNewCourse] = useState({
    id: '',
    title: '',
    instructorId: '',
    hoursPerWeek: '',
    roomTypePreference: 'lecture'
  });

  const handleAdd = () => {
    if (!newCourse.title || !newCourse.instructorId || !newCourse.hoursPerWeek) {
      toast.error('Please fill all course fields');
      return;
    }
    
    if (instructors.length === 0) {
      toast.error('Please add instructors first');
      return;
    }
    
    const course = {
      ...newCourse,
      id: `course-${Date.now()}`,
      hoursPerWeek: parseInt(newCourse.hoursPerWeek)
    };
    
    setCourses([...courses, course]);
    setNewCourse({
      id: '',
      title: '',
      instructorId: '',
      hoursPerWeek: '',
      roomTypePreference: 'lecture'
    });
    toast.success('Course added successfully');
  };

  const handleRemove = (id) => {
    setCourses(courses.filter(c => c.id !== id));
    toast.success('Course removed');
  };

  return (
    <div className="space-y-6">
      {/* Add Course Form */}
      <div className="bg-muted/30 rounded-lg p-4 border border-border">
        <h3 className="font-semibold text-sm mb-4 text-foreground">Add New Course</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="course-title">Course Title</Label>
            <Input
              id="course-title"
              placeholder="e.g., Introduction to Programming"
              value={newCourse.title}
              onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="course-instructor">Instructor</Label>
            <Select 
              value={newCourse.instructorId} 
              onValueChange={(value) => setNewCourse({ ...newCourse, instructorId: value })}
            >
              <SelectTrigger id="course-instructor">
                <SelectValue placeholder="Select instructor" />
              </SelectTrigger>
              <SelectContent>
                {instructors.length === 0 ? (
                  <SelectItem value="none" disabled>No instructors available</SelectItem>
                ) : (
                  instructors.map(instructor => (
                    <SelectItem key={instructor.id} value={instructor.id}>
                      {instructor.name}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="course-hours">Hours per Week</Label>
            <Input
              id="course-hours"
              type="number"
              placeholder="e.g., 3"
              value={newCourse.hoursPerWeek}
              onChange={(e) => setNewCourse({ ...newCourse, hoursPerWeek: e.target.value })}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="course-room-type">Room Type Preference</Label>
            <Select 
              value={newCourse.roomTypePreference} 
              onValueChange={(value) => setNewCourse({ ...newCourse, roomTypePreference: value })}
            >
              <SelectTrigger id="course-room-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="lecture">Lecture</SelectItem>
                <SelectItem value="lab">Lab</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <Button onClick={handleAdd} className="w-full mt-4 gap-2">
          <Plus className="w-4 h-4" />
          Add Course
        </Button>
      </div>

      {/* Courses List */}
      <div>
        <h3 className="font-semibold text-sm mb-3 text-foreground">Courses ({courses.length})</h3>
        {courses.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground text-sm border border-dashed border-border rounded-lg">
            No courses added yet. Add your first course above.
          </div>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
            {courses.map((course) => {
              const instructor = instructors.find(i => i.id === course.instructorId);
              return (
                <div
                  key={course.id}
                  className="flex items-center justify-between p-3 bg-card border border-border rounded-lg hover:shadow-md transition-shadow"
                >
                  <div className="flex-1">
                    <div className="font-medium text-foreground">{course.title}</div>
                    <div className="text-sm text-muted-foreground">
                      Instructor: {instructor?.name || 'Unknown'} • Hours: {course.hoursPerWeek}/week • Room: {course.roomTypePreference}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemove(course.id)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseForm;
