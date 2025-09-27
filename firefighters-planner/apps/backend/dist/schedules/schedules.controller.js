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
exports.SchedulesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const schedules_service_1 = require("./schedules.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let SchedulesController = class SchedulesController {
    constructor(schedulesService) {
        this.schedulesService = schedulesService;
    }
    findAll() {
        return this.schedulesService.findAll();
    }
    generateSchedule() {
        return this.schedulesService.generateSchedule();
    }
};
exports.SchedulesController = SchedulesController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: "Get all shifts",
        description: "Returns a list of all scheduled shifts"
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Shifts retrieved successfully",
        schema: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    id: { type: "string", example: "clx1234567890" },
                    date: { type: "string", example: "2024-01-01" },
                    startTime: { type: "string", example: "08:00:00" },
                    endTime: { type: "string", example: "16:00:00" },
                    type: { type: "string", enum: ["DAY", "NIGHT"] },
                    isGenerated: { type: "boolean" },
                    firefighter: {
                        type: "object",
                        properties: {
                            id: { type: "string" },
                            name: { type: "string" },
                            email: { type: "string" }
                        }
                    }
                }
            }
        }
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SchedulesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)("generate"),
    (0, swagger_1.ApiOperation)({
        summary: "Generate new schedule",
        description: "Automatically generates a new schedule based on firefighter availability and competencies"
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "Schedule generated successfully",
        schema: {
            type: "object",
            properties: {
                message: { type: "string", example: "Schedule generated successfully" },
                generatedShifts: { type: "number", example: 30 }
            }
        }
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    (0, swagger_1.ApiResponse)({ status: 500, description: "Error generating schedule" }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SchedulesController.prototype, "generateSchedule", null);
exports.SchedulesController = SchedulesController = __decorate([
    (0, swagger_1.ApiTags)("Schedules"),
    (0, common_1.Controller)("schedules"),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)("JWT-auth"),
    __metadata("design:paramtypes", [schedules_service_1.SchedulesService])
], SchedulesController);
//# sourceMappingURL=schedules.controller.js.map