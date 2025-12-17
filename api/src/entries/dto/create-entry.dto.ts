import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsObject, IsBoolean, IsOptional } from 'class-validator';

export class CreateEntryDto {
  @ApiProperty({ example: 'blogPost', description: 'API key of the content type' })
  @IsString()
  @IsNotEmpty()
  contentTypeKey: string;

  @ApiProperty({
    example: { title: 'Hello World', body: 'This is my first post', tags: ['welcome'] },
    description: 'Entry data matching the content type schema',
  })
  @IsObject()
  data: Record<string, any>;

  @ApiPropertyOptional({ example: true, default: false })
  @IsOptional()
  @IsBoolean()
  published?: boolean;
}
