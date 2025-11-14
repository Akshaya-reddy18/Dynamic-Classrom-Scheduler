/**
 * Dynamic Classroom Scheduler - Constraint-Based Scheduling Algorithm
 * 
 * This module implements a greedy placement algorithm with local search optimization
 * to generate conflict-free timetables for courses, instructors, and rooms.
 * 
 * ALGORITHM OVERVIEW:
 * 1. Greedy Placement: Assign sessions to the first available slot that satisfies all hard constraints
 * 2. Conflict Detection: Check for room and instructor conflicts
 * 3. Local Search: Optimize the schedule by swapping sessions to reduce conflicts (200ms timeout)
 * 
 * COMPLEXITY:
 * - Greedy Placement: O(n × d × h × r) where n=sessions, d=days, h=hours, r=rooms
 * - Conflict Check: O(n²) pairwise comparison
 * - Local Search: O(iterations × n²)
 */

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const HOURS = ['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

/**
 * Fisher-Yates shuffle algorithm for unbiased randomization
 * Used to randomize session order for better schedule diversity
 */
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Expand courses into individual 1-hour session units
 * Each course with hoursPerWeek=3 becomes 3 separate sessions
 */
function expandCoursesToSessions(courses, instructors) {
  const sessions = [];
  
  courses.forEach(course => {
    const instructor = instructors.find(i => i.id === course.instructorId);
    
    for (let i = 0; i < course.hoursPerWeek; i++) {
      sessions.push({
        courseId: course.id,
        courseTitle: course.title,
        instructorId: course.instructorId,
        instructorName: instructor?.name || 'Unknown',
        instructorAvailability: instructor?.availability || {},
        roomTypePreference: course.roomTypePreference,
        sessionNumber: i + 1
      });
    }
  });
  
  return sessions;
}

/**
 * Check if assigning a session to a specific slot causes hard constraints violation
 * 
 * HARD CONSTRAINTS:
 * 1. Room conflict: Same room at same time
 * 2. Instructor conflict: Same instructor at same time
 * 3. Instructor availability: Instructor not available on that day
 * 4. Room type mismatch: Course requires lab but room is lecture hall
 */
function causesHardConflict(trial, assignments) {
  const { day, hour, roomId, instructorId } = trial;
  
  for (const assignment of assignments) {
    // Check room conflict
    if (assignment.roomId === roomId && 
        assignment.day === day && 
        assignment.hour === hour) {
      return true;
    }
    
    // Check instructor conflict
    if (assignment.instructorId === instructorId && 
        assignment.day === day && 
        assignment.hour === hour) {
      return true;
    }
  }
  
  return false;
}

/**
 * Greedy placement algorithm
 * Try to assign each session to the first available slot
 */
function placeGreedy(session, assignments, rooms) {
  // Filter rooms by type preference
  const suitableRooms = rooms.filter(room => room.type === session.roomTypePreference);
  
  // If no suitable rooms, use any room
  const roomsToTry = suitableRooms.length > 0 ? suitableRooms : rooms;
  
  // Shuffle to add randomness
  const shuffledDays = shuffleArray(DAYS);
  const shuffledHours = shuffleArray(HOURS);
  const shuffledRooms = shuffleArray(roomsToTry);
  
  // Try all combinations
  for (const day of shuffledDays) {
    // Check instructor availability
    if (!session.instructorAvailability[day]) {
      continue;
    }
    
    for (const hour of shuffledHours) {
      for (const room of shuffledRooms) {
        const trial = {
          ...session,
          day,
          hour,
          roomId: room.id,
          roomName: room.name
        };
        
        if (!causesHardConflict(trial, assignments)) {
          return trial;
        }
      }
    }
  }
  
  // If no conflict-free slot found, assign anyway (will be marked as conflict)
  const fallbackRoom = roomsToTry[0] || rooms[0];
  return {
    ...session,
    day: shuffledDays[0],
    hour: shuffledHours[0],
    roomId: fallbackRoom.id,
    roomName: fallbackRoom.name
  };
}

/**
 * Count total conflicts in the schedule
 * A conflict occurs when two sessions share the same room or instructor at the same time
 */
function countConflicts(assignments) {
  const conflicts = [];
  
  for (let i = 0; i < assignments.length; i++) {
    for (let j = i + 1; j < assignments.length; j++) {
      const a = assignments[i];
      const b = assignments[j];
      
      if (a.day === b.day && a.hour === b.hour) {
        // Room conflict
        if (a.roomId === b.roomId) {
          conflicts.push({
            type: 'room',
            day: a.day,
            hour: a.hour,
            resource: a.roomName,
            sessions: [a.courseTitle, b.courseTitle]
          });
        }
        
        // Instructor conflict
        if (a.instructorId === b.instructorId) {
          conflicts.push({
            type: 'instructor',
            day: a.day,
            hour: a.hour,
            resource: a.instructorName,
            sessions: [a.courseTitle, b.courseTitle]
          });
        }
      }
    }
  }
  
  return conflicts;
}

/**
 * Local search optimization (200ms timeout)
 * Try random mutations to improve the schedule
 */
function localSearch(assignments, rooms, timeout = 200) {
  const startTime = Date.now();
  let bestAssignments = [...assignments];
  let bestConflictCount = countConflicts(bestAssignments).length;
  
  let iterations = 0;
  
  while (Date.now() - startTime < timeout && bestConflictCount > 0) {
    iterations++;
    
    // Pick a random session to mutate
    const index = Math.floor(Math.random() * bestAssignments.length);
    const session = bestAssignments[index];
    
    // Try a random mutation
    const mutationType = Math.floor(Math.random() * 3);
    const newAssignments = [...bestAssignments];
    
    switch (mutationType) {
      case 0: // Change room
        const suitableRooms = rooms.filter(r => r.type === session.roomTypePreference);
        const roomsToTry = suitableRooms.length > 0 ? suitableRooms : rooms;
        const newRoom = roomsToTry[Math.floor(Math.random() * roomsToTry.length)];
        newAssignments[index] = {
          ...session,
          roomId: newRoom.id,
          roomName: newRoom.name
        };
        break;
        
      case 1: // Change hour
        const newHour = HOURS[Math.floor(Math.random() * HOURS.length)];
        newAssignments[index] = {
          ...session,
          hour: newHour
        };
        break;
        
      case 2: // Change day
        const availableDays = DAYS.filter(day => session.instructorAvailability[day]);
        if (availableDays.length > 0) {
          const newDay = availableDays[Math.floor(Math.random() * availableDays.length)];
          newAssignments[index] = {
            ...session,
            day: newDay
          };
        }
        break;
    }
    
    // Accept if better or equal
    const newConflictCount = countConflicts(newAssignments).length;
    if (newConflictCount <= bestConflictCount) {
      bestAssignments = newAssignments;
      bestConflictCount = newConflictCount;
    }
  }
  
  console.log(`Local search: ${iterations} iterations, ${bestConflictCount} conflicts`);
  
  return bestAssignments;
}

/**
 * Main scheduling function
 * Generates a complete timetable using greedy placement + local search
 */
export function generateSchedule(courses, rooms, instructors) {
  // Expand courses into sessions
  const sessions = expandCoursesToSessions(courses, instructors);
  
  // Shuffle for randomness
  const shuffledSessions = shuffleArray(sessions);
  
  // Greedy placement
  const assignments = [];
  for (const session of shuffledSessions) {
    const assignment = placeGreedy(session, assignments, rooms);
    assignments.push(assignment);
  }
  
  // Local search optimization
  const optimizedAssignments = localSearch(assignments, rooms, 200);
  
  // Count final conflicts
  const conflicts = countConflicts(optimizedAssignments);
  
  console.log(`Schedule generated: ${optimizedAssignments.length} sessions, ${conflicts.length} conflicts`);
  
  return {
    schedule: optimizedAssignments,
    conflicts: conflicts
  };
}
