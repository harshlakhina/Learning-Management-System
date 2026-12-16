import { Transform } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  Min,
} from 'class-validator';

export class InstructorApplicationDto {
  @IsString()
  bio: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  expertiseAreas?: string[];

  @IsOptional()
  @IsString()
  @Transform(({ value }) => (value === '' ? null : value))
  education?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  experienceYears: number;

  @IsOptional()
  @IsUrl()
  @Max(500)
  @Transform(({ value }) => (value === '' ? null : value))
  portfolioUrl?: string;

  @IsOptional()
  @IsUrl()
  @Max(500)
  @Transform(({ value }) => (value === '' ? null : value))
  linkedinUrl?: string;

  @IsOptional()
  @IsUrl()
  @Max(500)
  @Transform(({ value }) => (value === '' ? null : value))
  githubUrl: string;
}
