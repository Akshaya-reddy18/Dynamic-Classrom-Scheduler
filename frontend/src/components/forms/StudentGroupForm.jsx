import React, { useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Trash2, Plus } from 'lucide-react';
import { toast } from 'sonner';

const StudentGroupForm = ({ studentGroups, setStudentGroups }) => {
  const [newGroup, setNewGroup] = useState({
    id: '',
    groupName: ''
  });

  const handleAdd = () => {
    if (!newGroup.groupName) {
      toast.error('Please enter group name');
      return;
    }
    
    const group = {
      ...newGroup,
      id: `group-${Date.now()}`
    };
    
    setStudentGroups([...studentGroups, group]);
    setNewGroup({ id: '', groupName: '' });
    toast.success('Student group added successfully');
  };

  const handleRemove = (id) => {
    setStudentGroups(studentGroups.filter(g => g.id !== id));
    toast.success('Student group removed');
  };

  return (
    <div className="space-y-6">
      {/* Add Student Group Form */}
      <div className="bg-muted/30 rounded-lg p-4 border border-border">
        <h3 className="font-semibold text-sm mb-4 text-foreground">Add New Student Group</h3>
        <div className="flex gap-4">
          <div className="flex-1 space-y-2">
            <Label htmlFor="group-name">Group Name</Label>
            <Input
              id="group-name"
              placeholder="e.g., CS-101-A"
              value={newGroup.groupName}
              onChange={(e) => setNewGroup({ ...newGroup, groupName: e.target.value })}
            />
          </div>
          
          <div className="flex items-end">
            <Button onClick={handleAdd} className="gap-2">
              <Plus className="w-4 h-4" />
              Add Group
            </Button>
          </div>
        </div>
      </div>

      {/* Student Groups List */}
      <div>
        <h3 className="font-semibold text-sm mb-3 text-foreground">Student Groups ({studentGroups.length})</h3>
        {studentGroups.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground text-sm border border-dashed border-border rounded-lg">
            No student groups added yet. Add your first group above.
          </div>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
            {studentGroups.map((group) => (
              <div
                key={group.id}
                className="flex items-center justify-between p-3 bg-card border border-border rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex-1">
                  <div className="font-medium text-foreground">{group.groupName}</div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemove(group.id)}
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

export default StudentGroupForm;
