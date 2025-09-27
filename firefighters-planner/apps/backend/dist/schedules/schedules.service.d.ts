import { MockDataService } from "../data/mock-data.service";
export declare class SchedulesService {
    private mockData;
    constructor(mockData: MockDataService);
    findAll(): Promise<import("../types").Shift[]>;
    generateSchedule(): Promise<{
        message: string;
        generatedShifts: number;
    }>;
}
