import { SchedulesService } from "./schedules.service";
export declare class SchedulesController {
    private readonly schedulesService;
    constructor(schedulesService: SchedulesService);
    findAll(): Promise<import("../types").Shift[]>;
    generateSchedule(): Promise<{
        message: string;
        generatedShifts: number;
    }>;
}
