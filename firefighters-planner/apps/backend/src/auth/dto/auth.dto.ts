import { IsEmail, IsString, IsEnum, MinLength } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class LoginDto {
  @ApiProperty({ 
    example: "admin@firefighters.com",
    description: "Email address"
  })
  @IsEmail()
  email: string;

  @ApiProperty({ 
    example: "admin123",
    description: "Password"
  })
  @IsString()
  @MinLength(6)
  password: string;
}

export class RegisterDto {
  @ApiProperty({ 
    example: "admin@firefighters.com",
    description: "Email address"
  })
  @IsEmail()
  email: string;

  @ApiProperty({ 
    example: "admin123",
    description: "Password"
  })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ 
    example: "Admin User",
    description: "Full name"
  })
  @IsString()
  name: string;

  @ApiProperty({ 
    enum: ["admin", "volunteer"],
    example: "admin",
    description: "User role"
  })
  @IsEnum(["admin", "volunteer"])
  role: "admin" | "volunteer";
}