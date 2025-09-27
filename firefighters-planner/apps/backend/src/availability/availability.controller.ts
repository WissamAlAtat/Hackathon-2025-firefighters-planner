import { Controller, Get, Post, Body, Param, UseGuards, Query } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery, ApiParam } from "@nestjs/swagger";
import { AvailabilityService } from "./availability.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";

@ApiTags("Availability")
@Controller("availability")
@UseGuards(JwtAuthGuard)
@ApiBearerAuth("JWT-auth")
export class AvailabilityController {
  constructor(private readonly availabilityService: AvailabilityService) {}

  @Post()
  @ApiOperation({ 
    summary: "Set firefighter availability",
    description: "Sets availability status for a firefighter on a specific date"
  })
  @ApiResponse({ 
    status: 201, 
    description: "Availability set successfully"
  })
  @ApiResponse({ status: 400, description: "Invalid data" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  create(
    @Body() body: { firefighterId: string; date: string; isAvailable: boolean; reason?: string }
  ) {
    return this.availabilityService.create(
      body.firefighterId,
      new Date(body.date),
      body.isAvailable,
      body.reason
    );
  }

  @Get("firefighter/:firefighterId")
  @ApiOperation({ 
    summary: "Get firefighter availability",
    description: "Returns availability records for a specific firefighter"
  })
  @ApiParam({ 
    name: "firefighterId", 
    description: "Firefighter ID",
    example: "clx1234567890"
  })
  @ApiResponse({ 
    status: 200, 
    description: "Availability records retrieved"
  })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  findByFirefighter(@Param("firefighterId") firefighterId: string) {
    return this.availabilityService.findByFirefighter(firefighterId);
  }

  @Get("range")
  @ApiOperation({ 
    summary: "Get availability by date range",
    description: "Returns availability records within a specified date range"
  })
  @ApiQuery({ 
    name: "startDate", 
    type: "string", 
    format: "date",
    description: "Start date (YYYY-MM-DD)",
    example: "2024-01-01"
  })
  @ApiQuery({ 
    name: "endDate", 
    type: "string", 
    format: "date",
    description: "End date (YYYY-MM-DD)",
    example: "2024-01-31"
  })
  @ApiResponse({ 
    status: 200, 
    description: "Availability records retrieved for date range"
  })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  findByDateRange(
    @Query("startDate") startDate: string,
    @Query("endDate") endDate: string
  ) {
    return this.availabilityService.findByDateRange(
      new Date(startDate),
      new Date(endDate)
    );
  }
}