import { IsString, IsInt, IsEnum, IsOptional } from 'class-validator';
import { Gender } from '@prisma/client';

export class CreateProductDto {
  @IsString() slug: string;
  @IsString() title: string;
  @IsOptional() @IsString() description?: string;
  @IsInt() priceCents: number;
  @IsEnum(Gender) gender: Gender;
  @IsString() categoryId: string;
}
