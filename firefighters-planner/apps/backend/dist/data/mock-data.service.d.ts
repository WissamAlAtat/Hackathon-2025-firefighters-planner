import { Firefighter, Shift, Availability, User, FirefighterType, Competency, CreateAvailabilityDto } from '../types';
export declare class MockDataService {
    private users;
    private firefighters;
    private shifts;
    private availability;
    findUserByEmail(email: string): User | undefined;
    findUserById(id: string): User | undefined;
    getAllFirefighters(): Firefighter[];
    getFirefighterById(id: string): Firefighter | undefined;
    createFirefighter(firefighter: Omit<Firefighter, 'id' | 'createdAt' | 'updatedAt'>): Firefighter;
    updateFirefighter(id: string, updates: Partial<Firefighter>): Firefighter | undefined;
    deleteFirefighter(id: string): boolean;
    getFirefightersByType(type: FirefighterType): Firefighter[];
    getFirefightersByCompetency(competency: Competency): Firefighter[];
    getAllShifts(): Shift[];
    generateSchedule(): {
        message: string;
        generatedShifts: number;
    };
    getAllAvailability(): Availability[];
    getAvailabilityByFirefighter(firefighterId: string): Availability[];
    getAvailabilityByDateRange(startDate: Date, endDate: Date): Availability[];
    createAvailability(availabilityDto: CreateAvailabilityDto): Availability;
}
