import { calculateMatchScore } from '../lib/matching';

describe('Matching Engine', () => {
  const volunteer = {
    id: '1',
    name: 'John Doe',
    skills: ['Medical'],
    region: 'California',
    availability: 'Available'
  };

  const task = {
    category: 'Medical',
    location: 'California',
    urgency: 'Urgent' as const
  };

  test('should calculate correct score for perfect match', () => {
    const score = calculateMatchScore(volunteer, task);
    // 40 (Skill) + 30 (Region) + 20 (Availability) + 10 (Urgency) = 100
    expect(score).toBe(100);
  });

  test('should reduce score for partial match', () => {
    const poorVolunteer = { ...volunteer, region: 'New York', availability: 'Unavailable' };
    const score = calculateMatchScore(poorVolunteer, task);
    // 40 (Skill) + 10 (Different Region) + 0 (Unavailable) + 10 (Urgency) = 60
    expect(score).toBe(60);
  });
});
