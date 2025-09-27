import { AuthService } from "./auth.service";
import { LoginDto, RegisterDto } from "./dto/auth.dto";
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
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
    getProfile(req: any): Promise<any>;
}
