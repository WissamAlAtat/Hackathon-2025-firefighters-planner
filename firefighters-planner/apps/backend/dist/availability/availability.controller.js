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
exports.AvailabilityController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const availability_service_1 = require("./availability.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let AvailabilityController = class AvailabilityController {
    constructor(availabilityService) {
        this.availabilityService = availabilityService;
    }
    create(body) {
        return this.availabilityService.create(body.firefighterId, new Date(body.date), body.isAvailable, body.reason);
    }
    findByFirefighter(firefighterId) {
        return this.availabilityService.findByFirefighter(firefighterId);
    }
    findByDateRange(startDate, endDate) {
        return this.availabilityService.findByDateRange(new Date(startDate), new Date(endDate));
    }
};
exports.AvailabilityController = AvailabilityController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: "Set firefighter availability",
        description: "Sets availability status for a firefighter on a specific date"
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "Availability set successfully"
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: "Invalid data" }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AvailabilityController.prototype, "create", null);
__decorate([
    (0, common_1.Get)("firefighter/:firefighterId"),
    (0, swagger_1.ApiOperation)({
        summary: "Get firefighter availability",
        description: "Returns availability records for a specific firefighter"
    }),
    (0, swagger_1.ApiParam)({
        name: "firefighterId",
        description: "Firefighter ID",
        example: "clx1234567890"
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Availability records retrieved"
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    __param(0, (0, common_1.Param)("firefighterId")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AvailabilityController.prototype, "findByFirefighter", null);
__decorate([
    (0, common_1.Get)("range"),
    (0, swagger_1.ApiOperation)({
        summary: "Get availability by date range",
        description: "Returns availability records within a specified date range"
    }),
    (0, swagger_1.ApiQuery)({
        name: "startDate",
        type: "string",
        format: "date",
        description: "Start date (YYYY-MM-DD)",
        example: "2024-01-01"
    }),
    (0, swagger_1.ApiQuery)({
        name: "endDate",
        type: "string",
        format: "date",
        description: "End date (YYYY-MM-DD)",
        example: "2024-01-31"
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Availability records retrieved for date range"
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    __param(0, (0, common_1.Query)("startDate")),
    __param(1, (0, common_1.Query)("endDate")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], AvailabilityController.prototype, "findByDateRange", null);
exports.AvailabilityController = AvailabilityController = __decorate([
    (0, swagger_1.ApiTags)("Availability"),
    (0, common_1.Controller)("availability"),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)("JWT-auth"),
    __metadata("design:paramtypes", [availability_service_1.AvailabilityService])
], AvailabilityController);
//# sourceMappingURL=availability.controller.js.map