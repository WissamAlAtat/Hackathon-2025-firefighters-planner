export declare enum FirefighterType {
    PROFESSIONAL = "PROFESSIONAL",
    VOLUNTEER = "VOLUNTEER"
}
export declare enum Competency {
    AMBULANCE = "AMBULANCE",
    INCENDIE = "INCENDIE",
    BOTH = "BOTH"
}
export declare class CreateFirefighterDto {
    email: string;
    name: string;
    phone?: string;
    type: FirefighterType;
    competencies: Competency[];
    maxHours?: number;
}
export declare class UpdateFirefighterDto {
    name?: string;
    phone?: string;
    type?: FirefighterType;
    competencies?: Competency[];
    maxHours?: number;
    isActive?: boolean;
}
export declare class FirefighterResponseDto {
    id: string;
    email: string;
    name: string;
    phone?: string;
    type: FirefighterType;
    competencies: Competency[];
    maxHours: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}
