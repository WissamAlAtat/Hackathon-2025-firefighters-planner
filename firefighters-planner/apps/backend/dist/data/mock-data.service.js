"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockDataService = void 0;
const common_1 = require("@nestjs/common");
const types_1 = require("../types");
let MockDataService = class MockDataService {
    constructor() {
        this.users = [
            {
                id: '1',
                email: 'admin@firefighters.com',
                password: '$2a$10$rQZ8kF5K8vQZ8kF5K8vQZ8kF5K8vQZ8kF5K8vQZ8kF5K8vQZ8kF5K8vQZ',
                role: 'admin',
                firefighterId: null,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            },
            {
                id: '2',
                email: 'volunteer@firefighters.com',
                password: '$2a$10$rQZ8kF5K8vQZ8kF5K8vQZ8kF5K8vQZ8kF5K8vQZ8kF5K8vQZ8kF5K8vQZ',
                role: 'volunteer',
                firefighterId: 'firefighter-1',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            }
        ];
        this.firefighters = [
            {
                id: 'firefighter-1',
                email: 'volunteer@firefighters.com',
                name: 'John Volunteer',
                phone: '+33123456789',
                type: types_1.FirefighterType.VOLUNTEER,
                competencies: [types_1.Competency.AMBULANCE],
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
                type: types_1.FirefighterType.PROFESSIONAL,
                competencies: [types_1.Competency.INCENDIE, types_1.Competency.AMBULANCE],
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
                type: types_1.FirefighterType.VOLUNTEER,
                competencies: [types_1.Competency.INCENDIE],
                maxHours: 35,
                isActive: true,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            }
        ];
        this.shifts = [
            {
                id: 'shift-1',
                date: new Date('2024-01-15').toISOString(),
                startTime: new Date('2024-01-15T08:00:00').toISOString(),
                endTime: new Date('2024-01-15T16:00:00').toISOString(),
                type: types_1.ShiftType.DAY,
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
                type: types_1.ShiftType.NIGHT,
                isGenerated: true,
                firefighterId: 'firefighter-2',
                firefighter: this.firefighters[1],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            }
        ];
        this.availability = [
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
    }
    findUserByEmail(email) {
        return this.users.find(user => user.email === email);
    }
    findUserById(id) {
        return this.users.find(user => user.id === id);
    }
    getAllFirefighters() {
        return this.firefighters;
    }
    getFirefighterById(id) {
        return this.firefighters.find(f => f.id === id);
    }
    createFirefighter(firefighter) {
        const newFirefighter = {
            ...firefighter,
            id: `firefighter-${Date.now()}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        this.firefighters.push(newFirefighter);
        return newFirefighter;
    }
    updateFirefighter(id, updates) {
        const index = this.firefighters.findIndex(f => f.id === id);
        if (index === -1)
            return undefined;
        this.firefighters[index] = { ...this.firefighters[index], ...updates, updatedAt: new Date().toISOString() };
        return this.firefighters[index];
    }
    deleteFirefighter(id) {
        const index = this.firefighters.findIndex(f => f.id === id);
        if (index === -1)
            return false;
        this.firefighters.splice(index, 1);
        return true;
    }
    getFirefightersByType(type) {
        return this.firefighters.filter(f => f.type === type);
    }
    getFirefightersByCompetency(competency) {
        return this.firefighters.filter(f => f.competencies.includes(competency));
    }
    getAllShifts() {
        return this.shifts;
    }
    generateSchedule() {
        const newShifts = [];
        const today = new Date();
        for (let i = 0; i < 7; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            newShifts.push({
                id: `shift-${Date.now()}-${i}-day`,
                date: date.toISOString(),
                startTime: new Date(date.setHours(8, 0, 0, 0)).toISOString(),
                endTime: new Date(date.setHours(16, 0, 0, 0)).toISOString(),
                type: types_1.ShiftType.DAY,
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
    getAllAvailability() {
        return this.availability;
    }
    getAvailabilityByFirefighter(firefighterId) {
        return this.availability.filter(a => a.firefighterId === firefighterId);
    }
    getAvailabilityByDateRange(startDate, endDate) {
        return this.availability.filter(a => {
            const date = new Date(a.date);
            return date >= startDate && date <= endDate;
        });
    }
    createAvailability(availabilityDto) {
        const firefighter = this.getFirefighterById(availabilityDto.firefighterId);
        if (!firefighter)
            throw new Error('Firefighter not found');
        const newAvailability = {
            ...availabilityDto,
            firefighter,
            id: `avail-${Date.now()}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        this.availability.push(newAvailability);
        return newAvailability;
    }
};
exports.MockDataService = MockDataService;
exports.MockDataService = MockDataService = __decorate([
    (0, common_1.Injectable)()
], MockDataService);
//# sourceMappingURL=mock-data.service.js.map