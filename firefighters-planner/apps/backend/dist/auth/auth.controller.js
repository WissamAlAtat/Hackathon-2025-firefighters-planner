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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const auth_service_1 = require("./auth.service");
const auth_dto_1 = require("./dto/auth.dto");
const jwt_auth_guard_1 = require("./jwt-auth.guard");
let AuthController = class AuthController {
    constructor(authService) {
        this.authService = authService;
    }
    async register(registerDto) {
        return this.authService.register(registerDto);
    }
    async login(loginDto) {
        return this.authService.login(loginDto);
    }
    async getProfile(req) {
        return req.user;
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)("register"),
    (0, swagger_1.ApiOperation)({
        summary: "Register new user",
        description: "Creates a new user account with specified role"
    }),
    (0, swagger_1.ApiBody)({
        type: auth_dto_1.RegisterDto,
        description: "Registration data",
        examples: {
            admin: {
                summary: "Register administrator",
                value: {
                    email: "admin@firefighters.com",
                    password: "admin123",
                    name: "Admin User",
                    role: "admin"
                }
            },
            volunteer: {
                summary: "Register volunteer",
                value: {
                    email: "volunteer@firefighters.com",
                    password: "volunteer123",
                    name: "Volunteer User",
                    role: "volunteer"
                }
            }
        }
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "User successfully registered",
        schema: {
            type: "object",
            properties: {
                access_token: {
                    type: "string",
                    example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                },
                user: {
                    type: "object",
                    properties: {
                        id: { type: "string", example: "clx1234567890" },
                        email: { type: "string", example: "user@example.com" },
                        role: { type: "string", example: "admin" }
                    }
                }
            }
        }
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: "Invalid data" }),
    (0, swagger_1.ApiResponse)({ status: 409, description: "User already exists" }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [auth_dto_1.RegisterDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "register", null);
__decorate([
    (0, common_1.Post)("login"),
    (0, swagger_1.ApiOperation)({
        summary: "User login",
        description: "Authenticate user with email and password"
    }),
    (0, swagger_1.ApiBody)({
        type: auth_dto_1.LoginDto,
        description: "Login credentials",
        examples: {
            admin: {
                summary: "Admin login",
                value: {
                    email: "admin@firefighters.com",
                    password: "admin123"
                }
            },
            volunteer: {
                summary: "Volunteer login",
                value: {
                    email: "volunteer@firefighters.com",
                    password: "volunteer123"
                }
            }
        }
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Successfully logged in",
        schema: {
            type: "object",
            properties: {
                access_token: {
                    type: "string",
                    example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                },
                user: {
                    type: "object",
                    properties: {
                        id: { type: "string", example: "clx1234567890" },
                        email: { type: "string", example: "user@example.com" },
                        role: { type: "string", example: "admin" }
                    }
                }
            }
        }
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Invalid credentials" }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [auth_dto_1.LoginDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.Get)("profile"),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)("JWT-auth"),
    (0, swagger_1.ApiOperation)({
        summary: "Get user profile",
        description: "Returns information about the current authenticated user"
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "User profile retrieved",
        schema: {
            type: "object",
            properties: {
                id: { type: "string", example: "clx1234567890" },
                email: { type: "string", example: "user@example.com" },
                role: { type: "string", example: "admin" }
            }
        }
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "getProfile", null);
exports.AuthController = AuthController = __decorate([
    (0, swagger_1.ApiTags)("Authentication"),
    (0, common_1.Controller)("auth"),
    __metadata("design:paramtypes", [auth_service_1.AuthService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map