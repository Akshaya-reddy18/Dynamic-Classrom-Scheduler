import React, { useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Trash2, Plus } from 'lucide-react';
import { toast } from 'sonner';

const RoomForm = ({ rooms, setRooms }) => {
  const [newRoom, setNewRoom] = useState({
    id: '',
    name: '',
    capacity: '',
    type: 'lecture'
  });

  const handleAdd = () => {
    if (!newRoom.name || !newRoom.capacity) {
      toast.error('Please fill all room fields');
      return;
    }
    
    const room = {
      ...newRoom,
      id: `room-${Date.now()}`,
      capacity: parseInt(newRoom.capacity)
    };
    
    setRooms([...rooms, room]);
    setNewRoom({ id: '', name: '', capacity: '', type: 'lecture' });
    toast.success('Room added successfully');
  };

  const handleRemove = (id) => {
    setRooms(rooms.filter(r => r.id !== id));
    toast.success('Room removed');
  };

  return (
    <div className="space-y-6">
      {/* Add Room Form */}
      <div className="bg-muted/30 rounded-lg p-4 border border-border">
        <h3 className="font-semibold text-sm mb-4 text-foreground">Add New Room</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label htmlFor="room-name">Room Name</Label>
            <Input
              id="room-name"
              placeholder="e.g., Room 101"
              value={newRoom.name}
              onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="room-capacity">Capacity</Label>
            <Input
              id="room-capacity"
              type="number"
              placeholder="e.g., 30"
              value={newRoom.capacity}
              onChange={(e) => setNewRoom({ ...newRoom, capacity: e.target.value })}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="room-type">Type</Label>
            <Select value={newRoom.type} onValueChange={(value) => setNewRoom({ ...newRoom, type: value })}>
              <SelectTrigger id="room-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="lecture">Lecture</SelectItem>
                <SelectItem value="lab">Lab</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-end">
            <Button onClick={handleAdd} className="w-full gap-2">
              <Plus className="w-4 h-4" />
              Add Room
            </Button>
          </div>
        </div>
      </div>

      {/* Rooms List */}
      <div>
        <h3 className="font-semibold text-sm mb-3 text-foreground">Rooms ({rooms.length})</h3>
        {rooms.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground text-sm border border-dashed border-border rounded-lg">
            No rooms added yet. Add your first room above.
          </div>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
            {rooms.map((room) => (
              <div
                key={room.id}
                className="flex items-center justify-between p-3 bg-card border border-border rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex-1">
                  <div className="font-medium text-foreground">{room.name}</div>
                  <div className="text-sm text-muted-foreground">
                    Capacity: {room.capacity} • Type: {room.type}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemove(room.id)}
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

export default RoomForm;
