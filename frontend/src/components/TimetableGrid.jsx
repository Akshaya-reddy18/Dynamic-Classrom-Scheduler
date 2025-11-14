import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Clock } from 'lucide-react';

const TimetableGrid = ({ schedule, conflicts }) => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const hours = ['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];
  
  const dayClasses = {
    'Monday': 'day-monday',
    'Tuesday': 'day-tuesday',
    'Wednesday': 'day-wednesday',
    'Thursday': 'day-thursday',
    'Friday': 'day-friday'
  };

  // Create a map for quick lookup of sessions
  const scheduleMap = {};
  schedule.forEach(session => {
    const key = `${session.day}-${session.hour}`;
    if (!scheduleMap[key]) {
      scheduleMap[key] = [];
    }
    scheduleMap[key].push(session);
  });

  // Create a set of conflict keys for quick lookup
  const conflictKeys = new Set(
    conflicts.map(conflict => `${conflict.day}-${conflict.hour}`)
  );

  const isConflict = (day, hour) => {
    return conflictKeys.has(`${day}-${hour}`);
  };

  return (
    <Card className="shadow-elegant border-border/50">
      <CardHeader className="bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 border-b border-border">
        <CardTitle className="text-xl font-semibold">Weekly Timetable</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full border-collapse">
            {/* Sticky Header */}
            <thead className="sticky-header bg-card border-b-2 border-border">
              <tr>
                <th className="min-w-[100px] p-3 text-left font-semibold text-sm text-muted-foreground border-r border-border bg-muted/50">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Time
                  </div>
                </th>
                {days.map(day => (
                  <th
                    key={day}
                    className="min-w-[200px] p-3 text-center font-semibold text-sm border-r border-border last:border-r-0"
                  >
                    <div className={`inline-block px-3 py-1 rounded-md ${dayClasses[day]}`}>
                      {day}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            
            {/* Body */}
            <tbody>
              {hours.map((hour, hourIndex) => (
                <tr key={hour} className="border-b border-border hover:bg-muted/30 transition-colors">
                  <td className="p-3 font-medium text-sm text-muted-foreground border-r border-border bg-muted/20">
                    {hour}
                  </td>
                  {days.map(day => {
                    const key = `${day}-${hour}`;
                    const sessions = scheduleMap[key] || [];
                    const hasConflict = isConflict(day, hour);

                    return (
                      <td
                        key={day}
                        className={`p-2 border-r border-border last:border-r-0 align-top ${
                          hasConflict ? 'conflict-cell' : ''
                        }`}
                      >
                        <div className="space-y-2">
                          {sessions.map((session, idx) => (
                            <div
                              key={idx}
                              className="bg-card border border-border rounded-md p-2 shadow-sm hover:shadow-md transition-shadow"
                            >
                              <div className="font-semibold text-sm text-foreground mb-1">
                                {session.courseTitle}
                              </div>
                              <div className="flex flex-wrap gap-1 text-xs">
                                <Badge variant="secondary" className="text-xs">
                                  {session.roomName}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  {session.instructorName}
                                </Badge>
                              </div>
                            </div>
                          ))}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default TimetableGrid;
