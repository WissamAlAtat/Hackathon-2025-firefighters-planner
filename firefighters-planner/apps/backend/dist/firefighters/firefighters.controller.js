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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirefightersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const firefighters_service_1 = require("./firefighters.service");
const firefighter_dto_1 = require("./dto/firefighter.dto");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let FirefightersController = class FirefightersController {
    constructor(firefightersService) {
        this.firefightersService = firefightersService;
    }
    create(createFirefighterDto) {
        return this.firefightersService.create(createFirefighterDto);
    }
    findAll() {
        return this.firefightersService.findAll();
    }
    findByType(type) {
        return this.firefightersService.findByType(type);
    }
    findByCompetency(competency) {
        return this.firefightersService.findByCompetency(competency);
    }
    findOne(id) {
        return this.firefightersService.findOne(id);
    }
    update(id, updateFirefighterDto) {
        return this.firefightersService.update(id, updateFirefighterDto);
    }
    remove(id) {
        return this.firefightersService.remove(id);
    }
};
exports.FirefightersController = FirefightersController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: "Create new firefighter",
        description: "Adds a new firefighter to the system"
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "Firefighter successfully created",
        type: firefighter_dto_1.FirefighterResponseDto
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: "Invalid data" }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [firefighter_dto_1.CreateFirefighterDto]),
    __metadata("design:returntype", void 0)
], FirefightersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: "Get all firefighters",
        description: "Returns a list of all firefighters in the system"
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of firefighters retrieved",
        type: [firefighter_dto_1.FirefighterResponseDto]
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FirefightersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)("type/:type"),
    (0, swagger_1.ApiOperation)({
        summary: "Get firefighters by type",
        description: "Returns firefighters filtered by type (PROFESSIONAL or VOLUNTEER)"
    }),
    (0, swagger_1.ApiParam)({
        name: "type",
        enum: ["PROFESSIONAL", "VOLUNTEER"],
        description: "Type of firefighter"
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Firefighters retrieved by type",
        type: [firefighter_dto_1.FirefighterResponseDto]
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    __param(0, (0, common_1.Param)("type")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FirefightersController.prototype, "findByType", null);
__decorate([
    (0, common_1.Get)("competency/:competency"),
    (0, swagger_1.ApiOperation)({
        summary: "Get firefighters by competency",
        description: "Returns firefighters filtered by competency (AMBULANCE, INCENDIE, or BOTH)"
    }),
    (0, swagger_1.ApiParam)({
        name: "competency",
        enum: ["AMBULANCE", "INCENDIE", "BOTH"],
        description: "Required competency"
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Firefighters retrieved by competency",
        type: [firefighter_dto_1.FirefighterResponseDto]
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    __param(0, (0, common_1.Param)("competency")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FirefightersController.prototype, "findByCompetency", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({
        summary: "Get firefighter by ID",
        description: "Returns a specific firefighter by their ID"
    }),
    (0, swagger_1.ApiParam)({
        name: "id",
        description: "Firefighter ID",
        example: "clx1234567890"
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Firefighter retrieved successfully",
        type: firefighter_dto_1.FirefighterResponseDto
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Firefighter not found" }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FirefightersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, swagger_1.ApiOperation)({
        summary: "Update firefighter",
        description: "Updates an existing firefighter's information"
    }),
    (0, swagger_1.ApiParam)({
        name: "id",
        description: "Firefighter ID",
        example: "clx1234567890"
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Firefighter updated successfully",
        type: firefighter_dto_1.FirefighterResponseDto
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Firefighter not found" }),
    (0, swagger_1.ApiResponse)({ status: 400, description: "Invalid data" }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, firefighter_dto_1.UpdateFirefighterDto]),
    __metadata("design:returntype", void 0)
], FirefightersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, swagger_1.ApiOperation)({
        summary: "Delete firefighter",
        description: "Removes a firefighter from the system"
    }),
    (0, swagger_1.ApiParam)({
        name: "id",
        description: "Firefighter ID",
        example: "clx1234567890"
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Firefighter deleted successfully"
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Firefighter not found" }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FirefightersController.prototype, "remove", null);
exports.FirefightersController = FirefightersController = __decorate([
    (0, swagger_1.ApiTags)("Firefighters"),
    (0, common_1.Controller)("firefighters"),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)("JWT-auth"),
    __metadata("design:paramtypes", [firefighters_service_1.FirefightersService])
], FirefightersController);
//# sourceMappingURL=firefighters.controller.js.map