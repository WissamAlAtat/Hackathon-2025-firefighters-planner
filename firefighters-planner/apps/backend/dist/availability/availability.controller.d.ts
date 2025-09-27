import { AvailabilityService } from "./availability.service";
export declare class AvailabilityController {
    private readonly availabilityService;
    constructor(availabilityService: AvailabilityService);
    create(body: {
        firefighterId: string;
        date: string;
        isAvailable: boolean;
        reason?: string;
    }): Promise<import("../types").Availability>;
    findByFirefighter(firefighterId: string): Promise<import("../types").Availability[]>;
    findByDateRange(startDate: string, endDate: string): Promise<import("../types").Availability[]>;
}
