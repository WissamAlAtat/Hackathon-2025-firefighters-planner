import { Injectable } from "@nestjs/common";
import { MockDataService } from "../data/mock-data.service";
import { CreateAvailabilityDto } from "../types";

@Injectable()
export class AvailabilityService {
  constructor(private mockData: MockDataService) {}

  async create(firefighterId: string, date: Date, isAvailable: boolean, reason?: string) {
    const availabilityDto: CreateAvailabilityDto = {
      firefighterId,
      date: date.toISOString(),
      isAvailable,
      reason,
    };

    return this.mockData.createAvailability(availabilityDto);
  }

  async findByFirefighter(firefighterId: string) {
    return this.mockData.getAvailabilityByFirefighter(firefighterId);
  }

  async findByDateRange(startDate: Date, endDate: Date) {
    return this.mockData.getAvailabilityByDateRange(startDate, endDate);
  }
}