import React, { useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Checkbox } from '../ui/checkbox';
import { Trash2, Plus } from 'lucide-react';
import { toast } from 'sonner';

const InstructorForm = ({ instructors, setInstructors }) => {
  const [newInstructor, setNewInstructor] = useState({
    id: '',
    name: '',
    availability: {
      Monday: true,
      Tuesday: true,
      Wednesday: true,
      Thursday: true,
      Friday: true
    }
  });

  const handleAdd = () => {
    if (!newInstructor.name) {
      toast.error('Please enter instructor name');
      return;
    }
    
    const instructor = {
      ...newInstructor,
      id: `instructor-${Date.now()}`
    };
    
    setInstructors([...instructors, instructor]);
    setNewInstructor({
      id: '',
      name: '',
      availability: {
        Monday: true,
        Tuesday: true,
        Wednesday: true,
        Thursday: true,
        Friday: true
      }
    });
    toast.success('Instructor added successfully');
  };

  const handleRemove = (id) => {
    setInstructors(instructors.filter(i => i.id !== id));
    toast.success('Instructor removed');
  };

  const handleAvailabilityChange = (day, checked) => {
    setNewInstructor({
      ...newInstructor,
      availability: {
        ...newInstructor.availability,
        [day]: checked
      }
    });
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  return (
    <div className="space-y-6">
      {/* Add Instructor Form */}
      <div className="bg-muted/30 rounded-lg p-4 border border-border">
        <h3 className="font-semibold text-sm mb-4 text-foreground">Add New Instructor</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="instructor-name">Instructor Name</Label>
            <Input
              id="instructor-name"
              placeholder="e.g., Dr. John Smith"
              value={newInstructor.name}
              onChange={(e) => setNewInstructor({ ...newInstructor, name: e.target.value })}
            />
          </div>
          
          <div className="space-y-2">
            <Label>Availability</Label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {days.map(day => (
                <div key={day} className="flex items-center space-x-2">
                  <Checkbox
                    id={`avail-${day}`}
                    checked={newInstructor.availability[day]}
                    onCheckedChange={(checked) => handleAvailabilityChange(day, checked)}
                  />
                  <label
                    htmlFor={`avail-${day}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {day.substring(0, 3)}
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          <Button onClick={handleAdd} className="w-full gap-2">
            <Plus className="w-4 h-4" />
            Add Instructor
          </Button>
        </div>
      </div>

      {/* Instructors List */}
      <div>
        <h3 className="font-semibold text-sm mb-3 text-foreground">Instructors ({instructors.length})</h3>
        {instructors.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground text-sm border border-dashed border-border rounded-lg">
            No instructors added yet. Add your first instructor above.
          </div>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
            {instructors.map((instructor) => (
              <div
                key={instructor.id}
                className="flex items-center justify-between p-3 bg-card border border-border rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex-1">
                  <div className="font-medium text-foreground">{instructor.name}</div>
                  <div className="text-sm text-muted-foreground">
                    Available: {Object.entries(instructor.availability)
                      .filter(([_, available]) => available)
                      .map(([day, _]) => day.substring(0, 3))
                      .join(', ')}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemove(instructor.id)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InstructorForm;
