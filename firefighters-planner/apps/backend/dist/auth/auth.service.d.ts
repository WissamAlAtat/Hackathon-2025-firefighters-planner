import { JwtService } from "@nestjs/jwt";
import { MockDataService } from "../data/mock-data.service";
import { LoginDto, RegisterDto } from "./dto/auth.dto";
export declare class AuthService {
    private mockData;
    private jwtService;
    constructor(mockData: MockDataService, jwtService: JwtService);
    register(registerDto: RegisterDto): Promise<{
        access_token: string;
        user: {
            id: string;
            email: string;
            role: "admin" | "volunteer";
        };
    }>;
    login(loginDto: LoginDto): Promise<{
        access_token: string;
        user: {
            id: string;
            email: string;
            role: "admin" | "volunteer";
        };
    }>;
    validateUser(userId: string): Promise<import("../types").User>;
}
