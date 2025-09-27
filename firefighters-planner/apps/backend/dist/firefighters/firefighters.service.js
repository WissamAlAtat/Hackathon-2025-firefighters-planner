"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirefightersService = void 0;
const common_1 = require("@nestjs/common");
const mock_data_service_1 = require("../data/mock-data.service");
let FirefightersService = class FirefightersService {
    constructor(mockData) {
        this.mockData = mockData;
    }
    async create(createFirefighterDto) {
        return this.mockData.createFirefighter(createFirefighterDto);
    }
    async findAll() {
        return this.mockData.getAllFirefighters();
    }
    async findOne(id) {
        const firefighter = this.mockData.getFirefighterById(id);
        if (!firefighter) {
            throw new common_1.NotFoundException(`Firefighter with ID ${id} not found`);
        }
        return firefighter;
    }
    async update(id, updateFirefighterDto) {
        const firefighter = this.mockData.updateFirefighter(id, updateFirefighterDto);
        if (!firefighter) {
            throw new common_1.NotFoundException(`Firefighter with ID ${id} not found`);
        }
        return firefighter;
    }
    async remove(id) {
        const deleted = this.mockData.deleteFirefighter(id);
        if (!deleted) {
            throw new common_1.NotFoundException(`Firefighter with ID ${id} not found`);
        }
        return { message: 'Firefighter deleted successfully' };
    }
    async findByType(type) {
        return this.mockData.getFirefightersByType(type);
    }
    async findByCompetency(competency) {
        return this.mockData.getFirefightersByCompetency(competency);
    }
};
exports.FirefightersService = FirefightersService;
exports.FirefightersService = FirefightersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mock_data_service_1.MockDataService])
], FirefightersService);
//# sourceMappingURL=firefighters.service.js.map