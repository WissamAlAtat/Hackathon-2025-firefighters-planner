import { Controller, Get, Post, UseGuards } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from "@nestjs/swagger";
import { SchedulesService } from "./schedules.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";

@ApiTags("Schedules")
@Controller("schedules")
@UseGuards(JwtAuthGuard)
@ApiBearerAuth("JWT-auth")
export class SchedulesController {
  constructor(private readonly schedulesService: SchedulesService) {}

  @Get()
  @ApiOperation({ 
    summary: "Get all shifts",
    description: "Returns a list of all scheduled shifts"
  })
  @ApiResponse({ 
    status: 200, 
    description: "Shifts retrieved successfully",
    schema: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "string", example: "clx1234567890" },
          date: { type: "string", example: "2024-01-01" },
          startTime: { type: "string", example: "08:00:00" },
          endTime: { type: "string", example: "16:00:00" },
          type: { type: "string", enum: ["DAY", "NIGHT"] },
          isGenerated: { type: "boolean" },
          firefighter: {
            type: "object",
            properties: {
              id: { type: "string" },
              name: { type: "string" },
              email: { type: "string" }
            }
          }
        }
      }
    }
  })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  findAll() {
    return this.schedulesService.findAll();
  }

  @Post("generate")
  @ApiOperation({ 
    summary: "Generate new schedule",
    description: "Automatically generates a new schedule based on firefighter availability and competencies"
  })
  @ApiResponse({ 
    status: 201, 
    description: "Schedule generated successfully",
    schema: {
      type: "object",
      properties: {
        message: { type: "string", example: "Schedule generated successfully" },
        generatedShifts: { type: "number", example: 30 }
      }
    }
  })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  @ApiResponse({ status: 500, description: "Error generating schedule" })
  generateSchedule() {
    return this.schedulesService.generateSchedule();
  }
}