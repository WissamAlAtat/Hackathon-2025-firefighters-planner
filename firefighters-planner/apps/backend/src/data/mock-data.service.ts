import { Injectable } from '@nestjs/common';
import { Firefighter, Shift, Availability, User, FirefighterType, Competency, ShiftType, CreateAvailabilityDto } from '../types';

@Injectable()
export class MockDataService {
  private users: User[] = [
    {
      id: '1',
      email: 'admin@firefighters.com',
      password: '$2a$10$rQZ8kF5K8vQZ8kF5K8vQZ8kF5K8vQZ8kF5K8vQZ8kF5K8vQZ8kF5K8vQZ', // 'admin123'
      role: 'admin',
      firefighterId: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      email: 'volunteer@firefighters.com',
      password: '$2a$10$rQZ8kF5K8vQZ8kF5K8vQZ8kF5K8vQZ8kF5K8vQZ8kF5K8vQZ8kF5K8vQZ', // 'volunteer123'
      role: 'volunteer',
      firefighterId: 'firefighter-1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  ];

  private firefighters: Firefighter[] = [
    {
      id: 'firefighter-1',
      email: 'volunteer@firefighters.com',
      name: 'John Volunteer',
      phone: '+33123456789',
      type: FirefighterType.VOLUNTEER,
      competencies: [Competency.AMBULANCE],
      maxHours: 40,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'firefighter-2',
      email: 'marie@firefighters.com',
      name: 'Marie Professional',
      phone: '+33987654321',
      type: FirefighterType.PROFESSIONAL,
      competencies: [Competency.INCENDIE, Competency.AMBULANCE],
      maxHours: 60,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'firefighter-3',
      email: 'pierre@firefighters.com',
      name: 'Pierre Volunteer',
      phone: '+33555666777',
      type: FirefighterType.VOLUNTEER,
      competencies: [Competency.INCENDIE],
      maxHours: 35,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  ];

  private shifts: Shift[] = [
    {
      id: 'shift-1',
      date: new Date('2024-01-15').toISOString(),
      startTime: new Date('2024-01-15T08:00:00').toISOString(),
      endTime: new Date('2024-01-15T16:00:00').toISOString(),
      type: ShiftType.DAY,
      isGenerated: true,
      firefighterId: 'firefighter-1',
      firefighter: this.firefighters[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'shift-2',
      date: new Date('2024-01-16').toISOString(),
      startTime: new Date('2024-01-16T20:00:00').toISOString(),
      endTime: new Date('2024-01-17T08:00:00').toISOString(),
      type: ShiftType.NIGHT,
      isGenerated: true,
      firefighterId: 'firefighter-2',
      firefighter: this.firefighters[1],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  ];

  private availability: Availability[] = [
    {
      id: 'avail-1',
      firefighterId: 'firefighter-1',
      date: new Date('2024-01-20').toISOString(),
      isAvailable: false,
      reason: 'Personal appointment',
      firefighter: this.firefighters[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  ];

  // User methods
  findUserByEmail(email: string): User | undefined {
    return this.users.find(user => user.email === email);
  }

  findUserById(id: string): User | undefined {
    return this.users.find(user => user.id === id);
  }

  // Firefighter methods
  getAllFirefighters(): Firefighter[] {
    return this.firefighters;
  }

  getFirefighterById(id: string): Firefighter | undefined {
    return this.firefighters.find(f => f.id === id);
  }

  createFirefighter(firefighter: Omit<Firefighter, 'id' | 'createdAt' | 'updatedAt'>): Firefighter {
    const newFirefighter: Firefighter = {
      ...firefighter,
      id: `firefighter-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.firefighters.push(newFirefighter);
    return newFirefighter;
  }

  updateFirefighter(id: string, updates: Partial<Firefighter>): Firefighter | undefined {
    const index = this.firefighters.findIndex(f => f.id === id);
    if (index === -1) return undefined;
    
    this.firefighters[index] = { ...this.firefighters[index], ...updates, updatedAt: new Date().toISOString() };
    return this.firefighters[index];
  }

  deleteFirefighter(id: string): boolean {
    const index = this.firefighters.findIndex(f => f.id === id);
    if (index === -1) return false;
    
    this.firefighters.splice(index, 1);
    return true;
  }

  getFirefightersByType(type: FirefighterType): Firefighter[] {
    return this.firefighters.filter(f => f.type === type);
  }

  getFirefightersByCompetency(competency: Competency): Firefighter[] {
    return this.firefighters.filter(f => f.competencies.includes(competency));
  }

  // Shift methods
  getAllShifts(): Shift[] {
    return this.shifts;
  }

  generateSchedule(): { message: string; generatedShifts: number } {
    // Simple mock schedule generation
    const newShifts: Shift[] = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      // Day shift
      newShifts.push({
        id: `shift-${Date.now()}-${i}-day`,
        date: date.toISOString(),
        startTime: new Date(date.setHours(8, 0, 0, 0)).toISOString(),
        endTime: new Date(date.setHours(16, 0, 0, 0)).toISOString(),
        type: ShiftType.DAY,
        isGenerated: true,
        firefighterId: this.firefighters[i % this.firefighters.length].id,
        firefighter: this.firefighters[i % this.firefighters.length],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }
    
    this.shifts.push(...newShifts);
    return { message: 'Schedule generated successfully', generatedShifts: newShifts.length };
  }

  // Availability methods
  getAllAvailability(): Availability[] {
    return this.availability;
  }

  getAvailabilityByFirefighter(firefighterId: string): Availability[] {
    return this.availability.filter(a => a.firefighterId === firefighterId);
  }

  getAvailabilityByDateRange(startDate: Date, endDate: Date): Availability[] {
    return this.availability.filter(a => {
      const date = new Date(a.date);
      return date >= startDate && date <= endDate;
    });
  }

  createAvailability(availabilityDto: CreateAvailabilityDto): Availability {
    const firefighter = this.getFirefighterById(availabilityDto.firefighterId);
    if (!firefighter) throw new Error('Firefighter not found');

    const newAvailability: Availability = {
      ...availabilityDto,
      firefighter,
      id: `avail-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    this.availability.push(newAvailability);
    return newAvailability;
  }
}