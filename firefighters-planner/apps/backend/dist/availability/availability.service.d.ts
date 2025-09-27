import { MockDataService } from "../data/mock-data.service";
export declare class AvailabilityService {
    private mockData;
    constructor(mockData: MockDataService);
    create(firefighterId: string, date: Date, isAvailable: boolean, reason?: string): Promise<import("../types").Availability>;
    findByFirefighter(firefighterId: string): Promise<import("../types").Availability[]>;
    findByDateRange(startDate: Date, endDate: Date): Promise<import("../types").Availability[]>;
}
