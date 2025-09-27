import { Injectable } from "@nestjs/common";
import { MockDataService } from "../data/mock-data.service";

@Injectable()
export class SchedulesService {
  constructor(private mockData: MockDataService) {}

  async findAll() {
    return this.mockData.getAllShifts();
  }

  async generateSchedule() {
    return this.mockData.generateSchedule();
  }
}