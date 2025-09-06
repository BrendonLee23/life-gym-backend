import { IsString, IsInt, IsEnum, IsOptional } from 'class-validator';
import { Gender } from '@prisma/client';

export class UpdateProductDto {
  @IsOptional() @IsString() title?: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsInt() priceCents?: number;
  @IsOptional() @IsEnum(Gender) gender?: Gender;
  @IsOptional() @IsString() categoryId?: string;
  @IsOptional() @IsString() imageBase64?: string; // imagem em base64
}
