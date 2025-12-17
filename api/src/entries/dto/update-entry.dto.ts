import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsObject, IsBoolean, IsOptional } from 'class-validator';

export class UpdateEntryDto {
  @ApiPropertyOptional({
    example: { title: 'Updated Title', body: 'Updated content' },
    description: 'Entry data matching the content type schema',
  })
  @IsOptional()
  @IsObject()
  data?: Record<string, any>;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  published?: boolean;
}
