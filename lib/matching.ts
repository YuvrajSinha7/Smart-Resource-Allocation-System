/**
 * Intelligent Matching Engine
 * Weighted Scoring:
 * - Skill Match (40%)
 * - Location Proximity (30%) - Simulated for now using region comparison
 * - Availability (20%)
 * - Urgency Boost (10%)
 */

export interface Volunteer {
  id: string;
  name: string;
  skills: string[];
  region: string;
  availability: string;
}

export interface TaskData {
  category: string;
  location: string;
  urgency: 'Urgent' | 'Moderate' | 'Normal';
}

export function calculateMatchScore(volunteer: Volunteer, task: TaskData): number {
  let score = 0;

  // 1. Skill Match (40%)
  const skillMatch = volunteer.skills.includes(task.category);
  if (skillMatch) score += 40;

  // 2. Location Proximity (30%)
  // Simple region match for simulation
  if (volunteer.region === task.location) {
    score += 30;
  } else {
    // Partial score for nearby regions could be added here
    score += 10; 
  }

  // 3. Availability (20%)
  if (volunteer.availability === 'Available') {
    score += 20;
  } else if (volunteer.availability === 'Partially Available') {
    score += 10;
  }

  // 4. Urgency Boost (10%)
  if (task.urgency === 'Urgent') {
    score += 10;
  } else if (task.urgency === 'Moderate') {
    score += 5;
  }

  return score;
}

export function rankVolunteers(volunteers: Volunteer[], task: TaskData) {
  return volunteers
    .map(v => ({
      ...v,
      matchScore: calculateMatchScore(v, task)
    }))
    .sort((a, b) => b.matchScore - a.matchScore);
}
