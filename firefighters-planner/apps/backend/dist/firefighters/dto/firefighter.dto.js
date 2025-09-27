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
exports.FirefighterResponseDto = exports.UpdateFirefighterDto = exports.CreateFirefighterDto = exports.Competency = exports.FirefighterType = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
var FirefighterType;
(function (FirefighterType) {
    FirefighterType["PROFESSIONAL"] = "PROFESSIONAL";
    FirefighterType["VOLUNTEER"] = "VOLUNTEER";
})(FirefighterType || (exports.FirefighterType = FirefighterType = {}));
var Competency;
(function (Competency) {
    Competency["AMBULANCE"] = "AMBULANCE";
    Competency["INCENDIE"] = "INCENDIE";
    Competency["BOTH"] = "BOTH";
})(Competency || (exports.Competency = Competency = {}));
class CreateFirefighterDto {
}
exports.CreateFirefighterDto = CreateFirefighterDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: "john.doe@example.com",
        description: "Firefighter's email address",
        format: "email"
    }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], CreateFirefighterDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: "John Doe",
        description: "Full name of the firefighter"
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateFirefighterDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: "+33123456789",
        description: "Phone number"
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateFirefighterDto.prototype, "phone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: FirefighterType,
        example: FirefighterType.VOLUNTEER,
        description: "Type of firefighter: professional or volunteer"
    }),
    (0, class_validator_1.IsEnum)(FirefighterType),
    __metadata("design:type", String)
], CreateFirefighterDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: Competency,
        isArray: true,
        example: [Competency.AMBULANCE],
        description: "Firefighter's competencies"
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsEnum)(Competency, { each: true }),
    __metadata("design:type", Array)
], CreateFirefighterDto.prototype, "competencies", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 40,
        minimum: 1,
        maximum: 80,
        description: "Maximum hours per month"
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(80),
    __metadata("design:type", Number)
], CreateFirefighterDto.prototype, "maxHours", void 0);
class UpdateFirefighterDto {
}
exports.UpdateFirefighterDto = UpdateFirefighterDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: "John Doe",
        description: "Full name of the firefighter"
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateFirefighterDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: "+33123456789",
        description: "Phone number"
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateFirefighterDto.prototype, "phone", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        enum: FirefighterType,
        description: "Type of firefighter"
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(FirefighterType),
    __metadata("design:type", String)
], UpdateFirefighterDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        enum: Competency,
        isArray: true,
        description: "Firefighter's competencies"
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsEnum)(Competency, { each: true }),
    __metadata("design:type", Array)
], UpdateFirefighterDto.prototype, "competencies", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 40,
        minimum: 1,
        maximum: 80,
        description: "Maximum hours per month"
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(80),
    __metadata("design:type", Number)
], UpdateFirefighterDto.prototype, "maxHours", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: true,
        description: "Whether the firefighter is active"
    }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateFirefighterDto.prototype, "isActive", void 0);
class FirefighterResponseDto {
}
exports.FirefighterResponseDto = FirefighterResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: "clx1234567890" }),
    __metadata("design:type", String)
], FirefighterResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "john.doe@example.com" }),
    __metadata("design:type", String)
], FirefighterResponseDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "John Doe" }),
    __metadata("design:type", String)
], FirefighterResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: "+33123456789" }),
    __metadata("design:type", String)
], FirefighterResponseDto.prototype, "phone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: FirefighterType, example: FirefighterType.VOLUNTEER }),
    __metadata("design:type", String)
], FirefighterResponseDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: Competency, isArray: true, example: [Competency.AMBULANCE] }),
    __metadata("design:type", Array)
], FirefighterResponseDto.prototype, "competencies", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 40 }),
    __metadata("design:type", Number)
], FirefighterResponseDto.prototype, "maxHours", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    __metadata("design:type", Boolean)
], FirefighterResponseDto.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "2024-01-01T00:00:00.000Z" }),
    __metadata("design:type", String)
], FirefighterResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "2024-01-01T00:00:00.000Z" }),
    __metadata("design:type", String)
], FirefighterResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=firefighter.dto.js.map