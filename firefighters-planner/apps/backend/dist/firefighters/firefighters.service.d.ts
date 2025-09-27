import { MockDataService } from "../data/mock-data.service";
import { CreateFirefighterDto, UpdateFirefighterDto } from "./dto/firefighter.dto";
export declare class FirefightersService {
    private mockData;
    constructor(mockData: MockDataService);
    create(createFirefighterDto: CreateFirefighterDto): Promise<import("../types").Firefighter>;
    findAll(): Promise<import("../types").Firefighter[]>;
    findOne(id: string): Promise<import("../types").Firefighter>;
    update(id: string, updateFirefighterDto: UpdateFirefighterDto): Promise<import("../types").Firefighter>;
    remove(id: string): Promise<{
        message: string;
    }>;
    findByType(type: "PROFESSIONAL" | "VOLUNTEER"): Promise<import("../types").Firefighter[]>;
    findByCompetency(competency: "AMBULANCE" | "INCENDIE" | "BOTH"): Promise<import("../types").Firefighter[]>;
}
