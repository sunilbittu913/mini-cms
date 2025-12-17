import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber, IsUrl } from 'class-validator';

export class ConfirmAssetDto {
  @ApiProperty({ example: 'hero-image.jpg' })
  @IsString()
  @IsNotEmpty()
  filename: string;

  @ApiProperty({ example: 'image/jpeg' })
  @IsString()
  @IsNotEmpty()
  mime: string;

  @ApiProperty({ example: 1024000, description: 'File size in bytes' })
  @IsNumber()
  size: number;

  @ApiProperty({ example: 'https://bucket.s3.amazonaws.com/tenant-id/hero-image.jpg' })
  @IsUrl()
  url: string;
}
